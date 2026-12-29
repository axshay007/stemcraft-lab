import * as THREE from 'three';

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.45,
    metalness: opts.metalness ?? 0.15,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
  });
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

function addWire(ctx, wireId, fromVec, toVec, colorHex, arcHeight = 0.48) {
  const start = new THREE.Vector3(...fromVec);
  const end = new THREE.Vector3(...toVec);
  const mid = start.clone().lerp(end, 0.5);
  mid.y = Math.max(start.y, end.y) + arcHeight;
  const ctrl1 = start.clone().lerp(mid, 0.65);
  const ctrl2 = end.clone().lerp(mid, 0.65);
  const curve = new THREE.CatmullRomCurve3([start, ctrl1, mid, ctrl2, end]);

  const geo = new THREE.TubeGeometry(curve, 28, 0.026, 8, false);
  const material = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex),
    roughness: 0.32,
    metalness: 0.08,
    emissive: new THREE.Color(colorHex),
    emissiveIntensity: 0.14,
  });
  const tube = new THREE.Mesh(geo, material);
  tube.userData.wireId = wireId;
  ctx.wiresGroup.add(tube);

  // Flowing signal pulse bead
  const pulseGeo = new THREE.SphereGeometry(0.048, 12, 12);
  const pulseMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const pulse = new THREE.Mesh(pulseGeo, pulseMat);
  ctx.wiresGroup.add(pulse);

  ctx.wires.push({
    wireId,
    curve,
    tube,
    material,
    pulse,
    phase: (ctx.wires.length * 0.23) % 1,
    speed: 0.38 + (ctx.wires.length % 3) * 0.08,
    colorHex,
  });
}

function createArduinoUno() {
  const g = new THREE.Group();
  // Teal-green PCB
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.07, 1.05), mat(0x006f74, { roughness: 0.38, metalness: 0.12 }));
  g.add(pcb);
  // USB-B metallic port
  const usb = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.28), mat(0xcad1d8, { roughness: 0.24, metalness: 0.85 }));
  usb.position.set(-0.62, 0.14, -0.2);
  g.add(usb);
  // DC Barrel Jack
  const dc = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.22), mat(0x18181b, { roughness: 0.6 }));
  dc.position.set(-0.62, 0.12, 0.28);
  g.add(dc);
  // ATmega328P DIP chip
  const chip = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.075, 0.16), mat(0x202227, { roughness: 0.52 }));
  chip.position.set(0.18, 0.068, 0.16);
  g.add(chip);
  // Pin headers along edges
  const hdr1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.14, 0.08), mat(0x18181b, { roughness: 0.6 }));
  hdr1.position.set(0.08, 0.09, -0.44);
  g.add(hdr1);
  const hdr2 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 0.08), mat(0x18181b, { roughness: 0.6 }));
  hdr2.position.set(0.14, 0.09, 0.44);
  g.add(hdr2);
  // Gold pins strip hint
  const gold = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 0.03), mat(0xeab308, { roughness: 0.22, metalness: 0.9 }));
  gold.position.set(0.08, 0.15, -0.44);
  g.add(gold);
  // Reset button
  const rst = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.08, 12), mat(0xdc2626, { roughness: 0.4 }));
  rst.position.set(-0.56, 0.065, -0.42);
  g.add(rst);
  // Power green LED
  const pwrLed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.04), mat(0x22c55e, { emissive: 0x22c55e, emissiveIntensity: 1.5 }));
  pwrLed.position.set(0.54, 0.055, -0.18);
  g.add(pwrLed);
  return g;
}

function createL298N() {
  const g = new THREE.Group();
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.06, 0.86), mat(0xb91c1c, { roughness: 0.42, metalness: 0.1 }));
  g.add(pcb);
  // Black heatsink block with fins
  const hsBase = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.42, 0.16), mat(0x18181b, { roughness: 0.35, metalness: 0.6 }));
  hsBase.position.set(0, 0.24, -0.05);
  g.add(hsBase);
  for (let i = -2; i <= 2; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.42, 0.24), mat(0x27272a, { roughness: 0.3, metalness: 0.65 }));
    fin.position.set(i * 0.1, 0.24, -0.1);
    g.add(fin);
  }
  // Blue screw terminal blocks
  const termGeo = new THREE.BoxGeometry(0.22, 0.22, 0.38);
  const termMat = mat(0x1d4ed8, { roughness: 0.45 });
  const tL = new THREE.Mesh(termGeo, termMat); tL.position.set(-0.34, 0.13, 0); g.add(tL);
  const tR = new THREE.Mesh(termGeo, termMat); tR.position.set(0.34, 0.13, 0); g.add(tR);
  // Capacitor cans
  const cap1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.26, 16), mat(0x1f2937, { metalness: 0.3 }));
  cap1.position.set(-0.18, 0.16, 0.24);
  g.add(cap1);
  return g;
}

