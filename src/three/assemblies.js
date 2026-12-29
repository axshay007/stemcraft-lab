import * as THREE from 'three';

function mat(color, opts = {}) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: opts.roughness ?? 0.42,
    metalness: opts.metalness ?? 0.12,
    clearcoat: opts.clearcoat ?? 0,
    clearcoatRoughness: opts.clearcoatRoughness ?? 0.25,
    transmission: opts.transmission ?? 0,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
  });
}

// Smooth beveled rounded-corner plate (like laser-cut frosted acrylic or PCBs)
function createRoundedPlateGeo(w, d, h, radius = 0.22, bevel = 0.025) {
  const hw = w / 2 - bevel;
  const hd = d / 2 - bevel;
  const r = Math.min(radius, hw * 0.45, hd * 0.45);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, h - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 14,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  return geo;
}

// V-shaped rounded front rover deck matching obstacle_car_documentation & image.png
function createVChassisGeo(w, d, h, noseTaper = 0.34, radius = 0.22) {
  const hw = w / 2;
  const hd = d / 2;
  const r = radius;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd * 0.38);
  shape.lineTo(hw - noseTaper, hd);
  shape.lineTo(-hw + noseTaper, hd);
  shape.lineTo(-hw, hd * 0.38);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.02, h - 0.03),
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.018,
    bevelSegments: 4,
    curveSegments: 12,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  return geo;
}

function registerPart(ctx, partId, name, desc, object, explodeOffset = [0, 0, 0], labelOffset = [0, 0.45, 0]) {
  object.userData.partId = partId;
  object.userData.partName = name;
  object.userData.partDesc = desc;
  object.userData.basePos = object.position.clone();
  object.userData.explodeVec = new THREE.Vector3(...explodeOffset);
  object.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      child.userData.partId = partId;
      child.userData.partName = name;
      child.userData.partDesc = desc;
    }
  });
  ctx.root.add(object);
  ctx.parts.push({
    partId,
    name,
    desc,
    object,
    labelOffset: new THREE.Vector3(...labelOffset),
  });
  ctx.partMap[partId] = object;
  return object;
}

function addWire(ctx, wireId, fromVec, toVec, colorHex, arcHeight = 0.42) {
  const start = new THREE.Vector3(...fromVec);
  const end = new THREE.Vector3(...toVec);
  const mid = start.clone().lerp(end, 0.5);
  mid.y = Math.max(start.y, end.y) + arcHeight;
  const ctrl1 = start.clone().lerp(mid, 0.65);
  const ctrl2 = end.clone().lerp(mid, 0.65);
  const curve = new THREE.CatmullRomCurve3([start, ctrl1, mid, ctrl2, end]);

  const geo = new THREE.TubeGeometry(curve, 32, 0.024, 10, false);
  const material = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex),
    roughness: 0.28,
    metalness: 0.05,
    emissive: new THREE.Color(colorHex),
    emissiveIntensity: 0.14,
  });
  const tube = new THREE.Mesh(geo, material);
  tube.userData.wireId = wireId;
  ctx.wiresGroup.add(tube);

  const pulseGeo = new THREE.SphereGeometry(0.044, 12, 12);
  const pulseMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const pulse = new THREE.Mesh(pulseGeo, pulseMat);
  ctx.wiresGroup.add(pulse);

  ctx.wires.push({
    wireId,
    curve,
    tube,
    material,
    pulse,
    phase: (ctx.wires.length * 0.21) % 1,
    speed: 0.36 + (ctx.wires.length % 3) * 0.08,
    colorHex,
  });
}

/* ==================== DETAILED HARDWARE MODULES ==================== */
function createArduinoUno() {
  const g = new THREE.Group();
  // Clean blue/teal rounded PCB (matching RanchoLabs & image.png UNO)
  const pcb = new THREE.Mesh(
    createRoundedPlateGeo(1.46, 1.06, 0.065, 0.08, 0.012),
    mat(0x0077b6, { roughness: 0.32, metalness: 0.1, clearcoat: 0.35 })
  );
  g.add(pcb);
  // Metallic USB-B port
  const usb = new THREE.Mesh(
    createRoundedPlateGeo(0.32, 0.28, 0.22, 0.03, 0.01),
    mat(0xd8dee6, { roughness: 0.2, metalness: 0.88 })
  );
  usb.position.set(-0.6, 0.14, -0.2);
  g.add(usb);
  // DC Barrel Jack
  const dc = new THREE.Mesh(
    createRoundedPlateGeo(0.28, 0.22, 0.2, 0.03, 0.01),
    mat(0x18181b, { roughness: 0.5 })
  );
  dc.position.set(-0.6, 0.13, 0.28);
  g.add(dc);
  // ATmega328P DIP IC
  const chip = new THREE.Mesh(
    createRoundedPlateGeo(0.68, 0.17, 0.075, 0.02, 0.008),
    mat(0x1f2228, { roughness: 0.48 })
  );
  chip.position.set(0.16, 0.07, 0.15);
  g.add(chip);
  // Black female pin headers + gold tips
  const hdrMat = mat(0x18181b, { roughness: 0.55 });
  const hdr1 = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.14, 0.08), hdrMat);
  hdr1.position.set(0.08, 0.09, -0.44);
  const hdr2 = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.14, 0.08), hdrMat);
  hdr2.position.set(0.14, 0.09, 0.44);
  const gold = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.03, 0.035), mat(0xeab308, { metalness: 0.92, roughness: 0.2 }));
  gold.position.set(0.08, 0.16, -0.44);
  g.add(hdr1, hdr2, gold);
  // White reset button + green power LED
  const rst = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.08, 16), mat(0xf8fafc, { roughness: 0.35 }));
  rst.position.set(-0.56, 0.065, -0.42);
  const pwrLed = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 12), mat(0x22c55e, { emissive: 0x22c55e, emissiveIntensity: 1.6 }));
  pwrLed.position.set(0.54, 0.055, -0.18);
  g.add(rst, pwrLed);
  return g;
}

function createMicrobitExtender() {
  const g = new THREE.Group();
  // Green/black extender base
  const ext = new THREE.Mesh(
    createRoundedPlateGeo(1.15, 0.92, 0.14, 0.08, 0.015),
    mat(0x1f2937, { roughness: 0.42, clearcoat: 0.2 })
  );
  g.add(ext);
  // Vertical BBC micro:bit PCB slotted in
  const mb = new THREE.Mesh(
    createRoundedPlateGeo(0.82, 0.07, 0.65, 0.05, 0.01),
    mat(0x111827, { roughness: 0.38 })
  );
  mb.position.set(0, 0.36, 0);
  g.add(mb);
  // Gold edge connector
  const edge = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.1, 0.08), mat(0xeab308, { metalness: 0.9, roughness: 0.2 }));
  edge.position.set(0, 0.1, 0);
  g.add(edge);
  // 5x5 Red LED matrix (lit heart/dot)
  const ledMat = mat(0xef4444, { emissive: 0xef4444, emissiveIntensity: 1.5 });
  const offMat = mat(0x3f3f46, { roughness: 0.5 });
  const pattern = [
    [0, 1, 0, 1, 0],
    [1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1],
    [0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0],
  ];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const dot = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.025), pattern[r][c] ? ledMat : offMat);
      dot.position.set((c - 2) * 0.09, 0.42 + (2 - r) * 0.08, 0.042);
      g.add(dot);
    }
  }
  // Yellow pin strips along extender edges
  const pinBar = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.1, 0.12), mat(0xfacc15, { roughness: 0.4 }));
  pinBar.position.set(0, 0.1, 0.34);
  g.add(pinBar);
  return g;
}

function createEsp32Cam() {
  const g = new THREE.Group();
  const pcb = new THREE.Mesh(
    createRoundedPlateGeo(0.75, 0.58, 0.07, 0.06, 0.01),
    mat(0x1f2937, { roughness: 0.38, clearcoat: 0.25 })
  );
  g.add(pcb);
  // Metallic RF shield can
  const shield = new THREE.Mesh(
    createRoundedPlateGeo(0.38, 0.34, 0.08, 0.03, 0.008),
    mat(0xd1d5db, { metalness: 0.88, roughness: 0.22 })
  );
  shield.position.set(-0.1, 0.06, 0);
  g.add(shield);
  // Camera turret + OV2640 lens
  const mount = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.28), mat(0x111827));
  mount.position.set(0.26, 0.2, 0);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.16, 24), mat(0x18181b, { metalness: 0.4 }));
  barrel.rotation.z = Math.PI / 2;
  barrel.position.set(0.4, 0.24, 0);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 20), mat(0x1d4ed8, { metalness: 0.9, roughness: 0.05, emissive: 0x2563eb, emissiveIntensity: 0.45 }));
  glass.rotation.z = Math.PI / 2;
  glass.position.set(0.48, 0.24, 0);
  // Flash LED
  const flash = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.08), mat(0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.5 }));
  flash.position.set(0.38, 0.09, 0.14);
  g.add(mount, barrel, glass, flash);
  return g;
}

function createL298N() {
  const g = new THREE.Group();
  const pcb = new THREE.Mesh(
    createRoundedPlateGeo(0.84, 0.84, 0.06, 0.06, 0.01),
    mat(0xdc2626, { roughness: 0.35, clearcoat: 0.3 })
  );
  g.add(pcb);
  // Beveled black heatsink with fins
  const hsBase = new THREE.Mesh(createRoundedPlateGeo(0.48, 0.16, 0.38, 0.02, 0.008), mat(0x18181b, { roughness: 0.3, metalness: 0.65 }));
  hsBase.position.set(0, 0.22, -0.04);
  g.add(hsBase);
  for (let i = -2; i <= 2; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.38, 0.22), mat(0x27272a, { roughness: 0.28, metalness: 0.7 }));
    fin.position.set(i * 0.095, 0.22, -0.08);
    g.add(fin);
  }
  // Crisp blue terminal blocks matching image.png
  const termMat = mat(0x2563eb, { roughness: 0.4 });
  const tL = new THREE.Mesh(createRoundedPlateGeo(0.2, 0.36, 0.2, 0.02, 0.008), termMat); tL.position.set(-0.32, 0.12, 0.04);
  const tR = tL.clone(); tR.position.set(0.32, 0.12, 0.04);
  const tFront = new THREE.Mesh(createRoundedPlateGeo(0.36, 0.18, 0.2, 0.02, 0.008), termMat); tFront.position.set(0, 0.12, 0.32);
  g.add(tL, tR, tFront);
  return g;
}

function createUltrasonicHead() {
  const g = new THREE.Group();
  const pcb = new THREE.Mesh(
    createRoundedPlateGeo(0.18, 0.92, 0.42, 0.05, 0.01),
    mat(0x1d4ed8, { roughness: 0.32, clearcoat: 0.3 })
  );
  g.add(pcb);
  const canMat = mat(0xe2e8f0, { roughness: 0.18, metalness: 0.92 });
  const ringMat = mat(0x1f2937, { roughness: 0.5 });
  for (const z of [-0.25, 0.25]) {
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.22, 28), canMat);
    can.rotation.z = Math.PI / 2;
    can.position.set(0.16, 0, z);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.23, 20), ringMat);
    inner.rotation.z = Math.PI / 2;
    inner.position.set(0.165, 0, z);
    g.add(can, inner);
  }
  // Center crystal oscillator silver pill
  const xtal = new THREE.Mesh(createRoundedPlateGeo(0.08, 0.18, 0.08, 0.03, 0.005), canMat);
  xtal.position.set(0.1, 0.02, 0);
  g.add(xtal);
  return g;
}

function createHuskyLens() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    createRoundedPlateGeo(0.24, 0.98, 0.72, 0.08, 0.015),
    mat(0x111827, { roughness: 0.35, clearcoat: 0.2 })
  );
  g.add(body);
  // Glowing color screen on back
  const screen = new THREE.Mesh(
    createRoundedPlateGeo(0.04, 0.76, 0.5, 0.04, 0.005),
    mat(0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.85, roughness: 0.15 })
  );
  screen.position.set(-0.12, 0, 0);
  // Front camera lens + 2 white LED eyes
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.18, 24), mat(0x27272a, { metalness: 0.6 }));
  lens.rotation.z = Math.PI / 2;
  lens.position.set(0.16, 0.04, 0);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.19, 20), mat(0x1d4ed8, { metalness: 0.9, emissive: 0x3b82f6, emissiveIntensity: 0.4 }));
  glass.rotation.z = Math.PI / 2;
  glass.position.set(0.165, 0.04, 0);
  g.add(screen, lens, glass);
  return g;
}

function createWheel(radius = 0.48, width = 0.26) {
  const g = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 32), mat(0x1f2228, { roughness: 0.86, metalness: 0.04 }));
  tire.rotation.x = Math.PI / 2;
  g.add(tire);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.6, radius * 0.6, width + 0.02, 24), mat(0xfacc15, { roughness: 0.34, clearcoat: 0.25 }));
  rim.rotation.x = Math.PI / 2;
  g.add(rim);
  // Clean 6-spoke wheel pattern
  const spokeMat = mat(0x18181b, { roughness: 0.5 });
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(radius * 0.96, 0.06, width + 0.03), spokeMat);
    s.rotation.z = (i * Math.PI) / 3;
    g.add(s);
  }
  return g;
}

function createBatteryPack() {
  const g = new THREE.Group();
  const holder = new THREE.Mesh(
    createRoundedPlateGeo(1.08, 0.72, 0.32, 0.1, 0.015),
    mat(0x1f2937, { roughness: 0.48 })
  );
  // Orange rocker power switch matching image.png!
  const sw = new THREE.Mesh(
    createRoundedPlateGeo(0.24, 0.28, 0.14, 0.04, 0.01),
    mat(0xf97316, { roughness: 0.32, clearcoat: 0.2 })
  );
  sw.position.set(-0.32, 0.18, 0);
  // Twin blue 18650 cells
  const cellMat = mat(0x2563eb, { roughness: 0.3, clearcoat: 0.35 });
  const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.85, 20), cellMat);
  c1.rotation.z = Math.PI / 2; c1.position.set(0.08, 0.1, -0.16);
  const c2 = c1.clone(); c2.position.z = 0.16;
  g.add(holder, sw, c1, c2);
  return g;
}

function createOLED(label = 'AI') {
  const g = new THREE.Group();
  const pcb = new THREE.Mesh(createRoundedPlateGeo(0.72, 0.05, 0.56, 0.05, 0.008), mat(0x0f2a5c, { roughness: 0.35 }));
  g.add(pcb);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.34, 0.02), mat(0x070a12, { roughness: 0.12, emissive: 0x0b1f3a, emissiveIntensity: 0.8 }));
  screen.position.set(0, 0.04, 0.032);
  g.add(screen);
  const barMat = mat(0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 1.4 });
  const bar1 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.01), barMat);
  bar1.position.set(-0.04, 0.11, 0.045);
  const bar2 = new THREE.Mesh(new THREE.BoxGeometry(label === 'AI' ? 0.32 : 0.25, 0.04, 0.01), barMat);
  bar2.position.set(-0.09, 0.01, 0.045);
  g.add(bar1, bar2);
  return g;
}

