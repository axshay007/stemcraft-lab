import { PARALLEL_FOUNDATIONS } from '../data/mechanicsModules.js';
import { AI_SYLLABUS_MODULES } from '../data/aiModules.js';
import { AERO_SYLLABUS_MODULES } from '../data/aeroModules.js';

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
  seesaw: [
    { icon: '🔺', title: 'FULCRUM', sub: 'Center Pivot', color: '#1d5fd6', bg: '#edf3fd', tip: 'Step 7: Pass the short axle through the fulcrum stand so the beam rests cleanly in the middle.' },
    { icon: '⚖️', title: 'BALANCE', sub: 'Equal Weights', color: '#0f766e', bg: '#e9f6f4', tip: 'Put 1 weight on each seat tray at equal distances — the seesaw levels out at 0°!' },
    { icon: '🪨', title: 'TILT', sub: 'Load vs Effort', color: '#d94826', bg: '#fdf0ec', tip: 'Add extra weight on one side — it drops down while lifting the other side up!' },
    { icon: '📏', title: 'DISTANCE', sub: 'Slide Seat', color: '#d97706', bg: '#fffbeb', tip: 'Move a heavy block closer to the center fulcrum so a smaller block far away can balance it!' },
  ],
  towtruck: [
    { icon: '🪝', title: 'HOOK LOAD', sub: 'Cargo Crate', color: '#15803d', bg: '#f0fdf4', tip: 'Attach the rescue weight hook to the nylon cable hanging off the rear boom.' },
    { icon: '🌀', title: 'WINCH', sub: 'Turn Spool', color: '#d97706', bg: '#fffbeb', tip: 'Turning the winch drum winds the cable shorter as pulling tension travels up the boom.' },
    { icon: '⭕', title: 'PULLEY', sub: 'Top Sheave', color: '#0f766e', bg: '#e9f6f4', tip: 'The grooved top pulley wheel smoothly redirects your pull into vertical lifting!' },
    { icon: '🚚', title: 'ROLL TOW', sub: '4 Wheels', color: '#d94826', bg: '#fdf0ec', tip: 'With cargo lifted clear of the ground, 4 low-friction wheels roll the truck forward!' },
  ],
  rickshaw: [
    { icon: '🔩', title: 'REAR AXLE', sub: 'Twin Wheels', color: '#0f766e', bg: '#e9f6f4', tip: 'Both rear wheels turn together on a smooth solid steel axle shaft.' },
    { icon: '🚲', title: 'STEER FORK', sub: 'Front Wheel', color: '#d97706', bg: '#fffbeb', tip: 'Turning the handlebar pivots the single front wheel to steer smoothly.' },
    { icon: '🛞', title: 'ROLLING', sub: 'Tiny Friction', color: '#1d5fd6', bg: '#edf3fd', tip: 'Round wheels roll effortlessly across a ramp instead of scraping flat!' },
    { icon: '🏁', title: 'CARRY LOAD', sub: '3-Pt Balance', color: '#d94826', bg: '#fdf0ec', tip: 'Three wheels form a stable triangle carrying passenger weights safely!' },
  ],
  leverlab: [
    { icon: '🏋️', title: 'PICK LOAD', sub: '0.5 / 1 / 1.5 kg', color: '#d94826', bg: '#fdf0ec', tip: 'Experiment 2: Test lifting 0.5 kg, 1 kg, and 1.5 kg at the center fulcrum.' },
    { icon: '📏', title: 'PIPE SIZE', sub: '1 / 2 / 3 Pipes', color: '#1d5fd6', bg: '#edf3fd', tip: 'Experiment 3: Swap Short (1 pipe), Medium (2 pipes), and Long (3 pipes) levers.' },
    { icon: '🩺', title: 'SPRING SCALE', sub: 'Pull Force', color: '#d97706', bg: '#fffbeb', tip: 'Read how many kgf of pulling effort shows on the spring scale needle.' },
    { icon: '💡', title: 'DISCOVER', sub: 'Long = Easier!', color: '#15803d', bg: '#f0fdf4', tip: 'Longer effort arm (3 pipes) lifts 2 kg using way less effort!' },
  ],
  gearlab: [
    { icon: '⛓️', title: 'WITH CHAIN', sub: 'Same Way ↻↻', color: '#15803d', bg: '#f0fdf4', tip: 'Experiment 1A: Connect Gear A & B with a chain — both turn the SAME direction!' },
    { icon: '⚙️', title: 'MESHED', sub: 'Opposite ↻↺', color: '#d94826', bg: '#fdf0ec', tip: 'Experiment 1B: Touch Gear A & B teeth side-by-side — they turn OPPOSITE ways!' },
    { icon: '🔄', title: '3-GEAR A·B·C', sub: 'Flip & Match', color: '#1d5fd6', bg: '#edf3fd', tip: 'Experiment 4: Turn Gear A Left or Right → Gear B flips opposite & Gear C matches A!' },
    { icon: '🚀', title: 'OBSERVE', sub: 'Count Teeth', color: '#0f766e', bg: '#e9f6f4', tip: 'Smaller gears spin faster than bigger gears to speed up or slow down robots!' },
  ],
  pulleylab: [
    { icon: '⚖️', title: 'LOADS', sub: '0.5 / 1 / 1.5 kg', color: '#d94826', bg: '#fdf0ec', tip: 'Clip 0.5 kg, 1 kg, or 1.5 kg weights onto the lifting hook.' },
    { icon: '🔵', title: 'FIXED 1×', sub: 'Pull Down', color: '#1d5fd6', bg: '#edf3fd', tip: 'Experiment 2: Single fixed pulley changes pull direction (1 kg load ≈ 1 kgf effort).' },
    { icon: '🟢', title: 'DOUBLE 2×', sub: '2 Strands', color: '#0f766e', bg: '#e9f6f4', tip: 'Experiment 5: Double pulley shares the weight across two rope strands!' },
    { icon: '✨', title: 'HALF EFFORT', sub: '50% Easier!', color: '#15803d', bg: '#f0fdf4', tip: 'Lifting 1.5 kg on a double pulley takes only ~0.75 kgf on your spring scale!' },
  ],
  ramp: [
    { icon: '📐', title: 'SET SLOPE', sub: '15° / 30° / 45°', color: '#1d5fd6', bg: '#edf3fd', tip: 'Lock the angled support into a low (15°), medium (30°), or steep (45°) notch.' },
    { icon: '🛒', title: 'ROLL OR SLIDE', sub: 'Test Friction', color: '#0f766e', bg: '#e9f6f4', tip: 'Wheels roll effortlessly up the ramp; a flat block drags with high sliding friction.' },
    { icon: '🩺', title: 'MEASURE', sub: 'Spring Scale', color: '#d97706', bg: '#fffbeb', tip: 'Pulling up a gentle 15° slope needs ~0.26 kgf for 1 kg instead of 1.0 kgf straight up!' },
    { icon: '🤖', title: 'ROVER LINK', sub: 'Hill Climbing', color: '#d94826', bg: '#fdf0ec', tip: 'Why real robots need high-grip tires & geared torque to climb steep ramps!' },
  ],
  camcrank: [
    { icon: '🔄', title: 'SPIN CRANK', sub: 'Rotary Input', color: '#1d5fd6', bg: '#edf3fd', tip: 'Turn the hand crank (or continuous DC motor) in a steady circle.' },
    { icon: '🥚', title: 'OVAL CAM', sub: 'Lobe Bump', color: '#d94826', bg: '#fdf0ec', tip: 'Because the cam is egg-shaped, its high bump sweeps past the follower once per turn!' },
    { icon: '↕️', title: 'FOLLOWER', sub: 'Push Up/Down', color: '#0f766e', bg: '#e9f6f4', tip: 'Guide channels keep the follower sliding straight up and down cleanly.' },
    { icon: '🚩', title: 'AUTOMATE!', sub: 'Wave & Tap', color: '#15803d', bg: '#f0fdf4', tip: 'Animates waving robots, pumpjacks & drumsticks using just 1 spinning shaft!' },
  ],
  linkage: [
    { icon: '🤏', title: 'SQUEEZE', sub: 'Base Input', color: '#1d5fd6', bg: '#edf3fd', tip: 'A gentle push or squeeze slides the lower rear pivot pin forward.' },
    { icon: '✂️', title: 'X-SCISSOR', sub: 'Pantograph', color: '#d97706', bg: '#fffbeb', tip: 'Crossed rigid bars expand outward like lazy-tongs to multiply your reach!' },
    { icon: '🦞', title: 'PINCH CLAW', sub: 'Mirror Jaws', color: '#d94826', bg: '#fdf0ec', tip: 'Linkages pull both curved jaws together symmetrically at the same angle.' },
    { icon: '🧊', title: 'GRAB LOAD', sub: 'Lift Cube', color: '#0f766e', bg: '#e9f6f4', tip: 'Same linkage geometry used in VEX GO claws & servo robotic manipulators!' },
  ],
  rackpinion: [
    { icon: '🔵', title: 'PINION 12T', sub: 'Rotary Spin', color: '#1d5fd6', bg: '#edf3fd', tip: 'Spin the round blue Pinion gear clockwise or counter-clockwise.' },
    { icon: '🟥', title: 'TEETH MESH', sub: 'Grip Track', color: '#d94826', bg: '#fdf0ec', tip: 'Round gear teeth interlock smoothly into the straight teeth of the red Rack bar.' },
    { icon: '↔️', title: 'SLIDE LINE', sub: 'Open / Shut', color: '#0f766e', bg: '#e9f6f4', tip: 'Rotary spin becomes exact left-to-right linear travel (gates & steering!).' },
    { icon: '🔩', title: 'WORM BONUS', sub: 'High Torque', color: '#15803d', bg: '#f0fdf4', tip: 'Spiral worm gears lock heavy loads in place so arms never drop backward!' },
  ],
  emotioncam: [
    { icon: '📷', title: 'SCAN FACE', sub: 'Webcam Lens', color: '#1d5fd6', bg: '#edf3fd', tip: 'PictoBlox / mBlock webcam reads 68 landmarks around eyes, brows & mouth.' },
    { icon: '😊', title: 'EMOTION', sub: 'Happy / Surp', color: '#d94826', bg: '#fdf0ec', tip: 'Measures smile curve and eyebrow height to classify mood %.' },
    { icon: '🧩', title: 'AI BLOCKS', sub: 'If Happy →', color: '#0f766e', bg: '#e9f6f4', tip: 'Visual blocks choose sprite reaction & hardware mood code.' },
    { icon: '🌈', title: 'GLOW LED', sub: 'Matrix + Ring', color: '#15803d', bg: '#f0fdf4', tip: 'Lights RGB halo green/amber and draws matching emoji on LED screen!' },
  ],
  neuralnet: [
    { icon: '🔤', title: 'INPUTS', sub: '4 Nodes', color: '#0891b2', bg: '#ecfeff', tip: 'Encodes speech tokens, text prompts & camera features as numbers.' },
    { icon: '🕸️', title: 'HIDDEN', sub: 'Synaptic W', color: '#d94826', bg: '#fdf0ec', tip: 'Layers multiply weights & attention scores to discover deep patterns.' },
    { icon: '⚖️', title: 'LOGITS', sub: 'Confidence %', color: '#d97706', bg: '#fffbeb', tip: 'Scores every candidate class or next token probability.' },
    { icon: '🗣️', title: 'AI OUTPUT', sub: 'Gemini / TTS', color: '#15803d', bg: '#f0fdf4', tip: 'Delivers final smart answer, translation, or Speech Symphony voice!' },
  ],
  waterrocket: [
    { icon: '💧', title: '33% WATER', sub: 'Propellant', color: '#0284c7', bg: '#e0f2fe', tip: 'Fill 2L bottle 1/3 with water — leaving 2/3 room for compressed air.' },
    { icon: '🚲', title: 'PUMP 50 PSI', sub: 'Air Energy', color: '#d97706', bg: '#fffbeb', tip: 'Bicycle pump squeezes air tightly above the water column on the PVC pad.' },
    { icon: '🚀', title: 'JET BLAST', sub: '3rd Law', color: '#d94826', bg: '#fdf0ec', tip: 'Pulling the release pin blasts water DOWN so the rocket launches UP!' },
    { icon: '🎯', title: '4 FINS + CG', sub: 'Straight Up', color: '#0f766e', bg: '#e9f6f4', tip: 'Nose cone clay + 4 rear fins keep the rocket arrow-straight at 34 m!' },
  ],
  chuckglider: [
    { icon: '💪', title: 'THRUST', sub: 'Toss / Prop', color: '#16a34a', bg: '#f0fdf4', tip: 'Your forward toss (or rubber-band prop) creates airspeed over the wing.' },
    { icon: '🕊️', title: 'LIFT', sub: 'Wide Wing', color: '#0284c7', bg: '#e0f2fe', tip: 'Air deflected downward by the wing & angle of attack lifts the plane up!' },
    { icon: '⚖️', title: 'NOSE CLAY', sub: 'CG @ 30%', color: '#d97706', bg: '#fffbeb', tip: 'Balancing at front 1/3 wing chord stops stalls and extends glide!' },
    { icon: '📐', title: 'ELEVONS', sub: '+3° Flare', color: '#d94826', bg: '#fdf0ec', tip: 'Up-bent tail tabs keep the nose smoothly level for long flights.' },
  ],
  rctrainer: [
    { icon: '🕹️', title: 'STICKS', sub: 'Roll/Pitch/Yaw', color: '#1d5fd6', bg: '#edf3fd', tip: 'Pilot sticks send PWM commands for Roll, Pitch, Yaw & Throttle.' },
    { icon: '🦾', title: '3× SG90', sub: 'Servo Horns', color: '#0f766e', bg: '#e9f6f4', tip: 'Micro servos push control horns on opposing ailerons, elevator & rudder.' },
    { icon: '🌬️', title: 'AIRFLOW', sub: 'Deflects Air', color: '#d97706', bg: '#fffbeb', tip: 'Right aileron UP + Left aileron DOWN pushes left wing up to bank right!' },
    { icon: '🛩️', title: 'FORCE TEST', sub: 'Safe Flight', color: '#d94826', bg: '#fdf0ec', tip: 'Flite Test pre-flight check verifies every surface pushes air the right way.' },
  ],
  modelrocket: [
    { icon: '🔥', title: '1. BOOST', sub: 'Motor Thrust', color: '#d94826', bg: '#fdf0ec', tip: 'Certified solid motor accelerates rocket smoothly off steel launch rod.' },
    { icon: '⚖️', title: '2. CG > CP', sub: '1.5 Cal Stable', color: '#0284c7', bg: '#e0f2fe', tip: 'Gold CG stays ahead of Cyan CP so swept fins point rocket into wind.' },
    { icon: '📈', title: '3. COAST', sub: 'Apogee Peak', color: '#d97706', bg: '#fffbeb', tip: 'Rocket coasts upward after burnout until velocity reaches 0 m/s at apogee.' },
    { icon: '🪂', title: '4. CHUTE', sub: 'Safe Landing', color: '#15803d', bg: '#f0fdf4', tip: 'Wadding shields parachute as delay charge pops nose cone for soft landing!' },
  ],
  rocketavionics: [
    { icon: '📡', title: 'BMP280', sub: 'I2C Altitude', color: '#7c3aed', bg: '#f5f3ff', tip: 'Samples air pressure 50×/sec via payload wall static vent holes.' },
    { icon: '🧭', title: 'MPU6050', sub: '2.2G Launch', color: '#0284c7', bg: '#e0f2fe', tip: 'Detects boost acceleration & nose pitch-over as rocket crests apogee.' },
    { icon: '💾', title: 'ESP32 + SD', sub: '50Hz Log', color: '#0f766e', bg: '#e9f6f4', tip: 'Dual-check detects Peak − Current > 1.5m and saves black-box CSV.' },
    { icon: '🔓', title: 'SG90 LATCH', sub: 'Pyro-Free!', color: '#d94826', bg: '#fdf0ec', tip: 'Rotates 90° to pop spring parachute hatch—zero black powder needed!' },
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
  if (/arduino|esp32|controller|sbc|flight|bridge/.test(s)) return { icon: '🧠', bg: '#e9f6f4', color: '#0f766e' };
  if (/input/.test(s)) return { icon: '🔤', bg: '#ecfeff', color: '#0891b2' };
  if (/hidden/.test(s)) return { icon: '🕸️', bg: '#fdf0ec', color: '#d94826' };
  if (/output/.test(s)) return { icon: '🗣️', bg: '#f0fdf4', color: '#15803d' };
  if (/driver|l298|relay|esc/.test(s)) return { icon: '⚡', bg: '#fff7ed', color: '#ea580c' };
  if (/fulcrum|pivot/.test(s)) return { icon: '🔺', bg: '#edf3fd', color: '#1d5fd6' };
  if (/beam|lever|pipe/.test(s)) return { icon: '📏', bg: '#fdf0ec', color: '#d94826' };
  if (/weight|load|kg/.test(s)) return { icon: '🏋️', bg: '#fffbeb', color: '#b45309' };
  if (/pulley|winch|boom|sheave/.test(s)) return { icon: '⭕', bg: '#e9f6f4', color: '#0f766e' };
  if (/cam/.test(s)) return { icon: '🥚', bg: '#fdf0ec', color: '#d94826' };
  if (/crank/.test(s)) return { icon: '🕹️', bg: '#fffbeb', color: '#b45309' };
  if (/follower|flag/.test(s)) return { icon: '🚩', bg: '#e9f6f4', color: '#0f766e' };
  if (/linkage|scissor/.test(s)) return { icon: '✂️', bg: '#fffbeb', color: '#b45309' };
  if (/claw|jaw/.test(s)) return { icon: '🦞', bg: '#fdf0ec', color: '#d94826' };
  if (/cube/.test(s)) return { icon: '🧊', bg: '#ecfeff', color: '#0891b2' };
  if (/pinion|gear|chain|sprocket|worm/.test(s)) return { icon: '⚙️', bg: '#edf3fd', color: '#1d5fd6' };
  if (/rack|rail|ramp/.test(s)) return { icon: '📐', bg: '#fdf0ec', color: '#d94826' };
  if (/scale|spring/.test(s)) return { icon: '🩺', bg: '#fefce8', color: '#ca8a04' };
  if (/axle/.test(s)) return { icon: '🔩', bg: '#f4f4f5', color: '#3f3f46' };
  if (/canopy/.test(s)) return { icon: '🚕', bg: '#fef9c3', color: '#b45309' };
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
  if (/nose/.test(s)) return { icon: '🔺', bg: '#fdf0ec', color: '#d94826' };
  if (/bottle|nozzle/.test(s)) return { icon: '🥤', bg: '#e0f2fe', color: '#0284c7' };
  if (/parachute|recovery|chute/.test(s)) return { icon: '🪂', bg: '#fffbeb', color: '#d97706' };
  if (/wing|aileron|elevon|tail/.test(s)) return { icon: '🛩️', bg: '#e0f2fe', color: '#0284c7' };
  if (/propeller|\bprop\b/.test(s)) return { icon: '🌀', bg: '#fefce8', color: '#ca8a04' };
  if (/fin/.test(s)) return { icon: '📐', bg: '#edf3fd', color: '#1d5fd6' };
  if (/barometer|bmp280/.test(s)) return { icon: '🌡️', bg: '#f5f3ff', color: '#7c3aed' };
  if (/imu|mpu6050/.test(s)) return { icon: '🧭', bg: '#e0f2fe', color: '#0284c7' };
  if (/gps/.test(s)) return { icon: '🛰️', bg: '#edf3fd', color: '#1d5fd6' };
  if (/\bsd\b|logger/.test(s)) return { icon: '💾', bg: '#e9f6f4', color: '#0f766e' };
  if (/pad|sled|fuselage|body|airframe|rubber/.test(s)) return { icon: '🚀', bg: '#fdf0ec', color: '#d94826' };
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

function buildSeesawSvg() {
  return `
    <svg viewBox="0 0 260 118" class="mech-svg" role="img" aria-label="Seesaw Lever and Fulcrum diagram">
      <rect width="260" height="118" rx="10" class="mech-svg-bg" />
      <path d="M 10 24 H 250 M 10 48 H 250 M 10 72 H 250 M 10 96 H 250" stroke="currentColor" opacity="0.07" stroke-width="1" />
      <!-- Blue Fulcrum Base & Upright -->
      <rect x="98" y="92" width="64" height="11" rx="4" fill="#2563eb" />
      <polygon points="116,94 144,94 137,54 123,54" fill="#2563eb" />
      <!-- Red Lever Beam (tilted playfully) -->
      <g transform="translate(130, 56) rotate(-9)">
        <rect x="-98" y="-8" width="196" height="16" rx="6" fill="#e11d48" />
        <rect x="-94" y="-16" width="32" height="10" rx="4" fill="#f59e0b" />
        <rect x="62" y="-16" width="32" height="10" rx="4" fill="#0d9488" />
        <rect x="-86" y="-30" width="16" height="14" rx="3" fill="#334155" />
        <rect x="70" y="-26" width="14" height="10" rx="3" fill="#0f766e" />
      </g>
      <!-- Short Axle Pin -->
      <circle cx="130" cy="56" r="6" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
      <text x="130" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d5fd6">Step 7: Short Axle in Fulcrum</text>
      <line x1="130" y1="22" x2="130" y2="48" stroke="#1d5fd6" stroke-width="1.5" stroke-dasharray="3 2" />
    </svg>
  `;
}

function buildTowTruckSvg() {
  return `
    <svg viewBox="0 0 260 118" class="mech-svg" role="img" aria-label="Tow Truck Pulley Crane diagram">
      <rect width="260" height="118" rx="10" class="mech-svg-bg" />
      <line x1="18" y1="98" x2="242" y2="98" stroke="currentColor" opacity="0.16" stroke-width="2" />
      <rect x="50" y="64" width="118" height="16" rx="5" fill="#2563eb" />
      <rect x="52" y="34" width="48" height="34" rx="8" fill="#d94826" />
      <rect x="58" y="40" width="22" height="16" rx="3" fill="#bae6fd" />
      <line x1="146" y1="66" x2="196" y2="22" stroke="#f59e0b" stroke-width="7" stroke-linecap="round" />
      <circle cx="144" cy="58" r="8" fill="#0f766e" />
      <circle cx="196" cy="22" r="9" fill="#0f766e" stroke="#f59e0b" stroke-width="2.5" />
      <line x1="144" y1="50" x2="196" y2="14" stroke="#94a3b8" stroke-width="2" />
      <line x1="196" y1="30" x2="196" y2="62" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2" />
      <rect x="182" y="62" width="28" height="24" rx="4" fill="#16a34a" />
      <text x="196" y="77" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">LOAD</text>
      <circle cx="76" cy="84" r="14" fill="#1e293b" />
      <circle cx="76" cy="84" r="6" fill="#f59e0b" />
      <circle cx="146" cy="84" r="14" fill="#1e293b" />
      <circle cx="146" cy="84" r="6" fill="#f59e0b" />
    </svg>
  `;
}

function buildRickshawSvg() {
  return `
    <svg viewBox="0 0 260 118" class="mech-svg" role="img" aria-label="Rickshaw Wheel and Axle diagram">
      <rect width="260" height="118" rx="10" class="mech-svg-bg" />
      <line x1="18" y1="98" x2="242" y2="98" stroke="currentColor" opacity="0.16" stroke-width="2" />
      <line x1="94" y1="24" x2="84" y2="66" stroke="#475569" stroke-width="3" />
      <line x1="176" y1="24" x2="180" y2="68" stroke="#475569" stroke-width="3" />
      <rect x="82" y="16" width="102" height="11" rx="5" fill="#facc15" />
      <path d="M 76 64 H 184 L 194 78 H 72 Z" fill="#0f766e" />
      <rect x="144" y="46" width="32" height="18" rx="4" fill="#d94826" />
      <line x1="88" y1="42" x2="72" y2="82" stroke="#334155" stroke-width="4" stroke-linecap="round" />
      <line x1="78" y1="42" x2="98" y2="42" stroke="#1e293b" stroke-width="4" stroke-linecap="round" />
      <circle cx="72" cy="83" r="14" fill="#1f2937" />
      <circle cx="72" cy="83" r="6" fill="#facc15" />
      <circle cx="174" cy="83" r="15" fill="#1f2937" />
      <circle cx="174" cy="83" r="6.5" fill="#facc15" />
      <text x="128" y="110" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">Smooth Rolling Wheel &amp; Axle ➔</text>
    </svg>
  `;
}

function renderGearSvgShape(cx, cy, r, teeth, fill, rotDeg = 0) {
  const pts = [];
  const step = (Math.PI * 2) / teeth;
  const rOut = r + 5;
  const rIn = r - 4;
  for (let i = 0; i < teeth; i++) {
    const a = i * step + (rotDeg * Math.PI) / 180;
    const p1 = [cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn];
    const p2 = [cx + Math.cos(a + step * 0.22) * rOut, cy + Math.sin(a + step * 0.22) * rOut];
    const p3 = [cx + Math.cos(a + step * 0.52) * rOut, cy + Math.sin(a + step * 0.52) * rOut];
    const p4 = [cx + Math.cos(a + step * 0.72) * rIn, cy + Math.sin(a + step * 0.72) * rIn];
    pts.push(p1, p2, p3, p4);
  }
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') + ' Z';
  return `<path d="${d}" fill="${fill}" opacity="0.92" /><circle cx="${cx}" cy="${cy}" r="${Math.round(r * 0.34)}" fill="#ffffff" />`;
}

function buildCamCrankSvg() {
  return `
    <svg viewBox="0 0 260 118" class="mech-svg" role="img" aria-label="Cam and Crank rotary to up-and-down motion diagram">
      <rect width="260" height="118" rx="10" class="mech-svg-bg" />
      <rect x="64" y="20" width="12" height="82" rx="4" fill="#2563eb" />
      <rect x="164" y="20" width="12" height="82" rx="4" fill="#2563eb" />
      <rect x="56" y="18" width="128" height="12" rx="5" fill="#1d5fd6" />
      <!-- Crank shaft + oval cam -->
      <line x1="42" y1="74" x2="196" y2="74" stroke="#94a3b8" stroke-width="5" />
      <ellipse cx="120" cy="64" rx="18" ry="25" fill="#d94826" />
      <circle cx="120" cy="74" r="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.5" />
      <!-- Follower + flag -->
      <rect x="104" y="38" width="32" height="7" rx="3" fill="#0f766e" />
      <rect x="117" y="10" width="6" height="30" rx="2" fill="#64748b" />
      <rect x="123" y="10" width="24" height="12" rx="3" fill="#facc15" />
      <!-- Crank handle -->
      <line x1="196" y1="74" x2="212" y2="52" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" />
      <text x="198" y="42" text-anchor="middle" font-size="8.5" font-weight="700" fill="#d97706">Spin ↻</text>
      <text x="90" y="17" text-anchor="end" font-size="8.5" font-weight="700" fill="#0f766e">↕ Bounce</text>
    </svg>
  `;
}

function buildLinkageSvg() {
  return `
    <svg viewBox="0 0 260 118" class="mech-svg" role="img" aria-label="X-Scissor and Grabber Claw linkage diagram">
      <rect width="260" height="118" rx="10" class="mech-svg-bg" />
      <rect x="24" y="38" width="14" height="42" rx="4" fill="#2563eb" />
      <!-- 2-stage X scissor bars -->
      <line x1="38" y1="42" x2="108" y2="76" stroke="#f59e0b" stroke-width="6" stroke-linecap="round" />
      <line x1="38" y1="76" x2="108" y2="42" stroke="#0f766e" stroke-width="6" stroke-linecap="round" />
      <line x1="108" y1="42" x2="178" y2="76" stroke="#0f766e" stroke-width="6" stroke-linecap="round" />
      <line x1="108" y1="76" x2="178" y2="42" stroke="#f59e0b" stroke-width="6" stroke-linecap="round" />
      <circle cx="73" cy="59" r="4" fill="#1e293b" />
      <circle cx="143" cy="59" r="4" fill="#1e293b" />
      <!-- Pinch Claw & Cube -->
      <path d="M 178 42 Q 204 34 216 48" fill="none" stroke="#d94826" stroke-width="6" stroke-linecap="round" />
      <path d="M 178 76 Q 204 84 216 70" fill="none" stroke="#d94826" stroke-width="6" stroke-linecap="round" />
      <rect x="212" y="48" width="22" height="22" rx="4" fill="#0891b2" />
      <text x="130" y="106" text-anchor="middle" font-size="9" font-weight="700" fill="#1d5fd6">Squeeze Handle → X-Linkage Reaches &amp; Grabs!</text>
    </svg>
  `;
}

function buildRackPinionSvg() {
  return `
    <svg viewBox="0 0 260 118" class="mech-svg" role="img" aria-label="Rack and Pinion rotary to straight line diagram">
      <rect width="260" height="118" rx="10" class="mech-svg-bg" />
      ${renderGearSvgShape(130, 44, 21, 10, '#2563eb', 0)}
      <!-- Straight Toothed Rack Bar -->
      <rect x="44" y="72" width="172" height="15" rx="4" fill="#d94826" />
      <path d="M 56 72 v-6 h8 v6 h10 v-6 h8 v6 h10 v-6 h8 v6 h10 v-6 h8 v6 h10 v-6 h8 v6 h10 v-6 h8 v6 h10 v-6 h8 v6" fill="#d94826" />
      <rect x="202" y="54" width="12" height="18" rx="3" fill="#facc15" />
      <text x="130" y="17" text-anchor="middle" font-size="8.5" font-weight="700" fill="#2563eb">Pinion Spins ↻↺</text>
      <text x="130" y="106" text-anchor="middle" font-size="9" font-weight="700" fill="#d94826">← Rack Slides Straight Line →</text>
    </svg>
  `;
}

export function renderLevel1MechanicsModule(containerId, onLaunchProject) {
  const root = document.getElementById(containerId);
  if (!root) return;

  const ui = {
    leverMode: 'exp3',
    leverLoad: 1.5,
    leverPipe: 3,
    gearMode: 'exp4',
    gearDir: 'right',
    pulleyMode: 'exp5',
    pulleyLoad: 1.5,
    rampDeg: 15,
    rampSurface: 'wheels',
    camPhase: 90,
    camShape: 'oval',
    ratioMode: 'torque',
  };

  function draw() {
    const leverEffort = ui.leverMode === 'exp2' ? ui.leverLoad : Number((ui.leverLoad / ui.leverPipe).toFixed(2));
    const pipeLabel = ui.leverPipe === 1 ? 'Short (1 pipe)' : ui.leverPipe === 2 ? 'Medium (2 pipes)' : 'Long (3 pipes)';
    const pipeLenPx = ui.leverPipe === 1 ? 52 : ui.leverPipe === 2 ? 84 : 114;

    const dirA = ui.gearDir === 'right' ? '↻ Right' : '↺ Left';
    const dirB = ui.gearMode === 'chain' ? dirA : ui.gearDir === 'right' ? '↺ Left' : '↻ Right';
    const dirC = ui.gearDir === 'right' ? '↻ Right' : '↺ Left';

    const pulleyEff = ui.pulleyMode === 'exp2' ? ui.pulleyLoad : Number((ui.pulleyLoad * 0.5).toFixed(2));

    // Inclined Plane physics
    const rad = (ui.rampDeg * Math.PI) / 180;
    const mu = ui.rampSurface === 'wheels' ? 0.03 : 0.34;
    const rampEffort = Number(Math.min(1.0, Math.sin(rad) + mu * Math.cos(rad)).toFixed(2));
    const risePx = ui.rampDeg === 15 ? 24 : ui.rampDeg === 30 ? 44 : 62;

    // Cam follower height (0..28 px lift)
    const camRad = (ui.camPhase * Math.PI) / 180;
    const camLiftNorm =
      ui.camShape === 'snail'
        ? (ui.camPhase % 360) / 360
        : 0.5 * (1 - Math.cos(camRad));
    const camLiftMm = Math.round(camLiftNorm * 24);
    const followerDropPx = Math.round(camLiftNorm * 20);

    // Gear Ratio physics
    const ratioMeta =
      ui.ratioMode === 'torque'
        ? { drvT: 8, folT: 24, spd: '1/3× Speed', trq: '3× Torque (Climb!)', r1: 14, r2: 34 }
        : ui.ratioMode === 'equal'
        ? { drvT: 16, folT: 16, spd: '1× Speed', trq: '1× Torque', r1: 24, r2: 24 }
        : { drvT: 24, folT: 8, spd: '3× Speed (Fast!)', trq: '1/3× Torque', r1: 34, r2: 14 };

    root.innerHTML = `
      <section class="l1-mechanics-wrap">
        <div class="l1-header-row">
          <div>
            <span class="domain-tag stem" style="margin-bottom:6px;">Ages 7–10 yrs · Beginner · Robotics &amp; Mechanical Foundations</span>
            <h3>⚙️ Level 1: Mechanics — How Robots Move (Before &amp; With Electronics)</h3>
            <p>Alongside learning LEDs, switches &amp; motors, explore the mechanical building blocks taught in LEGO® Education, VEX GO &amp; Engino STEM Labs!</p>
          </div>
          <span class="l1-badge-pill">6 Machines + 6 Live Labs</span>
        </div>

        <!-- PARALLEL ELECTRONICS + MECHANICS BRIDGE -->
        <div class="parallel-bridge-grid">
          <div class="pb-col elec">
            <div class="pb-head">💡 Electronics Track (Ages 7–10)</div>
            <div class="pb-items">
              ${PARALLEL_FOUNDATIONS.electronics
                .map((e) => `<div class="pb-item"><span>${e.icon}</span><div><strong>${esc(e.label)}</strong><small>${esc(e.note)}</small></div></div>`)
                .join('')}
            </div>
          </div>
          <div class="pb-plus" aria-hidden="true">+</div>
          <div class="pb-col mech">
            <div class="pb-head">⚙️ Mechanical Parts Track (Level 1)</div>
            <div class="pb-items">
              ${PARALLEL_FOUNDATIONS.mechanics
                .map((m) => `<div class="pb-item"><span>${m.icon}</span><div><strong>${esc(m.label)}</strong><small>${esc(m.note)}</small></div></div>`)
                .join('')}
            </div>
          </div>
        </div>

        <div class="l1-sub-kicker">Part A · Simple Machines &amp; Robot Mechanisms (Tap any build to inspect its 3D moving model!)</div>
        <div class="l1-builds-grid">
          <article class="l1-build-card">
            ${buildSeesawSvg()}
            <div class="l1-build-body">
              <div class="l1-build-title">⚖️ Seesaw — Lever &amp; Fulcrum</div>
              <p>Balances loads around a center fulcrum — includes a glowing 0° green Balance LED bridge!</p>
              <button type="button" class="btn btn-sm btn-primary" data-l1-launch="seesaw-lever-lab">Open Seesaw 3D →</button>
            </div>
          </article>

          <article class="l1-build-card">
            ${buildTowTruckSvg()}
            <div class="l1-build-body">
              <div class="l1-build-title">🚚 Tow Truck — Pulley Crane</div>
              <p>A pulling machine that uses grooved pulleys and a winch drum to lift and move heavy loads.</p>
              <button type="button" class="btn btn-sm btn-primary" data-l1-launch="tow-truck-pulley">Open Tow Truck 3D →</button>
            </div>
          </article>

          <article class="l1-build-card">
            ${buildRickshawSvg()}
            <div class="l1-build-body">
              <div class="l1-build-title">🛺 Rickshaw — Wheel &amp; Axle</div>
              <p>A rolling three-wheeler showing how rotating wheels and axles cut friction for robot drivetrains.</p>
              <button type="button" class="btn btn-sm btn-primary" data-l1-launch="rickshaw-wheel-axle">Open Rickshaw 3D →</button>
            </div>
          </article>

          <article class="l1-build-card">
            ${buildCamCrankSvg()}
            <div class="l1-build-body">
              <div class="l1-build-title">🥚 Cam &amp; Crank — Spin to Bounce</div>
              <p>Turns a continuously spinning crank or motor into rhythmic up-and-down waving flag motion!</p>
              <button type="button" class="btn btn-sm btn-primary" data-l1-launch="cam-crank-automaton">Open Cam &amp; Crank 3D →</button>
            </div>
          </article>

          <article class="l1-build-card">
            ${buildLinkageSvg()}
            <div class="l1-build-body">
              <div class="l1-build-title">✂️ Scissor Claw — X-Linkage Arm</div>
              <p>Crossed pantograph bars multiply small squeezes or servo turns into a long-reach grabber claw!</p>
              <button type="button" class="btn btn-sm btn-primary" data-l1-launch="scissor-claw-linkage">Open Scissor Claw 3D →</button>
            </div>
          </article>

          <article class="l1-build-card">
            ${buildRackPinionSvg()}
            <div class="l1-build-body">
              <div class="l1-build-title">📐 Rack &amp; Pinion + Worm Gate</div>
              <p>Round pinion teeth push a straight toothed rack bar left &amp; right — used in robot gates &amp; steering!</p>
              <button type="button" class="btn btn-sm btn-primary" data-l1-launch="rack-pinion-actuator">Open Rack &amp; Pinion 3D →</button>
            </div>
          </article>
        </div>

        <div class="exp-lab-head">
          <div>
            <span class="exp-kicker">🧪 EXPERIMENT LAB™ · AGES 7–10 (CURATED STEM PHYSICS)</span>
            <h4>Test, Observe &amp; Infer Force, Slope, Cams, Rotation &amp; Torque</h4>
          </div>
          <span class="exp-hint">Tap controls on any of the 6 Experiment Labs below!</span>
        </div>

        <div class="exp-cards-grid">
          <!-- CARD 1: LEVERS -->
          <article class="exp-card">
            <div class="exp-card-top">
              <span class="exp-pill" style="--ep-c:#d94826;--ep-bg:#fdf0ec;">Levers · Exp 2 &amp; 3</span>
              <strong>Lever Experiments</strong>
            </div>
            <div class="exp-toggles">
              <button type="button" class="exp-tab ${ui.leverMode === 'exp2' ? 'active' : ''}" data-exp-set="leverMode:exp2">Exp 2: Weight</button>
              <button type="button" class="exp-tab ${ui.leverMode === 'exp3' ? 'active' : ''}" data-exp-set="leverMode:exp3">Exp 3: Pipe Size</button>
            </div>
            <svg viewBox="0 0 260 112" class="exp-svg" role="img" aria-label="Interactive Lever Experiment Diagram">
              <rect width="260" height="112" rx="10" class="mech-svg-bg" />
              <polygon points="88,92 112,92 100,64" fill="#2563eb" />
              <line x1="42" y1="64" x2="${100 + pipeLenPx}" y2="64" stroke="#d97706" stroke-width="6" stroke-linecap="round" />
              <circle cx="100" cy="64" r="5" fill="#1e293b" />
              <line x1="42" y1="64" x2="42" y2="82" stroke="#475569" stroke-width="2" />
              <rect x="28" y="80" width="28" height="20" rx="4" fill="#334155" />
              <text x="42" y="93" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">${ui.leverLoad} kg</text>
              <line x1="${100 + pipeLenPx}" y1="22" x2="${100 + pipeLenPx}" y2="64" stroke="#d94826" stroke-width="2" />
              <rect x="${92 + pipeLenPx}" y="22" width="16" height="28" rx="4" fill="#d94826" />
              <text x="${100 + pipeLenPx}" y="16" text-anchor="middle" font-size="8.5" font-weight="700" fill="#d94826">${leverEffort} kgf</text>
            </svg>
            <div class="exp-mini-controls">
              ${[0.5, 1, 1.5, 2].map((w) => `<button type="button" class="exp-chip ${ui.leverLoad === w ? 'active' : ''}" data-exp-set="leverLoad:${w}">${w}kg</button>`).join('')}
              ${
                ui.leverMode === 'exp3'
                  ? `<span style="width:1px;height:14px;background:var(--border);margin:0 2px;"></span>` +
                    [1, 2, 3].map((p) => `<button type="button" class="exp-chip ${ui.leverPipe === p ? 'active' : ''}" data-exp-set="leverPipe:${p}">${p}P</button>`).join('')
                  : ''
              }
            </div>
            <div class="exp-readout">
              <span>${ui.leverMode === 'exp2' ? 'Center Fulcrum' : pipeLabel}</span>
              <strong>Effort: ${leverEffort} kgf</strong>
            </div>
            <button type="button" class="btn btn-sm" style="width:100%;" data-l1-launch="lever-experiment-lab">Open Lever Lab 3D →</button>
          </article>

          <!-- CARD 2: GEAR DIRECTION -->
          <article class="exp-card">
            <div class="exp-card-top">
              <span class="exp-pill" style="--ep-c:#1d5fd6;--ep-bg:#edf3fd;">Gears · Exp 1 &amp; 4</span>
              <strong>Gear Direction Labs</strong>
            </div>
            <div class="exp-toggles">
              <button type="button" class="exp-tab ${ui.gearMode === 'chain' ? 'active' : ''}" data-exp-set="gearMode:chain">Exp 1: Chain</button>
              <button type="button" class="exp-tab ${ui.gearMode === 'mesh2' ? 'active' : ''}" data-exp-set="gearMode:mesh2">Exp 1: Mesh</button>
              <button type="button" class="exp-tab ${ui.gearMode === 'exp4' ? 'active' : ''}" data-exp-set="gearMode:exp4">Exp 4: 3-Gear</button>
            </div>
            <svg viewBox="0 0 260 112" class="exp-svg" role="img" aria-label="Interactive Gear Rotation Diagram">
              <rect width="260" height="112" rx="10" class="mech-svg-bg" />
              ${
                ui.gearMode === 'chain'
                  ? `
                    <rect x="76" y="29" width="108" height="54" rx="27" fill="none" stroke="#334155" stroke-width="5" stroke-dasharray="6 3" />
                    ${renderGearSvgShape(76, 56, 23, 10, '#2563eb', 0)}
                    ${renderGearSvgShape(184, 56, 23, 10, '#f59e0b', 0)}
                    <text x="76" y="18" text-anchor="middle" font-size="9" font-weight="700" fill="#2563eb">A: ${dirA}</text>
                    <text x="184" y="18" text-anchor="middle" font-size="9" font-weight="700" fill="#15803d">B: ${dirB} (SAME)</text>
                  `
                  : ui.gearMode === 'mesh2'
                  ? `
                    ${renderGearSvgShape(104, 56, 26, 12, '#2563eb', 0)}
                    ${renderGearSvgShape(158, 56, 26, 12, '#d94826', 15)}
                    <text x="104" y="18" text-anchor="middle" font-size="9" font-weight="700" fill="#2563eb">A: ${dirA}</text>
                    <text x="158" y="18" text-anchor="middle" font-size="9" font-weight="700" fill="#d94826">B: ${dirB}</text>
                  `
                  : `
                    ${renderGearSvgShape(74, 58, 24, 12, '#2563eb', 0)}
                    ${renderGearSvgShape(126, 58, 24, 12, '#d94826', 15)}
                    ${renderGearSvgShape(178, 58, 24, 12, '#0f766e', 0)}
                    <text x="74" y="18" text-anchor="middle" font-size="9" font-weight="700" fill="#2563eb">A: ${dirA}</text>
                    <text x="126" y="18" text-anchor="middle" font-size="9" font-weight="700" fill="#d94826">B: ${dirB}</text>
                    <text x="178" y="18" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">C: ${dirC}</text>
                  `
              }
            </svg>
            <div class="exp-mini-controls">
              <button type="button" class="exp-chip ${ui.gearDir === 'left' ? 'active' : ''}" data-exp-set="gearDir:left">Turn A ↺ Left</button>
              <button type="button" class="exp-chip ${ui.gearDir === 'right' ? 'active' : ''}" data-exp-set="gearDir:right">Turn A ↻ Right</button>
            </div>
            <div class="exp-readout">
              <span>${ui.gearMode === 'chain' ? 'With Chain' : ui.gearMode === 'mesh2' ? '2 Side-by-Side' : '3 Side-by-Side'}</span>
              <strong>${ui.gearMode === 'chain' ? 'Both Same Way!' : ui.gearMode === 'mesh2' ? 'Opposite Spin!' : 'C Matches A!'}</strong>
            </div>
            <button type="button" class="btn btn-sm" style="width:100%;" data-l1-launch="gear-experiment-lab">Open Gear Lab 3D →</button>
          </article>

          <!-- CARD 3: PULLEYS -->
          <article class="exp-card">
            <div class="exp-card-top">
              <span class="exp-pill" style="--ep-c:#0f766e;--ep-bg:#e9f6f4;">Pulleys · Exp 2 &amp; 5</span>
              <strong>Pulley Experiments</strong>
            </div>
            <div class="exp-toggles">
              <button type="button" class="exp-tab ${ui.pulleyMode === 'exp2' ? 'active' : ''}" data-exp-set="pulleyMode:exp2">Exp 2: Fixed 1×</button>
              <button type="button" class="exp-tab ${ui.pulleyMode === 'exp5' ? 'active' : ''}" data-exp-set="pulleyMode:exp5">Exp 5: Double 2×</button>
            </div>
            <svg viewBox="0 0 260 112" class="exp-svg" role="img" aria-label="Interactive Pulley Experiment Diagram">
              <rect width="260" height="112" rx="10" class="mech-svg-bg" />
              <rect x="64" y="10" width="132" height="8" rx="3" fill="#f59e0b" />
              ${
                ui.pulleyMode === 'exp2'
                  ? `
                    <circle cx="130" cy="30" r="13" fill="#2563eb" stroke="#0f172a" stroke-width="2" />
                    <line x1="117" y1="30" x2="117" y2="74" stroke="#64748b" stroke-width="2.5" />
                    <line x1="143" y1="30" x2="143" y2="62" stroke="#d94826" stroke-width="2.5" />
                    <rect x="103" y="74" width="28" height="22" rx="4" fill="#334155" />
                    <text x="117" y="88" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">${ui.pulleyLoad}kg</text>
                    <rect x="136" y="62" width="14" height="24" rx="3" fill="#d94826" />
                    <text x="176" y="78" font-size="9" font-weight="700" fill="#d94826">${pulleyEff} kgf</text>
                  `
                  : `
                    <circle cx="104" cy="30" r="12" fill="#0f766e" stroke="#0f172a" stroke-width="2" />
                    <circle cx="152" cy="54" r="12" fill="#f59e0b" stroke="#0f172a" stroke-width="2" />
                    <line x1="92" y1="30" x2="92" y2="60" stroke="#d94826" stroke-width="2.5" />
                    <line x1="116" y1="30" x2="140" y2="54" stroke="#64748b" stroke-width="2.5" />
                    <line x1="164" y1="18" x2="164" y2="54" stroke="#64748b" stroke-width="2.5" />
                    <rect x="138" y="72" width="28" height="22" rx="4" fill="#334155" />
                    <text x="152" y="86" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">${ui.pulleyLoad}kg</text>
                    <rect x="85" y="60" width="14" height="22" rx="3" fill="#0f766e" />
                    <text x="64" y="75" text-anchor="end" font-size="9" font-weight="700" fill="#0f766e">${pulleyEff} kgf</text>
                  `
              }
            </svg>
            <div class="exp-mini-controls">
              ${[0.5, 1, 1.5].map((w) => `<button type="button" class="exp-chip ${ui.pulleyLoad === w ? 'active' : ''}" data-exp-set="pulleyLoad:${w}">${w} kg</button>`).join('')}
            </div>
            <div class="exp-readout">
              <span>${ui.pulleyMode === 'exp2' ? 'Single Fixed (1×)' : 'Double Pulley (2×)'}</span>
              <strong>Effort: ${pulleyEff} kgf ${ui.pulleyMode === 'exp5' ? '(50% Less!)' : ''}</strong>
            </div>
            <button type="button" class="btn btn-sm" style="width:100%;" data-l1-launch="pulley-experiment-lab">Open Pulley Lab 3D →</button>
          </article>

          <!-- CARD 4: INCLINED PLANE & FRICTION -->
          <article class="exp-card">
            <div class="exp-card-top">
              <span class="exp-pill" style="--ep-c:#b45309;--ep-bg:#fffbeb;">VEX GO · Engino</span>
              <strong>Inclined Plane &amp; Friction</strong>
            </div>
            <div class="exp-toggles">
              ${[15, 30, 45].map((d) => `<button type="button" class="exp-tab ${ui.rampDeg === d ? 'active' : ''}" data-exp-set="rampDeg:${d}">${d}° Slope</button>`).join('')}
            </div>
            <svg viewBox="0 0 260 112" class="exp-svg" role="img" aria-label="Interactive Inclined Plane Diagram">
              <rect width="260" height="112" rx="10" class="mech-svg-bg" />
              <line x1="24" y1="94" x2="236" y2="94" stroke="currentColor" opacity="0.2" stroke-width="2" />
              <line x1="205" y1="94" x2="205" y2="${94 - risePx}" stroke="#2563eb" stroke-width="6" />
              <line x1="36" y1="94" x2="208" y2="${94 - risePx}" stroke="#f59e0b" stroke-width="7" stroke-linecap="round" />
              <!-- Cart or Sliding Block halfway up -->
              <g transform="translate(122, ${94 - Math.round(risePx * 0.52) - 8}) rotate(${-ui.rampDeg})">
                <rect x="-16" y="-12" width="32" height="14" rx="3" fill="${ui.rampSurface === 'wheels' ? '#0f766e' : '#78350f'}" />
                ${ui.rampSurface === 'wheels' ? '<circle cx="-10" cy="4" r="5" fill="#1e293b" /><circle cx="10" cy="4" r="5" fill="#1e293b" />' : ''}
              </g>
              <text x="58" y="24" font-size="9" font-weight="700" fill="#d94826">1 kg Cart · ${rampEffort} kgf Pull</text>
            </svg>
            <div class="exp-mini-controls">
              <button type="button" class="exp-chip ${ui.rampSurface === 'wheels' ? 'active' : ''}" data-exp-set="rampSurface:wheels">🛞 Wheels (Low Drag)</button>
              <button type="button" class="exp-chip ${ui.rampSurface === 'block' ? 'active' : ''}" data-exp-set="rampSurface:block">🪵 Flat Block (Friction)</button>
            </div>
            <div class="exp-readout">
              <span>${ui.rampDeg}° ${ui.rampSurface === 'wheels' ? 'Rolling Cart' : 'Sliding Wood'}</span>
              <strong>Pull: ${rampEffort} kgf</strong>
            </div>
            <button type="button" class="btn btn-sm" style="width:100%;" data-l1-launch="inclined-plane-lab">Open Ramp Lab 3D →</button>
          </article>

          <!-- CARD 5: CAMS & CRANKS -->
          <article class="exp-card">
            <div class="exp-card-top">
              <span class="exp-pill" style="--ep-c:#d94826;--ep-bg:#fdf0ec;">Engino · Thames &amp; Kosmos</span>
              <strong>Cams &amp; Cranks Motion</strong>
            </div>
            <div class="exp-toggles">
              <button type="button" class="exp-tab ${ui.camShape === 'oval' ? 'active' : ''}" data-exp-set="camShape:oval">Oval Lobe Cam</button>
              <button type="button" class="exp-tab ${ui.camShape === 'snail' ? 'active' : ''}" data-exp-set="camShape:snail">Snail Drop Cam</button>
            </div>
            <svg viewBox="0 0 260 112" class="exp-svg" role="img" aria-label="Interactive Cam and Follower Diagram">
              <rect width="260" height="112" rx="10" class="mech-svg-bg" />
              <g transform="translate(110, 74) rotate(${ui.camPhase})">
                ${
                  ui.camShape === 'oval'
                    ? '<ellipse cx="0" cy="-6" rx="17" ry="24" fill="#d94826" />'
                    : '<path d="M 0 -26 A 22 22 0 1 1 -16 14 L 0 0 Z" fill="#0f766e" />'
                }
                <circle cx="0" cy="0" r="4.5" fill="#fff" />
              </g>
              <rect x="94" y="${54 - followerDropPx}" width="32" height="6" rx="2.5" fill="#1d5fd6" />
              <rect x="107" y="${16 - Math.round(followerDropPx * 0.7)}" width="6" height="38" fill="#64748b" />
              <rect x="113" y="${16 - Math.round(followerDropPx * 0.7)}" width="24" height="11" rx="3" fill="#facc15" />
              <text x="194" y="50" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">Crank: ${ui.camPhase}°</text>
              <text x="194" y="65" text-anchor="middle" font-size="9" font-weight="700" fill="#d94826">Lift: +${camLiftMm} mm</text>
            </svg>
            <div class="exp-mini-controls">
              ${[0, 90, 180, 270].map((a) => `<button type="button" class="exp-chip ${ui.camPhase === a ? 'active' : ''}" data-exp-set="camPhase:${a}">${a}° Turn</button>`).join('')}
            </div>
            <div class="exp-readout">
              <span>${ui.camShape === 'oval' ? 'Smooth Bounce' : 'Climb & Drop'}</span>
              <strong>Lift: +${camLiftMm} mm ↕</strong>
            </div>
            <button type="button" class="btn btn-sm" style="width:100%;" data-l1-launch="cam-crank-automaton">Open Cam &amp; Crank 3D →</button>
          </article>

          <!-- CARD 6: SPEED VS TORQUE GEAR RATIO -->
          <article class="exp-card">
            <div class="exp-card-top">
              <span class="exp-pill" style="--ep-c:#1d5fd6;--ep-bg:#edf3fd;">LEGO 9686 · VEX GO</span>
              <strong>Speed vs. Torque Ratio</strong>
            </div>
            <div class="exp-toggles">
              <button type="button" class="exp-tab ${ui.ratioMode === 'torque' ? 'active' : ''}" data-exp-set="ratioMode:torque">8T→24T Climb</button>
              <button type="button" class="exp-tab ${ui.ratioMode === 'equal' ? 'active' : ''}" data-exp-set="ratioMode:equal">16T:16T</button>
              <button type="button" class="exp-tab ${ui.ratioMode === 'speed' ? 'active' : ''}" data-exp-set="ratioMode:speed">24T→8T Race</button>
            </div>
            <svg viewBox="0 0 260 112" class="exp-svg" role="img" aria-label="Interactive Gear Ratio Speed vs Torque Diagram">
              <rect width="260" height="112" rx="10" class="mech-svg-bg" />
              ${renderGearSvgShape(102, 58, ratioMeta.r1, ratioMeta.drvT, '#2563eb', 0)}
              ${renderGearSvgShape(102 + ratioMeta.r1 + ratioMeta.r2 + 4, 58, ratioMeta.r2, ratioMeta.folT, '#d94826', 12)}
              <text x="102" y="16" text-anchor="middle" font-size="8.5" font-weight="700" fill="#2563eb">Motor (${ratioMeta.drvT}T)</text>
              <text x="${102 + ratioMeta.r1 + ratioMeta.r2 + 4}" y="16" text-anchor="middle" font-size="8.5" font-weight="700" fill="#d94826">Out (${ratioMeta.folT}T)</text>
            </svg>
            <div class="exp-mini-controls">
              <span style="font-size:11px;color:var(--ink-secondary);font-weight:600;">${ratioMeta.drvT < ratioMeta.folT ? 'Small pushes Big → High Torque Hill Climb!' : ratioMeta.drvT > ratioMeta.folT ? 'Big pushes Small → 3× Fast Wheel Speed!' : 'Equal teeth → Balanced Speed & Force'}</span>
            </div>
            <div class="exp-readout">
              <span>${ratioMeta.spd}</span>
              <strong>${ratioMeta.trq}</strong>
            </div>
            <button type="button" class="btn btn-sm" style="width:100%;" data-l1-launch="rack-pinion-actuator">Open Rack &amp; Worm 3D →</button>
          </article>
        </div>
      </section>
    `;

    root.querySelectorAll('[data-exp-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [k, raw] = btn.dataset.expSet.split(':');
        ui[k] = Number.isNaN(Number(raw)) ? raw : Number(raw);
        draw();
      });
    });

    root.querySelectorAll('[data-l1-launch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onLaunchProject?.(btn.dataset.l1Launch);
      });
    });
  }

  draw();
}