function createUltrasonicHead() {
  const g = new THREE.Group();
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.42, 0.92), mat(0x1d4ed8, { roughness: 0.35 }));
  g.add(pcb);
  // Twin silver ultrasonic cans
  const canGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.24, 24);
  const canMat = mat(0xd4d8df, { roughness: 0.22, metalness: 0.88 });
  const meshMat = mat(0x374151, { roughness: 0.6 });
  for (const z of [-0.25, 0.25]) {
    const can = new THREE.Mesh(canGeo, canMat);
    can.rotation.z = Math.PI / 2;
    can.position.set(0.18, 0, z);
    g.add(can);
    const face = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.02, 20), meshMat);
    face.rotation.z = Math.PI / 2;
    face.position.set(0.3, 0, z);
    g.add(face);
  }
  return g;
}

function createWheel(radius = 0.48, width = 0.26) {
  const g = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 28), mat(0x1e2025, { roughness: 0.88, metalness: 0.05 }));
  tire.rotation.x = Math.PI / 2;
  g.add(tire);
  // Yellow sporty rim
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, width + 0.02, 18), mat(0xfacc15, { roughness: 0.38 }));
  rim.rotation.x = Math.PI / 2;
  g.add(rim);
  // Tread nubs / spokes so spinning is super visible!
  const spokeGeo = new THREE.BoxGeometry(radius * 0.9, 0.07, width + 0.04);
  const spokeMat = mat(0x18181b, { roughness: 0.6 });
  const s1 = new THREE.Mesh(spokeGeo, spokeMat);
  const s2 = new THREE.Mesh(spokeGeo, spokeMat);
  s2.rotation.z = Math.PI / 2;
  g.add(s1, s2);
  return g;
}

function createOLED(label = 'AI') {
  const g = new THREE.Group();
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.56, 0.05), mat(0x0f2a5c, { roughness: 0.4 }));
  g.add(pcb);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.34, 0.02), mat(0x070a12, { roughness: 0.15, emissive: 0x0b1f3a, emissiveIntensity: 0.8 }));
  screen.position.set(0, 0.04, 0.032);
  g.add(screen);
  // Cyan readout bars
  const barMat = mat(0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 1.4 });
  const bar1 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.01), barMat);
  bar1.position.set(-0.04, 0.11, 0.045);
  const bar2 = new THREE.Mesh(new THREE.BoxGeometry(label === 'AI' ? 0.32 : 0.25, 0.04, 0.01), barMat);
  bar2.position.set(-0.09, 0.01, 0.045);
  g.add(bar1, bar2);
  return g;
}