/* ==================== 1. UNIFIED HIGH-QUALITY ROVER BUILDER ==================== */
function buildRover(ctx) {
  const variant = ctx.config?.variant || 'single-pan';
  const is2WD = variant !== 'single-pan';

  // Smooth frosted/white acrylic chassis matching image.png
  const chassis = new THREE.Group();
  const lowerGeo = is2WD
    ? createVChassisGeo(2.8, 2.1, 0.1, 0.42, 0.22)
    : createRoundedPlateGeo(3.1, 1.95, 0.1, 0.24, 0.02);
  const lower = new THREE.Mesh(
    lowerGeo,
    mat(0xf4f4f0, { roughness: 0.22, metalness: 0.05, clearcoat: 0.55, transparent: true, opacity: 0.94 })
  );
  lower.position.y = 0.52;
  lower.rotation.y = is2WD ? -Math.PI / 2 : 0; // align nose toward +X
  chassis.add(lower);

  if (!is2WD) {
    const upper = new THREE.Mesh(
      createRoundedPlateGeo(2.85, 1.65, 0.09, 0.2, 0.02),
      mat(0xfafaf7, { roughness: 0.18, clearcoat: 0.65, transparent: true, opacity: 0.88 })
    );
    upper.position.y = 1.24;
    chassis.add(upper);
    const standoffGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.7, 16);
    const standoffMat = mat(0xd4a438, { roughness: 0.24, metalness: 0.9 });
    for (const x of [-1.1, 1.1]) {
      for (const z of [-0.62, 0.62]) {
        const s = new THREE.Mesh(standoffGeo, standoffMat);
        s.position.set(x, 0.88, z);
        chassis.add(s);
      }
    }
  } else {
    // 4 clean corner mounting bolts + front ball caster wheel
    const boltMat = mat(0xd1d5db, { metalness: 0.85, roughness: 0.2 });
    for (const [bx, bz] of [[-0.95, -0.78], [-0.95, 0.78], [0.75, -0.72], [0.75, 0.72]]) {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.14, 14), boltMat);
      bolt.position.set(bx, 0.54, bz);
      chassis.add(bolt);
    }
    const casterMount = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.18, 16), mat(0x27272a));
    casterMount.position.set(1.02, 0.36, 0);
    const casterBall = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 20), mat(0xe2e8f0, { metalness: 0.92, roughness: 0.12 }));
    casterBall.position.set(1.02, 0.18, 0);
    chassis.add(casterMount, casterBall);
  }

  const deckY = is2WD ? 0.61 : 1.32;
  registerPart(
    ctx,
    'chassis',
    is2WD ? 'V-Shaped Acrylic Chassis + Caster' : '4WD Acrylic Chassis',
    'Smooth beveled laser-cut acrylic deck with mounting bolts & standoffs',
    chassis,
    [0, -0.35, 0],
    [0, deckY + 0.15, -0.95]
  );

  // BO Gear Motors + Wheels
  const wheelsGroup = new THREE.Group();
  const wheelMeshes = [];
  const xCoords = is2WD ? [-0.35] : [-0.95, 0.95];
  for (const x of xCoords) {
    for (const z of [-1.18, 1.18]) {
      const w = createWheel(0.49, 0.28);
      w.position.set(x, 0.49, z);
      wheelsGroup.add(w);
      wheelMeshes.push(w);
      const gearBox = new THREE.Mesh(
        createRoundedPlateGeo(0.54, 0.28, 0.24, 0.04, 0.01),
        mat(0xfacc15, { roughness: 0.35, clearcoat: 0.25 })
      );
      gearBox.position.set(x, 0.49, z * 0.72);
      wheelsGroup.add(gearBox);
    }
  }
  registerPart(ctx, 'wheels', 'BO Gear Motors & Wheels', 'Geared yellow DC motors with smooth-treaded rubber tires', wheelsGroup, [0, -0.65, 0], [-0.35, 0.95, 1.3]);

  // Battery Pack with orange toggle switch
  const battery = createBatteryPack();
  battery.position.set(is2WD ? -0.92 : -0.65, is2WD ? 0.74 : 0.74, 0);
  registerPart(ctx, 'battery', '2S Li-Ion Pack + Switch', '7.4V rechargeable pack with orange rocker switch', battery, [-1.15, 0.25, 0], [-0.92, 1.1, 0.4]);

  // L298N Motor Driver
  const driver = createL298N();
  driver.position.set(is2WD ? -0.15 : -0.68, deckY, is2WD ? -0.52 : 0);
  registerPart(ctx, 'driver', 'L298N Dual H-Bridge', 'Red dual-channel motor driver with heatsink & screw terminals', driver, [-0.55, 0.95, -0.35], [-0.15, deckY + 0.6, -0.52]);

  // Controller Brain (UNO, ESP32-CAM, or micro:bit Extender)
  let controller;
  let ctrlName = 'Arduino Uno R3';
  let ctrlDesc = 'ATmega328P microcontroller running autonomous logic';
  if (variant === 'esp32cam') {
    controller = createEsp32Cam();
    controller.position.set(0.75, deckY + 0.02, 0);
    ctrlName = 'AI-Thinker ESP32-CAM';
    ctrlDesc = 'Wi-Fi hotspot + live 320×240 MJPEG video streaming brain';
  } else if (variant === 'microbit-joy' || variant === 'microbit-gesture') {
    controller = createMicrobitExtender();
    controller.position.set(0.32, deckY + 0.04, 0.25);
    ctrlName = 'micro:bit + Extender';
    ctrlDesc = '5×5 LED radio receiver driving 4 L298N pins on Group 3';
  } else {
    controller = createArduinoUno();
    controller.position.set(is2WD ? 0.35 : 0.45, deckY, is2WD ? 0.32 : 0);
  }
  registerPart(ctx, 'controller', ctrlName, ctrlDesc, controller, [0.3, 1.2, 0.2], [0.35, deckY + 0.65, 0.25]);

  // Optional 470uF capacitor
  if (variant === 'dual-v' || variant === 'esp32cam') {
    const capGroup = new THREE.Group();
    const capBody = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.28, 18), mat(0x1e293b, { roughness: 0.35, clearcoat: 0.2 }));
    capBody.position.set(-0.48, deckY + 0.16, -0.15);
    capGroup.add(capBody);
    registerPart(ctx, 'cap', '470 µF Filter Capacitor', 'Smooths 5V/12V power dips when motors start', capGroup, [-0.55, 0.85, 0], [-0.48, deckY + 0.48, -0.15]);
  }

  // Sensors / Cameras / Controllers per variant
  const sonarCones = [];
  let sensorNode = null;
  let remoteHandle = null;

  if (variant === 'single-pan') {
    const servo = new THREE.Group();
    const sBody = new THREE.Mesh(createRoundedPlateGeo(0.36, 0.26, 0.36, 0.04, 0.01), mat(0x1d4ed8, { roughness: 0.32 }));
    sBody.position.set(1.28, 1.48, 0);
    servo.add(sBody);
    registerPart(ctx, 'servo', 'SG90 Pan Servo', 'Rotates ultrasonic head across 15°–165° scan arc', servo, [0.95, 0.85, 0], [1.28, 1.9, 0.3]);

    sensorNode = new THREE.Group();
    sensorNode.position.set(1.28, 1.92, 0);
    sensorNode.add(createUltrasonicHead());
    const coneGeo = new THREE.ConeGeometry(0.84, 2.4, 24, 1, true);
    coneGeo.rotateZ(Math.PI / 2);
    coneGeo.translate(1.45, 0, 0);
    const cone = new THREE.Mesh(coneGeo, new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }));
    sensorNode.add(cone);
    sonarCones.push(cone);
    registerPart(ctx, 'sensor', 'HC-SR04 Ultrasonic Sensor', 'Measures obstacle clearance (2–400 cm)', sensorNode, [1.25, 1.25, 0], [1.28, 2.45, 0]);
  } else if (variant === 'dual-v') {
    const dualSensors = new THREE.Group();
    for (const [zOff, yaw] of [[-0.5, 0.38], [0.5, -0.38]]) {
      const h = createUltrasonicHead();
      h.position.set(1.16, 0.68, zOff);
      h.rotation.y = yaw;
      const coneGeo = new THREE.ConeGeometry(0.62, 1.85, 20, 1, true);
      coneGeo.rotateZ(Math.PI / 2);
      coneGeo.translate(1.1, 0, 0);
      const cone = new THREE.Mesh(coneGeo, new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }));
      h.add(cone);
      sonarCones.push(cone);
      dualSensors.add(h);
    }
    registerPart(ctx, 'sensor', '2× Angled HC-SR04 Sensors', 'Mounted 22° outward on V-shaped nose for left/right detection', dualSensors, [1.25, 0.85, 0], [1.2, 1.15, 0]);
  } else if (variant === 'huskylens') {
    const triSensors = new THREE.Group();
    for (const [xOff, zOff, yaw] of [[1.24, 0, 0], [1.05, -0.62, 0.62], [1.05, 0.62, -0.62]]) {
      const h = createUltrasonicHead();
      h.position.set(xOff, 0.68, zOff);
      h.rotation.y = yaw;
      const coneGeo = new THREE.ConeGeometry(0.55, 1.6, 18, 1, true);
      coneGeo.rotateZ(Math.PI / 2);
      coneGeo.translate(0.95, 0, 0);
      const cone = new THREE.Mesh(coneGeo, new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.15, side: THREE.DoubleSide, depthWrite: false }));
      h.add(cone);
      sonarCones.push(cone);
      triSensors.add(h);
    }
    registerPart(ctx, 'sensor', '3× HC-SR04 Ultrasonic Shield', 'Front, left & right acoustic barrier (<25 cm dodge)', triSensors, [1.25, 0.8, 0], [1.25, 1.15, 0]);

    const husky = createHuskyLens();
    husky.position.set(1.05, 1.24, 0);
    registerPart(ctx, 'huskylens', 'HuskyLens AI Vision Camera', 'Color-recognition AI camera steering away early over I2C', husky, [0.95, 1.35, 0], [1.05, 1.85, 0]);
  } else if (variant === 'microbit-joy' || variant === 'microbit-gesture') {
    // Floating wireless ACEBOTT handle or tilt micro:bit controller!
    remoteHandle = new THREE.Group();
    remoteHandle.position.set(-2.35, 1.35, 0.9);
    const pad = new THREE.Mesh(createRoundedPlateGeo(1.05, 0.72, 0.16, 0.14, 0.02), mat(0x1e293b, { roughness: 0.4 }));
    remoteHandle.add(pad);
    if (variant === 'microbit-joy') {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.25, 14), mat(0xe2e8f0, { metalness: 0.6 }));
      stick.position.set(-0.22, 0.18, 0);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), mat(0xd94826));
      knob.position.set(-0.22, 0.3, 0);
      remoteHandle.add(stick, knob);
    }
    const mbTop = createMicrobitExtender();
    mbTop.scale.setScalar(0.55);
    mbTop.position.set(0.18, 0.08, 0);
    remoteHandle.add(mbTop);
    registerPart(
      ctx,
      'handle',
      variant === 'microbit-joy' ? 'ACEBOTT Joystick Handle' : 'Tilt micro:bit Controller',
      'Sends wireless F/B/L/R/S commands 50×/sec over micro:bit Radio Group 3',
      remoteHandle,
      [-0.85, 0.85, 0.5],
      [-2.35, 2.05, 0.9]
    );
  }

  // Animated obstacle block
  const obstacle = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.32, 0.82, 24), mat(0xf97316, { roughness: 0.38, clearcoat: 0.2 }));
  obstacle.position.set(3.2, 0.41, 0.45);
  obstacle.castShadow = true;
  ctx.envGroup.add(obstacle);

  // Clean jumper wires connecting components
  addWire(ctx, 'w-vcc-drv', [-0.75, deckY + 0.1, 0.18], [-0.25, deckY + 0.14, -0.42], '#dc2626', 0.34);
  addWire(ctx, 'w-gnd-drv', [-0.75, deckY + 0.08, -0.18], [-0.25, deckY + 0.14, -0.62], '#1f2937', 0.28);
  addWire(ctx, 'w-in1', [0.35, deckY + 0.14, 0.02], [-0.08, deckY + 0.14, -0.32], '#16a34a', 0.42);
  addWire(ctx, 'w-in2', [0.42, deckY + 0.14, 0.02], [-0.18, deckY + 0.14, -0.32], '#2563eb', 0.48);
  addWire(ctx, 'w-in3', [0.49, deckY + 0.14, 0.02], [-0.28, deckY + 0.14, -0.32], '#ca8a04', 0.52);
  addWire(ctx, 'w-in4', [0.56, deckY + 0.14, 0.02], [-0.38, deckY + 0.14, -0.32], '#ea580c', 0.56);
  if (variant === 'dual-v' || variant === 'huskylens' || variant === 'single-pan') {
    addWire(ctx, 'w-trig', [0.55, deckY + 0.14, 0.44], [1.14, 0.72, -0.25], '#0891b2', 0.4);
    addWire(ctx, 'w-echo', [0.65, deckY + 0.14, 0.44], [1.14, 0.72, 0.25], '#e11d48', 0.45);
  }
  if (variant === 'huskylens') {
    addWire(ctx, 'w-sda', [0.45, deckY + 0.14, 0.44], [1.0, 1.15, -0.1], '#2563eb', 0.42);
    addWire(ctx, 'w-scl', [0.52, deckY + 0.14, 0.44], [1.0, 1.15, 0.1], '#16a34a', 0.46);
  }

  ctx.updateSim = (t, dt) => {
    if (sensorNode) sensorNode.rotation.y = Math.sin(t * 1.4) * 0.65;
    if (remoteHandle) {
      remoteHandle.position.y = 1.35 + Math.sin(t * 2.2) * 0.06;
      if (variant === 'microbit-gesture') {
        remoteHandle.rotation.z = Math.sin(t * 1.3) * 0.25;
      }
    }
    obstacle.position.z = Math.sin(t * 0.55) * 1.05;
    const dist = Math.round(Math.max(12, Math.min(180, 24 + Math.abs(obstacle.position.z) * 55 + Math.cos(t * 1.4) * 10)));
    const avoiding = dist < 35;
    wheelMeshes.forEach((w, idx) => {
      const sign = avoiding ? (idx % 2 === 0 ? -1 : 1) : 1;
      w.rotation.z -= dt * (avoiding ? 3.2 : 5.2) * sign;
    });
    sonarCones.forEach((c) => {
      c.material.opacity = 0.13 + 0.07 * Math.sin(t * 6);
      c.material.color.setHex(avoiding ? 0xef4444 : 0x06b6d4);
    });
    ctx.root.position.y = Math.sin(t * 6) * 0.006;
    ctx.root.rotation.y = avoiding ? Math.sin(t * 2.2) * 0.22 : Math.sin(t * 0.55) * 0.06;
    if (variant === 'esp32cam') {
      return [
        { label: 'Hotspot', value: 'SpyRover' },
        { label: 'Stream', value: '320×240' },
        { label: 'Port', value: '80 / 81' },
        { label: 'Drive', value: avoiding ? 'TURN' : 'FORWARD' },
      ];
    }
    if (variant === 'microbit-joy' || variant === 'microbit-gesture') {
      return [
        { label: 'Radio Grp', value: '3' },
        { label: 'Rate', value: '50 Hz' },
        { label: 'Cmd', value: avoiding ? 'L / R' : 'F' },
        { label: 'Failsafe', value: '300 ms' },
      ];
    }
    return [
      { label: 'Sonar', value: `${dist} cm` },
      { label: 'Sensors', value: variant === 'huskylens' ? '3× + AI' : variant === 'dual-v' ? '2× Angled' : '1× Pan' },
      { label: 'PWM', value: avoiding ? 'TURN' : '180 / 180' },
      { label: 'State', value: avoiding ? 'DODGE' : 'CRUISE' },
    ];
  };
}

/* ==================== 2. ROBO SOCCER BOT (DUAL L298N + KICKER) ==================== */
function buildSoccer(ctx) {
  const chassis = new THREE.Mesh(
    createRoundedPlateGeo(2.9, 2.0, 0.11, 0.24, 0.02),
    mat(0xf4f4f0, { roughness: 0.22, clearcoat: 0.55, transparent: true, opacity: 0.94 })
  );
  chassis.position.y = 0.52;
  registerPart(ctx, 'chassis', '2WD Soccer Chassis', 'Smooth beveled acrylic plate built for high-speed ball striking', chassis, [0, -0.35, 0], [0, 0.72, -1.0]);

  const wheelsGroup = new THREE.Group();
  const wheelMeshes = [];
  for (const z of [-1.18, 1.18]) {
    const w = createWheel(0.49, 0.28);
    w.position.set(-0.35, 0.49, z);
    wheelsGroup.add(w);
    wheelMeshes.push(w);
    const gear = new THREE.Mesh(createRoundedPlateGeo(0.54, 0.28, 0.24, 0.04, 0.01), mat(0xfacc15, { roughness: 0.35 }));
    gear.position.set(-0.35, 0.49, z * 0.72);
    wheelsGroup.add(gear);
  }
  registerPart(ctx, 'wheels', 'Drive Motors & Wheels', 'Left/Right gear motors driven by Navigation L298N', wheelsGroup, [0, -0.65, 0], [-0.35, 0.95, 1.3]);

  const battery = createBatteryPack();
  battery.position.set(-0.92, 0.74, 0);
  registerPart(ctx, 'battery', '7.5V Li-Ion Battery', 'Feeds both L298N motor drivers simultaneously', battery, [-1.1, 0.25, 0], [-0.92, 1.1, 0.4]);

  const drvNav = createL298N();
  drvNav.position.set(-0.1, 0.62, -0.52);
  const drvKick = createL298N();
  drvKick.position.set(-0.1, 0.62, 0.52);
  const driversGroup = new THREE.Group();
  driversGroup.add(drvNav, drvKick);
  registerPart(ctx, 'drivers', 'Dual L298N Drivers (×2)', 'Driver 1 controls wheels; Driver 2 fires the kicker motor', driversGroup, [-0.35, 0.95, 0], [-0.1, 1.2, -0.52]);

  const controller = createMicrobitExtender();
  controller.position.set(0.55, 0.64, 0);
  registerPart(ctx, 'controller', 'micro:bit + Extender (Group 5)', 'Receives F/B/L/R + Red Button Kick (K) over Radio Group 5', controller, [0.35, 1.15, 0], [0.55, 1.35, 0]);

  // Animated Front Striker Kicker Paddle
  const kickerGroup = new THREE.Group();
  kickerGroup.position.set(1.25, 0.44, 0);
  const kickerArm = new THREE.Group();
  const motorCan = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.48, 20), mat(0x94a3b8, { metalness: 0.85, roughness: 0.22 }));
  motorCan.rotation.x = Math.PI / 2;
  const blade = new THREE.Mesh(createRoundedPlateGeo(0.28, 0.92, 0.28, 0.06, 0.015), mat(0xd94826, { roughness: 0.35, clearcoat: 0.3 }));
  blade.position.set(0.26, -0.1, 0);
  kickerArm.add(blade);
  kickerGroup.add(motorCan, kickerArm);
  registerPart(ctx, 'kicker', 'Striker Kicker Motor + Paddle', 'Strikes forward 150 ms & retracts 150 ms on Red Button', kickerGroup, [1.2, 0.3, 0], [1.45, 0.85, 0]);

  // Soccer ball in front
  const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 2), mat(0xffffff, { roughness: 0.32, clearcoat: 0.4 }));
  ball.position.set(2.05, 0.28, 0);
  ball.castShadow = true;
  ctx.envGroup.add(ball);

  addWire(ctx, 'soc-1', [-0.75, 0.72, -0.15], [-0.2, 0.75, -0.5], '#dc2626', 0.3);
  addWire(ctx, 'soc-2', [-0.75, 0.72, 0.15], [-0.2, 0.75, 0.5], '#dc2626', 0.3);
  addWire(ctx, 'soc-3', [0.5, 0.75, -0.15], [0.05, 0.75, -0.45], '#2563eb', 0.38);
  addWire(ctx, 'soc-4', [0.5, 0.75, 0.15], [0.05, 0.75, 0.45], '#16a34a', 0.38);
  addWire(ctx, 'soc-5', [-0.05, 0.75, 0.6], [1.2, 0.48, 0.15], '#ea580c', 0.4);

  ctx.updateSim = (t, dt) => {
    const cycle = t % 2.4;
    const kicking = cycle > 1.3 && cycle < 1.65;
    kickerArm.position.x = kicking ? 0.36 * Math.sin(((cycle - 1.3) / 0.35) * Math.PI) : 0;
    ball.position.x = kicking ? 2.05 + kickerArm.position.x * 2.1 : 2.05 + Math.max(0, Math.sin((cycle - 1.4) * 2)) * 0.45;
    wheelMeshes.forEach((w) => { w.rotation.z -= dt * 4.5; });
    return [
      { label: 'Radio Grp', value: '5' },
      { label: 'Drivers', value: '2× L298N' },
      { label: 'Kicker', value: kicking ? 'STRIKE!' : 'READY' },
      { label: 'Lockout', value: '800 ms' },
    ];
  };
}

/* ==================== 3. AUTOMATIC WASTE SEGREGATION BIN ==================== */
function buildSorter(ctx) {
  // Rotating 3-compartment circular base (Metal / Wet / Dry)
  const baseGroup = new THREE.Group();
  const platter = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.54, 0.14, 48), mat(0x272a30, { roughness: 0.4, metalness: 0.25 }));
  platter.position.y = 0.22;
  baseGroup.add(platter);

  const binSpecs = [
    { ang: 0, color: 0xeab308, name: 'Dry' },
    { ang: (2 * Math.PI) / 3, color: 0x3b82f6, name: 'Metal' },
    { ang: (-2 * Math.PI) / 3, color: 0x16a34a, name: 'Wet' },
  ];
  const turntable = new THREE.Group();
  turntable.position.y = 0.3;
  binSpecs.forEach((b) => {
    const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.46, 0.72, 24), mat(b.color, { roughness: 0.38, clearcoat: 0.25, transparent: true, opacity: 0.88 }));
    bin.position.set(Math.cos(b.ang) * 0.82, 0.36, Math.sin(b.ang) * 0.82);
    turntable.add(bin);
  });
  baseGroup.add(turntable);
  registerPart(ctx, 'base', '3-Bin Circular Base (Dry/Metal/Wet)', '28BYJ-48 stepper rotates matching compartment ±120° under trapdoor', baseGroup, [0, -0.45, 0], [0, 0.9, 1.3]);

  // Stepper + ULN2003 driver
  const stepperGroup = new THREE.Group();
  const stepperCan = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.2, 24), mat(0xd4d8df, { metalness: 0.85, roughness: 0.25 }));
  stepperCan.position.set(0, 0.12, 0);
  const uln = new THREE.Mesh(createRoundedPlateGeo(0.55, 0.48, 0.06, 0.05, 0.01), mat(0x1d4ed8, { roughness: 0.35 }));
  uln.position.set(-1.75, 0.12, 0.55);
  stepperGroup.add(stepperCan, uln);
  registerPart(ctx, 'stepper', '28BYJ-48 Stepper + ULN2003', 'Rotates base 682 steps (±120°) per sorting cycle', stepperGroup, [-0.85, 0.3, 0.4], [-1.75, 0.48, 0.55]);

  // Support pillars + elevated trapdoor chute
  const trapGroup = new THREE.Group();
  const pillarGeo = new THREE.CylinderGeometry(0.07, 0.07, 1.55, 16);
  const pillarMat = mat(0xd4d4d8, { metalness: 0.7, roughness: 0.25 });
  for (const [px, pz] of [[-1.15, -0.95], [-1.15, 0.95]]) {
    const p = new THREE.Mesh(pillarGeo, pillarMat);
    p.position.set(px, 0.85, pz);
    trapGroup.add(p);
  }
  const chuteFrame = new THREE.Mesh(createRoundedPlateGeo(1.35, 1.15, 0.1, 0.14, 0.015), mat(0xf4f4f0, { roughness: 0.25, clearcoat: 0.4 }));
  chuteFrame.position.set(-0.25, 1.62, 0);
  // Tilting trapdoor flap + servo
  const trapDoor = new THREE.Group();
  trapDoor.position.set(0.38, 1.6, 0);
  const flap = new THREE.Mesh(createRoundedPlateGeo(0.75, 0.72, 0.06, 0.06, 0.01), mat(0xd94826, { roughness: 0.35 }));
  flap.position.set(0.38, 0, 0);
  trapDoor.add(flap);
  const trapServo = new THREE.Mesh(createRoundedPlateGeo(0.3, 0.22, 0.28, 0.03, 0.01), mat(0x1d4ed8));
  trapServo.position.set(0.36, 1.68, 0.45);
  trapGroup.add(chuteFrame, trapDoor, trapServo);
  registerPart(ctx, 'trapdoor', 'Trapdoor Servo + Chute', 'Opens 90° → 0° for 3 seconds once the right bin aligns below', trapGroup, [0, 0.95, 0], [0.55, 2.05, 0]);

  // Sensors (IR, Metal proximity, Moisture probe) + Buzzer
  const sensorsGroup = new THREE.Group();
  const irMod = new THREE.Mesh(createRoundedPlateGeo(0.24, 0.18, 0.12, 0.03, 0.008), mat(0x1d4ed8));
  irMod.position.set(0.45, 1.72, -0.35);
  const metalSens = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.26, 16), mat(0xf97316, { roughness: 0.35 }));
  metalSens.position.set(-0.45, 1.74, 0);
  const moistProbe = new THREE.Mesh(createRoundedPlateGeo(0.42, 0.14, 0.04, 0.02, 0.005), mat(0x16a34a));
  moistProbe.position.set(0.75, 1.66, 0);
  sensorsGroup.add(irMod, metalSens, moistProbe);
  registerPart(ctx, 'sensors', 'IR + Metal + Moisture Sensors', 'Pre-scans metal at entrance, confirms item on trapdoor, checks moisture', sensorsGroup, [0, 1.25, 0], [-0.45, 2.15, 0]);

  // Arduino UNO controller
  const controller = createArduinoUno();
  controller.position.set(-1.65, 0.16, -0.55);
  registerPart(ctx, 'controller', 'Arduino UNO Controller', 'Runs metalMemory + 4s moisture scan + stepper/servo state machine', controller, [-1.0, 0.55, -0.4], [-1.65, 0.65, -0.55]);

  // Falling test item cube
  const wasteItem = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), mat(0x3b82f6, { roughness: 0.3 }));
  ctx.envGroup.add(wasteItem);

  addWire(ctx, 'sr-1', [-1.4, 0.24, -0.35], [-1.65, 0.18, 0.45], '#2563eb', 0.32);
  addWire(ctx, 'sr-2', [-1.2, 0.24, -0.25], [0.35, 1.68, 0.45], '#ea580c', 0.55);
  addWire(ctx, 'sr-3', [-1.1, 0.24, -0.2], [-0.45, 1.72, 0], '#16a34a', 0.5);

  ctx.updateSim = (t) => {
    const stage = t % 6;
    const isMetal = Math.floor(t / 6) % 3 === 1;
    const isWet = Math.floor(t / 6) % 3 === 2;
    const targetRot = isMetal ? -(2 * Math.PI) / 3 : isWet ? (2 * Math.PI) / 3 : 0;
    turntable.rotation.y += (targetRot - turntable.rotation.y) * 0.08;
    const openTrap = stage > 2.4 && stage < 4.4;
    trapDoor.rotation.z = openTrap ? -0.95 : 0;
    wasteItem.material.color.setHex(isMetal ? 0x3b82f6 : isWet ? 0x16a34a : 0xeab308);
    wasteItem.position.set(0.76, openTrap ? Math.max(0.55, 1.72 - (stage - 2.4) * 1.4) : 1.75, 0);
    return [
      { label: 'Detected', value: isMetal ? 'METAL' : isWet ? 'WET' : 'DRY' },
      { label: 'Base Angle', value: isMetal ? '+120°' : isWet ? '-120°' : '0°' },
      { label: 'Trapdoor', value: openTrap ? 'OPEN (3s)' : 'CLOSED' },
      { label: 'Moisture', value: isWet ? '380 (<500)' : '820' },
    ];
  };
}

