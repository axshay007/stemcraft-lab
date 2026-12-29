import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildArchetypeAssembly } from './assemblies.js';

export class Stem3DViewer {
  constructor(container, labelLayer, callbacks = {}) {
    this.container = container;
    this.labelLayer = labelLayer;
    this.callbacks = callbacks;

    this.parts = [];
    this.partMap = {};
    this.wires = [];
    this.updateSim = null;

    this.simulating = true;
    this.showWires = true;
    this.showLabels = false;
    this.darkStudio = false;
    this.explodeTarget = 0;
    this.explodeCurrent = 0;
    this.selectedPartId = null;
    this.highlightedWireId = null;

    this.simTime = 0;
    this.lastFrame = performance.now();
    this.lastTelemetryAt = 0;
    this.camAnim = null;

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.downPos = { x: 0, y: 0 };

    this.labelEls = [];
    this.disposed = false;

    this._initScene();
  }

  _initScene() {
    const w = Math.max(300, this.container.clientWidth);
    const h = Math.max(300, this.container.clientHeight);

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
    this.camera.position.set(5.2, 4.2, 5.4);

    try {
      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      this.container.innerHTML = `<div style="display:grid;place-items:center;height:100%;padding:24px;text-align:center;color:#52525b;">WebGL is unavailable in this browser context. Try opening in Chrome, Edge, or Safari for the interactive 3D workbench.</div>`;
      return;
    }

    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.container.appendChild(this.renderer.domElement);

    // High-quality studio IBL reflections for realistic acrylic, aluminum, and brass
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = this.envTexture;
    this.scene.environmentIntensity = 0.65;
    pmrem.dispose();

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.minDistance = 2.0;
    this.controls.maxDistance = 16;
    this.controls.maxPolarAngle = Math.PI * 0.49;
    this.controls.target.set(0, 1.05, 0);

    // Studio Lighting Rig
    this.hemiLight = new THREE.HemisphereLight(0xffffff, 0xc7c2b6, 1.05);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xfffaf0, 1.65);
    this.keyLight.position.set(6.5, 9.5, 5.2);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.camera.near = 1;
    this.keyLight.shadow.camera.far = 26;
    const d = 5.5;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.keyLight.shadow.bias = -0.0005;
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(0xcbe0ff, 0.72);
    this.rimLight.position.set(-6, 4.5, -5.5);
    this.scene.add(this.rimLight);