/* ==================== 1. ROVER ARCHETYPE ==================== */
function buildRover(ctx) {
  const chassis = new THREE.Group();
  const lower = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.1, 1.9), mat(0x272a30, { roughness: 0.48, metalness: 0.22 }));
  lower.position.y = 0.52;
  const upper = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.09, 1.65), mat(0xdcdad2, { roughness: 0.32, metalness: 0.1, transparent: true, opacity: 0.9 }));
  upper.position.y = 1.26;
  chassis.add(lower, upper);
  // 4 brass standoffs
  const standoffGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.72, 12);
  const standoffMat = mat(0xc89d3c, { roughness: 0.28, metalness: 0.85 });
  for (const x of [-1.15, 1.15]) {
    for (const z of [-0.66, 0.66]) {
      const s = new THREE.Mesh(standoffGeo, standoffMat);
      s.position.set(x, 0.89, z);
      chassis.add(s);
    }
  }
  registerPart(ctx, 'chassis', '4WD Acrylic Chassis', 'Dual-deck laser-cut frame with brass standoffs', chassis, [0, -0.35, 0], [0, 1.4, -0.95]);

  // Wheels + yellow DC gear motors
  const wheelsGroup = new THREE.Group();
  const wheelMeshes = [];
  for (const x of [-0.96, 0.96]) {
    for (const z of [-1.12, 1.12]) {
      const w = createWheel(0.49, 0.28);
      w.position.set(x, 0.49, z);
      wheelsGroup.add(w);
      wheelMeshes.push(w);
      const gearBox = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.26, 0.28), mat(0xfacc15, { roughness: 0.4 }));
      gearBox.position.set(x, 0.49, z * 0.72);
      wheelsGroup.add(gearBox);
    }
  }
  registerPart(ctx, 'wheels', 'BO Gear Motors & Wheels (×4)', '300 RPM geared motors with high-grip rubber treads', wheelsGroup, [0, -0.65, 0], [0.95, 0.9, 1.3]);

  // Battery pack on lower deck
  const battery = new THREE.Group();
  const pack = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.34, 0.82), mat(0x1f2937, { roughness: 0.55 }));
  pack.position.set(-0.65, 0.76, 0);
  const cell1 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1.0, 16), mat(0x2563eb, { roughness: 0.35 }));
  cell1.rotation.z = Math.PI / 2; cell1.position.set(-0.65, 0.79, -0.2);
  const cell2 = cell1.clone(); cell2.position.z = 0.2;
  battery.add(pack, cell1, cell2);
  registerPart(ctx, 'battery', '2× 18650 Li-Ion Pack', '7.4V 2200mAh dedicated motor battery rail', battery, [-1.05, 0.15, 0], [-0.8, 1.05, 0.4]);

  // L298N Motor Driver
  const driver = createL298N();
  driver.position.set(-0.68, 1.35, 0);
  registerPart(ctx, 'driver', 'L298N Dual H-Bridge', 'Independent PWM speed & direction driver for left/right wheels', driver, [-0.55, 0.95, -0.2], [-0.68, 1.9, 0]);

  // Arduino Uno R3
  const controller = createArduinoUno();
  controller.position.set(0.45, 1.35, 0);
  registerPart(ctx, 'controller', 'Arduino Uno R3', 'Main ATmega328P microcontroller executing navigation loop', controller, [0.25, 1.25, 0], [0.45, 1.85, 0]);

  // SG90 Pan Servo
  const servo = new THREE.Group();
  const sBody = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 0.26), mat(0x1d4ed8, { roughness: 0.35 }));
  sBody.position.set(1.28, 1.48, 0);
  const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 16), mat(0xf4f4f5));
  horn.position.set(1.28, 1.71, 0);
  servo.add(sBody, horn);
  registerPart(ctx, 'servo', 'SG90 Pan Servo', 'Rotates ultrasonic head across 15°–165° scan arc', servo, [0.95, 0.85, 0], [1.28, 1.9, 0.3]);

  // Ultrasonic head + translucent sonar cone
  const sensor = new THREE.Group();
  sensor.position.set(1.28, 1.92, 0);
  const head = createUltrasonicHead();
  sensor.add(head);
  const sonarGeo = new THREE.ConeGeometry(0.88, 2.5, 24, 1, true);
  sonarGeo.rotateZ(Math.PI / 2);
  sonarGeo.translate(1.52, 0, 0);
  const sonarCone = new THREE.Mesh(sonarGeo, new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }));
  sensor.add(sonarCone);
  registerPart(ctx, 'sensor', 'HC-SR04 Ultrasonic Sensor', 'Measures obstacle clearance (2–400 cm)', sensor, [1.25, 1.25, 0], [1.28, 2.45, 0]);

  // Status LEDs front bumper
  const leds = new THREE.Group();
  const ledColors = [0x22c55e, 0xf59e0b, 0xef4444];
  ledColors.forEach((hex, idx) => {
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), mat(hex, { emissive: hex, emissiveIntensity: 0.9 }));
    bulb.position.set(1.42, 1.32, (idx - 1) * 0.25);
    leds.add(bulb);
  });
  registerPart(ctx, 'leds', 'Status LEDs', 'Green = Clear, Amber = Scanning, Red = Avoiding', leds, [1.1, 0.5, 0], [1.45, 1.5, -0.5]);

  // Demo obstacle block in front for interactive avoidance feel
  const obstacle = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.32, 0.85, 20), mat(0xf97316, { roughness: 0.45 }));
  obstacle.position.set(3.2, 0.425, 0.45);
  obstacle.castShadow = true;
  ctx.envGroup.add(obstacle);

  // Accurate Jumper Wires
  addWire(ctx, 'w-vcc-drv', [-0.65, 0.94, 0.32], [-0.92, 1.48, 0.16], '#dc2626', 0.38);
  addWire(ctx, 'w-gnd-drv', [-0.75, 0.94, -0.3], [-0.92, 1.48, -0.16], '#1f2937', 0.32);
  addWire(ctx, 'w-5v-ard', [-0.36, 1.48, 0.16], [0.22, 1.48, 0.44], '#ea580c', 0.36);
  addWire(ctx, 'w-ena', [0.22, 1.48, -0.44], [-0.45, 1.48, -0.3], '#ca8a04', 0.44);
  addWire(ctx, 'w-in1', [0.34, 1.48, -0.44], [-0.55, 1.48, -0.34], '#16a34a', 0.52);
  addWire(ctx, 'w-in2', [0.46, 1.48, -0.44], [-0.66, 1.48, -0.34], '#0d9488', 0.58);
  addWire(ctx, 'w-in3', [0.58, 1.48, -0.44], [-0.76, 1.48, -0.34], '#2563eb', 0.62);
  addWire(ctx, 'w-in4', [0.68, 1.48, -0.44], [-0.84, 1.48, -0.34], '#4f46e5', 0.66);
  addWire(ctx, 'w-enb', [0.78, 1.48, -0.44], [-0.42, 1.48, -0.18], '#d97706', 0.7);
  addWire(ctx, 'w-trig', [0.85, 1.48, 0.44], [1.22, 1.88, 0.25], '#0891b2', 0.48);
  addWire(ctx, 'w-echo', [0.95, 1.48, 0.44], [1.22, 1.88, -0.25], '#e11d48', 0.54);
  addWire(ctx, 'w-servo', [0.72, 1.48, 0.2], [1.25, 1.56, 0.14], '#eab308', 0.34);

  ctx.updateSim = (t, dt) => {
    const sweep = Math.sin(t * 1.4) * 0.65;
    sensor.rotation.y = sweep;
    obstacle.position.z = Math.sin(t * 0.55) * 1.05;
    const dist = Math.round(Math.max(12, Math.min(180, 32 + Math.abs(obstacle.position.z) * 55 + Math.cos(t * 1.4) * 10)));
    const avoiding = dist < 44;
    wheelMeshes.forEach((w, idx) => {
      const sign = avoiding ? (idx < 2 ? -1 : 1) : 1;
      w.rotation.z -= dt * (avoiding ? 3.2 : 5.2) * sign;
    });
    sonarCone.material.opacity = 0.14 + 0.08 * Math.sin(t * 6);
    sonarCone.material.color.setHex(avoiding ? 0xef4444 : 0x06b6d4);
    ctx.root.position.y = Math.sin(t * 6) * 0.008;
    ctx.root.rotation.y = avoiding ? Math.sin(t * 2.2) * 0.22 : Math.sin(t * 0.55) * 0.06;
    return [
      { label: 'Sonar', value: `${dist} cm` },
      { label: 'Head', value: `${Math.round(90 + (sweep * 180) / Math.PI)}°` },
      { label: 'PWM L/R', value: avoiding ? '-155 / +155' : '175 / 175' },
      { label: 'State', value: avoiding ? 'AVOIDING' : 'CRUISE' },
    ];
  };
}