/* ==================== 4. 4-DOF ROBOTIC ARM (SMOOTH CAD) ==================== */
function buildArm(ctx) {
  const baseGroup = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.22, 36), mat(0x272a30, { roughness: 0.35, metalness: 0.25, clearcoat: 0.3 }));
  plate.position.y = 0.11;
  baseGroup.add(plate);
  registerPart(ctx, 'base', 'Turntable Base Plate', 'Weighted foundation with smooth bearing', baseGroup, [0, -0.35, 0], [0, 0.5, 1.1]);

  const controller = createArduinoUno();
  controller.position.set(-1.55, 0.08, 0.45);
  registerPart(ctx, 'controller', 'Arduino Uno R3', '4-channel PWM servo trajectory controller', controller, [-0.95, 0.5, 0.3], [-1.55, 0.55, 0.45]);

  const joystick = new THREE.Group();
  const jBox = new THREE.Mesh(createRoundedPlateGeo(0.9, 0.6, 0.26, 0.1, 0.02), mat(0x1f2937, { roughness: 0.4 }));
  jBox.position.set(1.55, 0.14, 0.55);
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.36, 14), mat(0xd4d4d8, { metalness: 0.8 }));
  stick.position.set(1.35, 0.42, 0.55);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 18, 18), mat(0xd94826, { roughness: 0.35, clearcoat: 0.3 }));
  cap.position.set(1.35, 0.6, 0.55);
  joystick.add(jBox, stick, cap);
  registerPart(ctx, 'joystick', 'Dual-Axis Joystick Box', 'Manual teach-mode control for students', joystick, [0.9, 0.35, 0.4], [1.55, 0.7, 0.55]);

  const power = new THREE.Mesh(createRoundedPlateGeo(0.6, 0.45, 0.34, 0.06, 0.015), mat(0x3f3f46, { roughness: 0.4 }));
  power.position.set(-1.35, 0.18, -0.85);
  registerPart(ctx, 'power', '5V 3A Regulated Supply', 'External rail prevents brown-outs under servo load', power, [-0.8, 0.65, -0.6], [-1.35, 0.6, -0.85]);

  const servosGroup = new THREE.Group();
  servosGroup.position.set(0, 0.22, 0);
  const waist = new THREE.Group();
  const wCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 0.45, 28), mat(0xd94826, { roughness: 0.32, clearcoat: 0.3 }));
  wCyl.position.y = 0.22;
  waist.add(wCyl);

  const shoulder = new THREE.Group();
  shoulder.position.set(0, 0.52, 0);
  const shServo = new THREE.Mesh(createRoundedPlateGeo(0.45, 0.5, 0.45, 0.06, 0.01), mat(0x1d4ed8, { roughness: 0.32 }));
  const link1 = new THREE.Mesh(createRoundedPlateGeo(0.28, 0.32, 1.85, 0.08, 0.015), mat(0xf4f4f0, { roughness: 0.25, clearcoat: 0.45 }));
  link1.position.set(0, 0.92, 0);
  shoulder.add(shServo, link1);

  const elbow = new THREE.Group();
  elbow.position.set(0, 1.82, 0);
  const elServo = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.42, 20), mat(0x1d4ed8, { roughness: 0.32 }));
  elServo.rotation.x = Math.PI / 2;
  const link2 = new THREE.Mesh(createRoundedPlateGeo(1.55, 0.28, 0.22, 0.08, 0.015), mat(0xf4f4f0, { roughness: 0.25, clearcoat: 0.45 }));
  link2.position.set(0.75, 0, 0);
  elbow.add(elServo, link2);

  const grip = new THREE.Group();
  grip.position.set(1.55, 0, 0);
  const wrist = new THREE.Mesh(createRoundedPlateGeo(0.28, 0.32, 0.28, 0.04, 0.01), mat(0x18181b));
  const jawL = new THREE.Mesh(createRoundedPlateGeo(0.48, 0.08, 0.08, 0.02, 0.005), mat(0xd94826));
  const jawR = jawL.clone();
  jawL.position.set(0.32, 0.14, 0);
  jawR.position.set(0.32, -0.14, 0);
  grip.add(wrist, jawL, jawR);
  elbow.add(grip);

  shoulder.add(elbow);
  waist.add(shoulder);
  servosGroup.add(waist);
  registerPart(ctx, 'servos', '4-DOF Servo Links & Gripper', 'Waist, shoulder, elbow & parallel claw joints', servosGroup, [0, 0.95, 0], [0.4, 2.3, 0]);

  const targetBlock = new THREE.Mesh(createRoundedPlateGeo(0.34, 0.34, 0.34, 0.05, 0.015), mat(0x0f766e, { roughness: 0.35, clearcoat: 0.25 }));
  targetBlock.position.set(1.65, 0.17, -0.45);
  ctx.envGroup.add(targetBlock);

  addWire(ctx, 'arm-vcc', [-1.35, 0.35, -0.85], [-0.2, 0.65, 0], '#dc2626', 0.5);
  addWire(ctx, 'arm-gnd', [-1.35, 0.3, -0.85], [-1.55, 0.16, 0.45], '#1f2937', 0.3);
  addWire(ctx, 'arm-s1', [-1.1, 0.18, 0.1], [-0.1, 0.55, 0.2], '#ea580c', 0.55);
  addWire(ctx, 'arm-s2', [-1.0, 0.18, 0.1], [0, 1.0, 0.15], '#ca8a04', 0.72);
  addWire(ctx, 'arm-s3', [-0.9, 0.18, 0.1], [0.15, 2.0, 0.15], '#16a34a', 0.9);
  addWire(ctx, 'arm-s4', [-0.8, 0.18, 0.1], [1.2, 1.9, 0.1], '#2563eb', 1.1);
  addWire(ctx, 'arm-jx', [1.55, 0.28, 0.55], [-1.2, 0.22, 0.7], '#0d9488', 0.45);

  ctx.updateSim = (t) => {
    const yaw = Math.sin(t * 0.9) * 0.95;
    const sh = -0.35 + Math.sin(t * 1.8) * 0.22;
    const el = 0.25 + Math.cos(t * 1.8) * 0.25;
    const claw = 0.11 + (Math.sin(t * 1.8) > 0 ? 0.09 : 0.01);
    waist.rotation.y = yaw;
    shoulder.rotation.z = sh;
    elbow.rotation.z = el;
    jawL.position.y = claw;
    jawR.position.y = -claw;
    return [
      { label: 'Base', value: `${Math.round(90 + (yaw * 180) / Math.PI)}°` },
      { label: 'Shoulder', value: `${Math.round(90 + (sh * 180) / Math.PI)}°` },
      { label: 'Elbow', value: `${Math.round(90 + (el * 180) / Math.PI)}°` },
      { label: 'Gripper', value: claw > 0.13 ? 'OPEN' : 'GRAB' },
    ];
  };
}

/* ==================== 5. SOLAR TRACKER / WEATHER ==================== */
function buildSolar(ctx) {
  const base = new THREE.Mesh(createRoundedPlateGeo(2.4, 1.8, 0.16, 0.18, 0.02), mat(0xf4f4f0, { roughness: 0.25, clearcoat: 0.5 }));
  base.position.y = 0.08;
  registerPart(ctx, 'base', 'Weighted Lab Base', 'Smooth acrylic foundation housing controller & wiring', base, [0, -0.35, 0], [0, 0.3, 0.95]);

  const mast = new THREE.Group();
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 1.65, 22), mat(0x64748b, { metalness: 0.72, roughness: 0.24 }));
  post.position.y = 0.9;
  const azServo = new THREE.Mesh(createRoundedPlateGeo(0.45, 0.45, 0.35, 0.06, 0.01), mat(0x1d4ed8, { roughness: 0.32 }));
  azServo.position.y = 1.78;
  mast.add(post, azServo);
  registerPart(ctx, 'gimbal', 'Dual-Axis Servo Gimbal', 'Azimuth + elevation servos aiming at peak sunlight', mast, [0, 0.35, 0], [0.4, 1.85, 0]);

  const panelPivot = new THREE.Group();
  panelPivot.position.set(0, 2.02, 0);
  const frame = new THREE.Mesh(createRoundedPlateGeo(2.35, 1.55, 0.09, 0.1, 0.012), mat(0xd4d4d8, { metalness: 0.85, roughness: 0.2 }));
  const cells = new THREE.Mesh(createRoundedPlateGeo(2.18, 1.38, 0.04, 0.06, 0.005), mat(0x0f2d6b, { roughness: 0.15, metalness: 0.55, clearcoat: 0.8 }));
  cells.position.y = 0.055;
  panelPivot.add(frame, cells);
  const gridMat = mat(0xe2e8f0, { metalness: 0.7, roughness: 0.2 });
  for (let i = -3; i <= 3; i++) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.01, 1.34), gridMat);
    line.position.set(i * 0.3, 0.08, 0);
    panelPivot.add(line);
  }
  registerPart(ctx, 'panel', '6V Mini Solar Panel', 'Polycrystalline photovoltaic harvesting module', panelPivot, [0, 1.15, 0], [0, 0.5, 0]);

  const ldrGroup = new THREE.Group();
  ldrGroup.position.set(1.0, 0.14, 0);
  const baffle1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.03), mat(0x18181b));
  const baffle2 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.22, 0.32), mat(0x18181b));
  ldrGroup.add(baffle1, baffle2);
  panelPivot.add(ldrGroup);
  registerPart(ctx, 'ldr', '4-Quadrant LDR Array', 'Compares N/S/E/W light intensity to aim panel', new THREE.Group(), [0.8, 1.2, 0], [1.0, 2.35, 0]);

  const controller = createArduinoUno();
  controller.position.set(-0.55, 0.22, 0.35);
  registerPart(ctx, 'controller', 'Arduino Uno R3', 'Processes analog LDR voltage dividers & drives servos', controller, [-0.8, 0.65, 0.4], [-0.55, 0.65, 0.35]);

  const oled = createOLED('SOL');
  oled.position.set(0.65, 0.46, 0.65);
  oled.rotation.x = -0.35;
  registerPart(ctx, 'display', 'I2C OLED Readout', 'Shows live voltage, angle & energy gain', oled, [0.85, 0.6, 0.6], [0.65, 0.9, 0.65]);

  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.28, 28, 28), new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
  ctx.envGroup.add(sun);

  addWire(ctx, 'sol-1', [0, 1.9, 0], [-0.45, 0.28, 0.78], '#ca8a04', 0.45);
  addWire(ctx, 'sol-2', [-0.25, 0.28, -0.05], [0, 1.75, 0], '#ea580c', 0.55);
  addWire(ctx, 'sol-3', [0.65, 0.32, 0.65], [-0.1, 0.28, 0.72], '#dc2626', 0.28);

  ctx.updateSim = (t) => {
    const az = Math.sin(t * 0.55) * 0.9;
    const sunX = Math.sin(t * 0.55) * 3.4;
    const sunY = 3.2 + Math.cos(t * 0.55) * 0.8;
    sun.position.set(sunX, sunY, -0.8);
    panelPivot.rotation.y = -az * 0.55;
    panelPivot.rotation.z = -sunX * 0.1;
    const volts = (5.2 + Math.cos(az * 0.5) * 0.7).toFixed(2);
    return [
      { label: 'Azimuth', value: `${Math.round(90 + az * 45)}°` },
      { label: 'Tilt', value: `${Math.round(28 + Math.abs(az) * 14)}°` },
      { label: 'Vout', value: `${volts} V` },
      { label: 'Gain', value: '+32%' },
    ];
  };
}

/* ==================== 6. AI VISION CAMERA STATION ==================== */
function buildCamera(ctx) {
  const base = new THREE.Mesh(createRoundedPlateGeo(1.9, 1.6, 0.22, 0.18, 0.02), mat(0xf4f4f0, { roughness: 0.24, clearcoat: 0.45 }));
  base.position.y = 0.11;
  registerPart(ctx, 'base', 'Weighted Stand Base', 'Smooth pedestal anchoring vision turret & USB power', base, [0, -0.35, 0], [0, 0.4, 0.9]);

  const gimbal = new THREE.Group();
  const gPost = new THREE.Mesh(createRoundedPlateGeo(0.42, 0.42, 0.95, 0.06, 0.015), mat(0x1d4ed8, { roughness: 0.32 }));
  gPost.position.y = 0.68;
  gimbal.add(gPost);
  registerPart(ctx, 'gimbal', '2-Axis Pan-Tilt Gimbal', 'Keeps detected AI targets centered in frame', gimbal, [0, 0.35, 0], [0.45, 0.9, 0]);

  const head = new THREE.Group();
  head.position.set(0, 1.45, 0);
  const pcb = new THREE.Mesh(createRoundedPlateGeo(1.25, 0.26, 0.92, 0.1, 0.015), mat(0x0f766e, { roughness: 0.3, clearcoat: 0.35 }));
  const lensBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.38, 32), mat(0x18181b, { metalness: 0.6, roughness: 0.25 }));
  lensBarrel.rotation.x = Math.PI / 2;
  lensBarrel.position.set(0, 0.05, 0.28);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 28), mat(0x1d5fd6, { metalness: 0.9, roughness: 0.05, emissive: 0x1d5fd6, emissiveIntensity: 0.4 }));
  glass.rotation.x = Math.PI / 2;
  glass.position.set(0, 0.05, 0.47);
  head.add(pcb, lensBarrel, glass);
  registerPart(ctx, 'sbc', 'ESP32-CAM / Raspberry Pi', 'Runs quantized MobileNet / OpenCV object inference', head, [0, 1.05, 0], [0, 2.25, 0]);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.045, 16, 36), mat(0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 1.2 }));
  ring.position.set(0, 0.05, 0.28);
  head.add(ring);
  registerPart(ctx, 'ring', 'WS2812 RGB Ring Light', 'Uniform illumination boosts classification accuracy', new THREE.Group(), [0, 1.2, 0.7], [0.6, 1.9, 0.4]);

  const oled = createOLED('AI');
  oled.position.set(0, 0.45, 0.65);
  oled.rotation.x = -0.3;
  registerPart(ctx, 'oled', '0.96" I2C OLED Screen', 'Displays predicted class label, confidence % & FPS', oled, [0.5, 0.4, 0.85], [0, 0.85, 0.7]);

  const target = new THREE.Mesh(createRoundedPlateGeo(0.55, 0.55, 0.55, 0.08, 0.02), mat(0xd94826, { roughness: 0.35, clearcoat: 0.3 }));
  target.position.set(1.2, 1.35, 2.6);
  ctx.envGroup.add(target);

  addWire(ctx, 'cam-1', [0, 1.0, 0.1], [0, 0.48, 0.58], '#2563eb', 0.35);
  addWire(ctx, 'cam-2', [-0.45, 1.0, 0], [-0.18, 0.55, 0], '#ea580c', 0.35);
  addWire(ctx, 'cam-3', [0.5, 0.22, 0], [0.45, 1.35, 0.15], '#dc2626', 0.45);

  ctx.updateSim = (t) => {
    const tx = Math.sin(t * 0.9) * 1.45;
    const ty = 1.25 + Math.cos(t * 1.3) * 0.32;
    target.position.set(tx, ty, 2.6);
    target.rotation.y = t * 0.8;
    head.rotation.y = Math.atan2(tx, 2.6) * 0.8;
    head.rotation.x = -(ty - 1.45) * 0.3;
    const conf = (89 + Math.sin(t * 2.1) * 7).toFixed(1);
    return [
      { label: 'Class', value: 'LAB_BLOCK' },
      { label: 'Conf.', value: `${conf}%` },
      { label: 'Pan', value: `${Math.round((head.rotation.y * 180) / Math.PI)}°` },
      { label: 'FPS', value: '24.5' },
    ];
  };
}

/* ==================== 7. SMART PLANT WATERING ==================== */
function buildPlant(ctx) {
  const potGroup = new THREE.Group();
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.65, 0.92, 28), mat(0xb56543, { roughness: 0.68 }));
  pot.position.set(-0.75, 0.46, 0);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.06, 12, 32), mat(0xb56543, { roughness: 0.68 }));
  rim.rotation.x = Math.PI / 2; rim.position.set(-0.75, 0.9, 0);
  const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.1, 24), mat(0x452b1a, { roughness: 0.95 }));
  soil.position.set(-0.75, 0.86, 0);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 1.15, 12), mat(0x16a34a, { roughness: 0.5 }));
  stem.position.set(-0.75, 1.45, 0);
  const leafGeo = new THREE.SphereGeometry(0.34, 16, 12);
  leafGeo.scale(1.4, 0.25, 0.75);
  const leafMat = mat(0x15803d, { roughness: 0.42, clearcoat: 0.15 });
  const l1 = new THREE.Mesh(leafGeo, leafMat); l1.position.set(-0.4, 1.65, 0.12); l1.rotation.z = 0.4;
  const l2 = new THREE.Mesh(leafGeo, leafMat); l2.position.set(-1.1, 1.75, -0.08); l2.rotation.z = -0.35;
  const l3 = new THREE.Mesh(leafGeo, leafMat); l3.position.set(-0.72, 2.02, 0.2); l3.rotation.x = 0.3;
  potGroup.add(pot, rim, soil, stem, l1, l2, l3);
  registerPart(ctx, 'pot', 'Planter Bed & Plant', 'Soil container receiving automated micro-irrigation', potGroup, [-0.6, 0, 0], [-0.75, 2.35, 0]);

  const moisture = new THREE.Mesh(createRoundedPlateGeo(0.16, 0.05, 0.78, 0.03, 0.005), mat(0x18181b, { roughness: 0.4 }));
  moisture.position.set(-0.22, 1.08, 0.38);
  registerPart(ctx, 'moisture', 'Capacitive Soil Probe', 'Corrosion-proof analog moisture sensor', moisture, [0, 0.9, 0.45], [-0.22, 1.65, 0.38]);

  const tankGroup = new THREE.Group();
  const tank = new THREE.Mesh(createRoundedPlateGeo(1.1, 1.15, 1.15, 0.12, 0.015), mat(0xe2f1fb, { transparent: true, opacity: 0.36, roughness: 0.1, clearcoat: 0.8 }));
  tank.position.set(1.25, 0.575, 0);
  const water = new THREE.Mesh(createRoundedPlateGeo(0.96, 1.0, 0.72, 0.08, 0.01), mat(0x0ea5e9, { transparent: true, opacity: 0.74, roughness: 0.12 }));
  water.position.set(1.25, 0.38, 0);
  const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.28, 20), mat(0xf4f4f5, { roughness: 0.32 }));
  pump.position.set(1.25, 0.18, 0);
  tankGroup.add(tank, water, pump);
  registerPart(ctx, 'pump', 'Water Tank & 5V Submersible Pump', 'Delivers timed irrigation pulse via silicone hose', tankGroup, [0.9, 0, 0], [1.25, 1.35, 0]);

  const controller = createArduinoUno();
  controller.position.set(0.2, 0.18, 1.3);
  registerPart(ctx, 'controller', 'Arduino Uno / ESP32', 'Monitors moisture hysteresis & schedules watering', controller, [0, 0.55, 0.9], [0.2, 0.55, 1.3]);

  const relay = new THREE.Mesh(createRoundedPlateGeo(0.55, 0.45, 0.25, 0.05, 0.01), mat(0x2563eb, { roughness: 0.32 }));
  relay.position.set(1.18, 0.18, 1.2);
  registerPart(ctx, 'relay', '5V Relay Module', 'Isolates high-current motor pump from microcontroller', relay, [0.65, 0.55, 0.85], [1.18, 0.55, 1.2]);

  const dht = new THREE.Mesh(createRoundedPlateGeo(0.32, 0.2, 0.45, 0.04, 0.008), mat(0xffffff, { roughness: 0.35 }));
  dht.position.set(-1.35, 1.25, 0.52);
  registerPart(ctx, 'dht', 'DHT22 Temp/Humidity', 'Measures ambient greenhouse microclimate', dht, [-0.8, 0.7, 0.6], [-1.35, 1.68, 0.52]);

  const hoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.25, 0.35, 0),
    new THREE.Vector3(1.15, 1.65, 0),
    new THREE.Vector3(0.2, 1.85, 0),
    new THREE.Vector3(-0.35, 1.35, 0),
  ]);
  const hose = new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 32, 0.055, 12, false), mat(0x38bdf8, { transparent: true, opacity: 0.62, roughness: 0.18 }));
  ctx.envGroup.add(hose);
  const droplet = new THREE.Mesh(new THREE.SphereGeometry(0.08, 14, 14), mat(0x0284c7, { emissive: 0x38bdf8, emissiveIntensity: 0.7 }));
  ctx.envGroup.add(droplet);

  addWire(ctx, 'pl-1', [-0.22, 1.4, 0.38], [0.25, 0.26, 1.05], '#16a34a', 0.45);
  addWire(ctx, 'pl-2', [0.45, 0.26, 1.05], [1.18, 0.26, 1.2], '#2563eb', 0.32);
  addWire(ctx, 'pl-3', [1.18, 0.26, 1.15], [1.25, 0.35, 0.15], '#dc2626', 0.5);

  ctx.updateSim = (t) => {
    const watering = Math.sin(t * 0.9) > 0.15;
    droplet.visible = watering;
    if (watering) droplet.position.copy(hoseCurve.getPoint((t * 1.4) % 1));
    const moist = Math.round(watering ? 42 + ((t * 12) % 28) : 64 - ((t * 4) % 20));
    return [
      { label: 'Moisture', value: `${moist}%` },
      { label: 'Temp', value: '25.8 °C' },
      { label: 'Pump', value: watering ? 'ACTIVE' : 'STANDBY' },
      { label: 'Tank', value: '74%' },
    ];
  };
}