/* ==================== INTERACTIVE AI LAB™ STUDIO (PICTOBLOX / TEACHABLE / GEMINI) ==================== */
let activeCamStream = null;
let activeCamRaf = null;

function stopAiWebcam() {
  if (activeCamRaf) {
    cancelAnimationFrame(activeCamRaf);
    activeCamRaf = null;
  }
  if (activeCamStream) {
    activeCamStream.getTracks().forEach((t) => t.stop());
    activeCamStream = null;
  }
}

export function renderAILabModule(containerId, onLaunchProject) {
  const root = document.getElementById(containerId);
  if (!root) return;
  stopAiWebcam();

  const ui = {
    camActive: false,
    camStatus: 'Sample Face Mode (Click "Turn On Camera" for live webcam!)',
    mood: 'happy', // happy | surprised | calm | curious
    tmSamplesA: 12,
    tmSamplesB: 12,
    tmTrained: true,
    tmTestClass: 'A', // A | B | mix
    nlpPreset: 'sentiment',
    nlpInput: 'I loved building the obstacle rover with my friends!',
  };

  const MOOD_SCORES = {
    happy: [
      { label: '😊 Happy', pct: 94, color: '#16a34a' },
      { label: '😮 Surprised', pct: 4, color: '#f59e0b' },
      { label: '🤔 Curious', pct: 2, color: '#2563eb' },
    ],
    surprised: [
      { label: '😮 Surprised', pct: 91, color: '#f59e0b' },
      { label: '😊 Happy', pct: 6, color: '#16a34a' },
      { label: '🤔 Curious', pct: 3, color: '#2563eb' },
    ],
    curious: [
      { label: '🤔 Curious', pct: 88, color: '#2563eb' },
      { label: '😎 Calm', pct: 8, color: '#0f766e' },
      { label: '😊 Happy', pct: 4, color: '#16a34a' },
    ],
    calm: [
      { label: '😎 Calm', pct: 90, color: '#0f766e' },
      { label: '🤔 Curious', pct: 7, color: '#2563eb' },
      { label: '😊 Happy', pct: 3, color: '#16a34a' },
    ],
  };

  function computeNlpOutput(text) {
    const q = (text || '').trim();
    const low = q.toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean).slice(0, 7);
    if (/translat|spanish|hindi|french/.test(low)) {
      return {
        tag: 'AI Genius · Thunkable Translator',
        score: '3 Languages Ready 🌐',
        reply: 'English: "Hello Robot" → Hindi: "नमस्ते रोबोट" · Spanish: "¡Hola Robot!" · French: "Bonjour Robot!"',
        tokens,
      };
    }
    if (/explain|quiz|neural|gemini|how|why/.test(low)) {
      return {
        tag: 'AI Expert · Gemini Prompt Engine',
        score: 'Grade-Matched ✨',
        reply: 'Think of a Neural Network like a team of kids passing clues: Input eyes spot pixels → Hidden helpers find patterns → Output shouts the answer!',
        tokens,
      };
    }
    const isPos = /love|cool|great|fun|awesome|happy|wow|good|best/.test(low);
    const isNeg = /hard|stuck|sad|bad|boring|fail/.test(low);
    return {
      tag: 'Hugging Face · NLP Sentiment',
      score: isPos ? 'Positive (96% 😊)' : isNeg ? 'Needs Hint (78% 💡)' : 'Neutral / Curious (84% 🤔)',
      reply: isPos
        ? 'Sentiment Engine detected excitement! Unlocking next bonus robotics challenge.'
        : isNeg
        ? 'Detected frustration — switching AI Tutor to step-by-step visual hint mode!'
        : 'Balanced factual tone detected. Ready for your next experiment or question!',
      tokens,
    };
  }

  function paintCanvasOverlay(canvas, video, isLive) {
    if (!canvas) return;
    const ctx2d = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx2d.clearRect(0, 0, w, h);

    if (isLive && video && video.readyState >= 2) {
      ctx2d.save();
      ctx2d.translate(w, 0);
      ctx2d.scale(-1, 1);
      ctx2d.drawImage(video, 0, 0, w, h);
      ctx2d.restore();
    } else {
      // Stylized vector face-mesh studio backdrop
      const grad = ctx2d.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(1, '#1e293b');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(0, 0, w, h);

      // Subtle sensor grid
      ctx2d.strokeStyle = 'rgba(56, 189, 248, 0.12)';
      ctx2d.lineWidth = 1;
      for (let gx = 24; gx < w; gx += 28) {
        ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
      }
      for (let gy = 20; gy < h; gy += 24) {
        ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
      }

      // Face circle & glowing PictoBlox landmarks
      const cx = w / 2;
      const cy = h / 2 + 4;
      ctx2d.fillStyle = 'rgba(56, 189, 248, 0.12)';
      ctx2d.strokeStyle = '#38bdf8';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.ellipse(cx, cy, 42, 50, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.stroke();

      // Eyes + Brows
      const browLift = ui.mood === 'surprised' ? -8 : ui.mood === 'curious' ? -4 : 0;
      ctx2d.fillStyle = '#38bdf8';
      [-16, 16].forEach((ox) => {
        ctx2d.beginPath();
        ctx2d.arc(cx + ox, cy - 10, ui.mood === 'surprised' ? 5.5 : 4.2, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#facc15';
        ctx2d.lineWidth = 2.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + ox - 9, cy - 22 + browLift);
        ctx2d.lineTo(cx + ox + 9, cy - 22 + (ui.mood === 'curious' && ox > 0 ? -7 : browLift));
        ctx2d.stroke();
      });

      // Mouth based on selected mood
      ctx2d.strokeStyle = '#22c55e';
      ctx2d.lineWidth = 3.2;
      ctx2d.beginPath();
      if (ui.mood === 'happy') {
        ctx2d.arc(cx, cy + 10, 17, 0.15 * Math.PI, 0.85 * Math.PI);
      } else if (ui.mood === 'surprised') {
        ctx2d.ellipse(cx, cy + 20, 8, 11, 0, 0, Math.PI * 2);
      } else if (ui.mood === 'curious') {
        ctx2d.moveTo(cx - 12, cy + 20);
        ctx2d.quadraticCurveTo(cx, cy + 15, cx + 14, cy + 22);
      } else {
        ctx2d.moveTo(cx - 13, cy + 20);
        ctx2d.lineTo(cx + 13, cy + 20);
      }
      ctx2d.stroke();
    }

    // Tracking bounding box overlay
    ctx2d.strokeStyle = '#22c55e';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(w / 2 - 58, h / 2 - 58, 116, 122);
    ctx2d.fillStyle = '#22c55e';
    ctx2d.fillRect(w / 2 - 58, h / 2 - 74, 116, 16);
    ctx2d.fillStyle = '#052e16';
    ctx2d.font = 'bold 10px Space Grotesk, sans-serif';
    const topMood = MOOD_SCORES[ui.mood][0];
    ctx2d.fillText(`${topMood.label} ${topMood.pct}%`, w / 2 - 52, h / 2 - 62);
  }

  async function toggleCamera() {
    if (ui.camActive) {
      stopAiWebcam();
      ui.camActive = false;
      ui.camStatus = 'Camera off · Testing Sample Face Mesh';
      draw();
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      ui.camStatus = 'Webcam API unavailable here · Use Sample Expression presets!';
      draw();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 320, height: 240 }, audio: false });
      activeCamStream = stream;
      ui.camActive = true;
      ui.camStatus = 'LIVE Webcam Active · Frames stay 100% local in your browser!';
      draw();
      const video = document.getElementById('ai-cam-video');
      const canvas = document.getElementById('ai-cam-canvas');
      if (video && canvas) {
        video.srcObject = stream;
        await video.play();
        const loop = () => {
          if (!ui.camActive) return;
          paintCanvasOverlay(canvas, video, true);
          activeCamRaf = requestAnimationFrame(loop);
        };
        activeCamRaf = requestAnimationFrame(loop);
      }
    } catch {
      ui.camActive = false;
      ui.camStatus = 'Camera permission blocked · Using interactive Sample Face mode!';
      draw();
    }
  }

  function draw() {
    const scores = MOOD_SCORES[ui.mood];
    const nlp = computeNlpOutput(ui.nlpInput);

    // Teachable machine bar calculation
    const tmRatio = Math.min(0.98, 0.72 + Math.min(ui.tmSamplesA, ui.tmSamplesB) * 0.02);
    const pctA = ui.tmTestClass === 'A' ? Math.round(tmRatio * 100) : ui.tmTestClass === 'B' ? Math.round((1 - tmRatio) * 100) : 52;
    const pctB = 100 - pctA;

    root.innerHTML = `
      <section class="l1-mechanics-wrap ai-lab-wrap">
        <div class="l1-header-row">
          <div>
            <span class="domain-tag ai" style="margin-bottom:6px;">AI Genius (M1–M8) &amp; AI Expert (M1–M8) · Ages 7–17</span>
            <h3>🧠 Interactive AI Discovery Studio — Try Vision, Teachable ML &amp; LLMs Live!</h3>
            <p>Instead of reading long AI textbooks, test face emotion recognition, train your own 2-class classifier, and run live Speech + Gemini prompt experiments right here!</p>
          </div>
          <span class="l1-badge-pill">PictoBlox · Teachable Machine · Gemini</span>
        </div>

        <div class="exp-cards-grid ai-lab-grid">
          <!-- LAB 1: LIVE PICTOBLOX / MBLOCK EMOTION CAMERA -->
          <article class="exp-card">
            <div class="exp-card-top">
              <span class="exp-pill" style="--ep-c:#1d5fd6;--ep-bg:#edf3fd;">Ages 7–10 · PictoBlox &amp; mBlock</span>
              <strong>📷 Emotion &amp; Face Vision Lab</strong>
            </div>
            <div class="ai-cam-stage">
              <video id="ai-cam-video" playsinline muted style="display:none;"></video>
              <canvas id="ai-cam-canvas" width="280" height="156" class="ai-cam-canvas"></canvas>
            </div>
            <div class="exp-mini-controls" style="justify-content:space-between;">
              <button type="button" class="btn btn-sm btn-primary" id="btn-ai-camera">${ui.camActive ? '⏹ Stop Camera' : '📷 Turn On Camera'}</button>
              <div style="display:flex;gap:4px;flex-wrap:wrap;">
                ${[
                  ['happy', '😊'],
                  ['surprised', '😮'],
                  ['curious', '🤔'],
                  ['calm', '😎'],
                ]
                  .map(([k, em]) => `<button type="button" class="exp-chip ${ui.mood === k ? 'active' : ''}" data-ai-mood="${k}">${em}</button>`)
                  .join('')}
              </div>
            </div>
            <div class="ai-prob-bars">
              ${scores
                .map(
                  (s) => `
                <div class="ai-prob-row">
                  <span>${s.label}</span>
                  <div class="ai-prob-track"><div class="ai-prob-fill" style="width:${s.pct}%;background:${s.color};"></div></div>
                  <strong>${s.pct}%</strong>
                </div>`
                )
                .join('')}
            </div>
            <div class="ai-block-preview">if expression = <span>${esc(scores[0].label)}</span> → glow RGB &amp; cheer!</div>
            <div style="font-size:10.5px;color:var(--ink-muted);">${esc(ui.camStatus)}</div>
            <button type="button" class="btn btn-sm" style="width:100%;" data-ai-launch="pictoblox-emotion-detector">Open Emotion Studio 3D →</button>
          </article>

          <!-- LAB 2: TEACHABLE MACHINE TRAINER -->
          <article class="exp-card">
            <div class="exp-card-top">
              <span class="exp-pill" style="--ep-c:#0f766e;--ep-bg:#e9f6f4;">Ages 7–13 · Teachable Machine</span>
              <strong>🤖 Train Your Own Classifier</strong>
            </div>
            <div class="tm-classes-row">
              <div class="tm-class-box">
                <div class="tm-class-title">Class A: 👍 Jump Pose</div>
                <div class="tm-sample-cnt">${ui.tmSamplesA} image samples</div>
                <button type="button" class="exp-chip" data-tm-add="A">+ Add 5 Samples</button>
              </div>
              <div class="tm-class-box">
                <div class="tm-class-title">Class B: ✋ Shield Stop</div>
                <div class="tm-sample-cnt">${ui.tmSamplesB} image samples</div>
                <button type="button" class="exp-chip" data-tm-add="B">+ Add 5 Samples</button>
              </div>
            </div>
            <div class="exp-toggles">
              <button type="button" class="exp-tab ${ui.tmTestClass === 'A' ? 'active' : ''}" data-tm-test="A">Test 👍 Pose</button>
              <button type="button" class="exp-tab ${ui.tmTestClass === 'B' ? 'active' : ''}" data-tm-test="B">Test ✋ Stop</button>
              <button type="button" class="exp-tab ${ui.tmTestClass === 'mix' ? 'active' : ''}" data-tm-test="mix">Test Ambiguous 🤷</button>
            </div>
            <div class="ai-prob-bars">
              <div class="ai-prob-row">
                <span>👍 Class A</span>
                <div class="ai-prob-track"><div class="ai-prob-fill" style="width:${pctA}%;background:#0f766e;"></div></div>
                <strong>${pctA}%</strong>
              </div>
              <div class="ai-prob-row">
                <span>✋ Class B</span>
                <div class="ai-prob-track"><div class="ai-prob-fill" style="width:${pctB}%;background:#d94826;"></div></div>
                <strong>${pctB}%</strong>
              </div>
            </div>
            <div class="exp-readout">
              <span>Scratch Prediction</span>
              <strong>${pctA >= 80 ? 'Class A: JUMP!' : pctB >= 80 ? 'Class B: STOP!' : 'Low Confidence (Add Data!)'}</strong>
            </div>
            <button type="button" class="btn btn-sm" style="width:100%;" data-ai-launch="teachable-pose-game">Open Teachable Game 3D →</button>
          </article>

          <!-- LAB 3: SPEECH SYMPHONY + HUGGING FACE NLP + GEMINI PROMPT -->
          <article class="exp-card">
            <div class="exp-card-top">
              <span class="exp-pill" style="--ep-c:#d94826;--ep-bg:#fdf0ec;">Ages 11–17 · Hugging Face &amp; Gemini</span>
              <strong>🗣️ NLP, Speech &amp; Prompt Lab</strong>
            </div>
            <div class="exp-toggles">
              <button type="button" class="exp-tab ${ui.nlpPreset === 'sentiment' ? 'active' : ''}" data-nlp-preset="sentiment">Sentiment</button>
              <button type="button" class="exp-tab ${ui.nlpPreset === 'translate' ? 'active' : ''}" data-nlp-preset="translate">Translator</button>
              <button type="button" class="exp-tab ${ui.nlpPreset === 'gemini' ? 'active' : ''}" data-nlp-preset="gemini">Gemini Prompt</button>
            </div>
            <textarea id="ai-nlp-input" class="ai-nlp-box" rows="2" aria-label="AI prompt test input">${esc(ui.nlpInput)}</textarea>
            <div class="ai-tokens-row">
              ${nlp.tokens.map((tk) => `<span class="ai-token-pill">${esc(tk)}</span>`).join('')}
            </div>
            <div class="ai-reply-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                <span style="font-size:10.5px;font-weight:700;color:var(--ai);">${esc(nlp.tag)}</span>
                <span class="age-pill">${esc(nlp.score)}</span>
              </div>
              <div style="font-size:11.5px;line-height:1.4;color:var(--ink);">${esc(nlp.reply)}</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-sm" id="btn-ai-speak" style="flex:1;">🔊 Speak Reply (TTS)</button>
              <button type="button" class="btn btn-sm btn-primary" style="flex:1;" data-ai-launch="gemini-speech-neural-hub">Open Neural 3D →</button>
            </div>
          </article>
        </div>
      </section>
    `;

    const canvas = document.getElementById('ai-cam-canvas');
    if (!ui.camActive) paintCanvasOverlay(canvas, null, false);

    document.getElementById('btn-ai-camera')?.addEventListener('click', toggleCamera);

    root.querySelectorAll('[data-ai-mood]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.mood = btn.dataset.aiMood;
        if (ui.camActive) {
          stopAiWebcam();
          ui.camActive = false;
          ui.camStatus = `Testing ${MOOD_SCORES[ui.mood][0].label} sample face mesh`;
        }
        draw();
      });
    });

    root.querySelectorAll('[data-tm-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.tmAdd === 'A') ui.tmSamplesA += 5;
        else ui.tmSamplesB += 5;
        draw();
      });
    });

    root.querySelectorAll('[data-tm-test]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.tmTestClass = btn.dataset.tmTest;
        draw();
      });
    });

    root.querySelectorAll('[data-nlp-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.nlpPreset;
        ui.nlpPreset = p;
        ui.nlpInput =
          p === 'translate'
            ? 'Translate Hello Robot to Hindi and Spanish'
            : p === 'gemini'
            ? 'Explain how neural networks work for Grade 6'
            : 'I loved building the obstacle rover with my friends!';
        draw();
      });
    });

    document.getElementById('ai-nlp-input')?.addEventListener('input', (e) => {
      ui.nlpInput = e.target.value;
      const box = root.querySelector('.ai-reply-card');
      const tokRow = root.querySelector('.ai-tokens-row');
      const next = computeNlpOutput(ui.nlpInput);
      if (tokRow) tokRow.innerHTML = next.tokens.map((tk) => `<span class="ai-token-pill">${esc(tk)}</span>`).join('');
      if (box) {
        box.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
            <span style="font-size:10.5px;font-weight:700;color:var(--ai);">${esc(next.tag)}</span>
            <span class="age-pill">${esc(next.score)}</span>
          </div>
          <div style="font-size:11.5px;line-height:1.4;color:var(--ink);">${esc(next.reply)}</div>
        `;
      }
    });

    document.getElementById('btn-ai-speak')?.addEventListener('click', () => {
      const text = computeNlpOutput(ui.nlpInput).reply;
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
      }
    });

    root.querySelectorAll('[data-ai-launch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAiWebcam();
        onLaunchProject?.(btn.dataset.aiLaunch);
      });
    });
  }

  draw();
}

export function renderAISyllabusPanel(containerId, onLaunchProject) {
  const root = document.getElementById(containerId);
  if (!root) return;

  const AI_DONE_KEY = 'stemcraft_ai_syllabus_done_v1';
  let doneSet = new Set();
  try {
    doneSet = new Set(JSON.parse(localStorage.getItem(AI_DONE_KEY) || '[]'));
  } catch {
    doneSet = new Set();
  }

  const ui = { age: 'all', q: '' };

  function draw() {
    const query = ui.q.trim().toLowerCase();
    const rows = AI_SYLLABUS_MODULES.filter((m) => {
      const ageOk = ui.age === 'all' || m.ageGroup === ui.age;
      const qOk =
        !query ||
        m.title.toLowerCase().includes(query) ||
        m.platform.toLowerCase().includes(query) ||
        m.focus.toLowerCase().includes(query) ||
        m.course.toLowerCase().includes(query);
      return ageOk && qOk;
    });

    const doneCount = doneSet.size;
    const pct = Math.round((doneCount / AI_SYLLABUS_MODULES.length) * 100);

    root.innerHTML = `
      <div class="syllabus-panel" id="ai-syllabus" style="margin-top:26px;">
        <div class="syllabus-header">
          <div>
            <span class="domain-tag ai" style="margin-bottom:6px;">16-Module AI Genius + AI Expert Roadmap</span>
            <h3>AI Genius (Grades 3–7) → AI Expert (Grades 8–12) Curriculum Map</h3>
          </div>
          <div class="syllabus-progress-wrap">
            <div class="syllabus-progress-text">
              <span>Mastery Progress</span>
              <span>${doneCount} / ${AI_SYLLABUS_MODULES.length} (${pct}%)</span>
            </div>
            <div class="syllabus-bar"><div class="syllabus-bar-fill" style="width:${pct}%;background:var(--ai);"></div></div>
          </div>
        </div>

        <div class="syllabus-controls">
          <input type="search" class="syllabus-search" id="${containerId}-search" placeholder="Search module, PictoBlox, OpenCV, Hugging Face, Gemini…" value="${esc(ui.q)}" />
          <div class="filter-bar">
            ${[
              ['all', 'All (16)'],
              ['7–10 yrs', '7–10 yrs · Beginner'],
              ['11–13 yrs', '11–13 yrs · Intermediate'],
              ['14–17 yrs', '14–17 yrs · Advanced'],
            ]
              .map(([val, lbl]) => `<button type="button" class="filter-pill ${ui.age === val ? 'active' : ''}" data-aisyl-age="${esc(val)}">${esc(lbl)}</button>`)
              .join('')}
          </div>
        </div>

        <div class="syllabus-table-wrap">
          <table class="syllabus-table">
            <thead>
              <tr>
                <th style="width:42px;">Done</th>
                <th style="width:74px;">Module</th>
                <th>Age Track</th>
                <th>Topic &amp; Learning Focus</th>
                <th>Tools / Platform</th>
                <th style="width:110px;">3D / Lab</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map((m) => {
                  const done = doneSet.has(m.id);
                  return `
                    <tr class="${done ? 'completed-row' : ''}">
                      <td><input type="checkbox" class="syllabus-check" data-aisyl-done="${esc(m.id)}" ${done ? 'checked' : ''} aria-label="Mark ${esc(m.title)} done" /></td>
                      <td><span class="cls-badge">${esc(m.num)}</span></td>
                      <td><span class="age-pill">${esc(m.ageGroup)}</span></td>
                      <td><strong>${esc(m.title)}</strong><div style="font-size:11.5px;color:var(--ink-secondary);margin-top:2px;">${esc(m.focus)}</div></td>
                      <td><span class="cat-pill">${esc(m.platform)}</span></td>
                      <td><button type="button" class="btn btn-sm" data-aisyl-launch="${esc(m.launchId)}">Open 3D →</button></td>
                    </tr>`;
                })
                .join('')}
              ${rows.length === 0 ? `<tr><td colspan="6" style="text-align:center;color:var(--ink-muted);padding:24px;">No AI modules match your filter.</td></tr>` : ''}
            </tbody>
          </table>
        </div>
      </div>
    `;

    root.querySelector(`#${containerId}-search`)?.addEventListener('input', (e) => {
      ui.q = e.target.value;
      draw();
      const inp = document.getElementById(`${containerId}-search`);
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    });

    root.querySelectorAll('[data-aisyl-age]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.age = btn.dataset.aisylAge;
        draw();
      });
    });

    root.querySelectorAll('[data-aisyl-done]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) doneSet.add(cb.dataset.aisylDone);
        else doneSet.delete(cb.dataset.aisylDone);
        try {
          localStorage.setItem(AI_DONE_KEY, JSON.stringify([...doneSet]));
        } catch {
          // ignore
        }
        draw();
      });
    });

    root.querySelectorAll('[data-aisyl-launch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onLaunchProject?.(btn.dataset.aisylLaunch);
      });
    });
  }

  draw();
}