/* ==================== 2. 4-DOF ROBOTIC ARM ==================== */
function buildArm(ctx) {
  const baseGroup = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.22, 32), mat(0x272a30, { roughness: 0.45, metalness: 0.2 }));
  plate.position.y = 0.11;
  baseGroup.add(plate);
  registerPart(ctx, 'base', 'Turntable Base Plate', 'Weighted aluminum/acrylic foundation with lazy-susan bearing', baseGroup, [0, -0.35, 0], [0, 0.5, 1.1]);

  const controller = createArduinoUno();
  controller.position.set(-1.55, 0.08, 0.45);
  registerPart(ctx, 'controller', 'Arduino Uno R3', '4-channel PWM servo trajectory controller', controller, [-0.95, 0.5, 0.3], [-1.55, 0.55, 0.45]);

  const joystick = new THREE.Group();
  const jBox = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.28, 0.6), mat(0x1f2937, { roughness: 0.5 }));
  jBox.position.set(1.55, 0.14, 0.55);
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.36, 12), mat(0xd4d4d8, { metalness: 0.7 }));
  stick.position.set(1.35, 0.42, 0.55);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), mat(0xd94826, { roughness: 0.4 }));
  cap.position.set(1.35, 0.6, 0.55);
  joystick.add(jBox, stick, cap);
  registerPart(ctx, 'joystick', 'Dual-Axis Joystick Box', 'Manual teach-mode control for students', joystick, [0.9, 0.35, 0.4], [1.55, 0.7, 0.55]);

  const power = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.35, 0.45), mat(0x3f3f46, { roughness: 0.45 }));
  power.position.set(-1.35, 0.18, -0.85);
  registerPart(ctx, 'power', '5V 3A Regulated Supply', 'External rail prevents brown-outs under servo load', power, [-0.8, 0.65, -0.6], [-1.35, 0.6, -0.85]);

  // Articulated arm hierarchy
  const servosGroup = new THREE.Group();
  servosGroup.position.set(0, 0.22, 0);

  const waist = new THREE.Group();
  const wCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 0.45, 24), mat(0xd94826, { roughness: 0.38 }));
  wCyl.position.y = 0.22;
  waist.add(wCyl);

  const shoulder = new THREE.Group();
  shoulder.position.set(0, 0.52, 0);
  const shServo = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.5), mat(0x1d4ed8, { roughness: 0.35 }));
  const link1 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.85, 0.32), mat(0xf4f4f0, { roughness: 0.35 }));
  link1.position.set(0, 0.92, 0);
  shoulder.add(shServo, link1);

  const elbow = new THREE.Group();
  elbow.position.set(0, 1.82, 0);
  const elServo = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.42, 18), mat(0x1d4ed8, { roughness: 0.35 }));
  elServo.rotation.x = Math.PI / 2;
  const link2 = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.22, 0.28), mat(0xf4f4f0, { roughness: 0.35 }));
  link2.position.set(0.75, 0, 0);
  elbow.add(elServo, link2);

  const grip = new THREE.Group();
  grip.position.set(1.55, 0, 0);
  const wrist = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.32), mat(0x18181b));
  const jawL = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.08), mat(0xd94826));
  const jawR = jawL.clone();
  jawL.position.set(0.32, 0.14, 0);
  jawR.position.set(0.32, -0.14, 0);
  grip.add(wrist, jawL, jawR);
  elbow.add(grip);

  shoulder.add(elbow);
  waist.add(shoulder);
  servosGroup.add(waist);
  registerPart(ctx, 'servos', '4-DOF Servo Links & Gripper', 'Waist, shoulder, elbow & parallel claw joints', servosGroup, [0, 0.95, 0], [0.4, 2.3, 0]);

  const targetBlock = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), mat(0x0f766e, { roughness: 0.4 }));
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