/* ==================== 8. QUADCOPTER DRONE ==================== */
function buildDrone(ctx) {
  const frame = new THREE.Group();
  frame.position.y = 1.6;
  const hub = new THREE.Mesh(createRoundedPlateGeo(0.95, 0.95, 0.22, 0.16, 0.02), mat(0x1f2937, { roughness: 0.35, metalness: 0.38, clearcoat: 0.3 }));
  frame.add(hub);
  const armAngles = [Math.PI / 4, -Math.PI / 4, (3 * Math.PI) / 4, -(3 * Math.PI) / 4];
  const props = [];
  armAngles.forEach((ang, i) => {
    const arm = new THREE.Mesh(createRoundedPlateGeo(2.85, 0.16, 0.08, 0.04, 0.01), mat(0x272a30, { roughness: 0.32, metalness: 0.45 }));
    arm.rotation.y = ang;
    if (i < 2) frame.add(arm);
    const mx = Math.cos(ang) * 1.38;
    const mz = Math.sin(ang) * 1.38;
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.26, 24), mat(i < 2 ? 0xd94826 : 0x1d5fd6, { metalness: 0.72, roughness: 0.22 }));
    motor.position.set(mx, 0.16, mz);
    frame.add(motor);
    const propG = new THREE.Group();
    propG.position.set(mx, 0.32, mz);
    const blade = new THREE.Mesh(createRoundedPlateGeo(1.18, 0.13, 0.02, 0.04, 0.005), mat(0x18181b, { transparent: true, opacity: 0.85 }));
    propG.add(blade);
    frame.add(propG);
    props.push(propG);
    const guard = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.025, 12, 32), mat(0x64748b, { roughness: 0.35, metalness: 0.3 }));
    guard.rotation.x = Math.PI / 2;
    guard.position.set(mx, 0.26, mz);
    frame.add(guard);
  });
  registerPart(ctx, 'frame', '220mm X-Frame & Guards', 'Rigid lightweight composite quadcopter frame', frame, [0, 0, 0], [0, 2.3, 0]);

  const controller = new THREE.Mesh(createRoundedPlateGeo(0.65, 0.65, 0.12, 0.08, 0.015), mat(0x006f74, { roughness: 0.32 }));
  controller.position.set(0, 1.76, 0);
  registerPart(ctx, 'controller', 'ESP32 / F4 Flight Controller', 'Runs 400Hz IMU PID stabilization & X-mix', controller, [0, 1.05, 0], [0, 2.08, 0]);

  const battery = new THREE.Mesh(createRoundedPlateGeo(0.75, 0.46, 0.26, 0.06, 0.015), mat(0xfacc15, { roughness: 0.35 }));
  battery.position.set(0, 1.36, 0);
  registerPart(ctx, 'battery', '3S LiPo Battery 11.1V', 'High-discharge power pack strapped below deck', battery, [0, -0.75, 0], [0, 1.05, 0]);

  registerPart(ctx, 'motors', 'Brushless Motors (×4 CW/CCW)', 'Counter-rotating thrust cancels yaw torque', new THREE.Group(), [0, 0.45, 0], [1.38, 2.05, 1.38]);

  const altSensor = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.1, 18), mat(0x06b6d4, { emissive: 0x06b6d4, emissiveIntensity: 0.8 }));
  altSensor.position.set(0, 1.2, 0);
  const altBeam = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.2, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.15, side: THREE.DoubleSide, depthWrite: false }));
  altBeam.position.set(0, 0.6, 0);
  ctx.envGroup.add(altBeam);
  registerPart(ctx, 'sensor', 'Downward ToF Altitude Sensor', 'Maintains steady indoor hover height', altSensor, [0, -1.05, 0], [0, 0.8, 0.5]);

  addWire(ctx, 'dr-1', [0, 1.36, 0], [0.95, 1.65, 0.95], '#dc2626', 0.25);
  addWire(ctx, 'dr-2', [0, 1.76, 0], [-0.95, 1.68, 0.95], '#ca8a04', 0.3);
  addWire(ctx, 'dr-3', [0, 1.22, 0], [0, 1.74, 0.3], '#2563eb', 0.18);

  ctx.updateSim = (t, dt) => {
    props.forEach((p, idx) => { p.rotation.y += dt * (idx % 2 === 0 ? 32 : -32); });
    const hoverY = Math.sin(t * 2.1) * 0.22;
    frame.position.y = 1.6 + hoverY;
    controller.position.y = 1.76 + hoverY;
    battery.position.y = 1.36 + hoverY;
    altSensor.position.y = 1.2 + hoverY;
    frame.rotation.z = Math.sin(t * 1.1) * 0.06;
    frame.rotation.x = Math.cos(t * 0.9) * 0.05;
    return [
      { label: 'Altitude', value: `${(1.2 + hoverY).toFixed(2)} m` },
      { label: 'Roll/Pitch', value: `${(frame.rotation.z * 57).toFixed(1)}°` },
      { label: 'RPM', value: '6,820' },
      { label: 'Mode', value: 'HOVER PID' },
    ];
  };
}

/* ==================== 9. SMART TRAFFIC AI ==================== */
function buildTraffic(ctx) {
  const road = new THREE.Group();
  const base = new THREE.Mesh(createRoundedPlateGeo(3.6, 3.6, 0.14, 0.22, 0.02), mat(0x3f444c, { roughness: 0.78 }));
  base.position.y = 0.07;
  road.add(base);
  const stripeMat = mat(0xf4f4f0, { roughness: 0.45 });
  for (let i = -3; i <= 3; i++) {
    const s1 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.28), stripeMat);
    s1.position.set(0, 0.15, i * 0.48);
    const s2 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 0.06), stripeMat);
    s2.position.set(i * 0.48, 0.15, 0);
    road.add(s1, s2);
  }
  registerPart(ctx, 'road', 'Intersection Baseplate', 'Perpendicular 2-lane classroom smart city model', road, [0, -0.35, 0], [0, 0.3, 1.75]);

  const lights = new THREE.Group();
  const bulbs = { A: [], B: [] };
  const makePole = (x, z, rotY, key) => {
    const p = new THREE.Group();
    p.position.set(x, 0.14, z);
    p.rotation.y = rotY;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.75, 16), mat(0x272a30, { metalness: 0.65 }));
    shaft.position.y = 0.875;
    const box = new THREE.Mesh(createRoundedPlateGeo(0.32, 0.24, 0.78, 0.05, 0.01), mat(0x18181b));
    box.position.y = 1.65;
    p.add(shaft, box);
    [0xef4444, 0xf59e0b, 0x22c55e].forEach((hex, idx) => {
      const m = mat(hex, { emissive: hex, emissiveIntensity: 0.15 });
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.085, 18, 18), m);
      b.position.set(0, 1.9 - idx * 0.25, 0.12);
      p.add(b);
      bulbs[key].push(m);
    });
    lights.add(p);
  };
  makePole(-0.9, -0.9, Math.PI / 4, 'A');
  makePole(0.9, 0.9, -3 * Math.PI / 4, 'B');
  registerPart(ctx, 'lights', 'Adaptive Traffic Signal Heads', 'Red/Yellow/Green LEDs timed dynamically by density', lights, [0, 0.9, 0], [-0.9, 2.35, -0.9]);

  const controller = createArduinoUno();
  controller.position.set(-1.35, 0.22, 1.15);
  controller.scale.setScalar(0.75);
  registerPart(ctx, 'controller', 'Arduino Uno R3', 'Computes lane queue ratios & phase timers', controller, [-0.85, 0.55, 0.7], [-1.35, 0.65, 1.15]);

  const sensors = new THREE.Group();
  const s1 = new THREE.Mesh(createRoundedPlateGeo(0.28, 0.22, 0.22, 0.04, 0.008), mat(0x0f766e));
  s1.position.set(-0.45, 0.28, -1.45);
  const s2 = s1.clone();
  s2.position.set(1.45, 0.28, 0.45);
  sensors.add(s1, s2);
  registerPart(ctx, 'sensors', 'IR Vehicle Detectors (×2)', 'Counts cars waiting along approach lanes', sensors, [0.55, 0.65, -0.5], [1.45, 0.65, 0.45]);

  const oled = createOLED('TRF');
  oled.position.set(1.25, 0.48, -1.2);
  registerPart(ctx, 'display', 'Countdown OLED & Buzzer', 'Displays safe crossing seconds & audio chime', oled, [0.75, 0.65, -0.75], [1.25, 0.9, -1.2]);

  const carA = new THREE.Mesh(createRoundedPlateGeo(0.32, 0.58, 0.2, 0.06, 0.015), mat(0xd94826, { roughness: 0.3, clearcoat: 0.4 }));
  const carB = new THREE.Mesh(createRoundedPlateGeo(0.58, 0.32, 0.2, 0.06, 0.015), mat(0x1d5fd6, { roughness: 0.3, clearcoat: 0.4 }));
  carA.position.set(-0.28, 0.24, -1.1);
  carB.position.set(1.1, 0.24, 0.28);
  ctx.envGroup.add(carA, carB);

  addWire(ctx, 'tr-1', [-1.2, 0.22, 1.1], [-0.9, 1.5, -0.9], '#dc2626', 0.6);
  addWire(ctx, 'tr-2', [-1.1, 0.22, 1.1], [0.9, 1.5, 0.9], '#d97706', 0.55);
  addWire(ctx, 'tr-3', [1.45, 0.28, 0.45], [-1.1, 0.22, 1.1], '#0d9488', 0.45);

  ctx.updateSim = (t) => {
    const cycle = t % 8;
    const aGreen = cycle < 3.5;
    const aYel = cycle >= 3.5 && cycle < 4.2;
    const bGreen = cycle >= 4.2 && cycle < 7.3;
    const bYel = cycle >= 7.3;
    bulbs.A[0].emissiveIntensity = aGreen || aYel ? 0.1 : 1.8;
    bulbs.A[1].emissiveIntensity = aYel ? 1.8 : 0.1;
    bulbs.A[2].emissiveIntensity = aGreen ? 1.8 : 0.1;
    bulbs.B[0].emissiveIntensity = bGreen || bYel ? 0.1 : 1.8;
    bulbs.B[1].emissiveIntensity = bYel ? 1.8 : 0.1;
    bulbs.B[2].emissiveIntensity = bGreen ? 1.8 : 0.1;
    if (aGreen) carA.position.z = ((carA.position.z + 0.03 + 1.8) % 3.6) - 1.8;
    if (bGreen) carB.position.x = ((carB.position.x - 0.03 + 1.8) % 3.6) - 1.8;
    return [
      { label: 'Lane A', value: aGreen ? 'GREEN' : aYel ? 'AMBER' : 'RED' },
      { label: 'Lane B', value: bGreen ? 'GREEN' : bYel ? 'AMBER' : 'RED' },
      { label: 'Mode', value: 'AI ADAPTIVE' },
      { label: 'Wait Cut', value: '-34%' },
    ];
  };
}

/* ==================== 10. WIND TURBINE STEM ==================== */
function buildWind(ctx) {
  const tower = new THREE.Group();
  const base = new THREE.Mesh(createRoundedPlateGeo(1.8, 1.5, 0.18, 0.18, 0.02), mat(0xf4f4f0, { roughness: 0.28, clearcoat: 0.4 }));
  base.position.y = 0.09;
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.22, 2.75, 26), mat(0xffffff, { roughness: 0.28, clearcoat: 0.35 }));
  mast.position.y = 1.48;
  tower.add(base, mast);
  registerPart(ctx, 'tower', 'Tapered Mast & Lab Base', 'Vibration-damped horizontal-axis turbine stand', tower, [0, -0.35, 0], [0, 0.4, 0.9]);

  const nacelle = new THREE.Mesh(createRoundedPlateGeo(0.45, 0.95, 0.42, 0.12, 0.02), mat(0x0f766e, { roughness: 0.3, clearcoat: 0.35 }));
  nacelle.position.set(0, 2.86, 0);
  registerPart(ctx, 'nacelle', 'Generator Nacelle', 'Converts shaft rotation to DC voltage via Faraday’s law', nacelle, [0, 0.85, -0.4], [0, 3.3, -0.2]);

  const rotor = new THREE.Group();
  rotor.position.set(0, 2.86, 0.56);
  const hub = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.36, 22), mat(0xd94826, { roughness: 0.32 }));
  hub.rotation.x = Math.PI / 2;
  rotor.add(hub);
  for (let i = 0; i < 3; i++) {
    const holder = new THREE.Group();
    holder.rotation.z = (i * Math.PI * 2) / 3;
    const blade = new THREE.Mesh(createRoundedPlateGeo(0.2, 0.045, 1.55, 0.05, 0.008), mat(0xffffff, { roughness: 0.22, clearcoat: 0.4 }));
    blade.position.y = 0.82;
    blade.rotation.y = 0.22;
    holder.add(blade);
    rotor.add(holder);
  }
  registerPart(ctx, 'blades', '3-Blade Aerodynamic Rotor', 'Adjustable pitch airfoil blades capture wind kinetic energy', rotor, [0, 0.85, 0.95], [1.1, 3.45, 0.65]);

  const load = new THREE.Group();
  const bb = new THREE.Mesh(createRoundedPlateGeo(1.1, 0.65, 0.14, 0.06, 0.01), mat(0xf5f5f0, { roughness: 0.4 }));
  bb.position.set(1.25, 0.14, 0.35);
  const loadLeds = [];
  for (let i = 0; i < 4; i++) {
    const m = mat(0x22c55e, { emissive: 0x22c55e, emissiveIntensity: 0.9 });
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 14), m);
    l.position.set(0.95 + i * 0.2, 0.28, 0.35);
    load.add(l);
    loadLeds.push(m);
  }
  load.add(bb);
  registerPart(ctx, 'load', 'Load Circuit & LED Array', '1N4007 protection diode + visual output bar', load, [0.85, 0.45, 0.5], [1.25, 0.55, 0.35]);

  const meter = createArduinoUno();
  meter.scale.setScalar(0.75);
  meter.position.set(-1.15, 0.18, 0.4);
  registerPart(ctx, 'meter', 'Arduino Voltage Logger', 'Plots wind speed vs. generated milliwatts', meter, [-0.85, 0.45, 0.4], [-1.15, 0.55, 0.4]);

  addWire(ctx, 'wt-1', [0, 2.68, 0], [1.25, 0.22, 0.35], '#dc2626', 0.45);
  addWire(ctx, 'wt-2', [0.85, 0.22, 0.35], [-0.9, 0.22, 0.4], '#0d9488', 0.38);

  ctx.updateSim = (t, dt) => {
    const windSpeed = 4.6 + Math.sin(t * 0.7) * 1.9;
    rotor.rotation.z -= dt * windSpeed * 1.35;
    const v = (windSpeed * 0.85).toFixed(2);
    const mw = Math.round(((Number(v) * Number(v)) / 100) * 1000);
    loadLeds.forEach((m, i) => {
      m.emissiveIntensity = windSpeed > 3.0 + i * 0.9 ? 1.8 : 0.12;
    });
    return [
      { label: 'Wind', value: `${windSpeed.toFixed(1)} m/s` },
      { label: 'Voltage', value: `${v} V` },
      { label: 'Power', value: `${mw} mW` },
      { label: 'Blade Pitch', value: '15°' },
    ];
  };
}

/* ==================== MECHANICS CAD HELPERS ==================== */
function createSpurGearGeo(pitchR = 0.55, toothDepth = 0.11, teeth = 14, thickness = 0.14, boreR = 0.11) {
  const shape = new THREE.Shape();
  const rOuter = pitchR + toothDepth * 0.55;
  const rInner = pitchR - toothDepth * 0.55;
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.32;
    const a3 = a0 + step * 0.58;
    const a4 = a0 + step * 0.72;
    const p = (ang, r) => [Math.cos(ang) * r, Math.sin(ang) * r];
    if (i === 0) shape.moveTo(...p(a0, rInner));
    else shape.lineTo(...p(a0, rInner));
    shape.lineTo(...p(a1, rInner));
    shape.lineTo(...p(a2, rOuter));
    shape.lineTo(...p(a3, rOuter));
    shape.lineTo(...p(a4, rInner));
  }
  shape.closePath();

  if (boreR > 0.02) {
    const hole = new THREE.Path();
    hole.absarc(0, 0, boreR, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 3,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

function createPulleySheave(r = 0.34, colorHex = 0x2563eb) {
  const g = new THREE.Group();
  const flangeMat = mat(colorHex, { roughness: 0.28, clearcoat: 0.35 });
  const rimL = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.035, 28), flangeMat);
  rimL.rotation.x = Math.PI / 2;
  rimL.position.z = -0.055;
  const rimR = rimL.clone();
  rimR.position.z = 0.055;
  const core = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.72, r * 0.72, 0.08, 24), mat(0x1f2937, { roughness: 0.45 }));
  core.rotation.x = Math.PI / 2;
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.18, 16), mat(0xd1d5db, { metalness: 0.85, roughness: 0.22 }));
  pin.rotation.x = Math.PI / 2;
  g.add(rimL, rimR, core, pin);
  return g;
}

function createLabWeight(size = 0.34, colorHex = 0x334155) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(size * 0.42, size * 0.52, size * 1.15, 24),
    mat(colorHex, { roughness: 0.35, metalness: 0.55, clearcoat: 0.2 })
  );
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(size * 0.16, 0.025, 10, 20),
    mat(0xd1d5db, { metalness: 0.85, roughness: 0.22 })
  );
  ring.position.y = size * 0.68;
  g.add(body, ring);
  return g;
}

/* ==================== 11. LEVEL 1: SEESAW (LEVER & FULCRUM) ==================== */
function buildSeesaw(ctx) {
  // Base & Central A-Frame Fulcrum Stand
  const fulcrum = new THREE.Group();
  const blueMat = mat(0x2563eb, { roughness: 0.28, clearcoat: 0.35 });
  const baseL = new THREE.Mesh(createRoundedPlateGeo(0.45, 1.55, 0.16, 0.08, 0.02), blueMat);
  baseL.position.set(-0.32, 0.08, 0);
  const baseR = baseL.clone();
  baseR.position.set(0.32, 0.08, 0);
  const crossBase = new THREE.Mesh(createRoundedPlateGeo(0.95, 0.42, 0.14, 0.06, 0.015), blueMat);
  crossBase.position.set(0, 0.08, 0);

  // Two upright fulcrum cheek plates + Balance LED Indicator
  const wallGeo = createRoundedPlateGeo(0.55, 0.1, 1.08, 0.12, 0.018);
  const wallF = new THREE.Mesh(wallGeo, blueMat);
  wallF.position.set(0, 0.62, 0.22);
  const wallB = new THREE.Mesh(wallGeo, blueMat);
  wallB.position.set(0, 0.62, -0.22);
  const balLedMat = mat(0x22c55e, { emissive: 0x22c55e, emissiveIntensity: 0.15, roughness: 0.2 });
  const balLed = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), balLedMat);
  balLed.position.set(0, 1.24, 0.22);
  fulcrum.add(baseL, baseR, crossBase, wallF, wallB, balLed);
  registerPart(ctx, 'fulcrum', 'A-Frame Fulcrum Stand + Balance LED', 'Sturdy center turning point with LED that glows green at 0° balance', fulcrum, [0, -0.35, 0], [0, 0.45, 0.55]);

  // Tilting Red Lever Beam + Side Seats
  const leverPivot = new THREE.Group();
  leverPivot.position.set(0, 1.02, 0);

  const redMat = mat(0xe11d48, { roughness: 0.28, clearcoat: 0.4 });
  const beamBar = new THREE.Mesh(createRoundedPlateGeo(4.2, 0.26, 0.22, 0.08, 0.02), redMat);
  leverPivot.add(beamBar);

  // Decorative modular girder peg holes along beam
  const holeMat = mat(0x1f2937, { roughness: 0.55 });
  for (let i = -7; i <= 7; i++) {
    if (i === 0) continue;
    const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.28, 12), holeMat);
    peg.rotation.x = Math.PI / 2;
    peg.position.set(i * 0.24, 0, 0);
    leverPivot.add(peg);
  }

  // Left & Right Seat Trays
  const seatGeo = createRoundedPlateGeo(0.74, 0.56, 0.12, 0.1, 0.018);
  const seatL = new THREE.Mesh(seatGeo, mat(0xf59e0b, { roughness: 0.3, clearcoat: 0.35 }));
  seatL.position.set(-1.78, 0.15, 0);
  const seatR = new THREE.Mesh(seatGeo, mat(0x0d9488, { roughness: 0.3, clearcoat: 0.35 }));
  seatR.position.set(1.78, 0.15, 0);
  leverPivot.add(seatL, seatR);
  registerPart(ctx, 'beam', 'Modular Red Lever Beam & Seats', 'Class-1 lever arm resting on the center fulcrum axle', leverPivot, [0, 0.75, 0], [-1.3, 1.48, 0.25]);

  // Short Pivot Axle + Locking Collars
  const axle = new THREE.Group();
  axle.position.set(0, 1.02, 0);
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.68, 20), mat(0xd8dee6, { metalness: 0.88, roughness: 0.18 }));
  pin.rotation.x = Math.PI / 2;
  const collarF = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 18), mat(0x0f766e, { roughness: 0.3 }));
  collarF.rotation.x = Math.PI / 2;
  collarF.position.z = 0.31;
  const collarB = collarF.clone();
  collarB.position.z = -0.31;
  axle.add(pin, collarF, collarB);
  registerPart(ctx, 'axle', 'Short Pivot Axle + Collars', 'Low-friction turning pin holding the lever inside the fulcrum', axle, [0, 0.2, 0.85], [0, 1.32, 0.35]);

  // Test Weights on the Seats (attached smoothly in world space synced to leverPivot!)
  const weightsGroup = new THREE.Group();
  const wL = createLabWeight(0.36, 0x334155);
  wL.position.set(-1.78, 0.42, 0);
  const wR1 = createLabWeight(0.3, 0x0f766e);
  wR1.position.set(1.66, 0.38, 0);
  const wR2 = createLabWeight(0.3, 0x0f766e);
  wR2.position.set(1.94, 0.38, 0);
  weightsGroup.add(wL, wR1, wR2);
  leverPivot.add(weightsGroup);
  registerPart(ctx, 'weights', 'Snap-On Seat Weights', '0.5 kg and 1.0 kg test blocks to observe balance vs tilting', new THREE.Group(), [0, 1.0, 0], [1.78, 1.65, 0]);

  addWire(ctx, 'ss-1', [0, 0.62, 0.22], [0, 1.02, 0.31], '#2563eb', 0.25);
  addWire(ctx, 'ss-2', [0, 1.02, 0], [-1.78, 1.15, 0], '#dc2626', 0.3);
  addWire(ctx, 'ss-3', [1.78, 1.18, 0], [0, 1.02, 0], '#d97706', 0.35);

  ctx.updateSim = (t) => {
    const tilt = Math.sin(t * 1.35) * 0.24; // ~±14° rocking motion
    leverPivot.rotation.z = tilt;
    const deg = Math.round((tilt * 180) / Math.PI);
    const isBalanced = Math.abs(deg) <= 2;
    balLedMat.emissiveIntensity = isBalanced ? 2.4 : 0.12;
    return [
      { label: 'Tilt Angle', value: `${deg > 0 ? '+' : ''}${deg}°` },
      { label: 'Left Seat', value: '1.0 kg' },
      { label: 'Right Seat', value: '1.0 kg' },
      { label: 'Balance LED', value: isBalanced ? 'GREEN ON!' : 'TILTING' },
    ];
  };
}

