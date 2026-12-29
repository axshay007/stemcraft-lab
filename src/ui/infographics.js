function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const FLOW_BY_ARCHETYPE = {
  rover: [
    { icon: '👁️', title: 'SENSE', sub: 'Sonar eyes', color: '#0891b2', bg: '#ecfeff', tip: 'HC-SR04 sends sound waves and listens for echoes to measure distance.' },
    { icon: '🧠', title: 'THINK', sub: 'Arduino Uno', color: '#0f766e', bg: '#e9f6f4', tip: 'Checks: Is something closer than 26 cm? Pick Left or Right!' },
    { icon: '⚡', title: 'DRIVE', sub: 'L298N Driver', color: '#d97706', bg: '#fffbeb', tip: 'Boosts tiny signals into safe motor power using PWM speed control.' },
    { icon: '🛞', title: 'ACT', sub: '4 Wheels Spin', color: '#d94826', bg: '#fdf0ec', tip: 'Spins forward, backs up, or turns smoothly around obstacles!' },
  ],
  arm: [
    { icon: '🕹️', title: 'INPUT', sub: 'Joystick', color: '#0d9488', bg: '#f0fdfa', tip: 'Moving the stick sends smooth X/Y voltages to A0 & A1.' },
    { icon: '🧠', title: 'THINK', sub: 'Angle Math', color: '#1d5fd6', bg: '#edf3fd', tip: 'Maps input into smooth 0°–180° joint target angles.' },
    { icon: '⚙️', title: 'MOVE', sub: '4 Servos', color: '#d97706', bg: '#fffbeb', tip: 'Waist, shoulder & elbow swing smoothly to reach the target.' },
    { icon: '🤏', title: 'GRAB', sub: 'Claw Jaws', color: '#d94826', bg: '#fdf0ec', tip: 'Gripper closes gently to lift and drop classroom blocks!' },
  ],
  solar: [
    { icon: '☀️', title: 'SENSE', sub: '4 LDR Eyes', color: '#ca8a04', bg: '#fefce8', tip: 'Top, bottom, left & right sensors compare which side is brightest.' },
    { icon: '🧠', title: 'THINK', sub: 'Compare Light', color: '#0f766e', bg: '#e9f6f4', tip: 'Finds the brighter direction so the panel faces the sun directly.' },
    { icon: '🔄', title: 'AIM', sub: 'Pan-Tilt', color: '#d97706', bg: '#fffbeb', tip: 'Tiny servos tilt the frame to eliminate sensor shadows.' },
    { icon: '🔋', title: 'POWER', sub: '+35% Yield', color: '#15803d', bg: '#f0fdf4', tip: 'Direct sunlight produces higher voltage shown on the OLED!' },
  ],
  camera: [
    { icon: '📷', title: 'SEE', sub: 'Camera Lens', color: '#1d5fd6', bg: '#edf3fd', tip: 'Captures live video frames lit evenly by the RGB ring.' },
    { icon: '🤖', title: 'AI BRAIN', sub: 'Neural Model', color: '#4f46e5', bg: '#eef2ff', tip: 'Spots shapes & objects and scores confidence % on-device.' },
    { icon: '📺', title: 'SHOW', sub: 'OLED Screen', color: '#0891b2', bg: '#ecfeff', tip: 'Displays the predicted label and live FPS speed.' },
    { icon: '🎯', title: 'TRACK', sub: 'Servo Turret', color: '#d94826', bg: '#fdf0ec', tip: 'Rotates smoothly to keep the object centered in view!' },
  ],
  plant: [
    { icon: '🌱', title: 'PROBE', sub: 'Soil Moisture', color: '#15803d', bg: '#f0fdf4', tip: 'Reads how wet or dry the soil is right beside the roots.' },
    { icon: '🧠', title: 'CHECK', sub: 'Too Dry?', color: '#0f766e', bg: '#e9f6f4', tip: 'Compares reading against your plant’s safe moisture limit.' },
    { icon: '🔌', title: 'SWITCH', sub: 'Relay Gate', color: '#2563eb', bg: '#eff6ff', tip: 'Safely turns on the 5V mini water pump for a 2s burst.' },
    { icon: '💧', title: 'WATER', sub: 'Drip Hose', color: '#0284c7', bg: '#f0f9ff', tip: 'Delivers just enough water, then pauses to let soil soak!' },
  ],
  drone: [
    { icon: '⚖️', title: 'BALANCE', sub: 'IMU Gyro', color: '#0891b2', bg: '#ecfeff', tip: 'Senses tilt (roll, pitch, yaw) 400 times every second.' },
    { icon: '🧠', title: 'PID MATH', sub: 'Flight Chip', color: '#1d5fd6', bg: '#edf3fd', tip: 'Calculates instant speed fixes to keep the frame level.' },
    { icon: '⚡', title: 'ESCs', sub: 'Thrust Mix', color: '#d97706', bg: '#fffbeb', tip: 'Speeds up the lower side slightly to stop tilting.' },
    { icon: '🚁', title: 'HOVER', sub: '4 Props', color: '#d94826', bg: '#fdf0ec', tip: 'CW & CCW spinning blades lift smoothly in balance!' },
  ],
  traffic: [
    { icon: '🚗', title: 'COUNT', sub: 'IR Sensors', color: '#0d9488', bg: '#f0fdfa', tip: 'Detects waiting toy cars on Road A and Road B.' },
    { icon: '🧠', title: 'DECIDE', sub: 'AI Timer', color: '#1d5fd6', bg: '#edf3fd', tip: 'Busy lane earns a longer green signal automatically!' },
    { icon: '🟡', title: 'WARN', sub: 'Amber Phase', color: '#ca8a04', bg: '#fefce8', tip: 'Flashes yellow safely before switching traffic flow.' },
    { icon: '🟢', title: 'GO!', sub: 'Smooth Flow', color: '#15803d', bg: '#f0fdf4', tip: 'Cuts average waiting time compared to dumb fixed timers!' },
  ],
  wind: [
    { icon: '💨', title: 'WIND', sub: 'Airflow', color: '#0891b2', bg: '#ecfeff', tip: 'Moving air pushes against the angled airfoil blades.' },
    { icon: '🌀', title: 'SPIN', sub: '3 Blades', color: '#0f766e', bg: '#e9f6f4', tip: 'Converts linear wind speed into smooth spinning torque.' },
    { icon: '🧲', title: 'GENERATE', sub: 'Coil + Magnet', color: '#d97706', bg: '#fffbeb', tip: 'Faraday’s law turns magnetic motion into DC electricity.' },
    { icon: '💡', title: 'LIGHT UP', sub: 'LED Strip', color: '#15803d', bg: '#f0fdf4', tip: 'Stronger wind creates brighter LEDs & higher milliwatts!' },
  ],
  soccer: [
    { icon: '🕹️', title: 'HANDLE', sub: 'Radio Grp 5', color: '#1d5fd6', bg: '#edf3fd', tip: 'ACEBOTT joystick sends F/B/L/R + Red Button Kick (K) 50×/sec.' },
    { icon: '🧠', title: 'SPEED TRIM', sub: 'micro:bit', color: '#0f766e', bg: '#e9f6f4', tip: 'Adjusts LEFT_FWD/RIGHT_FWD (0–1023) so the bot drives straight.' },
    { icon: '⚡', title: '2× L298N', sub: 'Dual Drivers', color: '#d97706', bg: '#fffbeb', tip: 'Driver 1 spins wheels while Driver 2 powers the striker motor!' },
    { icon: '⚽', title: 'STRIKE!', sub: '150ms Kick', color: '#d94826', bg: '#fdf0ec', tip: 'Kicker fires forward 150ms, retracts 150ms, and buzzes the handle.' },
  ],
  sorter: [
    { icon: '🧲', title: 'PRE-SCAN', sub: 'Metal + IR', color: '#1d5fd6', bg: '#edf3fd', tip: 'Metal sensor watches the chute entrance while IR detects trapdoor arrival.' },
    { icon: '💧', title: 'MOISTURE', sub: '4s Check', color: '#0f766e', bg: '#e9f6f4', tip: 'If not metal, moisture probe (<500 = Wet) decides Wet vs Dry!' },
    { icon: '🔄', title: 'ROTATE', sub: '±120° Base', color: '#d97706', bg: '#fffbeb', tip: '28BYJ-48 stepper spins ±682 steps so Metal, Wet, or Dry bin aligns.' },
    { icon: '♻️', title: 'DROP!', sub: '3s Trapdoor', color: '#15803d', bg: '#f0fdf4', tip: 'Servo opens trapdoor 3s, drops item cleanly, and returns Home!' },
  ],
};