/* ==================== 3. SOLAR TRACKER / WEATHER ==================== */
function buildSolar(ctx) {
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.16, 1.8), mat(0x272a30, { roughness: 0.48 }));
  base.position.y = 0.08;
  registerPart(ctx, 'base', 'Weighted Lab Base', 'Stable acrylic foundation housing controller & wiring', base, [0, -0.35, 0], [0, 0.3, 0.95]);

  const mast = new THREE.Group();
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 1.65, 18), mat(0x64748b, { metalness: 0.65, roughness: 0.3 }));
  post.position.y = 0.9;
  const azServo = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.35, 0.45), mat(0x1d4ed8, { roughness: 0.35 }));
  azServo.position.y = 1.78;
  mast.add(post, azServo);
  registerPart(ctx, 'gimbal', 'Dual-Axis Servo Gimbal', 'Azimuth + elevation servos aiming at peak sunlight', mast, [0, 0.35, 0], [0.4, 1.85, 0]);

  const panelPivot = new THREE.Group();
  panelPivot.position.set(0, 2.02, 0);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.09, 1.55), mat(0xd4d4d8, { metalness: 0.78, roughness: 0.25 }));
  const cells = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.04, 1.38), mat(0x0f2d6b, { roughness: 0.2, metalness: 0.5 }));
  cells.position.y = 0.055;
  panelPivot.add(frame, cells);
  // Subtle grid lines
  const gridMat = mat(0xe2e8f0, { metalness: 0.6, roughness: 0.2 });
  for (let i = -3; i <= 3; i++) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.01, 1.36), gridMat);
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

  // Moving virtual Sun orb
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 24), new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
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
      { label: 'Azimuth', value: `${Math.round(90 + (az * 45))}°` },
      { label: 'Tilt', value: `${Math.round(28 + Math.abs(az) * 14)}°` },
      { label: 'Vout', value: `${volts} V` },
      { label: 'Gain', value: '+32%' },
    ];
  };
}