/* ==================== 12. LEVEL 1: TOW TRUCK (PULLEY CRANE) ==================== */
function buildTowTruck(ctx) {
  const chassis = new THREE.Group();
  const bed = new THREE.Mesh(createRoundedPlateGeo(1.75, 2.95, 0.24, 0.16, 0.02), mat(0x2563eb, { roughness: 0.32, clearcoat: 0.3 }));
  bed.position.set(0, 0.45, 0);
  const cab = new THREE.Mesh(createRoundedPlateGeo(1.52, 0.95, 0.88, 0.18, 0.03), mat(0xd94826, { roughness: 0.26, clearcoat: 0.45 }));
  cab.position.set(0, 0.98, 0.88);
  const glass = new THREE.Mesh(createRoundedPlateGeo(1.32, 0.12, 0.42, 0.05, 0.01), mat(0xbae6fd, { roughness: 0.1, metalness: 0.25, clearcoat: 0.8 }));
  glass.position.set(0, 1.12, 1.34);
  chassis.add(bed, cab, glass);
  registerPart(ctx, 'chassis', 'Tow Truck Chassis & Cab', 'Sturdy rolling base frame carrying the rear crane winch', chassis, [0, -0.35, 0], [0, 1.55, 0.9]);

  // 4 Rubber Wheels + Axles
  const wheelsGroup = new THREE.Group();
  const wheelMeshes = [];
  const tireMat = mat(0x1e2229, { roughness: 0.65 });
  const rimMat = mat(0xf59e0b, { roughness: 0.28, metalness: 0.35 });
  [[-0.95, 0.85], [0.95, 0.85], [-0.95, -0.85], [0.95, -0.85]].forEach(([x, z]) => {
    const wg = new THREE.Group();
    wg.position.set(x, 0.42, z);
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.24, 28), tireMat);
    tire.rotation.z = Math.PI / 2;
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.26, 20), rimMat);
    rim.rotation.z = Math.PI / 2;
    wg.add(tire, rim);
    wheelsGroup.add(wg);
    wheelMeshes.push(wg);
  });
  registerPart(ctx, 'wheels', '4× Rubber Wheels & Axles', 'Low-friction rolling axles carry lifted cargo smoothly', wheelsGroup, [0, -0.3, 0], [1.1, 0.5, 0.85]);

  // Angled Boom Arm + Winch Drum
  const boom = new THREE.Group();
  const mast = new THREE.Mesh(createRoundedPlateGeo(0.26, 0.26, 0.9, 0.05, 0.015), mat(0xf59e0b, { roughness: 0.3, clearcoat: 0.35 }));
  mast.position.set(0, 1.0, -0.45);
  const arm = new THREE.Mesh(createRoundedPlateGeo(0.22, 1.9, 0.22, 0.06, 0.015), mat(0xf59e0b, { roughness: 0.3, clearcoat: 0.35 }));
  arm.position.set(0, 1.56, -1.05);
  arm.rotation.x = -0.58;
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.54, 22), mat(0x0f766e, { roughness: 0.35 }));
  drum.rotation.z = Math.PI / 2;
  drum.position.set(0, 0.78, -0.42);
  boom.add(mast, arm, drum);
  registerPart(ctx, 'boom', 'Angled Crane Boom & Winch', 'Locks at an angle above the truck bed to hoist cargo clear of the wheels', boom, [0, 0.75, -0.4], [0, 1.75, -0.9]);

  // Top Grooved Pulley Sheave + Moving Cargo Crate
  const pulley = createPulleySheave(0.26, 0x0f766e);
  pulley.rotation.y = Math.PI / 2;
  pulley.position.set(0, 2.08, -1.82);
  registerPart(ctx, 'pulley', 'Grooved Top Pulley Sheave', 'Redirects winding rope tension smoothly downward to lift loads', pulley, [0, 0.9, -0.7], [0, 2.48, -1.82]);

  // Rope & Cargo Crate in envGroup animated cleanly
  const cableMat = mat(0xfef3c7, { roughness: 0.5 });
  const ropeBack = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.9, 10), cableMat);
  ropeBack.position.set(0, 1.44, -1.12);
  ropeBack.rotation.x = 0.82;
  const ropeDrop = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.0, 10), cableMat);
  const cargo = new THREE.Mesh(createRoundedPlateGeo(0.55, 0.55, 0.55, 0.07, 0.02), mat(0x16a34a, { roughness: 0.35, clearcoat: 0.25 }));
  ctx.envGroup.add(ropeBack, ropeDrop, cargo);

  addWire(ctx, 'tt-1', [0, 0.55, -0.45], [0, 1.56, -1.05], '#dc2626', 0.25);
  addWire(ctx, 'tt-2', [0, 0.78, -0.42], [0, 2.08, -1.82], '#d97706', 0.35);
  addWire(ctx, 'tt-3', [0, 0.45, 0.85], [0.95, 0.42, 0.85], '#2563eb', 0.25);

  ctx.updateSim = (t, dt) => {
    wheelMeshes.forEach((w) => { w.rotation.x += dt * 1.4; });
    drum.rotation.x -= dt * 1.8;
    pulley.rotation.z += dt * 2.2;
    const lift = 0.5 + 0.45 * Math.sin(t * 1.3);
    const cargoY = 0.35 + lift * 0.85;
    cargo.position.set(0, cargoY, -1.82);
    const dropLen = Math.max(0.2, 2.08 - (cargoY + 0.27));
    ropeDrop.scale.y = dropLen;
    ropeDrop.position.set(0, 2.08 - dropLen / 2, -1.82);
    return [
      { label: 'Cargo Height', value: `${(cargoY * 14).toFixed(0)} cm` },
      { label: 'Pulley Type', value: 'Fixed 1×' },
      { label: 'Winch RPM', value: '42 RPM' },
      { label: 'Status', value: Math.cos(t * 1.3) > 0 ? 'HOISTING' : 'LOWERING' },
    ];
  };
}

/* ==================== 13. LEVEL 1: RICKSHAW (WHEEL & AXLE) ==================== */
function buildRickshaw(ctx) {
  const frame = new THREE.Group();
  const tealMat = mat(0x0f766e, { roughness: 0.28, clearcoat: 0.4 });
  const floorDeck = new THREE.Mesh(createVChassisGeo(1.75, 2.55, 0.16, 0.52, 0.16), tealMat);
  floorDeck.position.set(0, 0.48, 0);
  const bench = new THREE.Mesh(createRoundedPlateGeo(1.38, 0.65, 0.32, 0.09, 0.02), mat(0xd94826, { roughness: 0.35 }));
  bench.position.set(0, 0.72, -0.58);
  const backRest = new THREE.Mesh(createRoundedPlateGeo(1.38, 0.16, 0.68, 0.06, 0.015), tealMat);
  backRest.position.set(0, 1.05, -0.95);
  frame.add(floorDeck, bench, backRest);
  registerPart(ctx, 'frame', '3-Wheeler Frame & Passenger Bench', 'Balanced triangular chassis supported across 3 smooth wheels', frame, [0, -0.35, 0], [0, 0.75, -0.55]);

  // Wheels (1 front steer + 2 rear drive)
  const wheels = new THREE.Group();
  const wMeshes = [];
  const makeWheel = (x, y, z) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.2, 28), mat(0x1f2937, { roughness: 0.65 }));
    tire.rotation.z = Math.PI / 2;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.22, 20), mat(0xfacc15, { roughness: 0.28, clearcoat: 0.35 }));
    hub.rotation.z = Math.PI / 2;
    g.add(tire, hub);
    wheels.add(g);
    wMeshes.push(g);
  };
  makeWheel(0, 0.4, 1.12);
  makeWheel(-0.98, 0.4, -0.78);
  makeWheel(0.98, 0.4, -0.78);
  registerPart(ctx, 'wheels', '3× Low-Friction Wheels', 'Turns sliding drag into smooth rolling efficiency', wheels, [0, -0.3, 0], [0.98, 0.55, -0.78]);

  // Rear Axle + Front Steering Fork
  const axle = new THREE.Group();
  const rearShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.08, 18), mat(0xd1d5db, { metalness: 0.88, roughness: 0.2 }));
  rearShaft.rotation.z = Math.PI / 2;
  rearShaft.position.set(0, 0.4, -0.78);
  const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.05, 16), mat(0x334155, { metalness: 0.75, roughness: 0.25 }));
  fork.position.set(0, 0.88, 1.05);
  fork.rotation.x = -0.2;
  const handlebar = new THREE.Mesh(createRoundedPlateGeo(0.88, 0.09, 0.09, 0.04, 0.01), mat(0x1e293b, { roughness: 0.4 }));
  handlebar.position.set(0, 1.38, 0.94);
  axle.add(rearShaft, fork, handlebar);
  registerPart(ctx, 'axle', 'Solid Rear Axle & Steer Fork', 'Connects wheels cleanly with minimal friction loss', axle, [0, 0.4, 0.35], [0, 1.45, 0.95]);

  // Bright Yellow Canopy Roof
  const canopy = new THREE.Group();
  const roof = new THREE.Mesh(createRoundedPlateGeo(1.56, 1.9, 0.14, 0.22, 0.03), mat(0xfacc15, { roughness: 0.25, clearcoat: 0.45 }));
  roof.position.set(0, 1.92, -0.25);
  const pillarMat = mat(0x475569, { metalness: 0.75, roughness: 0.28 });
  [[-0.65, -0.96], [0.65, -0.96], [-0.52, 0.55], [0.52, 0.55]].forEach(([x, z]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.32, 12), pillarMat);
    p.position.set(x, 1.25, z);
    canopy.add(p);
  });
  canopy.add(roof);
  registerPart(ctx, 'canopy', 'Curved Sun Canopy & Pillars', 'Classic iconic 3-wheeler frame silhouette', canopy, [0, 0.85, 0], [0, 2.2, -0.25]);

  addWire(ctx, 'rk-1', [0, 0.48, -0.78], [0.98, 0.4, -0.78], '#0d9488', 0.25);
  addWire(ctx, 'rk-2', [0, 1.38, 0.94], [0, 0.4, 1.12], '#d97706', 0.3);
  addWire(ctx, 'rk-3', [-0.65, 1.25, -0.96], [0, 1.92, -0.25], '#dc2626', 0.3);

  ctx.updateSim = (t, dt) => {
    wMeshes.forEach((w) => { w.rotation.x += dt * 3.8; });
    const steer = Math.sin(t * 0.9) * 14;
    return [
      { label: 'Roll Speed', value: '0.85 m/s' },
      { label: 'Friction', value: 'LOW (Roll)' },
      { label: 'Front Steer', value: `${steer.toFixed(0)}°` },
      { label: 'Wheels', value: '3× Active' },
    ];
  };
}

/* ==================== 14. EXPERIMENT LAB: LEVERS ==================== */
function buildLeverLab(ctx) {
  const board = new THREE.Mesh(createRoundedPlateGeo(4.4, 2.1, 0.14, 0.16, 0.02), mat(0xf1efe7, { roughness: 0.55 }));
  board.position.y = 0.07;
  ctx.envGroup.add(board);

  const fulcrum = new THREE.Group();
  const bridge = new THREE.Mesh(createRoundedPlateGeo(0.55, 0.72, 0.98, 0.1, 0.02), mat(0x2563eb, { roughness: 0.3, clearcoat: 0.35 }));
  bridge.position.set(-0.35, 0.58, 0);
  fulcrum.add(bridge);
  registerPart(ctx, 'fulcrum', 'Fulcrum Bridge Stand', 'Center pivot supporting Short (1), Medium (2), and Long (3) pipe levers', fulcrum, [0, -0.3, 0], [-0.35, 1.25, 0]);

  const beamGroup = new THREE.Group();
  beamGroup.position.set(-0.35, 1.05, 0);
  // 3 color segments representing Short (1), Medium (2), Long (3) pipe arms!
  const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.4, 20), mat(0x94a3b8, { metalness: 0.75, roughness: 0.25 }));
  p1.rotation.z = Math.PI / 2;
  p1.position.x = -0.35;
  const p2 = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.95, 20), mat(0xf59e0b, { roughness: 0.3, clearcoat: 0.3 }));
  p2.rotation.z = Math.PI / 2;
  p2.position.x = 0.82;
  const p3 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.95, 20), mat(0xe11d48, { roughness: 0.3, clearcoat: 0.3 }));
  p3.rotation.z = Math.PI / 2;
  p3.position.x = 1.77;
  beamGroup.add(p1, p2, p3);
  registerPart(ctx, 'beam', '3-Length Pipe Lever (1 / 2 / 3 Pipes)', 'Compare Short, Medium & Long effort arms to lift 2 kg with less force', beamGroup, [0, 0.65, 0], [0.8, 1.45, 0]);

  const weights = createLabWeight(0.45, 0x1e293b);
  weights.position.set(-1.32, 0.65, 0);
  registerPart(ctx, 'weights', 'Calibrated Load (0.5 / 1 / 1.5 kg)', 'Hanging lab mass lifted by the lever arm', weights, [-0.5, 0.4, 0], [-1.32, 1.28, 0]);

  const scale = new THREE.Group();
  scale.position.set(2.1, 0.98, 0);
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.72, 20), mat(0xffffff, { transparent: true, opacity: 0.68, roughness: 0.15 }));
  const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.32, 16), mat(0xd94826, { emissive: 0xd94826, emissiveIntensity: 0.25 }));
  gauge.position.y = -0.1;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.028, 10, 20), mat(0x0f766e, { roughness: 0.35 }));
  handle.position.y = 0.46;
  scale.add(tube, gauge, handle);
  registerPart(ctx, 'scale', 'Spring Scale Gauge', 'Shows real-time pull effort needed (kgf)', scale, [0.55, 0.6, 0], [2.1, 1.65, 0]);

  addWire(ctx, 'lv-1', [-1.32, 0.95, 0], [-0.35, 1.05, 0], '#e11d48', 0.22);
  addWire(ctx, 'lv-2', [-0.35, 0.58, 0], [-0.35, 1.05, 0], '#2563eb', 0.2);
  addWire(ctx, 'lv-3', [2.1, 1.05, 0], [-0.35, 1.05, 0], '#d97706', 0.28);

  ctx.updateSim = (t) => {
    const rock = Math.sin(t * 1.4) * 0.16;
    beamGroup.rotation.z = rock;
    weights.position.y = 0.62 - Math.sin(rock) * 0.95;
    scale.position.y = 0.95 + Math.sin(rock) * 1.95;
    return [
      { label: 'Test Load', value: '1.5 kg' },
      { label: 'Lever Size', value: '3 Pipes (Long)' },
      { label: 'Spring Effort', value: '0.50 kgf' },
      { label: 'Advantage', value: '3× EASIER!' },
    ];
  };
}

/* ==================== 15. EXPERIMENT LAB: GEARS ==================== */
function buildGearLab(ctx) {
  const frame = new THREE.Mesh(createRoundedPlateGeo(4.8, 2.35, 0.16, 0.16, 0.02), mat(0xf4f4f0, { roughness: 0.48 }));
  frame.position.y = 0.08;
  registerPart(ctx, 'frame', 'Dual Experiment Track Board', 'Side 1: 3-Gear Train (A-B-C) · Side 2: Chain-Connected Gears (A-B)', frame, [0, -0.35, 0], [0, 0.4, 1.05]);

  // 3-Gear Train (Exp 4): Gear A, B, C meshing side-by-side
  const gearsGroup = new THREE.Group();
  const makeSpur = (x, z, r, teeth, colorHex) => {
    const m = new THREE.Mesh(createSpurGearGeo(r, 0.11, teeth, 0.14, 0.09), mat(colorHex, { roughness: 0.28, clearcoat: 0.38 }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.28, z);
    gearsGroup.add(m);
    return m;
  };
  const gA = makeSpur(-1.68, -0.32, 0.46, 12, 0x2563eb);
  const gB = makeSpur(-0.74, -0.32, 0.46, 12, 0xd94826);
  const gC = makeSpur(0.2, -0.32, 0.46, 12, 0x0f766e);
  registerPart(ctx, 'gears', '3 Meshing Gears (A · B · C)', 'Adjacent gears always flip rotation direction (A↻ → B↺ → C↻)', gearsGroup, [0, 0.65, -0.45], [-0.74, 0.85, -0.32]);

  // Chain Drive Pair (Exp 1): Sprocket 1 & Sprocket 2 linked by chain loop
  const chainGroup = new THREE.Group();
  const sp1 = new THREE.Mesh(createSpurGearGeo(0.36, 0.09, 10, 0.12, 0.08), mat(0xf59e0b, { roughness: 0.3, clearcoat: 0.35 }));
  sp1.rotation.x = -Math.PI / 2;
  sp1.position.set(0.95, 0.28, 0.45);
  const sp2 = sp1.clone();
  sp2.position.set(1.98, 0.28, 0.45);
  const beltShape = new THREE.Shape();
  beltShape.absarc(0.95, -0.45, 0.44, Math.PI / 2, (3 * Math.PI) / 2, false);
  beltShape.lineTo(1.98, -0.89);
  beltShape.absarc(1.98, -0.45, 0.44, -Math.PI / 2, Math.PI / 2, false);
  beltShape.closePath();
  const beltHole = new THREE.Path();
  beltHole.absarc(0.95, -0.45, 0.38, Math.PI / 2, (3 * Math.PI) / 2, false);
  beltHole.lineTo(1.98, -0.83);
  beltHole.absarc(1.98, -0.45, 0.38, -Math.PI / 2, Math.PI / 2, false);
  beltHole.closePath();
  beltShape.holes.push(beltHole);
  const beltGeo = new THREE.ExtrudeGeometry(beltShape, { depth: 0.09, bevelEnabled: false, curveSegments: 16 });
  beltGeo.rotateX(-Math.PI / 2);
  const belt = new THREE.Mesh(beltGeo, mat(0x1f2937, { roughness: 0.55 }));
  belt.position.y = 0.23;
  chainGroup.add(sp1, sp2, belt);
  registerPart(ctx, 'chain', 'Chain-Drive Pair (Exp 1)', 'Connected with a chain — both sprockets spin in the SAME direction!', chainGroup, [0.45, 0.65, 0.45], [1.46, 0.85, 0.45]);

  // Axles
  const axlesGroup = new THREE.Group();
  [[-1.68, -0.32], [-0.74, -0.32], [0.2, -0.32], [0.95, 0.45], [1.98, 0.45]].forEach(([x, z]) => {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.46, 14), mat(0xcbd5e1, { metalness: 0.85, roughness: 0.2 }));
    pin.position.set(x, 0.32, z);
    axlesGroup.add(pin);
  });
  registerPart(ctx, 'axle', 'Stainless Gear Axles (×5)', 'Parallel mounting pins keep gear teeth cleanly aligned', axlesGroup, [0, 0.9, 0], [-1.68, 0.82, -0.32]);

  addWire(ctx, 'gr-1', [-1.68, 0.35, -0.32], [0.2, 0.35, -0.32], '#2563eb', 0.32);
  addWire(ctx, 'gr-2', [0.95, 0.35, 0.45], [1.98, 0.35, 0.45], '#16a34a', 0.25);

  ctx.updateSim = (t, dt) => {
    const spd = dt * 1.9;
    gA.rotation.z -= spd;
    gB.rotation.z += spd;
    gC.rotation.z -= spd;
    sp1.rotation.z -= spd;
    sp2.rotation.z -= spd; // Chain spins BOTH same direction!
    const phase = Math.sin(t * 0.7) > 0 ? 'RIGHT ↻' : 'LEFT ↺';
    return [
      { label: 'Chain (A+B)', value: 'SAME DIR ↻↻' },
      { label: '3-Gear A', value: phase },
      { label: 'Gear B', value: 'OPPOSITE' },
      { label: 'Gear C', value: 'MATCHES A' },
    ];
  };
}

/* ==================== 16. EXPERIMENT LAB: PULLEYS ==================== */
function buildPulleyLab(ctx) {
  const frame = new THREE.Group();
  const base = new THREE.Mesh(createRoundedPlateGeo(3.6, 1.5, 0.16, 0.14, 0.02), mat(0xf4f4f0, { roughness: 0.45 }));
  base.position.y = 0.08;
  const colMat = mat(0x334155, { metalness: 0.65, roughness: 0.3 });
  const colL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 2.7, 16), colMat);
  colL.position.set(-1.45, 1.45, 0);
  const colR = colL.clone();
  colR.position.set(1.45, 1.45, 0);
  const topBeam = new THREE.Mesh(createRoundedPlateGeo(3.35, 0.24, 0.18, 0.06, 0.015), mat(0x2563eb, { roughness: 0.3, clearcoat: 0.35 }));
  topBeam.position.set(0, 2.82, 0);
  frame.add(base, colL, colR, topBeam);
  registerPart(ctx, 'frame', 'Overhead Pulley Test Gantry', 'Holds Single Fixed Pulley (left) vs Double Pulley (right) side by side', frame, [0, -0.3, 0], [0, 3.18, 0]);

  const pulleys = new THREE.Group();
  const pSingle = createPulleySheave(0.28, 0x2563eb);
  pSingle.position.set(-0.75, 2.46, 0);
  const pDoubleTop = createPulleySheave(0.28, 0x0f766e);
  pDoubleTop.position.set(0.75, 2.46, 0);
  const pDoubleBot = createPulleySheave(0.24, 0xf59e0b);
  pDoubleBot.position.set(0.75, 1.35, 0);
  pulleys.add(pSingle, pDoubleTop, pDoubleBot);
  registerPart(ctx, 'pulley', 'Single Fixed + Double Pulley Sheaves', 'Double pulley adds a moving pulley that splits weight across 2 rope strands', pulleys, [0, 0.5, 0], [0.75, 2.65, 0.3]);

  const weights = new THREE.Group();
  const w1 = createLabWeight(0.42, 0xd94826);
  w1.position.set(-0.98, 0.9, 0);
  const w2 = createLabWeight(0.48, 0x0f766e);
  w2.position.set(0.75, 0.82, 0);
  weights.add(w1, w2);
  registerPart(ctx, 'weights', 'Calibrated Loads (0.5 / 1 / 1.5 kg)', 'Test blocks lifted to measure spring-scale force', weights, [0, -0.35, 0], [-0.98, 0.55, 0]);

  const scale = new THREE.Group();
  const s1 = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.56, 18), mat(0xffffff, { transparent: true, opacity: 0.72 }));
  s1.position.set(-0.48, 1.4, 0);
  const s2 = s1.clone();
  s2.position.set(1.06, 1.45, 0);
  scale.add(s1, s2);
  registerPart(ctx, 'scale', 'Dual Spring Scales (Fixed vs Double)', 'Shows Double Pulley uses HALF the pulling force!', scale, [0.55, 0.4, 0], [1.15, 1.85, 0]);

  // Real physical ropes connecting beam -> pulleys -> weights -> spring scales live
  const cordMat = mat(0xfef3c7, { roughness: 0.55 });
  const rSingleL = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 10), cordMat);
  const rSingleR = rSingleL.clone();
  const rDoubleAnchor = rSingleL.clone();
  const rDoubleMid = rSingleL.clone();
  const rDoublePull = rSingleL.clone();
  const rDoubleLoad = rSingleL.clone();
  ctx.envGroup.add(rSingleL, rSingleR, rDoubleAnchor, rDoubleMid, rDoublePull, rDoubleLoad);

  const updateRope = (mesh, x1, y1, x2, y2) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    mesh.scale.y = Math.max(0.05, len);
    mesh.position.set((x1 + x2) / 2, (y1 + y2) / 2, 0);
    mesh.rotation.z = -Math.atan2(dx, dy);
  };

  addWire(ctx, 'plb-1', [-0.75, 2.75, 0], [-0.75, 2.46, 0], '#2563eb', 0.15);
  addWire(ctx, 'plb-2', [0.75, 2.75, 0], [0.75, 1.35, 0], '#0d9488', 0.25);
  addWire(ctx, 'plb-3', [0.75, 0.82, 0], [1.06, 1.45, 0], '#d97706', 0.25);

  ctx.updateSim = (t, dt) => {
    pSingle.rotation.z += dt * 1.4;
    pDoubleTop.rotation.z += dt * 2.2;
    pDoubleBot.rotation.z -= dt * 2.2;
    const wave = Math.sin(t * 1.3) * 0.26;
    const w1y = 0.92 + wave;
    const s1y = 1.42 - wave;
    const botY = 1.38 + wave;
    const w2y = 0.82 + wave;
    const s2y = 1.45 - wave * 1.75;

    w1.position.y = w1y;
    s1.position.y = s1y;
    pDoubleBot.position.y = botY;
    w2.position.y = w2y;
    s2.position.y = s2y;

    updateRope(rSingleL, -0.98, 2.46, -0.98, w1y + 0.24);
    updateRope(rSingleR, -0.49, 2.46, -0.48, s1y + 0.25);
    updateRope(rDoubleAnchor, 0.99, 2.75, 0.96, botY);
    updateRope(rDoubleMid, 0.54, botY, 0.54, 2.46);
    updateRope(rDoublePull, 1.03, 2.46, 1.06, s2y + 0.25);
    updateRope(rDoubleLoad, 0.75, botY - 0.12, 0.75, w2y + 0.25);

    return [
      { label: 'Load Lifted', value: '1.5 kg' },
      { label: 'Single Fixed', value: '1.50 kgf' },
      { label: 'Double Pulley', value: '0.75 kgf' },
      { label: 'Effort Saved', value: '50% LESS!' },
    ];
  };
}