export function renderHowItWorksFlow(project) {
  const steps = FLOW_BY_ARCHETYPE[project.archetype] || FLOW_BY_ARCHETYPE.rover;
  return `
    <div class="flow-card">
      <div class="flow-head">
        <span>How It Works — Tap Any Step!</span>
        <span class="flow-loop-tag">Loops Forever ↻</span>
      </div>
      <div class="flow-diagram">
        ${steps
          .map(
            (st, i) => `
          <button type="button" class="flow-node ${i === 0 ? 'selected' : ''}" data-flow-idx="${i}" data-tip="${esc(st.tip)}" style="--node-color:${st.color};--node-bg:${st.bg};">
            <span class="flow-icon">${st.icon}</span>
            <span class="flow-title">${esc(st.title)}</span>
            <span class="flow-sub">${esc(st.sub)}</span>
          </button>
          ${i < steps.length - 1 ? `<span class="flow-arrow" aria-hidden="true"><span></span></span>` : ''}
        `
          )
          .join('')}
      </div>
      <div class="flow-tip" id="flow-tip-box">
        <strong>${steps[0].icon} ${esc(steps[0].title)}:</strong> ${esc(steps[0].tip)}
      </div>
    </div>
  `;
}

export function getPartVisual(partId, name = '') {
  const s = `${partId} ${name}`.toLowerCase();
  if (/battery|lipo|power|supply/.test(s)) return { icon: '🔋', bg: '#fef2f2', color: '#dc2626' };
  if (/arduino|esp32|controller|sbc|flight/.test(s)) return { icon: '🧠', bg: '#e9f6f4', color: '#0f766e' };
  if (/driver|l298|relay|esc/.test(s)) return { icon: '⚡', bg: '#fff7ed', color: '#ea580c' };
  if (/wheel|motor/.test(s)) return { icon: '🛞', bg: '#fefce8', color: '#ca8a04' };
  if (/ultrasonic|sonar|lidar|tof/.test(s)) return { icon: '👀', bg: '#ecfeff', color: '#0891b2' };
  if (/servo|gimbal|arm/.test(s)) return { icon: '🦾', bg: '#eef2ff', color: '#4f46e5' };
  if (/camera|vision/.test(s)) return { icon: '📷', bg: '#edf3fd', color: '#1d5fd6' };
  if (/solar|panel|ldr/.test(s)) return { icon: '☀️', bg: '#fefce8', color: '#ca8a04' };
  if (/oled|display|screen/.test(s)) return { icon: '📺', bg: '#ecfeff', color: '#0284c7' };
  if (/pump|water|tank|pot|plant/.test(s)) return { icon: '💧', bg: '#f0f9ff', color: '#0284c7' };
  if (/moisture|dht|aqi|sensor|ir/.test(s)) return { icon: '📡', bg: '#f0fdf4', color: '#15803d' };
  if (/led|light|ring/.test(s)) return { icon: '💡', bg: '#fef9c3', color: '#b45309' };
  if (/blade|wind|nacelle|tower/.test(s)) return { icon: '🌀', bg: '#ecfeff', color: '#0f766e' };
  if (/joystick/.test(s)) return { icon: '🕹️', bg: '#f5f3ff', color: '#6d28d9' };
  if (/chassis|frame|base|road/.test(s)) return { icon: '🧱', bg: '#f4f4f5', color: '#3f3f46' };
  return { icon: '🔧', bg: '#f4f4f5', color: '#3f3f46' };
}