/* ==================== 4. AI VISION CAMERA STATION ==================== */
function buildCamera(ctx) {
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.22, 1.6), mat(0x272a30, { roughness: 0.45 }));
  base.position.y = 0.11;
  registerPart(ctx, 'base', 'Weighted Stand Base', 'Acrylic pedestal anchoring vision turret & USB power', base, [0, -0.35, 0], [0, 0.4, 0.9]);

  const gimbal = new THREE.Group();
  const gPost = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.95, 0.42), mat(0x1d4ed8, { roughness: 0.35 }));
  gPost.position.y = 0.68;
  gimbal.add(gPost);
  registerPart(ctx, 'gimbal', '2-Axis Pan-Tilt Gimbal', 'Keeps detected AI targets centered in frame', gimbal, [0, 0.35, 0], [0.45, 0.9, 0]);

  const head = new THREE.Group();
  head.position.set(0, 1.45, 0);
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.92, 0.26), mat(0x0f766e, { roughness: 0.35 }));
  const lensBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.38, 28), mat(0x18181b, { metalness: 0.5, roughness: 0.3 }));
  lensBarrel.rotation.x = Math.PI / 2;
  lensBarrel.position.set(0, 0.05, 0.28);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 24), mat(0x1d5fd6, { metalness: 0.9, roughness: 0.08, emissive: 0x1d5fd6, emissiveIntensity: 0.35 }));
  glass.rotation.x = Math.PI / 2;
  glass.position.set(0, 0.05, 0.47);
  head.add(pcb, lensBarrel, glass);
  registerPart(ctx, 'sbc', 'ESP32-CAM / Raspberry Pi', 'Runs quantized MobileNet / OpenCV object inference', head, [0, 1.05, 0], [0, 2.25, 0]);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.045, 14, 32), mat(0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 1.2 }));
  ring.position.set(0, 0.05, 0.28);
  head.add(ring);
  registerPart(ctx, 'ring', 'WS2812 RGB Ring Light', 'Uniform illumination boosts classification accuracy', new THREE.Group(), [0, 1.2, 0.7], [0.6, 1.9, 0.4]);

  const oled = createOLED('AI');
  oled.position.set(0, 0.45, 0.65);
  oled.rotation.x = -0.3;
  registerPart(ctx, 'oled', '0.96" I2C OLED Screen', 'Displays predicted class label, confidence % & FPS', oled, [0.5, 0.4, 0.85], [0, 0.85, 0.7]);

  // Target object being tracked
  const target = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), mat(0xd94826, { roughness: 0.38 }));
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

/* ==================== 5. SMART PLANT WATERING ==================== */
function buildPlant(ctx) {
  const potGroup = new THREE.Group();
  const pot = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.9, 1.45), mat(0x9a5b3c, { roughness: 0.78 }));
  pot.position.set(-0.75, 0.45, 0);
  const soil = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.14, 1.26), mat(0x452b1a, { roughness: 0.95 }));
  soil.position.set(-0.75, 0.86, 0);
  // Stylized plant stem + crisp leaves
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 1.15, 10), mat(0x16a34a, { roughness: 0.55 }));
  stem.position.set(-0.75, 1.45, 0);
  const leafGeo = new THREE.SphereGeometry(0.34, 14, 10);
  leafGeo.scale(1.4, 0.25, 0.75);
  const leafMat = mat(0x15803d, { roughness: 0.5 });
  const l1 = new THREE.Mesh(leafGeo, leafMat); l1.position.set(-0.4, 1.65, 0.12); l1.rotation.z = 0.4;
  const l2 = new THREE.Mesh(leafGeo, leafMat); l2.position.set(-1.1, 1.75, -0.08); l2.rotation.z = -0.35;
  const l3 = new THREE.Mesh(leafGeo, leafMat); l3.position.set(-0.72, 2.02, 0.2); l3.rotation.x = 0.3;
  potGroup.add(pot, soil, stem, l1, l2, l3);
  registerPart(ctx, 'pot', 'Planter Bed & Plant', 'Soil container receiving automated micro-irrigation', potGroup, [-0.6, 0, 0], [-0.75, 2.35, 0]);

  const moisture = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.78, 0.05), mat(0x18181b, { roughness: 0.45 }));
  moisture.position.set(-0.22, 1.08, 0.38);
  registerPart(ctx, 'moisture', 'Capacitive Soil Probe', 'Corrosion-proof analog moisture sensor', moisture, [0, 0.9, 0.45], [-0.22, 1.65, 0.38]);

  const tankGroup = new THREE.Group();
  const tank = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.15, 1.15), mat(0xe2f1fb, { transparent: true, opacity: 0.38, roughness: 0.15 }));
  tank.position.set(1.25, 0.575, 0);
  const water = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.72, 1.03), mat(0x0ea5e9, { transparent: true, opacity: 0.72, roughness: 0.15 }));
  water.position.set(1.25, 0.38, 0);
  const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.28, 16), mat(0xf4f4f5, { roughness: 0.35 }));
  pump.position.set(1.25, 0.18, 0);
  tankGroup.add(tank, water, pump);
  registerPart(ctx, 'pump', 'Water Tank & 5V Submersible Pump', 'Delivers timed irrigation pulse via silicone hose', tankGroup, [0.9, 0, 0], [1.25, 1.35, 0]);

  const controller = createArduinoUno();
  controller.position.set(0.2, 0.18, 1.3);
  registerPart(ctx, 'controller', 'Arduino Uno / ESP32', 'Monitors moisture hysteresis & schedules watering', controller, [0, 0.55, 0.9], [0.2, 0.55, 1.3]);

  const relay = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.25, 0.45), mat(0x2563eb, { roughness: 0.35 }));
  relay.position.set(1.18, 0.18, 1.2);
  registerPart(ctx, 'relay', '5V Relay Module', 'Isolates high-current motor pump from microcontroller', relay, [0.65, 0.55, 0.85], [1.18, 0.55, 1.2]);

  const dht = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.45, 0.2), mat(0xffffff, { roughness: 0.4 }));
  dht.position.set(-1.35, 1.25, 0.52);
  registerPart(ctx, 'dht', 'DHT22 Temp/Humidity', 'Measures ambient greenhouse microclimate', dht, [-0.8, 0.7, 0.6], [-1.35, 1.68, 0.52]);

  // Silicone water tube curve
  const hoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.25, 0.35, 0),
    new THREE.Vector3(1.15, 1.65, 0),
    new THREE.Vector3(0.2, 1.85, 0),
    new THREE.Vector3(-0.35, 1.35, 0),
  ]);
  const hose = new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 30, 0.055, 10, false), mat(0x38bdf8, { transparent: true, opacity: 0.62, roughness: 0.2 }));
  ctx.envGroup.add(hose);
  const droplet = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), mat(0x0284c7, { emissive: 0x38bdf8, emissiveIntensity: 0.7 }));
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