/* ==================== 17. INCLINED PLANE & FRICTION RAMP ==================== */
function buildRampLab(ctx) {
  const frame = new THREE.Group();
  const basePlate = new THREE.Mesh(createRoundedPlateGeo(4.4, 1.85, 0.16, 0.16, 0.02), mat(0xf4f4f0, { roughness: 0.45 }));
  basePlate.position.y = 0.08;
  const riser = new THREE.Mesh(createRoundedPlateGeo(0.28, 1.25, 1.38, 0.06, 0.015), mat(0x2563eb, { roughness: 0.3, clearcoat: 0.35 }));
  riser.position.set(1.62, 0.78, 0);
  const rampDeck = new THREE.Mesh(createRoundedPlateGeo(3.6, 1.28, 0.12, 0.08, 0.018), mat(0xf59e0b, { roughness: 0.32, clearcoat: 0.35 }));
  rampDeck.position.set(-0.08, 0.82, 0);
  rampDeck.rotation.z = 0.38; // ~22 deg gentle ramp
  frame.add(basePlate, riser, rampDeck);
  registerPart(ctx, 'frame', '3-Angle Adjustable Ramp Base', 'Long gentle slope cuts vertical lifting force by trading height for distance', frame, [0, -0.3, 0], [1.62, 1.65, 0]);

  const cart = new THREE.Group();
  const cartBody = new THREE.Mesh(createRoundedPlateGeo(0.95, 0.72, 0.24, 0.09, 0.02), mat(0x0f766e, { roughness: 0.3, clearcoat: 0.38 }));
  cartBody.position.y = 0.22;
  const cWheels = [];
  const tireMat = mat(0x1f2937, { roughness: 0.6 });
  [[-0.3, 0.4], [0.3, 0.4], [-0.3, -0.4], [0.3, -0.4]].forEach(([x, z]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.1, 20), tireMat);
    w.rotation.x = Math.PI / 2;
    w.position.set(x, 0.16, z);
    cart.add(w);
    cWheels.push(w);
  });
  cart.add(cartBody);
  cart.rotation.z = 0.38;
  registerPart(ctx, 'wheels', '4-Wheel Cargo Cart', 'Low-friction rolling axles test force vs sliding friction', cart, [0, 0.5, 0], [-0.2, 1.25, 0.45]);

  const weights = createLabWeight(0.36, 0x334155);
  weights.position.set(0, 0.52, 0);
  cart.add(weights);
  registerPart(ctx, 'weights', '1.0 kg Test Load Weight', 'Balanced inside the cargo bed during ramp pulling trials', new THREE.Group(), [0, 0.8, 0], [0.2, 1.55, 0]);

  const scale = new THREE.Group();
  scale.position.set(1.38, 1.55, 0);
  scale.rotation.z = 0.38 - Math.PI / 2;
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.62, 18), mat(0xffffff, { transparent: true, opacity: 0.72 }));
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.28, 14), mat(0xd94826, { emissive: 0xd94826, emissiveIntensity: 0.35 }));
  scale.add(tube, bar);
  registerPart(ctx, 'scale', 'Spring Scale Tow Gauge', 'Reads low effort (~0.37 kgf on 22° ramp vs 1.0 kgf straight lift)', scale, [0.45, 0.5, 0], [1.45, 1.92, 0]);

  const towCord = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 8), mat(0xd94826));
  ctx.envGroup.add(towCord);

  addWire(ctx, 'rmp-1', [-1.5, 0.24, 0], [1.62, 1.42, 0], '#2563eb', 0.25);
  addWire(ctx, 'rmp-2', [-0.2, 0.85, 0], [1.38, 1.55, 0], '#d97706', 0.2);

  ctx.updateSim = (t, dt) => {
    const s = Math.sin(t * 1.15) * 0.65; // travel along slope
    const ang = 0.38;
    const cx = -0.15 + s * Math.cos(ang);
    const cy = 0.92 + s * Math.sin(ang);
    cart.position.set(cx, cy, 0);
    cWheels.forEach((w) => { w.rotation.z -= dt * Math.cos(t * 1.15) * 3.0; });
    const len = Math.max(0.15, 1.2 - s);
    towCord.scale.y = len;
    towCord.position.set((cx + 1.38) / 2, (cy + 1.55) / 2, 0);
    towCord.rotation.z = ang - Math.PI / 2;
    return [
      { label: 'Slope Angle', value: '22° (Gentle)' },
      { label: 'Load', value: '1.0 kg' },
      { label: 'Pull Effort', value: '0.37 kgf' },
      { label: 'Effort Cut', value: '63% EASIER!' },
    ];
  };
}

/* ==================== 18. CAM & CRANK AUTOMATON ==================== */
function buildCamCrank(ctx) {
  const frame = new THREE.Group();
  const base = new THREE.Mesh(createRoundedPlateGeo(2.8, 1.65, 0.16, 0.14, 0.02), mat(0xf4f4f0, { roughness: 0.45 }));
  base.position.y = 0.08;
  const sideMat = mat(0x2563eb, { roughness: 0.3, clearcoat: 0.35 });
  const pillarL = new THREE.Mesh(createRoundedPlateGeo(0.22, 0.26, 2.15, 0.06, 0.015), sideMat);
  pillarL.position.set(-0.92, 1.18, 0);
  const pillarR = pillarL.clone();
  pillarR.position.set(0.92, 1.18, 0);
  const guideTop = new THREE.Mesh(createRoundedPlateGeo(2.15, 0.42, 0.16, 0.08, 0.018), sideMat);
  guideTop.position.set(0, 2.22, 0);
  frame.add(base, pillarL, pillarR, guideTop);
  registerPart(ctx, 'frame', 'Open-View Automaton Frame', 'Supports camshaft bearings below and linear follower guide above', frame, [0, -0.35, 0], [-0.92, 2.2, 0]);

  // Egg / Oval Cam Rotor
  const camGroup = new THREE.Group();
  camGroup.position.set(0, 0.92, 0);
  const camShape = new THREE.Shape();
  for (let i = 0; i <= 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const rx = 0.42;
    const ry = a < Math.PI ? 0.68 : 0.42; // Egg lobe!
    const x = Math.cos(a) * rx;
    const y = Math.sin(a) * ry + 0.12;
    if (i === 0) camShape.moveTo(x, y);
    else camShape.lineTo(x, y);
  }
  const camGeo = new THREE.ExtrudeGeometry(camShape, { depth: 0.26, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 3 });
  camGeo.translate(0, 0, -0.13);
  const camMesh = new THREE.Mesh(camGeo, mat(0xd94826, { roughness: 0.28, clearcoat: 0.4 }));
  camGroup.add(camMesh);
  registerPart(ctx, 'cam', 'Oval / Egg Cam Wheel', 'Off-center bump converts smooth circular spin into up-and-down lifting', camGroup, [0, 0.2, 0.6], [0, 1.0, 0.35]);

  // Hand Crank + Drive Axle
  const crank = new THREE.Group();
  crank.position.set(0, 0.92, 0);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.5, 16), mat(0xd1d5db, { metalness: 0.88, roughness: 0.2 }));
  shaft.rotation.z = Math.PI / 2;
  const arm = new THREE.Mesh(createRoundedPlateGeo(0.14, 0.14, 0.62, 0.04, 0.01), mat(0xf59e0b, { roughness: 0.3 }));
  arm.position.set(1.26, 0.24, 0);
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.34, 16), mat(0x0f766e, { roughness: 0.3 }));
  knob.rotation.z = Math.PI / 2;
  knob.position.set(1.44, 0.5, 0);
  crank.add(shaft, arm, knob);
  registerPart(ctx, 'crank', 'Crankshaft & Handle', 'Turns continuously clockwise or counter-clockwise', crank, [0.7, 0, 0], [1.44, 1.48, 0]);

  // Guided Follower Tappet + Bobbing Signal Flag
  const follower = new THREE.Group();
  follower.position.set(0, 1.75, 0);
  const shoe = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.09, 24), mat(0x0f766e, { roughness: 0.3, clearcoat: 0.35 }));
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.35, 16), mat(0xe2e8f0, { metalness: 0.78, roughness: 0.22 }));
  rod.position.y = 0.68;
  const flag = new THREE.Mesh(createRoundedPlateGeo(0.68, 0.1, 0.42, 0.06, 0.015), mat(0xfacc15, { roughness: 0.28, clearcoat: 0.4 }));
  flag.position.set(0.3, 1.25, 0);
  follower.add(shoe, rod, flag);
  registerPart(ctx, 'follower', 'Guided Follower & Signal Flag', 'Slides smoothly up and down once per rotation without spinning', follower, [0, 0.85, 0], [0.35, 3.15, 0]);

  addWire(ctx, 'cam-1', [1.26, 0.92, 0], [0, 0.92, 0], '#2563eb', 0.22);
  addWire(ctx, 'cam-2', [0, 1.2, 0], [0, 1.85, 0], '#dc2626', 0.22);

  ctx.updateSim = (t, dt) => {
    camGroup.rotation.z -= dt * 2.1;
    crank.rotation.x = 0; // crank arm rotates in same Z/Y plane around shaft X:
    crank.rotation.x += dt * 2.1;
    const ang = camGroup.rotation.z;
    // Contact height rises smoothly when lobe points +Y
    const lift = Math.max(0, Math.sin(ang + Math.PI / 2)) * 0.38;
    follower.position.y = 1.44 + lift;
    return [
      { label: 'Crank Input', value: 'ROTARY ↻' },
      { label: 'Cam Lobe', value: lift > 0.2 ? 'LIFT PEAK' : 'BASE DWELL' },
      { label: 'Flag Travel', value: `${(lift * 100).toFixed(0)} mm` },
      { label: 'Output', value: 'UP & DOWN ↕' },
    ];
  };
}

/* ==================== 19. SCISSOR & CLAW LINKAGE ==================== */
function buildScissorLinkage(ctx) {
  const frame = new THREE.Group();
  const basePlate = new THREE.Mesh(createRoundedPlateGeo(1.1, 1.6, 0.16, 0.14, 0.02), mat(0xf4f4f0, { roughness: 0.45 }));
  basePlate.position.set(0, 0.08, -1.25);
  const handleBar = new THREE.Mesh(createRoundedPlateGeo(0.9, 0.28, 0.28, 0.08, 0.02), mat(0x2563eb, { roughness: 0.3, clearcoat: 0.35 }));
  handleBar.position.set(0, 0.36, -1.25);
  frame.add(basePlate, handleBar);
  registerPart(ctx, 'frame', 'Gripper Handle Anchor', 'Fixed rear rail pivots the X-scissor mechanism forward', frame, [0, -0.35, -0.5], [0, 0.72, -1.25]);

  // Animated 2-stage X-Scissor Linkage Bars
  const linkageGroup = new THREE.Group();
  const barMatA = mat(0xf59e0b, { roughness: 0.28, clearcoat: 0.35 });
  const barMatB = mat(0x0f766e, { roughness: 0.28, clearcoat: 0.35 });
  const barGeo = createRoundedPlateGeo(0.14, 1.25, 0.09, 0.04, 0.01);
  const s1L = new THREE.Mesh(barGeo, barMatA);
  const s1R = new THREE.Mesh(barGeo, barMatB);
  const s2L = new THREE.Mesh(barGeo, barMatB);
  const s2R = new THREE.Mesh(barGeo, barMatA);
  [s1L, s1R, s2L, s2R].forEach((b) => { b.position.y = 0.42; });
  linkageGroup.add(s1L, s1R, s2L, s2R);
  registerPart(ctx, 'linkage', 'X-Scissor Pantograph Linkages', 'Crossed lever bars multiply small squeezes into long extending reach', linkageGroup, [0, 0.55, 0], [0, 0.9, -0.15]);

  // Twin Pinch Claw Jaws
  const clawGroup = new THREE.Group();
  const jawMat = mat(0xd94826, { roughness: 0.28, clearcoat: 0.4 });
  const jawL = new THREE.Mesh(createRoundedPlateGeo(0.2, 0.72, 0.22, 0.08, 0.018), jawMat);
  const jawR = jawL.clone();
  clawGroup.add(jawL, jawR);
  registerPart(ctx, 'claw', 'Opposing Claw Pinch Jaws', 'Closes smoothly onto targets when scissor linkage extends', clawGroup, [0, 0.5, 0.6], [0, 0.9, 1.15]);

  const cube = new THREE.Mesh(createRoundedPlateGeo(0.46, 0.46, 0.46, 0.06, 0.02), mat(0x0891b2, { roughness: 0.3, clearcoat: 0.38 }));
  cube.position.set(0, 0.26, 1.38);
  registerPart(ctx, 'cube', 'Target Pick-Up Cube', 'Classroom payload gripped symmetrically by the linkage jaws', cube, [0, 0.3, 0.8], [0, 0.75, 1.48]);

  addWire(ctx, 'lnk-1', [0, 0.36, -1.25], [0, 0.42, -0.25], '#2563eb', 0.25);
  addWire(ctx, 'lnk-2', [0, 0.42, -0.25], [0, 0.42, 1.0], '#dc2626', 0.25);

  ctx.updateSim = (t) => {
    const squeeze = 0.5 + 0.5 * Math.sin(t * 1.5); // 0=open, 1=closed & extended
    const ang = 0.72 - squeeze * 0.38;
    const stepZ = Math.cos(ang) * 0.98;
    s1L.rotation.y = ang;
    s1R.rotation.y = -ang;
    s1L.position.z = -1.1 + stepZ * 0.5;
    s1R.position.z = -1.1 + stepZ * 0.5;
    s2L.rotation.y = -ang;
    s2R.rotation.y = ang;
    s2L.position.z = -1.1 + stepZ * 1.45;
    s2R.position.z = -1.1 + stepZ * 1.45;

    const tipZ = -1.1 + stepZ * 2.18;
    jawL.position.set(-0.34 + squeeze * 0.14, 0.38, tipZ);
    jawR.position.set(0.34 - squeeze * 0.14, 0.38, tipZ);
    jawL.rotation.y = squeeze * 0.22;
    jawR.rotation.y = -squeeze * 0.22;
    cube.position.z = tipZ + 0.24;

    return [
      { label: 'Extension', value: `${(stepZ * 22).toFixed(0)} cm` },
      { label: 'Linkage', value: '2-Stage X' },
      { label: 'Gripper', value: squeeze > 0.65 ? 'GRIPPED!' : 'REACHING' },
      { label: 'Stages', value: 'Symmetric' },
    ];
  };
}

/* ==================== 20. RACK & PINION + WORM ACTUATOR ==================== */
function buildRackPinion(ctx) {
  const frame = new THREE.Mesh(createRoundedPlateGeo(4.4, 2.0, 0.18, 0.16, 0.02), mat(0xf4f4f0, { roughness: 0.45 }));
  frame.position.y = 0.09;
  const rail = new THREE.Mesh(createRoundedPlateGeo(3.8, 0.32, 0.14, 0.04, 0.01), mat(0x334155, { metalness: 0.4, roughness: 0.4 }));
  rail.position.set(0, 0.24, 0.38);
  const frameGroup = new THREE.Group();
  frameGroup.add(frame, rail);
  registerPart(ctx, 'frame', 'Linear Guide Channel Board', 'Aligns rack bar travel while pinion spins in its center bearing', frameGroup, [0, -0.3, 0], [-1.5, 0.45, 0.75]);

  const pinion = new THREE.Mesh(createSpurGearGeo(0.45, 0.1, 12, 0.2, 0.09), mat(0x2563eb, { roughness: 0.28, clearcoat: 0.4 }));
  pinion.rotation.x = -Math.PI / 2;
  pinion.position.set(0, 0.38, -0.22);
  registerPart(ctx, 'pinion', 'Blue Pinion Gear (12T)', 'Spins clockwise / counter-clockwise to push the rack straight left or right', pinion, [0, 0.65, -0.4], [0, 0.88, -0.28]);

  // Sliding Red Toothed Rack Bar
  const rack = new THREE.Group();
  rack.position.set(0, 0.38, 0.38);
  const bar = new THREE.Mesh(createRoundedPlateGeo(2.8, 0.22, 0.2, 0.04, 0.01), mat(0xd94826, { roughness: 0.28, clearcoat: 0.35 }));
  const toothMat = mat(0xd94826, { roughness: 0.3 });
  for (let i = -5; i <= 5; i++) {
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.16), toothMat);
    tooth.position.set(i * 0.24, 0, -0.15);
    rack.add(tooth);
  }
  const flag = new THREE.Mesh(createRoundedPlateGeo(0.24, 0.24, 0.56, 0.05, 0.012), mat(0xfacc15, { roughness: 0.28 }));
  flag.position.set(1.28, 0.28, 0);
  rack.add(bar, flag);
  registerPart(ctx, 'rack', 'Sliding Toothed Rack Bar', 'Converts spinning motion directly into straight linear travel', rack, [0.55, 0.5, 0.45], [0.95, 0.98, 0.45]);

  // Companion Worm Gear Screw Demo on back edge
  const worm = new THREE.Group();
  worm.position.set(-1.35, 0.42, -0.58);
  const wormRod = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.95, 18), mat(0x0f766e, { metalness: 0.45, roughness: 0.28 }));
  wormRod.rotation.z = Math.PI / 2;
  worm.add(wormRod);
  for (let i = -3; i <= 3; i++) {
    const thread = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.032, 10, 20), mat(0x14b8a6, { roughness: 0.3 }));
    thread.rotation.y = Math.PI / 2;
    thread.rotation.x = 0.22;
    thread.position.x = i * 0.11;
    worm.add(thread);
  }
  registerPart(ctx, 'worm', 'Self-Locking Worm Screw Demo', 'Spiral screw turns a gear slowly with huge holding torque', worm, [-0.5, 0.4, -0.4], [-1.35, 0.85, -0.58]);

  addWire(ctx, 'rp-1', [0, 0.38, -0.22], [0, 0.38, 0.38], '#2563eb', 0.28);
  addWire(ctx, 'rp-2', [-1.35, 0.42, -0.58], [0, 0.38, -0.22], '#0d9488', 0.22);

  ctx.updateSim = (t) => {
    const slide = Math.sin(t * 1.4) * 0.72;
    rack.position.x = slide;
    pinion.rotation.z = slide / 0.45;
    worm.rotation.x = t * 3.5;
    return [
      { label: 'Pinion Dir', value: Math.cos(t * 1.4) > 0 ? 'RIGHT ↻' : 'LEFT ↺' },
      { label: 'Rack Slide', value: `${(slide * 42).toFixed(0)} mm` },
      { label: 'Motion', value: 'SPIN → LINE' },
      { label: 'Use Case', value: 'Steering / Gate' },
    ];
  };
}