export function renderAeroLabModule(containerId, onLaunchProject) {
  const root = document.getElementById(containerId);
  if (!root) return;

  const ui = {
    tab: 'airfoil', // airfoil | controls | stability | thrust
    aoa: 6, // -5 .. +22 deg
    wind: 14, // 6 .. 24 m/s
    roll: 'level', // left | level | right
    pitch: 'cruise', // climb | cruise | dive
    yaw: 'center', // left | center | right
    noseMass: 15, // 0 .. 30 g
    finSize: 'medium', // small | medium | swept
    motor: 'B6-4', // WATER | A8-3 | B6-4 | C6-5 | D12-5
    noseShape: 'ogive', // conical | ogive
  };

  const MOTORS = {
    WATER: { label: '2L Water 60psi', impulse: '4.5 N·s', peakN: 58, burn: 0.25, coast: 2.3, apogeeBase: 36, delay: 'Passive' },
    'A8-3': { label: 'Estes A8-3', impulse: '2.5 N·s', peakN: 10.7, burn: 0.5, coast: 3.1, apogeeBase: 64, delay: '3s' },
    'B6-4': { label: 'Estes B6-4', impulse: '5.0 N·s', peakN: 12.1, burn: 0.85, coast: 4.0, apogeeBase: 118, delay: '4s' },
    'C6-5': { label: 'Estes C6-5', impulse: '10.0 N·s', peakN: 14.1, burn: 1.6, coast: 4.9, apogeeBase: 215, delay: '5s' },
    'D12-5': { label: 'Estes D12-5', impulse: '20.0 N·s', peakN: 29.7, burn: 1.65, coast: 5.4, apogeeBase: 340, delay: '5s' },
  };

  function computeAeroState() {
    const stalled = ui.aoa > 14 || ui.aoa < -3;
    const cl = stalled
      ? Math.max(0.25, 1.35 - Math.abs(ui.aoa - 14) * 0.14)
      : Math.max(-0.2, 0.35 + ui.aoa * 0.085);
    const cd = stalled ? 0.28 + Math.abs(ui.aoa) * 0.025 : 0.04 + (ui.aoa * ui.aoa) * 0.0012;
    const ldRatio = (cl / cd).toFixed(1);
    const liftN = (0.5 * 1.225 * ui.wind * ui.wind * 0.18 * cl).toFixed(1);

    const cgCm = 27 - ui.noseMass * 0.36;
    const cpCm = ui.finSize === 'small' ? 21.5 : ui.finSize === 'medium' ? 27.5 : 31.0;
    const calibers = ((cpCm - cgCm) / 4.1).toFixed(2);
    const isStable = Number(calibers) >= 1.0 && Number(calibers) <= 2.8;
    const isOver = Number(calibers) > 2.8;

    const m = MOTORS[ui.motor];
    const dragFactor = ui.noseShape === 'ogive' ? 1.08 : 0.88;
    const apogee = Math.round(m.apogeeBase * dragFactor);

    return { stalled, cl, cd, ldRatio, liftN, cgCm, cpCm, calibers, isStable, isOver, m, apogee };
  }

  function renderAirfoilSvg(st) {
    const rot = -ui.aoa;
    const flowColor = st.stalled ? '#ef4444' : '#0284c7';
    return `
      <svg viewBox="0 0 380 155" width="100%" height="155" class="mech-svg" aria-label="Wind tunnel airfoil diagram">
        <rect x="0" y="0" width="380" height="155" rx="10" class="mech-svg-bg" fill="#f8fafc"/>
        ${[-38, -18, 2, 22, 42]
          .map((dy, idx) => {
            const y = 78 + dy;
            const bend = st.stalled && dy < 8 ? -26 - idx * 4 : dy < 0 ? -14 : 6;
            const dash = st.stalled && dy < 8 ? 'stroke-dasharray="5 5"' : '';
            return `<path d="M 16 ${y} Q 155 ${y + bend} 355 ${y + (st.stalled && dy < 4 ? -12 : 4)}" fill="none" stroke="${flowColor}" stroke-width="2" ${dash} opacity="0.82"/>`;
          })
          .join('')}
        <g transform="translate(182 80) rotate(${rot})">
          <path d="M -78 6 C -55 -24, 15 -22, 82 2 C 25 12, -45 14, -78 6 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2.5"/>
          <circle cx="-26" cy="-2" r="4" fill="#facc15"/>
        </g>
        <line x1="182" y1="80" x2="182" y2="${Math.max(14, 80 - Math.max(8, Number(st.liftN) * 2.2))}" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="182,${Math.max(10, 74 - Math.max(8, Number(st.liftN) * 2.2))} 176,${Math.max(20, 84 - Math.max(8, Number(st.liftN) * 2.2))} 188,${Math.max(20, 84 - Math.max(8, Number(st.liftN) * 2.2))}" fill="#16a34a"/>
        <text x="192" y="28" font-size="11" font-weight="700" fill="#16a34a">LIFT ${st.liftN} N</text>
        <rect x="242" y="10" width="124" height="22" rx="6" fill="${st.stalled ? '#fee2e2' : '#dcfce7'}"/>
        <text x="304" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="${st.stalled ? '#b91c1c' : '#15803d'}">
          ${st.stalled ? '⚠ STALL! (>14° AoA)' : '✓ SMOOTH LAMINAR'}
        </text>
      </svg>`;
  }

  function renderControlSurfaceSvg() {
    const ailLeft = ui.roll === 'right' ? '#16a34a' : ui.roll === 'left' ? '#dc2626' : '#94a3b8';
    const ailRight = ui.roll === 'right' ? '#dc2626' : ui.roll === 'left' ? '#16a34a' : '#94a3b8';
    const ailLeftTxt = ui.roll === 'right' ? 'DOWN' : ui.roll === 'left' ? 'UP' : '0°';
    const ailRightTxt = ui.roll === 'right' ? 'UP' : ui.roll === 'left' ? 'DOWN' : '0°';
    const elevClr = ui.pitch === 'climb' ? '#1d5fd6' : ui.pitch === 'dive' ? '#d94826' : '#94a3b8';
    const rudClr = ui.yaw === 'center' ? '#94a3b8' : '#0f766e';
    const bankDeg = ui.roll === 'right' ? 14 : ui.roll === 'left' ? -14 : 0;

    return `
      <svg viewBox="0 0 380 155" width="100%" height="155" class="mech-svg" aria-label="RC trainer control surfaces diagram">
        <rect x="0" y="0" width="380" height="155" rx="10" class="mech-svg-bg" fill="#f8fafc"/>
        <g transform="translate(190 78) rotate(${bankDeg * 0.4})">
          <rect x="-12" y="-62" width="24" height="122" rx="10" fill="#1e293b"/>
          <rect x="-128" y="-26" width="256" height="38" rx="8" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
          <rect x="-118" y="4" width="72" height="10" rx="3" fill="${ailLeft}"/>
          <rect x="46" y="4" width="72" height="10" rx="3" fill="${ailRight}"/>
          <text x="-82" y="-32" text-anchor="middle" font-size="10" font-weight="700" fill="${ailLeft}">L Aileron: ${ailLeftTxt}</text>
          <text x="82" y="-32" text-anchor="middle" font-size="10" font-weight="700" fill="${ailRight}">R Aileron: ${ailRightTxt}</text>
          <rect x="-56" y="40" width="112" height="16" rx="4" fill="#93c5fd" stroke="#1d5fd6" stroke-width="1.5"/>
          <rect x="-52" y="50" width="104" height="8" rx="2" fill="${elevClr}"/>
          <rect x="-4" y="34" width="8" height="28" rx="3" fill="${rudClr}"/>
        </g>
        <text x="14" y="22" font-size="10.5" font-weight="700" fill="#0f766e">Roll: ${ui.roll.toUpperCase()} · Pitch: ${ui.pitch.toUpperCase()} · Yaw: ${ui.yaw.toUpperCase()}</text>
      </svg>`;
  }

  function renderStabilitySvg(st) {
    const cgX = 72 + (st.cgCm / 38) * 240;
    const cpX = 72 + (st.cpCm / 38) * 240;
    const finH = ui.finSize === 'small' ? 18 : ui.finSize === 'medium' ? 32 : 44;

    return `
      <svg viewBox="0 0 380 155" width="100%" height="155" class="mech-svg" aria-label="Rocket CG vs CP stability diagram">
        <rect x="0" y="0" width="380" height="155" rx="10" class="mech-svg-bg" fill="#f8fafc"/>
        <polygon points="34,78 88,58 88,98" fill="#d94826"/>
        <rect x="88" y="58" width="218" height="40" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
        <polygon points="262,58 306,58 318,${58 - finH} 292,${58 - finH}" fill="#1e293b"/>
        <polygon points="262,98 306,98 318,${98 + finH} 292,${98 + finH}" fill="#1e293b"/>
        <rect x="306" y="66" width="14" height="24" rx="2" fill="#475569"/>
        <circle cx="${cgX}" cy="78" r="10" fill="#facc15" stroke="#b45309" stroke-width="2.2"/>
        <text x="${cgX}" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">CG (${st.cgCm.toFixed(1)}cm)</text>
        <polygon points="${cpX},66 ${cpX + 10},78 ${cpX},90 ${cpX - 10},78" fill="#06b6d4" stroke="#0e7490" stroke-width="2"/>
        <text x="${cpX}" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e7490">CP (${st.cpCm.toFixed(1)}cm)</text>
        <rect x="210" y="10" width="156" height="22" rx="6" fill="${st.isStable ? '#dcfce7' : st.isOver ? '#fef3c7' : '#fee2e2'}"/>
        <text x="288" y="25" text-anchor="middle" font-size="10" font-weight="800" fill="${st.isStable ? '#15803d' : st.isOver ? '#b45309' : '#b91c1c'}">
          ${st.isStable ? `✓ STABLE (${st.calibers} cal)` : st.isOver ? `⚠ OVERSTABLE (${st.calibers})` : `✖ SPIN RISK (${st.calibers} cal)`}
        </text>
      </svg>`;
  }

  function renderThrustSvg(st) {
    const m = st.m;
    const burnFrac = Math.min(0.45, m.burn / 4.2);
    const burnX = Math.round(36 + burnFrac * 310);
    const peakY = Math.max(24, 132 - Math.min(100, m.peakN * 2.2));
    const apogeeY = 26;
    return `
      <svg viewBox="0 0 380 155" width="100%" height="155" class="mech-svg" aria-label="Rocket thrust curve and apogee chart">
        <rect x="0" y="0" width="380" height="155" rx="10" class="mech-svg-bg" fill="#f8fafc"/>
        <line x1="36" y1="134" x2="358" y2="134" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="36" y1="16" x2="36" y2="134" stroke="#94a3b8" stroke-width="1.5"/>
        <path d="M 36 134 L ${Math.round((36 + burnX) / 2)} ${peakY} L ${burnX} 112 L ${burnX + 12} 134" fill="rgba(217,72,38,0.18)" stroke="#d94826" stroke-width="2.5"/>
        <path d="M 36 134 Q 165 ${apogeeY} 245 ${apogeeY} T 355 104" fill="none" stroke="#0284c7" stroke-width="2.8"/>
        <circle cx="${burnX}" cy="96" r="4.5" fill="#d94826"/>
        <text x="${burnX + 6}" y="94" font-size="9.5" font-weight="700" fill="#d94826">Burnout (${m.burn}s)</text>
        <circle cx="245" cy="${apogeeY}" r="5.5" fill="#16a34a"/>
        <text x="245" y="18" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">Apogee ${st.apogee}m · Chute!</text>
        <text x="44" y="28" font-size="10" font-weight="700" fill="#d94826">Peak: ${m.peakN} N (${m.impulse})</text>
      </svg>`;
  }

  function updateBodyOnly() {
    const st = computeAeroState();
    const body = document.getElementById(`${containerId}-panel`);
    if (!body) return;

    if (ui.tab === 'airfoil') {
      body.innerHTML = `
        <div class="aero-lab-split">
          <div>
            ${renderAirfoilSvg(st)}
            <div class="exp-readout" style="margin-top:8px;">
              <span>Lift-to-Drag Ratio: <strong>${st.ldRatio}</strong></span>
              <span>Upward Lift: <strong>${st.liftN} N</strong></span>
              <span>State: <strong>${st.stalled ? 'STALL!' : 'FLYING'}</strong></span>
            </div>
          </div>
          <div class="aero-controls-col">
            <div class="exp-pill" style="--ep-c:#0284c7;--ep-bg:#e0f2fe;">NASA Aeronautics · Airfoil Lab</div>
            <label class="aero-slider-lbl">Angle of Attack (AoA): <strong id="aero-aoa-val">${ui.aoa}°</strong>
              <input type="range" min="-5" max="22" value="${ui.aoa}" id="aero-aoa-rng" />
            </label>
            <label class="aero-slider-lbl">Wind Tunnel Airspeed: <strong id="aero-wind-val">${ui.wind} m/s</strong>
              <input type="range" min="6" max="24" value="${ui.wind}" id="aero-wind-rng" />
            </label>
            <div style="font-size:11.5px;color:var(--ink-secondary);line-height:1.45;">
              Tip: Tilt past <strong>+14°</strong> to trigger sudden airflow separation &amp; wing stall!
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-aero-launch="chuck-glider-forces">Open 4 Forces Glider 3D →</button>
          </div>
        </div>
      `;
    } else if (ui.tab === 'controls') {
      body.innerHTML = `
        <div class="aero-lab-split">
          <div>
            ${renderControlSurfaceSvg()}
            <div class="exp-readout" style="margin-top:8px;">
              <span>Roll: <strong>${ui.roll.toUpperCase()}</strong></span>
              <span>Pitch: <strong>${ui.pitch.toUpperCase()}</strong></span>
              <span>Yaw: <strong>${ui.yaw.toUpperCase()}</strong></span>
            </div>
          </div>
          <div class="aero-controls-col">
            <div class="exp-pill" style="--ep-c:#0f766e;--ep-bg:#e9f6f4;">Flite Test FT-Tiny Trainer · Force Test</div>
            <div class="exp-toggles">
              <span class="filter-group-lbl" style="width:46px;">Roll:</span>
              ${['left', 'level', 'right'].map((v) => `<button type="button" class="exp-tab ${ui.roll === v ? 'active' : ''}" data-rc-roll="${v}">${v}</button>`).join('')}
            </div>
            <div class="exp-toggles">
              <span class="filter-group-lbl" style="width:46px;">Pitch:</span>
              ${['climb', 'cruise', 'dive'].map((v) => `<button type="button" class="exp-tab ${ui.pitch === v ? 'active' : ''}" data-rc-pitch="${v}">${v}</button>`).join('')}
            </div>
            <div class="exp-toggles">
              <span class="filter-group-lbl" style="width:46px;">Yaw:</span>
              ${['left', 'center', 'right'].map((v) => `<button type="button" class="exp-tab ${ui.yaw === v ? 'active' : ''}" data-rc-yaw="${v}">${v}</button>`).join('')}
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-aero-launch="ft-tiny-trainer-rc">Open FT-Tiny Trainer 3D →</button>
          </div>
        </div>
      `;
    } else if (ui.tab === 'stability') {
      body.innerHTML = `
        <div class="aero-lab-split">
          <div>
            ${renderStabilitySvg(st)}
            <div class="exp-readout" style="margin-top:8px;">
              <span>CG: <strong>${st.cgCm.toFixed(1)} cm</strong></span>
              <span>CP: <strong>${st.cpCm.toFixed(1)} cm</strong></span>
              <span>Margin: <strong>${st.calibers} cal</strong></span>
            </div>
          </div>
          <div class="aero-controls-col">
            <div class="exp-pill" style="--ep-c:#d94826;--ep-bg:#fdf0ec;">NAR CG vs. CP Stability Rule</div>
            <label class="aero-slider-lbl">Nose Clay Mass: <strong id="aero-nose-val">${ui.noseMass} g</strong>
              <input type="range" min="0" max="30" value="${ui.noseMass}" id="aero-nose-rng" />
            </label>
            <div class="exp-toggles">
              <span class="filter-group-lbl">Fin Span:</span>
              ${['small', 'medium', 'swept'].map((f) => `<button type="button" class="exp-tab ${ui.finSize === f ? 'active' : ''}" data-fin-size="${f}">${f}</button>`).join('')}
            </div>
            <div style="font-size:11.5px;color:var(--ink-secondary);line-height:1.45;">
              Goal: Keep Gold <strong>CG</strong> 1.0–2.5 diameters ahead of Cyan <strong>CP</strong> before string-swing test!
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-aero-launch="rocket-stability-cg-cp">Open Rocket Stability 3D →</button>
          </div>
        </div>
      `;
    } else {
      body.innerHTML = `
        <div class="aero-lab-split">
          <div>
            ${renderThrustSvg(st)}
            <div class="exp-readout" style="margin-top:8px;">
              <span>Impulse: <strong>${st.m.impulse}</strong></span>
              <span>Apogee: <strong>${st.apogee} m</strong></span>
              <span>Delay: <strong>${st.m.delay}</strong></span>
            </div>
          </div>
          <div class="aero-controls-col">
            <div class="exp-pill" style="--ep-c:#7c3aed;--ep-bg:#f5f3ff;">OpenRocket Impulse &amp; Drag Curves</div>
            <div class="exp-toggles">
              ${Object.keys(MOTORS).map((k) => `<button type="button" class="exp-tab ${ui.motor === k ? 'active' : ''}" data-motor-sel="${k}">${MOTORS[k].label}</button>`).join('')}
            </div>
            <div class="exp-toggles">
              <span class="filter-group-lbl">Nose Cone:</span>
              <button type="button" class="exp-tab ${ui.noseShape === 'ogive' ? 'active' : ''}" data-nose-shape="ogive">Ogive (Cd 0.42)</button>
              <button type="button" class="exp-tab ${ui.noseShape === 'conical' ? 'active' : ''}" data-nose-shape="conical">Conical (Cd 0.60)</button>
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-aero-launch="${ui.motor === 'WATER' ? 'water-bottle-rocket' : 'esp32-rocket-avionics'}">Open Rocket Avionics 3D →</button>
          </div>
        </div>
      `;
    }

    body.querySelector('#aero-aoa-rng')?.addEventListener('input', (e) => {
      ui.aoa = Number(e.target.value);
      const nextSt = computeAeroState();
      const svgHost = body.querySelector('.aero-lab-split > div:first-child');
      if (svgHost) {
        svgHost.innerHTML = `${renderAirfoilSvg(nextSt)}<div class="exp-readout" style="margin-top:8px;"><span>Lift-to-Drag Ratio: <strong>${nextSt.ldRatio}</strong></span><span>Upward Lift: <strong>${nextSt.liftN} N</strong></span><span>State: <strong>${nextSt.stalled ? 'STALL!' : 'FLYING'}</strong></span></div>`;
      }
      const lbl = document.getElementById('aero-aoa-val');
      if (lbl) lbl.textContent = `${ui.aoa}°`;
    });

    body.querySelector('#aero-wind-rng')?.addEventListener('input', (e) => {
      ui.wind = Number(e.target.value);
      const nextSt = computeAeroState();
      const svgHost = body.querySelector('.aero-lab-split > div:first-child');
      if (svgHost) {
        svgHost.innerHTML = `${renderAirfoilSvg(nextSt)}<div class="exp-readout" style="margin-top:8px;"><span>Lift-to-Drag Ratio: <strong>${nextSt.ldRatio}</strong></span><span>Upward Lift: <strong>${nextSt.liftN} N</strong></span><span>State: <strong>${nextSt.stalled ? 'STALL!' : 'FLYING'}</strong></span></div>`;
      }
      const lbl = document.getElementById('aero-wind-val');
      if (lbl) lbl.textContent = `${ui.wind} m/s`;
    });

    body.querySelector('#aero-nose-rng')?.addEventListener('input', (e) => {
      ui.noseMass = Number(e.target.value);
      const nextSt = computeAeroState();
      const svgHost = body.querySelector('.aero-lab-split > div:first-child');
      if (svgHost) {
        svgHost.innerHTML = `${renderStabilitySvg(nextSt)}<div class="exp-readout" style="margin-top:8px;"><span>CG: <strong>${nextSt.cgCm.toFixed(1)} cm</strong></span><span>CP: <strong>${nextSt.cpCm.toFixed(1)} cm</strong></span><span>Margin: <strong>${nextSt.calibers} cal</strong></span></div>`;
      }
      const lbl = document.getElementById('aero-nose-val');
      if (lbl) lbl.textContent = `${ui.noseMass} g`;
    });

    body.querySelectorAll('[data-rc-roll]').forEach((b) => b.addEventListener('click', () => { ui.roll = b.dataset.rcRoll; updateBodyOnly(); }));
    body.querySelectorAll('[data-rc-pitch]').forEach((b) => b.addEventListener('click', () => { ui.pitch = b.dataset.rcPitch; updateBodyOnly(); }));
    body.querySelectorAll('[data-rc-yaw]').forEach((b) => b.addEventListener('click', () => { ui.yaw = b.dataset.rcYaw; updateBodyOnly(); }));
    body.querySelectorAll('[data-fin-size]').forEach((b) => b.addEventListener('click', () => { ui.finSize = b.dataset.finSize; updateBodyOnly(); }));
    body.querySelectorAll('[data-motor-sel]').forEach((b) => b.addEventListener('click', () => { ui.motor = b.dataset.motorSel; updateBodyOnly(); }));
    body.querySelectorAll('[data-nose-shape]').forEach((b) => b.addEventListener('click', () => { ui.noseShape = b.dataset.noseShape; updateBodyOnly(); }));
    body.querySelectorAll('[data-aero-launch]').forEach((b) => b.addEventListener('click', () => onLaunchProject?.(b.dataset.aeroLaunch)));
  }

  function draw() {
    root.innerHTML = `
      <section class="l1-mechanics-wrap aero-lab-wrap">
        <div class="l1-header-row">
          <div>
            <span class="domain-tag aero" style="margin-bottom:6px;">Flite Test FT-STEM · NASA Glenn/JPL · OpenRocket · NAR</span>
            <h3>🚀 Interactive Aero &amp; Rocketry Discovery Studio</h3>
            <p>Test airfoil stall angles, 3-axis RC control surfaces, rocket CG vs. CP stability, and solid/water thrust curves interactively!</p>
          </div>
          <div class="exp-toggles">
            <button type="button" class="exp-tab ${ui.tab === 'airfoil' ? 'active' : ''}" data-aero-tab="airfoil">🌬️ Airfoil Lab</button>
            <button type="button" class="exp-tab ${ui.tab === 'controls' ? 'active' : ''}" data-aero-tab="controls">🛩️ RC Surfaces</button>
            <button type="button" class="exp-tab ${ui.tab === 'stability' ? 'active' : ''}" data-aero-tab="stability">🎯 CG vs. CP</button>
            <button type="button" class="exp-tab ${ui.tab === 'thrust' ? 'active' : ''}" data-aero-tab="thrust">🚀 Thrust &amp; Apogee</button>
          </div>
        </div>
        <div id="${containerId}-panel" class="exp-card" style="background:var(--surface);"></div>
      </section>
    `;
    root.querySelectorAll('[data-aero-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.tab = b.dataset.aeroTab;
        draw();
      });
    });
    updateBodyOnly();
  }

  draw();
}