/* ==================== 6. QUADCOPTER DRONE ==================== */
function buildDrone(ctx) {
  const frame = new THREE.Group();
  frame.position.y = 1.6;
  const hub = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.22, 0.95), mat(0x1f2937, { roughness: 0.4, metalness: 0.35 }));
  frame.add(hub);
  const armAngles = [Math.PI / 4, -Math.PI / 4, (3 * Math.PI) / 4, -(3 * Math.PI) / 4];
  const props = [];
  const motorPos = [];
  armAngles.forEach((ang, i) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.08, 0.16), mat(0x272a30, { roughness: 0.35, metalness: 0.4 }));
    arm.rotation.y = ang;
    if (i < 2) frame.add(arm);
    const mx = Math.cos(ang) * 1.38;
    const mz = Math.sin(ang) * 1.38;
    motorPos.push([mx, mz]);
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.26, 20), mat(i < 2 ? 0xd94826 : 0x1d5fd6, { metalness: 0.7, roughness: 0.25 }));
    motor.position.set(mx, 0.16, mz);
    frame.add(motor);
    const propG = new THREE.Group();
    propG.position.set(mx, 0.32, mz);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.02, 0.13), mat(0x18181b, { transparent: true, opacity: 0.85 }));
    propG.add(blade);
    frame.add(propG);
    props.push(propG);
    // Guard ring
    const guard = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.025, 10, 28), mat(0x64748b, { roughness: 0.4 }));
    guard.rotation.x = Math.PI / 2;
    guard.position.set(mx, 0.26, mz);
    frame.add(guard);
  });
  registerPart(ctx, 'frame', '220mm X-Frame & Guards', 'Rigid lightweight composite quadcopter frame', frame, [0, 0, 0], [0, 2.3, 0]);

  const controller = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.12, 0.65), mat(0x006f74, { roughness: 0.35 }));
  controller.position.set(0, 1.76, 0);
  registerPart(ctx, 'controller', 'ESP32 / F4 Flight Controller', 'Runs 400Hz IMU PID stabilization & X-mix', controller, [0, 1.05, 0], [0, 2.08, 0]);

  const battery = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.26, 0.46), mat(0xfacc15, { roughness: 0.4 }));
  battery.position.set(0, 1.36, 0);
  registerPart(ctx, 'battery', '3S LiPo Battery 11.1V', 'High-discharge power pack strapped below deck', battery, [0, -0.75, 0], [0, 1.05, 0]);

  const motorsStub = new THREE.Group();
  registerPart(ctx, 'motors', 'Brushless Motors (×4 CW/CCW)', 'Counter-rotating thrust cancels yaw torque', motorsStub, [0, 0.45, 0], [1.38, 2.05, 1.38]);

  const altSensor = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.1, 16), mat(0x06b6d4, { emissive: 0x06b6d4, emissiveIntensity: 0.8 }));
  altSensor.position.set(0, 1.2, 0);
  const altBeam = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.2, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.15, side: THREE.DoubleSide, depthWrite: false }));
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