/* ==================== 21. AI: PICTOBLOX EMOTION & FACE STUDIO ==================== */
function buildEmotionCamDesk(ctx) {
  const stand = new THREE.Group();
  const base = new THREE.Mesh(createRoundedPlateGeo(2.8, 2.0, 0.16, 0.18, 0.02), mat(0xf4f4f0, { roughness: 0.42 }));
  base.position.y = 0.08;
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 1.35, 20), mat(0x1f2937, { metalness: 0.5, roughness: 0.3 }));
  col.position.set(0, 0.8, -0.35);
  stand.add(base, col);

  const monitor = new THREE.Mesh(createRoundedPlateGeo(1.9, 0.18, 1.28, 0.12, 0.02), mat(0x1e293b, { roughness: 0.3, clearcoat: 0.4 }));
  monitor.position.set(0, 1.22, -0.25);
  const screen = new THREE.Mesh(createRoundedPlateGeo(1.66, 0.06, 1.02, 0.08, 0.01), mat(0x0f172a, { roughness: 0.18 }));
  screen.position.set(0, 1.22, -0.15);

  // Cute glowing LED face pixels (left eye, right eye, glowing smile arc)
  const eyeMat = mat(0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 1.8 });
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 14), eyeMat);
  eyeL.position.set(-0.34, 1.38, -0.11);
  const eyeR = eyeL.clone();
  eyeR.position.set(0.34, 1.38, -0.11);
  const smileMat = mat(0x22c55e, { emissive: 0x22c55e, emissiveIntensity: 1.8 });
  const mouthNodes = [];
  for (let i = -2; i <= 2; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), smileMat);
    m.position.set(i * 0.15, 1.02 + (i * i) * 0.035, -0.11);
    stand.add(m);
    mouthNodes.push(m);
  }
  stand.add(monitor, screen, eyeL, eyeR);
  registerPart(ctx, 'display', '8×8 LED Emoji Matrix & Stage Screen', 'Displays detected facial emotion icon live', stand, [0, -0.3, -0.4], [0, 1.98, -0.2]);

  // Top Webcam Pod
  const cameraPod = new THREE.Group();
  cameraPod.position.set(0, 2.02, -0.22);
  const housing = new THREE.Mesh(createRoundedPlateGeo(0.75, 0.36, 0.32, 0.08, 0.015), mat(0x2563eb, { roughness: 0.28, clearcoat: 0.45 }));
  const lensBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.18, 20), mat(0x0f172a, { metalness: 0.8, roughness: 0.15 }));
  lensBarrel.rotation.x = Math.PI / 2;
  lensBarrel.position.z = 0.2;
  const lensGlass = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), mat(0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.9 }));
  lensGlass.position.z = 0.27;
  cameraPod.add(housing, lensBarrel, lensGlass);
  registerPart(ctx, 'camera', 'USB Webcam Face Sensor', 'Scans mouth smile ratio & eyebrow lift across 68 landmarks', cameraPod, [0, 0.75, 0.4], [0, 2.42, -0.1]);

  // Mood RGB Halo Ring around base
  const ringMat = mat(0x22c55e, { emissive: 0x22c55e, emissiveIntensity: 1.4 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.055, 14, 36), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(0.75, 0.22, 0.52);
  registerPart(ctx, 'ring', 'Mood RGB LED Halo', 'Glows Green (Happy), Amber (Surprised), or Cyan (Calm)', ring, [0.55, 0.35, 0.55], [0.75, 0.52, 0.52]);

  const controller = createArduinoUno();
  controller.scale.setScalar(0.75);
  controller.position.set(-0.68, 0.2, 0.5);
  registerPart(ctx, 'controller', 'PictoBlox / micro:bit Bridge', 'Runs visual face classification blocks & sends mood LED codes', controller, [-0.55, 0.4, 0.55], [-0.68, 0.58, 0.5]);

  addWire(ctx, 'em-1', [0, 2.0, -0.15], [-0.65, 0.24, 0.5], '#2563eb', 0.45);
  addWire(ctx, 'em-2', [-0.55, 0.24, 0.5], [0, 1.12, -0.15], '#0d9488', 0.35);
  addWire(ctx, 'em-3', [-0.5, 0.24, 0.5], [0.75, 0.22, 0.52], '#d97706', 0.28);

  const moods = [
    { name: 'HAPPY 😊', conf: '94%', hex: 0x22c55e, curve: 1 },
    { name: 'SURPRISED 😮', conf: '89%', hex: 0xf59e0b, curve: -0.6 },
    { name: 'CURIOUS 🤔', conf: '86%', hex: 0x38bdf8, curve: 0.25 },
  ];

  ctx.updateSim = (t) => {
    const idx = Math.floor(t / 2.6) % moods.length;
    const m = moods[idx];
    ringMat.color.setHex(m.hex);
    ringMat.emissive.setHex(m.hex);
    smileMat.color.setHex(m.hex);
    smileMat.emissive.setHex(m.hex);
    mouthNodes.forEach((node, i) => {
      const k = i - 2;
      node.position.y = 0.96 + (k * k) * 0.045 * m.curve;
    });
    return [
      { label: 'Emotion', value: m.name },
      { label: 'Confidence', value: m.conf },
      { label: 'Landmarks', value: '68 pts' },
      { label: 'Mode', value: 'PICTOBLOX AI' },
    ];
  };
}

/* ==================== 22. AI: 3D MULTI-LAYER NEURAL NETWORK ==================== */
function buildNeuralNet3D(ctx) {
  const base = new THREE.Mesh(createRoundedPlateGeo(4.8, 2.5, 0.16, 0.18, 0.02), mat(0x181e29, { roughness: 0.42, clearcoat: 0.25 }));
  base.position.y = 0.08;
  ctx.envGroup.add(base);

  const layersX = [-1.75, -0.58, 0.58, 1.75];
  const counts = [4, 5, 5, 3];
  const colors = [0x38bdf8, 0xd94826, 0xf59e0b, 0x22c55e];
  const nodePositions = [];
  const layerGroups = [new THREE.Group(), new THREE.Group(), new THREE.Group(), new THREE.Group()];
  const neuronMats = [[], [], [], []];

  counts.forEach((cnt, li) => {
    nodePositions[li] = [];
    for (let i = 0; i < cnt; i++) {
      const y = 1.15 + (i - (cnt - 1) / 2) * 0.44;
      const z = (li % 2 === 0 ? 0.18 : -0.18) * ((i % 2) * 2 - 1);
      const m = mat(colors[li], { emissive: colors[li], emissiveIntensity: 0.55, roughness: 0.22, clearcoat: 0.5 });
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.145, 20, 20), m);
      sphere.position.set(layersX[li], y, z);
      layerGroups[li].add(sphere);
      neuronMats[li].push(m);
      nodePositions[li].push([layersX[li], y, z]);
    }
  });

  // Merge Hidden 1 & Hidden 2 into a single selectable hidden group while keeping positions cleanly registered
  const inputGrp = layerGroups[0];
  const hiddenGrp = new THREE.Group();
  hiddenGrp.add(layerGroups[1], layerGroups[2]);
  const outputGrp = layerGroups[3];

  registerPart(ctx, 'input', 'Token & Speech Input Layer (4 Nodes)', 'Encodes webcam embeddings, voice audio, and user prompt tokens', inputGrp, [-0.6, 0.4, 0], [-1.75, 2.25, 0]);
  registerPart(ctx, 'hidden', 'Deep Hidden Layers (2×5 Nodes)', 'Weighted synaptic attention & feature transform layers', hiddenGrp, [0, 0.8, 0], [0, 2.45, 0]);
  registerPart(ctx, 'output', 'Gemini / Classification Output (3 Nodes)', 'Produces final top prediction, chatbot answer & TTS audio wave', outputGrp, [0.6, 0.4, 0], [1.75, 2.05, 0]);

  // Animated synaptic connections between layers
  let wid = 0;
  for (let li = 0; li < counts.length - 1; li++) {
    nodePositions[li].forEach((p1, i1) => {
      nodePositions[li + 1].forEach((p2, i2) => {
        if ((i1 + i2) % 2 === 0 || li === counts.length - 2) {
          addWire(ctx, `nn-${wid++}`, p1, p2, li === 0 ? '#38bdf8' : li === 1 ? '#f59e0b' : '#22c55e', 0.04);
        }
      });
    });
  }

  ctx.updateSim = (t) => {
    const waveX = ((t * 1.45) % 4) - 0.5;
    neuronMats.forEach((arr, li) => {
      const activeGlow = Math.max(0.25, 1.8 - Math.abs(waveX - li) * 1.25);
      arr.forEach((m, idx) => {
        m.emissiveIntensity = activeGlow + 0.25 * Math.sin(t * 3 + idx);
      });
    });
    const outIdx = Math.floor(t / 2.2) % 3;
    const labels = ['INTENT: QUIZ (96%)', 'SENTIMENT: +0.94', 'GEMINI: READY'];
    return [
      { label: 'Layers', value: '4 → 5 → 5 → 3' },
      { label: 'Synapses', value: `${wid} Active` },
      { label: 'Pass', value: waveX < 1.5 ? 'EMBEDDING' : waveX < 2.8 ? 'ATTENTION' : 'OUTPUT' },
      { label: 'Top Out', value: labels[outIdx] },
    ];
  };
}

/* ==================== 23. AERO: 2-LITER WATER BOTTLE ROCKET ==================== */
function buildWaterRocket(ctx) {
  // PVC H-Frame Launch Pad + Steel Guide Rod + Pump Hose
  const pad = new THREE.Group();
  const pvcMat = mat(0xe2e8f0, { roughness: 0.36 });
  const redJoinMat = mat(0xd94826, { roughness: 0.34, clearcoat: 0.35 });
  const railL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 16), pvcMat);
  railL.rotation.x = Math.PI / 2;
  railL.position.set(-0.75, 0.1, 0);
  const railR = railL.clone();
  railR.position.set(0.75, 0.1, 0);
  const cross = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.5, 16), pvcMat);
  cross.rotation.z = Math.PI / 2;
  cross.position.set(0, 0.1, 0);
  const hub = new THREE.Mesh(createRoundedPlateGeo(0.55, 0.55, 0.24, 0.08, 0.015), redJoinMat);
  hub.position.set(0, 0.16, 0);
  const guideRod = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 2.8, 12), mat(0x94a3b8, { metalness: 0.8, roughness: 0.22 }));
  guideRod.position.set(0.58, 1.48, 0);
  pad.add(railL, railR, cross, hub, guideRod);
  registerPart(ctx, 'pad', 'PVC Launch Pad & Guide Rod', 'H-frame stabilizer keeps water rocket vertical at liftoff', pad, [0, -0.45, 0], [0.95, 0.32, 0.9]);

  // Rubber O-Ring Release Nozzle
  const nozzle = new THREE.Group();
  nozzle.position.set(0, 0.42, 0);
  const rubber = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.28, 22), mat(0x1f2937, { roughness: 0.55 }));
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.045, 12, 24), mat(0xfacc15, { roughness: 0.35 }));
  collar.rotation.x = Math.PI / 2;
  collar.position.y = -0.04;
  nozzle.add(rubber, collar);
  registerPart(ctx, 'nozzle', 'Quick-Release Rubber Nozzle', 'Seals 60 PSI compressed air until pull-cord release', nozzle, [0, -0.15, 0], [-0.55, 0.45, 0.3]);

  // 2L Clear PET Bottle Body + Internal Blue Water Column
  const bottle = new THREE.Group();
  bottle.position.set(0, 1.5, 0);
  const petMat = mat(0xe0f2fe, { transparent: true, opacity: 0.38, roughness: 0.1, clearcoat: 0.9 });
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.45, 28), petMat);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.42, 0.38, 28), petMat);
  neck.position.y = -0.9;
  const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), petMat);
  shoulder.position.y = 0.72;
  const water = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.62, 24), mat(0x0284c7, { transparent: true, opacity: 0.72, roughness: 0.15 }));
  water.position.y = -0.35;
  bottle.add(cyl, neck, shoulder, water);
  registerPart(ctx, 'bottle', '2-Liter PET Bottle & Water Propellant', '1/3 water fill + 2/3 compressed air creates maximum thrust', bottle, [0, 0.45, 0], [0.75, 1.55, 0]);

  // 4x Swept Coroplast Fins
  const fins = new THREE.Group();
  fins.position.set(0, 0.95, 0);
  const finShape = new THREE.Shape();
  finShape.moveTo(0, -0.35);
  finShape.lineTo(0.48, -0.45);
  finShape.lineTo(0.42, 0.05);
  finShape.lineTo(0, 0.35);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008 });
  finGeo.center();
  for (let i = 0; i < 4; i++) {
    const fg = new THREE.Group();
    fg.rotation.y = (i * Math.PI) / 2;
    const f = new THREE.Mesh(finGeo, mat(0x38bdf8, { roughness: 0.3, clearcoat: 0.35 }));
    f.position.set(0.62, 0, 0);
    fg.add(f);
    fins.add(fg);
  }
  registerPart(ctx, 'fins', '4× Coroplast Stability Fins', 'Keeps center of pressure behind center of gravity', fins, [0.55, 0.1, 0], [0.95, 0.85, 0.4]);

  // Nose Cone + Clay Balance
  const nose = new THREE.Group();
  nose.position.set(0, 2.72, 0);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.43, 0.95, 28), mat(0xf59e0b, { roughness: 0.28, clearcoat: 0.4 }));
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), mat(0xd94826, { roughness: 0.35 }));
  tip.position.y = 0.44;
  nose.add(cone, tip);
  registerPart(ctx, 'nosecone', 'Aerodynamic Nose Cone + Clay', 'Reduces air drag & pulls CG safely toward the tip', nose, [0, 1.05, 0], [0, 3.35, 0]);

  // Animated water jet spray cone
  const jetMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, side: THREE.DoubleSide });
  const jet = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.85, 20, 1, true), jetMat);
  jet.position.set(0, 0.2, 0);
  ctx.envGroup.add(jet);

  // Air hose wire
  addWire(ctx, 'wr-1', [0.05, 0.16, 0.15], [0, 0.42, 0], '#0284c7', 0.12);
  addWire(ctx, 'wr-2', [0, 0.42, 0], [0, 1.15, 0], '#0d9488', 0.08);
  addWire(ctx, 'wr-3', [0.55, 0.95, 0], [0, 2.5, 0], '#d97706', 0.18);

  ctx.updateSim = (t) => {
    const cycle = t % 5.0;
    const isThrust = cycle >= 1.5 && cycle < 3.2;
    const lift = isThrust ? Math.sin(((cycle - 1.5) / 1.7) * Math.PI) * 0.65 : 0;
    [bottle, fins, nose, nozzle].forEach((g) => {
      g.position.y = g.userData.basePos.y + lift;
    });
    jet.visible = isThrust;
    jet.position.y = 0.2 + lift * 0.6;
    jet.scale.setScalar(0.85 + Math.sin(t * 28) * 0.18);
    water.scale.y = isThrust ? Math.max(0.2, 1 - (cycle - 1.5) / 2.0) : 1;
    const psi = cycle < 1.5 ? Math.round((cycle / 1.5) * 58) : isThrust ? Math.max(8, Math.round(58 - (cycle - 1.5) * 30)) : 0;
    return [
      { label: 'Pressure', value: `${psi} PSI` },
      { label: 'Water Fill', value: '33% OPTIMAL' },
      { label: 'Phase', value: cycle < 1.5 ? 'PRESSURIZING' : isThrust ? 'JET THRUST!' : 'COAST/RECOVERY' },
      { label: 'Est Apogee', value: '34 m' },
    ];
  };
}

/* ==================== 24. AERO: FOUR FORCES GLIDER & RUBBER FLYER ==================== */
function buildChuckGlider(ctx) {
  const isProp = ctx.config?.variant === 'rubber-prop';

  const fuselage = new THREE.Group();
  fuselage.position.set(0, 1.35, 0);
  const body = new THREE.Mesh(createRoundedPlateGeo(3.2, 0.22, 0.34, 0.08, 0.015), mat(isProp ? 0xd97706 : 0x1d5fd6, { roughness: 0.35, clearcoat: 0.35 }));
  fuselage.add(body);
  registerPart(ctx, 'fuselage', isProp ? 'Balsa Motor Stick Fuselage' : 'Foamboard Glider Fuselage', 'Lightweight spine connecting wing, tail & nose balance', fuselage, [0, -0.35, 0], [0, 1.68, 0.2]);

  // Dihedral Main Wing
  const wing = new THREE.Group();
  wing.position.set(0.22, 1.54, 0);
  const wingMat = mat(0x38bdf8, { roughness: 0.3, clearcoat: 0.35 });
  const wingL = new THREE.Mesh(createRoundedPlateGeo(0.95, 1.85, 0.06, 0.08, 0.012), wingMat);
  wingL.position.set(0, 0.07, -0.9);
  wingL.rotation.x = -0.1;
  const wingR = new THREE.Mesh(createRoundedPlateGeo(0.95, 1.85, 0.06, 0.08, 0.012), wingMat);
  wingR.position.set(0, 0.07, 0.9);
  wingR.rotation.x = 0.1;
  wing.add(wingL, wingR);
  registerPart(ctx, 'wing', 'Dihedral High-Lift Main Wing', 'Generates upward Lift and self-levels against side tilt', wing, [0, 0.65, 0], [0.22, 1.9, 1.4]);

  // Horizontal & Vertical Tail
  const tail = new THREE.Group();
  tail.position.set(-1.32, 1.46, 0);
  const hStab = new THREE.Mesh(createRoundedPlateGeo(0.5, 1.35, 0.05, 0.06, 0.01), mat(0x1d5fd6, { roughness: 0.34 }));
  const vFin = new THREE.Mesh(createRoundedPlateGeo(0.52, 0.05, 0.62, 0.06, 0.01), mat(0xd94826, { roughness: 0.34 }));
  vFin.position.set(0.02, 0.3, 0);
  tail.add(hStab, vFin);
  registerPart(ctx, 'tail', 'Horizontal & Vertical Tail Stabilizers', 'Prevents nose pitch flips and keeps flight straight', tail, [-0.55, 0.35, 0], [-1.35, 2.05, 0]);

  // Bendable Elevons
  const elevons = new THREE.Group();
  elevons.position.set(-1.58, 1.46, 0);
  const elevL = new THREE.Mesh(createRoundedPlateGeo(0.16, 0.56, 0.04, 0.02, 0.008), mat(0xfacc15, { roughness: 0.3 }));
  elevL.position.z = -0.36;
  const elevR = elevL.clone();
  elevR.position.z = 0.36;
  elevons.add(elevL, elevR);
  registerPart(ctx, 'elevons', 'Elevon Trim Tabs', 'Bend slightly upward (+3°) for smooth self-flaring glide', elevons, [-0.75, 0.25, 0], [-1.7, 1.72, 0.55]);

  let propMesh = null;
  if (isProp) {
    const propG = new THREE.Group();
    propG.position.set(1.66, 1.35, 0);
    const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.24, 18), mat(0xd94826));
    spinner.rotation.z = -Math.PI / 2;
    const blade = new THREE.Mesh(createRoundedPlateGeo(0.04, 1.05, 0.14, 0.03, 0.008), mat(0xfacc15, { roughness: 0.28 }));
    propG.add(spinner, blade);
    propMesh = propG;
    registerPart(ctx, 'propeller', '140mm Free-Flight Propeller', 'Driven by twisted rubber band torsion to create forward Thrust', propG, [0.7, 0, 0], [1.75, 1.9, 0]);

    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.35, 14), mat(0xf59e0b, { roughness: 0.45 }));
    band.rotation.z = Math.PI / 2;
    band.position.set(0.25, 1.18, 0);
    registerPart(ctx, 'rubberband', 'Twisted Elastic Rubber Motor', 'Stores 60–120 torsion twists as mechanical potential energy', band, [0, -0.55, 0], [0.25, 0.95, 0]);
  } else {
    const clay = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 18), mat(0xf59e0b, { roughness: 0.45 }));
    clay.position.set(1.56, 1.35, 0);
    registerPart(ctx, 'noseweight', 'Nose Balance Clay (CG Trim)', 'Balances Center of Gravity at front 30% of wing chord', clay, [0.65, 0, 0], [1.65, 1.65, 0]);
  }

  // 4 Visual Force Arrows in envGroup (Lift=Blue Up, Weight=Red Down, Thrust=Green +X, Drag=Amber -X)
  const makeArrow = (hex, dirVec, originVec, len = 0.85) => {
    const arrow = new THREE.ArrowHelper(dirVec.normalize(), originVec, len, hex, 0.22, 0.14);
    ctx.envGroup.add(arrow);
    return arrow;
  };
  const liftArrow = makeArrow(0x2563eb, new THREE.Vector3(0, 1, 0), new THREE.Vector3(0.22, 1.65, 0), 0.95);
  const weightArrow = makeArrow(0xdc2626, new THREE.Vector3(0, -1, 0), new THREE.Vector3(0.22, 1.15, 0), 0.85);
  const thrustArrow = makeArrow(0x16a34a, new THREE.Vector3(1, 0, 0), new THREE.Vector3(1.65, 1.35, 0), 0.85);
  const dragArrow = makeArrow(0xd97706, new THREE.Vector3(-1, 0, 0), new THREE.Vector3(-1.65, 1.35, 0), 0.72);

  addWire(ctx, isProp ? 'rp-a' : 'cg-1', [1.5, 1.35, 0], [0.22, 1.54, 0], '#d97706', 0.22);
  addWire(ctx, isProp ? 'rp-b' : 'cg-2', [0.22, 1.54, 0], [-1.32, 1.46, 0], '#0284c7', 0.2);

  ctx.updateSim = (t, dt) => {
    const pitch = Math.sin(t * 1.4) * 0.09;
    const bob = Math.sin(t * 1.4) * 0.12;
    [fuselage, wing, tail, elevons].forEach((g) => {
      g.rotation.z = pitch;
      g.position.y = g.userData.basePos.y + bob;
    });
    if (propMesh) propMesh.rotation.x += dt * 26;
    elevL.rotation.z = Math.sin(t * 2.2) * 0.22;
    elevR.rotation.z = elevL.rotation.z;
    liftArrow.setLength(0.9 + Math.sin(t * 1.4) * 0.15, 0.22, 0.14);
    thrustArrow.setLength(isProp ? 0.95 : 0.75 + Math.cos(t * 1.4) * 0.1, 0.22, 0.14);
    dragArrow.position.x = -1.65;
    weightArrow.position.y = 1.15 + bob;
    liftArrow.position.y = 1.65 + bob;
    return [
      { label: 'Lift / Drag', value: '8.8 : 1' },
      { label: 'Pitch AoA', value: `${(pitch * 57.3).toFixed(1)}°` },
      { label: 'CG Target', value: '30% CHORD' },
      { label: 'Mode', value: isProp ? 'PROP GLIDE' : '4 FORCES' },
    ];
  };
}