export function renderAeroSyllabusPanel(containerId, onLaunchProject) {
  const root = document.getElementById(containerId);
  if (!root) return;

  const AERO_DONE_KEY = 'stemcraft_aero_syllabus_done_v1';
  let doneSet = new Set();
  try {
    doneSet = new Set(JSON.parse(localStorage.getItem(AERO_DONE_KEY) || '[]'));
  } catch {
    doneSet = new Set();
  }

  const ui = { age: 'all', q: '' };

  function draw() {
    const query = ui.q.trim().toLowerCase();
    const rows = AERO_SYLLABUS_MODULES.filter((m) => {
      const ageOk = ui.age === 'all' || m.ageGroup === ui.age;
      const qOk =
        !query ||
        m.title.toLowerCase().includes(query) ||
        m.reference.toLowerCase().includes(query) ||
        m.platform.toLowerCase().includes(query) ||
        m.focus.toLowerCase().includes(query);
      return ageOk && qOk;
    });

    const doneCount = doneSet.size;
    const pct = Math.round((doneCount / AERO_SYLLABUS_MODULES.length) * 100);

    root.innerHTML = `
      <div class="syllabus-panel" id="aero-syllabus" style="margin-top:26px;">
        <div class="syllabus-header">
          <div>
            <span class="domain-tag aero" style="margin-bottom:6px;">12-Module K–12 Flight &amp; Rocketry Roadmap</span>
            <h3>Aero-Modeling &amp; Rocketry Progression (Ages 7–17)</h3>
          </div>
          <div class="syllabus-progress-wrap">
            <div class="syllabus-progress-text">
              <span>Flight Mastery</span>
              <span>${doneCount} / ${AERO_SYLLABUS_MODULES.length} (${pct}%)</span>
            </div>
            <div class="syllabus-bar"><div class="syllabus-bar-fill" style="width:${pct}%;background:var(--aero);"></div></div>
          </div>
        </div>

        <div class="syllabus-controls">
          <input type="search" class="syllabus-search" id="${containerId}-search" placeholder="Search airfoil, Flite Test, NASA, CG vs CP, OpenRocket, ESP32…" value="${esc(ui.q)}" />
          <div class="filter-bar">
            ${[
              ['all', 'All (12)'],
              ['7–10 yrs', '7–10 yrs · Beginner'],
              ['11–13 yrs', '11–13 yrs · Intermediate'],
              ['14–17 yrs', '14–17 yrs · Advanced'],
            ]
              .map(([val, lbl]) => `<button type="button" class="filter-pill ${ui.age === val ? 'active' : ''}" data-aerosyl-age="${esc(val)}">${esc(lbl)}</button>`)
              .join('')}
          </div>
        </div>

        <div class="syllabus-table-wrap">
          <table class="syllabus-table">
            <thead>
              <tr>
                <th style="width:42px;">Done</th>
                <th style="width:58px;">Code</th>
                <th>Age Track</th>
                <th>Module &amp; STEM Focus</th>
                <th>Source &amp; Safety Gate</th>
                <th style="width:110px;">3D Lab</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map((m) => {
                  const done = doneSet.has(m.id);
                  return `
                    <tr class="${done ? 'completed-row' : ''}">
                      <td><input type="checkbox" class="syllabus-check" data-aerosyl-done="${esc(m.id)}" ${done ? 'checked' : ''} aria-label="Mark ${esc(m.title)} done" /></td>
                      <td><span class="cls-badge">${esc(m.num)}</span></td>
                      <td><span class="age-pill">${esc(m.ageGroup)}</span></td>
                      <td><strong>${esc(m.title)}</strong><div style="font-size:11.5px;color:var(--ink-secondary);margin-top:2px;">${esc(m.focus)}</div></td>
                      <td>
                        <div style="font-size:11.5px;font-weight:600;color:var(--ink);">${esc(m.reference)}</div>
                        <span class="cat-pill" style="margin-top:3px;display:inline-block;">${esc(m.safety)}</span>
                      </td>
                      <td><button type="button" class="btn btn-sm" data-aerosyl-launch="${esc(m.launchId)}">Open 3D →</button></td>
                    </tr>`;
                })
                .join('')}
              ${rows.length === 0 ? `<tr><td colspan="6" style="text-align:center;color:var(--ink-muted);padding:24px;">No Aero modules match your filter.</td></tr>` : ''}
            </tbody>
          </table>
        </div>
      </div>
    `;

    root.querySelector(`#${containerId}-search`)?.addEventListener('input', (e) => {
      ui.q = e.target.value;
      draw();
      const inp = document.getElementById(`${containerId}-search`);
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    });

    root.querySelectorAll('[data-aerosyl-age]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.age = btn.dataset.aerosylAge;
        draw();
      });
    });

    root.querySelectorAll('[data-aerosyl-done]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) doneSet.add(cb.dataset.aerosylDone);
        else doneSet.delete(cb.dataset.aerosylDone);
        try {
          localStorage.setItem(AERO_DONE_KEY, JSON.stringify([...doneSet]));
        } catch {
          // ignore
        }
        draw();
      });
    });

    root.querySelectorAll('[data-aerosyl-launch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onLaunchProject?.(btn.dataset.aerosylLaunch);
      });
    });
  }

  draw();
}