/* ==================== 7. SMART TRAFFIC AI ==================== */
function buildTraffic(ctx) {
  const road = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.14, 3.6), mat(0x3f444c, { roughness: 0.85 }));
  base.position.y = 0.07;
  road.add(base);
  // Crisp lane markings
  const stripeMat = mat(0xf4f4f0, { roughness: 0.5 });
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
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.75, 12), mat(0x272a30, { metalness: 0.6 }));
    shaft.position.y = 0.875;
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.78, 0.24), mat(0x18181b));
    box.position.y = 1.65;
    p.add(shaft, box);
    [0xef4444, 0xf59e0b, 0x22c55e].forEach((hex, idx) => {
      const m = mat(hex, { emissive: hex, emissiveIntensity: 0.15 });
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), m);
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
  const s1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.22), mat(0x0f766e));
  s1.position.set(-0.45, 0.28, -1.45);
  const s2 = s1.clone();
  s2.position.set(1.45, 0.28, 0.45);
  sensors.add(s1, s2);
  registerPart(ctx, 'sensors', 'IR Vehicle Detectors (×2)', 'Counts cars waiting along approach lanes', sensors, [0.55, 0.65, -0.5], [1.45, 0.65, 0.45]);

  const oled = createOLED('TRF');
  oled.position.set(1.25, 0.48, -1.2);
  registerPart(ctx, 'display', 'Countdown OLED & Buzzer', 'Displays safe crossing seconds & audio chime', oled, [0.75, 0.65, -0.75], [1.25, 0.9, -1.2]);

  // Moving mini cars
  const carA = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 0.58), mat(0xd94826, { roughness: 0.35 }));
  const carB = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.2, 0.32), mat(0x1d5fd6, { roughness: 0.35 }));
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

/* ==================== 8. WIND TURBINE STEM ==================== */
function buildWind(ctx) {
  const tower = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.18, 1.5), mat(0x272a30, { roughness: 0.45 }));
  base.position.y = 0.09;
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.22, 2.75, 22), mat(0xf4f4f0, { roughness: 0.35 }));
  mast.position.y = 1.48;
  tower.add(base, mast);
  registerPart(ctx, 'tower', 'Tapered Mast & Lab Base', 'Vibration-damped horizontal-axis turbine stand', tower, [0, -0.35, 0], [0, 0.4, 0.9]);

  const nacelle = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.42, 0.95), mat(0x0f766e, { roughness: 0.35 }));
  nacelle.position.set(0, 2.86, 0);
  registerPart(ctx, 'nacelle', 'Generator Nacelle', 'Converts shaft rotation to DC voltage via Faraday’s law', nacelle, [0, 0.85, -0.4], [0, 3.3, -0.2]);

  const rotor = new THREE.Group();
  rotor.position.set(0, 2.86, 0.56);
  const hub = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.36, 18), mat(0xd94826, { roughness: 0.35 }));
  hub.rotation.x = Math.PI / 2;
  rotor.add(hub);
  for (let i = 0; i < 3; i++) {
    const holder = new THREE.Group();
    holder.rotation.z = (i * Math.PI * 2) / 3;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.55, 0.045), mat(0xffffff, { roughness: 0.25 }));
    blade.position.y = 0.82;
    blade.rotation.y = 0.22;
    holder.add(blade);
    rotor.add(holder);
  }
  registerPart(ctx, 'blades', '3-Blade Aerodynamic Rotor', 'Adjustable pitch airfoil blades capture wind kinetic energy', rotor, [0, 0.85, 0.95], [1.1, 3.45, 0.65]);

  const load = new THREE.Group();
  const bb = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.14, 0.65), mat(0xf5f5f0, { roughness: 0.5 }));
  bb.position.set(1.25, 0.14, 0.35);
  const loadLeds = [];
  for (let i = 0; i < 4; i++) {
    const m = mat(0x22c55e, { emissive: 0x22c55e, emissiveIntensity: 0.9 });
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), m);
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
    const mw = Math.round((Number(v) * Number(v) / 100) * 1000);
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

export function buildArchetypeAssembly(archetype, ctx) {
  switch (archetype) {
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