/* ==================== 25. AERO: FT-TINY TRAINER 3-AXIS RC & UAV ==================== */
function buildRcTrainer(ctx) {
  const isUav = ctx.config?.variant === 'uav';

  // Main Airframe + High Wing
  const airframe = new THREE.Group();
  airframe.position.set(0, 1.45, 0);
  const fuse = new THREE.Mesh(createRoundedPlateGeo(3.1, 0.42, 0.44, 0.08, 0.015), mat(isUav ? 0x1e293b : 0xf4f4f0, { roughness: 0.35, clearcoat: 0.35 }));
  const stripe = new THREE.Mesh(createRoundedPlateGeo(2.8, 0.44, 0.1, 0.04, 0.008), mat(0x1d5fd6, { roughness: 0.3 }));
  stripe.position.y = 0.08;
  const wing = new THREE.Mesh(createRoundedPlateGeo(0.92, 3.6, 0.09, 0.08, 0.015), mat(0x38bdf8, { roughness: 0.28, clearcoat: 0.4 }));
  wing.position.set(0.22, 0.28, 0);
  const hStab = new THREE.Mesh(createRoundedPlateGeo(0.42, 1.35, 0.06, 0.05, 0.01), mat(0x38bdf8, { roughness: 0.3 }));
  hStab.position.set(-1.32, 0.16, 0);
  const vFin = new THREE.Mesh(createRoundedPlateGeo(0.45, 0.06, 0.56, 0.05, 0.01), mat(0x1d5fd6, { roughness: 0.3 }));
  vFin.position.set(-1.32, 0.45, 0);
  airframe.add(fuse, stripe, wing, hStab, vFin);
  registerPart(ctx, 'airframe', isUav ? '1000mm Foamboard Fixed-Wing UAV' : 'FT-Tiny Trainer Foamboard Airframe', 'High-wing cambered foamboard trainer with balanced tail moment', airframe, [0, -0.35, 0], [0.2, 2.0, 1.6]);

  // Hinged Left & Right Opposing Ailerons
  const ailerons = new THREE.Group();
  ailerons.position.set(-0.28, 1.73, 0);
  const ailL = new THREE.Mesh(createRoundedPlateGeo(0.22, 0.85, 0.055, 0.02, 0.008), mat(0xd94826, { roughness: 0.28 }));
  ailL.position.z = -1.15;
  const ailR = ailL.clone();
  ailR.position.z = 1.15;
  ailerons.add(ailL, ailR);
  registerPart(ctx, 'ailerons', 'Opposing Left & Right Ailerons (Roll)', 'Move in opposite directions to bank aircraft left or right', ailerons, [-0.4, 0.75, 0], [-0.35, 1.95, 1.25]);

  // Hinged Elevator & Rudder
  const tailcontrol = new THREE.Group();
  tailcontrol.position.set(-1.56, 1.61, 0);
  const elevator = new THREE.Mesh(createRoundedPlateGeo(0.18, 1.28, 0.05, 0.02, 0.008), mat(0xd94826, { roughness: 0.28 }));
  const rudder = new THREE.Mesh(createRoundedPlateGeo(0.22, 0.055, 0.52, 0.02, 0.008), mat(0xfacc15, { roughness: 0.28 }));
  rudder.position.set(0, 0.3, 0);
  tailcontrol.add(elevator, rudder);
  registerPart(ctx, 'tailcontrol', 'Elevator (Pitch) & Rudder (Yaw)', 'Elevator climbs/dives nose; rudder steers left/right heading', tailcontrol, [-0.75, 0.45, 0], [-1.72, 2.15, 0.3]);

  // 3x SG90 Micro Servos
  const servos = new THREE.Group();
  const makeSg90 = (x, y, z) => {
    const sg = new THREE.Group();
    sg.position.set(x, y, z);
    const box = new THREE.Mesh(createRoundedPlateGeo(0.24, 0.14, 0.26, 0.02, 0.006), mat(0x2563eb, { roughness: 0.3 }));
    const horn = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.05), mat(0xf8fafc));
    horn.position.y = 0.15;
    sg.add(box, horn);
    return sg;
  };
  servos.add(makeSg90(0.05, 1.66, 0), makeSg90(-0.65, 1.56, -0.14), makeSg90(-0.65, 1.56, 0.14));
  registerPart(ctx, 'servos', '3× SG90 9g Micro Servos', 'Translates PWM pulses into pushrod deflections on all 3 axes', servos, [0, 0.95, 0.4], [-0.55, 1.95, -0.35]);

  // Brushless Motor & Propeller
  const prop = new THREE.Group();
  prop.position.set(1.64, 1.45, 0);
  const motorBell = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.24, 22), mat(0xd94826, { metalness: 0.72, roughness: 0.22 }));
  motorBell.rotation.z = Math.PI / 2;
  const blades = new THREE.Mesh(createRoundedPlateGeo(0.04, 1.18, 0.15, 0.03, 0.008), mat(0x18181b, { roughness: 0.25 }));
  blades.position.x = 0.14;
  prop.add(motorBell, blades);
  registerPart(ctx, 'prop', 'Brushless Motor, Prop & ESC', 'Provides forward thrust & clean 5V BEC power to servos', prop, [0.85, 0, 0], [1.75, 2.0, 0]);

  // Flight Controller / Receiver
  const ctrl = createArduinoUno();
  ctrl.scale.setScalar(0.55);
  ctrl.position.set(0.45, 1.48, 0);
  registerPart(ctx, 'controller', isUav ? 'PID Flight Controller & IMU' : 'Arduino / RC Mixer & LiPo', 'Computes stick mix or autonomous PID wing-level stabilization', ctrl, [0, 1.15, -0.45], [0.45, 1.9, -0.25]);

  if (isUav) {
    const gps = new THREE.Group();
    gps.position.set(0.75, 1.88, 0);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.28, 12), mat(0x94a3b8, { metalness: 0.7 }));
    const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 20), mat(0xf8fafc, { roughness: 0.25 }));
    puck.position.y = 0.16;
    gps.add(mast, puck);
    registerPart(ctx, 'gps', 'NEO-6M GPS + Compass Mast', 'Feeds autonomous waypoint coordinates & magnetic heading', gps, [0.3, 0.8, 0], [0.75, 2.25, 0]);
    addWire(ctx, 'uav-1', [0.75, 1.88, 0], [0.45, 1.48, 0], '#2563eb', 0.15);
    addWire(ctx, 'uav-2', [0.45, 1.48, 0], [0.05, 1.66, 0], '#d97706', 0.12);
    addWire(ctx, 'uav-3', [0.45, 1.48, 0], [1.55, 1.45, 0], '#dc2626', 0.18);
  } else {
    addWire(ctx, 'rc-1', [0.45, 1.48, 0], [0.05, 1.66, 0], '#ea580c', 0.15);
    addWire(ctx, 'rc-2', [0.45, 1.48, 0], [-0.65, 1.56, 0.14], '#2563eb', 0.15);
    addWire(ctx, 'rc-3', [0.45, 1.48, 0], [1.55, 1.45, 0], '#0d9488', 0.18);
  }

  ctx.updateSim = (t, dt) => {
    blades.rotation.x += dt * 36;
    const phase = Math.floor(t / 2.2) % 3;
    const wave = Math.sin(t * 2.8);
    // Roll (opposing ailerons), Pitch (elevator), Yaw (rudder)
    const rollAng = phase === 0 ? wave * 0.38 : 0;
    const pitchAng = phase === 1 ? wave * 0.34 : 0;
    const yawAng = phase === 2 ? wave * 0.34 : 0;

    ailL.rotation.z = rollAng;
    ailR.rotation.z = -rollAng;
    elevator.rotation.z = pitchAng;
    rudder.rotation.y = yawAng;

    airframe.rotation.x = rollAng * 0.45;
    airframe.rotation.z = -pitchAng * 0.25;
    airframe.rotation.y = yawAng * 0.25;

    return [
      { label: 'Active Axis', value: phase === 0 ? 'ROLL (Ailerons)' : phase === 1 ? 'PITCH (Elevator)' : 'YAW (Rudder)' },
      { label: 'Deflection', value: `${Math.round(wave * 22)}°` },
      { label: 'Prop RPM', value: '8,400' },
      { label: 'Mode', value: isUav ? 'PID AUTO' : 'FT FORCE TEST' },
    ];
  };
}

/* ==================== 26. AERO: MODEL ROCKET CG vs CP & PHASES ==================== */
function buildModelRocket(ctx) {
  const isOpen = ctx.config?.variant === 'openrocket';

  // Body Tube + Launch Rod + CG (Gold) & CP (Cyan) Stability Markers
  const body = new THREE.Group();
  body.position.set(0, 1.45, 0);
  const tube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 1.95, 28),
    mat(0xf8fafc, { roughness: 0.28, clearcoat: 0.45, transparent: true, opacity: 0.88 })
  );
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.325, 0.325, 0.28, 28), mat(0xd94826, { roughness: 0.3 }));
  band.position.y = 0.55;
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 3.2, 10), mat(0x64748b, { metalness: 0.8 }));
  rod.position.set(0.45, -0.1, 0);
  // CG marker (Gold) ahead of CP marker (Cyan)
  const cgOrb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 18, 18), mat(0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.9 }));
  cgOrb.position.set(0, 0.28, 0.36);
  const cpOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), mat(0x06b6d4, { emissive: 0x06b6d4, emissiveIntensity: 0.9 }));
  cpOrb.position.set(0, -0.35, 0.36);
  body.add(tube, band, rod, cgOrb, cpOrb);
  registerPart(ctx, 'body', 'Airframe Tube + CG (Gold) / CP (Cyan)', 'CG stays 1.5 diameters ahead of CP for rock-steady ascent', body, [0, 0, 0], [0.52, 1.75, 0.4]);

  // Nose Cone (Ogive vs Conical)
  const nose = new THREE.Group();
  nose.position.set(0, 2.78, 0);
  const noseGeo = isOpen ? new THREE.SphereGeometry(0.32, 26, 20, 0, Math.PI * 2, 0, Math.PI / 2) : new THREE.ConeGeometry(0.32, 0.78, 28);
  const noseMesh = new THREE.Mesh(noseGeo, mat(0xd94826, { roughness: 0.26, clearcoat: 0.5 }));
  if (isOpen) noseMesh.scale.set(1, 2.2, 1);
  nose.add(noseMesh);
  registerPart(ctx, 'nose', isOpen ? 'Tangent-Ogive Nose Cone (Cd 0.42)' : 'Aerodynamic Nose Cone', 'Separates at apogee to release the recovery parachute', nose, [0, 0.95, 0], [0, 3.35, 0]);

  // Swept Fins (x3)
  const fins = new THREE.Group();
  fins.position.set(0, 0.72, 0);
  const fs = new THREE.Shape();
  fs.moveTo(0, -0.25);
  fs.lineTo(0.45, -0.36);
  fs.lineTo(0.32, 0.14);
  fs.lineTo(0, 0.32);
  fs.closePath();
  const fGeo = new THREE.ExtrudeGeometry(fs, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008 });
  fGeo.center();
  for (let i = 0; i < 3; i++) {
    const fg = new THREE.Group();
    fg.rotation.y = (i * 2 * Math.PI) / 3;
    const f = new THREE.Mesh(fGeo, mat(0x1e293b, { roughness: 0.35 }));
    f.position.set(0.5, 0, 0);
    fg.add(f);
    fins.add(fg);
  }
  registerPart(ctx, 'fins', '3× Swept Aerodynamic Fins', 'Shifts aerodynamic Center of Pressure (CP) safely aft', fins, [0.55, -0.2, 0], [0.85, 0.65, 0]);

  // Recovery Parachute & Wadding Bay
  const recovery = new THREE.Group();
  recovery.position.set(0, 2.15, 0);
  const chute = new THREE.Mesh(new THREE.SphereGeometry(0.52, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xf59e0b, { side: THREE.DoubleSide, transparent: true, opacity: 0.85 }));
  chute.scale.setScalar(0.28);
  recovery.add(chute);
  registerPart(ctx, 'recovery', 'Parachute & Flameproof Wadding', 'Deploys at apogee to keep landing below 4.5 m/s', recovery, [-0.65, 0.55, 0.4], [-0.45, 2.45, 0.3]);

  // Solid Motor Mount + Exhaust Flame
  const motor = new THREE.Group();
  motor.position.set(0, 0.46, 0);
  const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.5, 20), mat(0x475569, { metalness: 0.65, roughness: 0.25 }));
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.72, 16), mat(0xf97316, { emissive: 0xf97316, emissiveIntensity: 1.6 }));
  flame.rotation.x = Math.PI;
  flame.position.y = -0.58;
  motor.add(casing, flame);
  registerPart(ctx, 'motor', isOpen ? 'C6-5 / D12-5 Solid Motor Mount' : 'A8-3 / B6-4 Motor Mount', 'Provides powered boost phase followed by coast delay', motor, [0, -0.65, 0], [0, 0.2, 0]);

  // Altimeter Payload Pod
  const avionics = createArduinoUno();
  avionics.scale.setScalar(0.38);
  avionics.position.set(0, 1.75, 0);
  registerPart(ctx, 'avionics', 'Nano + BMP280 Altimeter Bay', 'Records live barometric pressure & peak apogee', avionics, [-0.65, 0.1, 0], [-0.55, 1.85, 0]);

  addWire(ctx, 'mr-1', [0, 1.75, 0], [0, 2.55, 0], '#2563eb', 0.18);
  addWire(ctx, 'mr-2', [0, 0.46, 0], [0, 2.15, 0], '#dc2626', 0.22);
  addWire(ctx, 'mr-3', [0.35, 0.72, 0], [0, 1.1, 0.36], '#0d9488', 0.15);

  ctx.updateSim = (t) => {
    const cyc = t % 6.0;
    const isBoost = cyc >= 1.0 && cyc < 2.6;
    const isCoast = cyc >= 2.6 && cyc < 4.2;
    const isChute = cyc >= 4.2;
    flame.visible = isBoost;
    flame.scale.setScalar(0.85 + Math.sin(t * 32) * 0.2);
    chute.scale.setScalar(isChute ? 1.15 : 0.24);
    chute.position.y = isChute ? 0.85 : 0;
    nose.position.y = 2.78 + (isChute ? 0.45 : 0);
    const phaseName = cyc < 1 ? '1. LAUNCH PAD' : isBoost ? '2. POWERED BOOST' : isCoast ? '3. COAST TO APOGEE' : '4. CHUTE RECOVERY';
    const alt = cyc < 1 ? 0 : isBoost ? Math.round((cyc - 1) * 45) : isCoast ? Math.round(72 + Math.sin(((cyc - 2.6) / 1.6) * (Math.PI / 2)) * 52) : Math.max(0, Math.round(124 - (cyc - 4.2) * 35));
    return [
      { label: 'Phase', value: phaseName },
      { label: 'Altitude', value: `${alt} m` },
      { label: 'CG vs CP', value: '1.6 CAL STABLE' },
      { label: 'Delay', value: isOpen ? 'C6-5 (5s)' : 'A8-3 (3s)' },
    ];
  };
}

/* ==================== 27. AERO: ESP32 ROCKET AVIONICS SLED ==================== */
function buildRocketAvionics(ctx) {
  // Laser-Cut Avionics Sled
  const sled = new THREE.Group();
  const basePlate = new THREE.Mesh(createRoundedPlateGeo(3.2, 1.55, 0.14, 0.14, 0.02), mat(0x1f2937, { roughness: 0.38, metalness: 0.25 }));
  basePlate.position.y = 0.25;
  const ringF = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.055, 12, 32), mat(0xd94826, { roughness: 0.3 }));
  ringF.rotation.y = Math.PI / 2;
  ringF.position.set(1.48, 0.55, 0);
  const ringB = ringF.clone();
  ringB.position.set(-1.48, 0.55, 0);
  sled.add(basePlate, ringF, ringB);
  registerPart(ctx, 'sled', '38mm Laser-Cut Avionics Sled', 'Slides cleanly inside BT-60 payload bay with bulkhead rings', sled, [0, -0.45, 0], [0, 0.2, 0.9]);

  // ESP32 Flight Computer
  const ctrl = createArduinoUno();
  ctrl.scale.setScalar(0.76);
  ctrl.position.set(-0.25, 0.38, 0.15);
  registerPart(ctx, 'controller', 'ESP32 Flight Computer', 'Dual-core 240 MHz MCU running 50Hz apogee voting state machine', ctrl, [0, 0.75, 0], [-0.25, 0.85, 0.15]);

  // BMP280 Barometer + MPU6050 IMU
  const baro = new THREE.Mesh(createRoundedPlateGeo(0.45, 0.38, 0.08, 0.04, 0.01), mat(0x7c3aed, { roughness: 0.3 }));
  baro.position.set(0.68, 0.38, -0.35);
  registerPart(ctx, 'barometer', 'BMP280 Barometric Altimeter', 'Measures atmospheric pressure drops to detect peak altitude', baro, [0.45, 0.65, -0.35], [0.68, 0.7, -0.35]);

  const imu = new THREE.Mesh(createRoundedPlateGeo(0.48, 0.38, 0.08, 0.04, 0.01), mat(0x0284c7, { roughness: 0.3 }));
  imu.position.set(0.68, 0.38, 0.35);
  registerPart(ctx, 'imu', 'MPU6050 6-Axis IMU', 'Detects 2.2G liftoff boost and apogee pitch-over tilt', imu, [0.45, 0.65, 0.35], [0.68, 0.7, 0.35]);

  // SG90 Pyro-Free Recovery Latch Servo
  const latch = new THREE.Group();
  latch.position.set(1.22, 0.48, 0);
  const sBox = new THREE.Mesh(createRoundedPlateGeo(0.38, 0.24, 0.36, 0.03, 0.01), mat(0x2563eb, { roughness: 0.3 }));
  const latchArm = new THREE.Mesh(createRoundedPlateGeo(0.42, 0.08, 0.06, 0.02, 0.008), mat(0xfacc15, { roughness: 0.25 }));
  latchArm.position.set(0.14, 0.22, 0);
  latch.add(sBox, latchArm);
  registerPart(ctx, 'servo', 'SG90 Pyro-Free Recovery Latch', 'Rotates 90° at apogee to pop parachute hatch without black powder', latch, [0.75, 0.45, 0], [1.22, 0.98, 0]);

  // MicroSD Black-Box + LED
  const sd = new THREE.Group();
  sd.position.set(-1.05, 0.38, -0.36);
  const sdCard = new THREE.Mesh(createRoundedPlateGeo(0.45, 0.36, 0.09, 0.03, 0.008), mat(0x0f766e, { roughness: 0.35 }));
  const statusLed = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 14), mat(0x22c55e, { emissive: 0x22c55e, emissiveIntensity: 1.5 }));
  statusLed.position.set(0, 0.1, 0.12);
  sd.add(sdCard, statusLed);
  registerPart(ctx, 'sd', 'MicroSD 50Hz Black-Box Logger', 'Writes time, altitude, G-load & latch state to CSV file', sd, [-0.55, 0.45, -0.35], [-1.05, 0.72, -0.36]);

  // 2S LiPo Battery
  const batt = new THREE.Mesh(createRoundedPlateGeo(0.88, 0.48, 0.24, 0.05, 0.012), mat(0xfacc15, { roughness: 0.32 }));
  batt.position.set(-1.02, 0.42, 0.38);
  registerPart(ctx, 'battery', '2S 7.4V LiPo + 5V BEC', 'Brownout-protected power rail for ESP32 & servo release', batt, [-0.55, 0.45, 0.4], [-1.02, 0.78, 0.38]);

  addWire(ctx, 'av-1', [0.68, 0.42, -0.35], [-0.15, 0.42, -0.1], '#2563eb', 0.24);
  addWire(ctx, 'av-2', [0.68, 0.42, 0.35], [-0.15, 0.42, 0.2], '#0d9488', 0.24);
  addWire(ctx, 'av-3', [0.1, 0.42, 0.1], [1.18, 0.52, 0], '#d97706', 0.28);
  addWire(ctx, 'av-4', [-0.45, 0.42, -0.1], [-1.05, 0.42, -0.36], '#7c3aed', 0.22);
  addWire(ctx, 'av-5', [-1.02, 0.44, 0.38], [-0.45, 0.42, 0.25], '#dc2626', 0.22);

  ctx.updateSim = (t) => {
    const cyc = t % 5.5;
    const deployed = cyc >= 3.3;
    latchArm.rotation.y = deployed ? Math.PI / 2 : 0;
    statusLed.material.color.setHex(deployed ? 0x22c55e : 0xf59e0b);
    statusLed.material.emissive.setHex(deployed ? 0x22c55e : 0xf59e0b);
    const alt = cyc < 1 ? 0 : cyc < 3.3 ? Math.round(((cyc - 1) / 2.3) * 118) : Math.max(12, Math.round(118 - (cyc - 3.3) * 42));
    return [
      { label: 'BMP280 Alt', value: `${alt} m` },
      { label: 'State', value: cyc < 1 ? 'ARMED' : !deployed ? 'BOOST/COAST' : 'APOGEE!' },
      { label: 'SG90 Latch', value: deployed ? 'OPEN 90°' : 'LOCKED 0°' },
      { label: 'Black-Box', value: '50Hz CSV' },
    ];
  };
}

export function buildArchetypeAssembly(archetype, ctx) {
  switch (archetype) {
    case 'waterrocket': return buildWaterRocket(ctx);
    case 'chuckglider': return buildChuckGlider(ctx);
    case 'rctrainer': return buildRcTrainer(ctx);
    case 'modelrocket': return buildModelRocket(ctx);
    case 'rocketavionics': return buildRocketAvionics(ctx);
    case 'emotioncam': return buildEmotionCamDesk(ctx);
    case 'neuralnet': return buildNeuralNet3D(ctx);
    case 'seesaw': return buildSeesaw(ctx);
    case 'towtruck': return buildTowTruck(ctx);
    case 'rickshaw': return buildRickshaw(ctx);
    case 'leverlab': return buildLeverLab(ctx);
    case 'gearlab': return buildGearLab(ctx);
    case 'pulleylab': return buildPulleyLab(ctx);
    case 'ramp': return buildRampLab(ctx);
    case 'camcrank': return buildCamCrank(ctx);
    case 'linkage': return buildScissorLinkage(ctx);
    case 'rackpinion': return buildRackPinion(ctx);
    case 'soccer': return buildSoccer(ctx);
    case 'sorter': return buildSorter(ctx);
    case 'arm': return buildArm(ctx);
    case 'solar': return buildSolar(ctx);
    case 'camera': return buildCamera(ctx);
    case 'plant': return buildPlant(ctx);
    case 'drone': return buildDrone(ctx);
    case 'traffic': return buildTraffic(ctx);
    case 'wind': return buildWind(ctx);
    case 'rover':
    default: return buildRover(ctx);
  }
}