    // Workbench Ground Floor & Subtle Technical Grid
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(9, 64),
      new THREE.ShadowMaterial({ opacity: 0.16 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    this.grid = new THREE.GridHelper(11, 22, 0xc2beb3, 0xd8d5cb);
    this.grid.position.y = 0.002;
    this.scene.add(this.grid);

    // Groups for assembly swap
    this.root = new THREE.Group();
    this.wiresGroup = new THREE.Group();
    this.envGroup = new THREE.Group();
    this.scene.add(this.root, this.wiresGroup, this.envGroup);

    // Events
    this.onResize = () => this._handleResize();
    window.addEventListener('resize', this.onResize);
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObs = new ResizeObserver(() => this._handleResize());
      this.resizeObs.observe(this.container);
    }

    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', (e) => {
      this.downPos = { x: e.clientX, y: e.clientY };
    });
    dom.addEventListener('pointerup', (e) => {
      const dist = Math.hypot(e.clientX - this.downPos.x, e.clientY - this.downPos.y);
      if (dist < 6) this._handleClick(e);
    });
    dom.addEventListener('pointermove', (e) => this._handleHover(e));

    this._animate();
  }

  loadArchetype(archetype, config = {}) {
    if (!this.renderer) return;
    // Clear previous groups cleanly
    [this.root, this.wiresGroup, this.envGroup].forEach((grp) => {
      while (grp.children.length > 0) {
        const child = grp.children[0];
        grp.remove(child);
      }
    });
    this.root.position.set(0, 0, 0);
    this.root.rotation.set(0, 0, 0);

    this.parts = [];
    this.partMap = {};
    this.wires = [];
    this.updateSim = null;
    this.selectedPartId = null;
    this.highlightedWireId = null;

    const ctx = {
      root: this.root,
      wiresGroup: this.wiresGroup,
      envGroup: this.envGroup,
      parts: this.parts,
      partMap: this.partMap,
      wires: this.wires,
      updateSim: null,
      config,
    };
    buildArchetypeAssembly(archetype, ctx);
    this.updateSim = ctx.updateSim;
    this.wiresGroup.visible = this.showWires;

    // Build floating DOM labels
    this.labelLayer.innerHTML = '';
    this.labelEls = this.parts.map((p) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'part-label';
      el.textContent = p.name;
      el.addEventListener('click', () => {
        this.selectPart(p.partId);
        this.callbacks.onSelectPart?.(p);
      });
      this.labelLayer.appendChild(el);
      return { part: p, el };
    });

    this.setCameraPreset('iso');
    this.simTime = 0;
  }

  setSimulating(active) {
    this.simulating = Boolean(active);
  }

  setShowWires(show) {
    this.showWires = Boolean(show);
    if (this.wiresGroup) this.wiresGroup.visible = this.showWires;
  }

  setShowLabels(show) {
    this.showLabels = Boolean(show);
    this.labelLayer.style.display = this.showLabels ? 'block' : 'none';
  }

  setExplode(value01) {
    this.explodeTarget = Math.max(0, Math.min(1, Number(value01) || 0));
    if (this.wiresGroup) {
      this.wiresGroup.visible = this.showWires && this.explodeTarget < 0.72;
    }
  }

  setDarkStudio(dark) {
    this.darkStudio = Boolean(dark);
    if (!this.grid) return;
    this.scene.remove(this.grid);
    this.grid = this.darkStudio
      ? new THREE.GridHelper(11, 22, 0x3b4456, 0x262c38)
      : new THREE.GridHelper(11, 22, 0xc2beb3, 0xd8d5cb);
    this.grid.position.y = 0.002;
    this.scene.add(this.grid);
    this.hemiLight.intensity = this.darkStudio ? 0.65 : 1.05;
    this.keyLight.intensity = this.darkStudio ? 1.95 : 1.65;
  }

  selectPart(partId) {
    this.selectedPartId = partId;
    this.parts.forEach((p) => {
      const selected = p.partId === partId;
      p.object.traverse((child) => {
        if (child.isMesh && child.material && 'emissive' in child.material) {
          if (child.userData.origEmissive === undefined) {
            child.userData.origEmissive = child.material.emissive.getHex();
            child.userData.origEmissiveInt = child.material.emissiveIntensity;
          }
          if (selected) {
            child.material.emissive.setHex(0xd94826);
            child.material.emissiveIntensity = Math.max(0.28, child.userData.origEmissiveInt);
          } else {
            child.material.emissive.setHex(child.userData.origEmissive);
            child.material.emissiveIntensity = child.userData.origEmissiveInt;
          }
        }
      });
    });
    this.labelEls.forEach(({ part, el }) => {
      el.classList.toggle('selected', part.partId === partId);
    });
  }

  highlightWire(wireId) {
    this.highlightedWireId = wireId;
    this.wires.forEach((w) => {
      const active = !wireId || w.wireId === wireId;
      w.material.transparent = !active;
      w.material.opacity = active ? 1 : 0.16;
      w.material.emissiveIntensity = wireId && w.wireId === wireId ? 1.1 : 0.14;
      w.pulse.visible = active && this.showWires;
      w.pulse.scale.setScalar(wireId && w.wireId === wireId ? 1.55 : 1);
    });
  }

  zoom(factor) {
    if (!this.controls || !this.camera) return;
    const dir = this.camera.position.clone().sub(this.controls.target);
    const len = THREE.MathUtils.clamp(dir.length() * factor, this.controls.minDistance, this.controls.maxDistance);
    dir.setLength(len);
    this.camera.position.copy(this.controls.target).add(dir);
    this.controls.update();
  }

  setCameraPreset(name) {
    if (!this.camera || !this.controls) return;
    const presets = {
      iso: { pos: [5.4, 4.1, 5.6], target: [0, 1.05, 0] },
      top: { pos: [0.01, 7.6, 0.01], target: [0, 1.0, 0] },
      front: { pos: [6.2, 2.0, 0.05], target: [0, 1.1, 0] },
      side: { pos: [0.05, 2.1, 6.4], target: [0, 1.1, 0] },
      wiring: { pos: [2.2, 3.3, 2.8], target: [0, 1.35, 0] },
      reset: { pos: [5.4, 4.1, 5.6], target: [0, 1.05, 0] },
    };
    const p = presets[name] || presets.iso;
    this.camAnim = {
      startPos: this.camera.position.clone(),
      endPos: new THREE.Vector3(...p.pos),
      startTarget: this.controls.target.clone(),
      endTarget: new THREE.Vector3(...p.target),
      progress: 0,
    };
  }

  _handleClick(e) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.root.children, true);
    if (hits.length > 0) {
      const partId = hits[0].object.userData.partId;
      const found = this.parts.find((p) => p.partId === partId);
      if (found) {
        this.selectPart(found.partId);
        this.callbacks.onSelectPart?.(found);
      }
    }
  }

  _handleHover(e) {
    if (!this.renderer) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.root.children, true);
    this.renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
  }

  _handleResize() {
    if (!this.renderer || this.disposed) return;
    const w = Math.max(240, this.container.clientWidth);
    const h = Math.max(240, this.container.clientHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  _updateLabels() {
    if (!this.showLabels) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    const v = new THREE.Vector3();
    for (const { part, el } of this.labelEls) {
      part.object.getWorldPosition(v);
      v.add(part.labelOffset);
      v.project(this.camera);
      if (v.z > 1) {
        el.style.display = 'none';
      } else {
        const px = Math.max(68, Math.min(w - 68, (v.x * 0.5 + 0.5) * w));
        const py = Math.max(58, Math.min(h - 62, (-v.y * 0.5 + 0.5) * h));
        el.style.display = 'block';
        el.style.left = `${px}px`;
        el.style.top = `${py}px`;
      }
    }
  }

  _animate() {
    if (this.disposed) return;
    requestAnimationFrame(() => this._animate());

    const now = performance.now();
    const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
    this.lastFrame = now;

    // Smooth camera preset lerp
    if (this.camAnim) {
      this.camAnim.progress = Math.min(1, this.camAnim.progress + dt * 2.8);
      const t = 1 - Math.pow(1 - this.camAnim.progress, 3);
      this.camera.position.lerpVectors(this.camAnim.startPos, this.camAnim.endPos, t);
      this.controls.target.lerpVectors(this.camAnim.startTarget, this.camAnim.endTarget, t);
      if (this.camAnim.progress >= 1) this.camAnim = null;
    }

    // Smooth exploded view interpolation
    if (Math.abs(this.explodeTarget - this.explodeCurrent) > 0.002) {
      this.explodeCurrent += (this.explodeTarget - this.explodeCurrent) * Math.min(1, dt * 8);
      for (const p of this.parts) {
        p.object.position.copy(p.object.userData.basePos).addScaledVector(p.object.userData.explodeVec, this.explodeCurrent);
      }
    }

    // Simulation step
    if (this.simulating && this.explodeCurrent < 0.15) {
      this.simTime += dt;
      if (this.updateSim) {
        const tele = this.updateSim(this.simTime, dt);
        if (tele && now - this.lastTelemetryAt > 140) {
          this.lastTelemetryAt = now;
          this.callbacks.onTelemetry?.(tele);
        }
      }
    }

    // Animate glowing wire signal pulses
    if (this.wiresGroup.visible) {
      for (const w of this.wires) {
        const u = (w.phase + (this.simulating ? this.simTime * w.speed : 0)) % 1;
        w.pulse.position.copy(w.curve.getPoint(u));
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this._updateLabels();
  }

  dispose() {
    this.disposed = true;
    window.removeEventListener('resize', this.onResize);
    this.resizeObs?.disconnect();
    this.controls?.dispose();
    this.renderer?.dispose();
  }
}