export function renderWiringInfographic(project) {
  const conns = project.connections || [];
  // Group unique part nodes neatly into 4 schematic corners around central Brain
  const uniqueParts = [];
  for (const w of conns) {
    if (!uniqueParts.includes(w.fromPart)) uniqueParts.push(w.fromPart);
    if (!uniqueParts.includes(w.toPart)) uniqueParts.push(w.toPart);
  }
  const brainId =
    uniqueParts.find((p) => /controller|sbc|meter/.test(p)) || uniqueParts[0] || 'controller';
  const others = uniqueParts.filter((p) => p !== brainId);

  const coords = { [brainId]: { x: 220, y: 120, label: brainId.toUpperCase(), icon: '🧠', bg: '#0f766e', fg: '#ffffff' } };
  const slots = [
    { x: 64, y: 52 },
    { x: 64, y: 188 },
    { x: 376, y: 52 },
    { x: 376, y: 188 },
    { x: 220, y: 28 },
    { x: 220, y: 212 },
  ];
  others.slice(0, slots.length).forEach((pid, i) => {
    const comp = project.components.find((c) => c.partId === pid);
    const vis = getPartVisual(pid, comp?.name || pid);
    coords[pid] = {
      x: slots[i].x,
      y: slots[i].y,
      label: pid.toUpperCase(),
      icon: vis.icon,
      bg: vis.bg,
      fg: '#18181b',
    };
  });

  const linesSvg = conns
    .map((w, idx) => {
      const a = coords[w.fromPart];
      const b = coords[w.toPart];
      if (!a || !b) return '';
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2 + (idx % 2 === 0 ? -18 : 18);
      const pathD = `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;
      return `
        <g class="svg-wire" data-wire="${esc(w.wireId)}">
          <path d="${pathD}" fill="none" stroke="${esc(w.hex)}" stroke-width="3.5" stroke-linecap="round" opacity="0.88" />
          <circle r="4" fill="#ffffff" stroke="${esc(w.hex)}" stroke-width="2">
            <animateMotion dur="${1.8 + (idx % 3) * 0.4}s" repeatCount="indefinite" path="${pathD}" />
          </circle>
        </g>
      `;
    })
    .join('');

  const nodesSvg = Object.entries(coords)
    .map(([pid, n]) => {
      const isBrain = pid === brainId;
      const rw = isBrain ? 104 : 92;
      const rh = isBrain ? 54 : 44;
      return `
        <g class="svg-node" transform="translate(${n.x - rw / 2}, ${n.y - rh / 2})">
          <rect width="${rw}" height="${rh}" rx="12" fill="${n.bg}" stroke="${isBrain ? '#0a524c' : '#d8d4c8'}" stroke-width="1.8" />
          <text x="${rw / 2}" y="${isBrain ? 24 : 20}" text-anchor="middle" font-size="16">${n.icon}</text>
          <text x="${rw / 2}" y="${isBrain ? 43 : 35}" text-anchor="middle" font-size="10" font-weight="700" font-family="Space Grotesk, sans-serif" fill="${n.fg}">${esc(n.label)}</text>
        </g>
      `;
    })
    .join('');

  return `
    <div class="wire-map-card">
      <div class="flow-head">
        <span>Visual Wire Map — Hover Wires to Trace in 3D!</span>
        <span class="flow-loop-tag">${conns.length} wires</span>
      </div>
      <svg viewBox="0 0 440 240" class="wire-map-svg" role="img" aria-label="Interactive wiring diagram">
        <defs>
          <pattern id="dotGrid" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#dcd8cc" />
          </pattern>
        </defs>
        <rect width="440" height="240" rx="12" fill="url(#dotGrid)" />
        ${linesSvg}
        ${nodesSvg}
      </svg>
    </div>
  `;
}

const STEP_ICONS = ['🔩', '🔋', '🧠', '👀', '🚀', '✨'];

export function renderVisualStepTimeline(project, doneSteps) {
  const total = project.steps.length;
  const completed = project.steps.filter((_, i) => doneSteps.has(`${project.id}-${i}`)).length;
  const pct = Math.round((completed / Math.max(1, total)) * 100);
  return `
    <div class="visual-progress-pill">
      <div class="vp-top">
        <span>🎯 Mission Progress</span>
        <span>${completed} / ${total} (${pct}%)</span>
      </div>
      <div class="syllabus-bar"><div class="syllabus-bar-fill" style="width:${pct}%;background:var(--success);"></div></div>
    </div>
    <div class="visual-steps-grid">
      ${project.steps
        .map((st, idx) => {
          const key = `${project.id}-${idx}`;
          const done = doneSteps.has(key);
          const icon = STEP_ICONS[idx % STEP_ICONS.length];
          return `
            <button type="button" class="vstep-card ${done ? 'done' : ''}" data-step-key="${esc(key)}">
              <div class="vstep-top">
                <span class="vstep-badge">STEP ${idx + 1}</span>
                <span class="vstep-check">${done ? '✓' : 'Tap'}</span>
              </div>
              <div class="vstep-icon">${icon}</div>
              <div class="vstep-title">${esc(st.title)}</div>
              <div class="vstep-hint">${esc(st.detail.split('.')[0])}.</div>
            </button>
          `;
        })
        .join('')}
    </div>
  `;
}

export const UNIT_VISUALS = {
  'Foundations & Sensors': { icon: '💡', color: '#ca8a04', bg: '#fefce8' },
  'Games & Mechanics': { icon: '🎮', color: '#d94826', bg: '#fdf0ec' },
  'Manual & Control': { icon: '🕹️', color: '#1d5fd6', bg: '#edf3fd' },
  'Autonomous Robots': { icon: '🤖', color: '#0f766e', bg: '#e9f6f4' },
  'Safety Robots': { icon: '🚒', color: '#dc2626', bg: '#fef2f2' },
  'Smart Automation': { icon: '🏠', color: '#0891b2', bg: '#ecfeff' },
  'App Development': { icon: '📱', color: '#7c3aed', bg: '#f5f3ff' },
  'Wireless & Security': { icon: '📶', color: '#15803d', bg: '#f0fdf4' },
};

export function renderUnitJourneyCards(syllabus, doneClasses, activeGroup) {
  const groups = Object.keys(UNIT_VISUALS);
  return `
    <div class="unit-map-grid">
      ${groups
        .map((grp) => {
          const rows = syllabus.filter((r) => r.group === grp);
          const done = rows.filter((r) => doneClasses.has(r.cls)).length;
          const pct = rows.length ? Math.round((done / rows.length) * 100) : 0;
          const vis = UNIT_VISUALS[grp];
          const isActive = activeGroup === grp;
          const dash = 88;
          const offset = dash - (dash * pct) / 100;
          return `
            <button type="button" class="unit-card ${isActive ? 'active' : ''}" data-syl-group="${esc(grp)}" style="--u-color:${vis.color};--u-bg:${vis.bg};">
              <div class="unit-card-top">
                <span class="unit-icon">${vis.icon}</span>
                <svg class="unit-ring" viewBox="0 0 36 36" width="32" height="32">
                  <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(0,0,0,0.08)" stroke-width="3.5" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="${vis.color}" stroke-width="3.5" stroke-dasharray="${dash}" stroke-dashoffset="${offset}" stroke-linecap="round" transform="rotate(-90 18 18)" />
                </svg>
              </div>
              <div class="unit-title">${esc(grp)}</div>
              <div class="unit-meta">${rows.length} classes · ${done}/${rows.length} done</div>
            </button>
          `;
        })
        .join('')}
    </div>
  `;
}
