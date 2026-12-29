export const MECHANICS_PROJECTS = [
  /* ===================== LEVEL 1: MECHANICS BUILDS ===================== */
  {
    id: 'seesaw-lever-lab',
    title: 'Seesaw — Lever & Fulcrum',
    domain: 'robotics',
    archetype: 'seesaw',
    gradeRange: '1–5',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: 'Lever & Fulcrum',
    buildTime: '45 mins',
    costInr: 650,
    costUsd: 8,
    summary:
      'I show how things tilt and balance! When one side goes down, the other side goes up because of a turning point in the middle called a fulcrum.',
    curriculumTags: ['Level 1: Mechanics', 'RanchoLabs 7–10 yrs', 'Simple Machines: Lever'],
    abilities: [
      'Demonstrates a Class-1 Lever where the fulcrum sits between effort and load.',
      'Balances equal weights at equal distances and tips smoothly when extra load is added.',
      'Includes Step 7: Test the Fulcrum with snap-in short axle and removable seat weights.',
      'Optional Upgrade: Snap on a micro:bit tilt sensor to beep when the seesaw reaches level 0°.',
    ],
    components: [
      { partId: 'fulcrum', name: 'A-Frame Fulcrum Stand + Base', qty: 1, spec: 'Interlocking blue support beams + wide base feet', voltage: 'Mechanical', costInr: 190 },
      { partId: 'beam', name: 'Modular Red Lever Beam (2 Seats)', qty: 1, spec: 'Perforated truss beam with left & right load trays', voltage: 'Mechanical', costInr: 220 },
      { partId: 'axle', name: 'Short Pivot Axle + Locking Collars', qty: 1, spec: 'Low-friction turning pin through center hole', voltage: 'Mechanical', costInr: 80 },
      { partId: 'weights', name: 'Calibrated Snap-On Seat Weights', qty: 4, spec: '2× 0.5 kg & 2× 1.0 kg test blocks', voltage: 'Mechanical', costInr: 160 },
    ],
    connections: [
      { wireId: 'ss-1', fromPart: 'fulcrum', fromPin: 'PIVOT SLOT', toPart: 'axle', toPin: 'CENTER PIN', colorName: 'Blue', hex: '#2563eb', signal: 'Pivot Mount', notes: 'Slide short axle cleanly through fulcrum upright' },
      { wireId: 'ss-2', fromPart: 'axle', fromPin: 'ROTATION AXIS', toPart: 'beam', toPin: 'CENTER HOLE', colorName: 'Red', hex: '#dc2626', signal: 'Lever Swing', notes: 'Pass axle through beam center so both arms swing freely' },
      { wireId: 'ss-3', fromPart: 'weights', fromPin: 'SEAT TRAY', toPart: 'beam', toPin: 'LEFT / RIGHT ARM', colorName: 'Amber', hex: '#d97706', signal: 'Torque Load', notes: 'Place small weights on seats to test balance vs tilt' },
    ],
    safetyNote: 'Make sure locking collars hold the short axle snugly on both sides so the lever beam does not slip off while rocking.',
    steps: [
      { title: 'Build the sturdy blue base & fulcrum upright', detail: 'Lock the two wide feet into the central A-frame stand so it sits flat on the table.' },
      { title: 'Assemble both red lever arms & seats', detail: 'Snap the left and right perforated girder beams together with side seat trays.' },
      { title: 'Step 7: Test the Fulcrum', detail: 'Place the lever between the fulcrum upright and pass the short axle through the middle.' },
      { title: 'Place small weights on the seats!', detail: 'Drop equal weights on both sides to balance at 0°, then move one closer to watch the other side lift!' },
    ],
    code: {
      arduino: `// Optional Seesaw Digital Balance Helper (with MPU6050 or Tilt Switch)
const int BUZZER_PIN = 8, LED_BALANCED = 13;
void setup() {
  Serial.begin(9600);
  pinMode(BUZZER_PIN, OUTPUT);
  pinMode(LED_BALANCED, OUTPUT);
}
void loop() {
  int tiltRaw = analogRead(A0); // Potentiometer or tilt angle sensor at fulcrum
  int deg = map(tiltRaw, 0, 1023, -25, 25);
  bool balanced = abs(deg) <= 2;
  digitalWrite(LED_BALANCED, balanced);
  Serial.print("Seesaw Tilt: "); Serial.print(deg);
  Serial.println(balanced ? " deg (BALANCED!)" : " deg");
  delay(150);
}`,
      python: `# Lever Balance Calculator: Load1 * Dist1 == Load2 * Dist2
def check_seesaw(weight_left_kg, dist_left_cm, weight_right_kg, dist_right_cm):
    torque_l = weight_left_kg * dist_left_cm
    torque_r = weight_right_kg * dist_right_cm
    if abs(torque_l - torque_r) < 0.01:
        return "BALANCED (0°)"
    return "LEFT GOES DOWN" if torque_l > torque_r else "RIGHT GOES DOWN"

print(check_seesaw(1.0, 15, 0.5, 30))`,
      blocks: [
        { type: 'event', text: 'Place the lever beam onto the center Fulcrum Axle', indent: false },
        { type: 'motion', text: 'Put 1 weight on the Left Seat and 1 weight on the Right Seat', indent: true },
        { type: 'logic', text: 'If Left weight > Right weight → Left drops & Right rises!', indent: true },
        { type: 'sensor', text: 'Move the heavier weight closer to the Fulcrum to balance!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Experiment Lab Level 1', type: 'curriculum', title: 'Simple Machines: Levers & Fulcrums (Ages 7–10)', snippet: 'Hands-on balancing seesaw model teaching fulcrum turning points and effort vs load.', url: 'https://home.rancholabs.com/#course', badge: 'Level 1' },
    ],
  },

  {
    id: 'tow-truck-pulley',
    title: 'Tow Truck — Pulley Crane',
    domain: 'robotics',
    archetype: 'towtruck',
    gradeRange: '1–5',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: 'Pulley & Winch',
    buildTime: '60 mins',
    costInr: 780,
    costUsd: 10,
    summary:
      'A pulling machine that uses grooved pulleys, an angled crane boom, and a winding winch spool to lift and move heavy loads cleanly across smooth rolling wheels.',
    curriculumTags: ['Level 1: Mechanics', 'RanchoLabs 7–10 yrs', 'Simple Machines: Pulley'],
    abilities: [
      'Redirects pulling force cleanly using a grooved top pulley wheel.',
      'Converts rotary hand-crank or DC motor motion on the winch into vertical lift.',
      'Teaches how pulleys change the direction of force and help lift heavy cargo.',
    ],
    components: [
      { partId: 'chassis', name: 'Tow Truck Rolling Chassis + Cab', qty: 1, spec: 'Weighted 4-wheel mechanical truck frame', voltage: 'Mechanical', costInr: 260 },
      { partId: 'boom', name: 'Angled Crane Boom & Winch Drum', qty: 1, spec: 'Locked 45° rear crane arm + crank drum', voltage: 'Mechanical', costInr: 210 },
      { partId: 'pulley', name: 'Grooved Pulley Sheave + Nylon Cable', qty: 1, spec: 'Low-friction guide wheel + tow hook', voltage: 'Mechanical', costInr: 150 },
      { partId: 'wheels', name: '4× Rubber Tread Wheels + 2 Axles', qty: 4, spec: 'Smooth free-rolling truck axles', voltage: 'Mechanical', costInr: 160 },
    ],
    connections: [
      { wireId: 'tt-1', fromPart: 'chassis', fromPin: 'REAR DECK', toPart: 'boom', toPin: 'BASE HINGE', colorName: 'Red', hex: '#dc2626', signal: 'Crane Support', notes: 'Anchors angled crane boom securely over rear axle' },
      { wireId: 'tt-2', fromPart: 'boom', fromPin: 'WINCH DRUM', toPart: 'pulley', toPin: 'TOP GROOVE', colorName: 'Amber', hex: '#d97706', signal: 'Winch Cable', notes: 'Nylon string wraps drum and rides over grooved pulley' },
      { wireId: 'tt-3', fromPart: 'chassis', fromPin: 'AXLE HOLES', toPart: 'wheels', toPin: 'WHEEL HUBS', colorName: 'Blue', hex: '#2563eb', signal: 'Rolling Drive', notes: '4 wheels carry the lifted load without dragging' },
    ],
    safetyNote: 'Keep fingers clear of the pulley groove when winding heavy cargo weights up to the crane tip.',
    steps: [
      { title: 'Snap 4 wheels onto front & rear truck axles', detail: 'Check that all four wheels spin freely on a flat desk.' },
      { title: 'Mount angled tow boom on rear truck bed', detail: 'Lock struts tightly so the boom stays steady when lifting a block.' },
      { title: 'Thread winch string over the top pulley wheel', detail: 'Tie one end to the winch drum and the other to the red tow hook.' },
      { title: 'Crank winch to lift & tow cargo!', detail: 'Turn the spool clockwise to hoist the load, then roll the truck forward!' },
    ],
    code: {
      arduino: `// Optional Motorized Winch Upgrade (Arduino + Pushbuttons UP / DOWN)
const int IN1 = 4, IN2 = 5, BTN_UP = 2, BTN_DN = 3;
void setup() {
  pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(BTN_UP, INPUT_PULLUP); pinMode(BTN_DN, INPUT_PULLUP);
}
void loop() {
  if (!digitalRead(BTN_UP)) { digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW); }
  else if (!digitalRead(BTN_DN)) { digitalWrite(IN1, LOW); digitalWrite(IN2, HIGH); }
  else { digitalWrite(IN1, LOW); digitalWrite(IN2, LOW); }
}`,
      python: `# Pulley Rope Travel & Lift Ratio
def lift_distance(rope_pulled_cm, pulley_strands=1):
    return round(rope_pulled_cm / pulley_strands, 1)

print("Single fixed pulley (pull 20cm) -> lifts", lift_distance(20, 1), "cm")
print("Double pulley (pull 20cm) -> lifts", lift_distance(20, 2), "cm with HALF effort!")`,
      blocks: [
        { type: 'event', text: 'Hook the rescue block onto the Tow Truck rope', indent: false },
        { type: 'motion', text: 'Turn the Winch Crank to wind string over the top Pulley', indent: true },
        { type: 'logic', text: 'Observe: Pulley changes sideways pull into UPWARD lift!', indent: true },
        { type: 'motion', text: 'Roll the 4 wheels smoothly to tow the cargo safely', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Experiment Lab Level 1', type: 'curriculum', title: 'Simple Machines: Tow Truck & Pulleys (Ages 7–10)', snippet: 'Builds practical intuition for force direction, tension, and mechanical winches.', url: 'https://home.rancholabs.com/#course', badge: 'Level 1' },
    ],
  },

  {
    id: 'rickshaw-wheel-axle',
    title: 'Rickshaw — Wheel & Axle',
    domain: 'robotics',
    archetype: 'rickshaw',
    gradeRange: '1–5',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: 'Wheel & Axle',
    buildTime: '45 mins',
    costInr: 690,
    costUsd: 9,
    summary:
      'A rolling three-wheeler build that shows how wheels and axles turn sliding friction into smooth, effortless rolling motion for everyday transport.',
    curriculumTags: ['Level 1: Mechanics', 'RanchoLabs 7–10 yrs', 'Simple Machines: Wheel & Axle'],
    abilities: [
      'Compares pushing a flat block (high sliding friction) vs. rolling a 3-wheel rickshaw.',
      'Uses a steerable single front wheel fork paired with a wide two-wheel rear axle.',
      'Lets students test ramp rolling distance with balanced vs. heavy passenger loads.',
    ],
    components: [
      { partId: 'frame', name: '3-Wheeler Chassis + Sun Canopy Frame', qty: 1, spec: 'Lightweight triangular frame with passenger bench', voltage: 'Mechanical', costInr: 250 },
      { partId: 'wheels', name: '3× Traction Wheels (Front Steer + 2 Rear)', qty: 3, spec: 'Soft rubber tires prevent skidding', voltage: 'Mechanical', costInr: 220 },
      { partId: 'axle', name: 'Front Steering Fork + Solid Rear Axle', qty: 2, spec: 'Low-friction steel rods & bushings', voltage: 'Mechanical', costInr: 120 },
      { partId: 'canopy', name: 'Snap-On Canopy Roof & Handlebar', qty: 1, spec: 'Bright yellow curved roof & steering T-bar', voltage: 'Mechanical', costInr: 100 },
    ],
    connections: [
      { wireId: 'rk-1', fromPart: 'frame', fromPin: 'REAR BUSHINGS', toPart: 'axle', toPin: 'REAR AXLE', colorName: 'Teal', hex: '#0d9488', signal: 'Rear Drive', notes: 'Locks left and right rear wheels onto a single spinning shaft' },
      { wireId: 'rk-2', fromPart: 'axle', fromPin: 'FRONT FORK', toPart: 'wheels', toPin: 'FRONT WHEEL', colorName: 'Amber', hex: '#d97706', signal: 'Steer Pivot', notes: 'Front handlebar pivots the front wheel to steer smoothly' },
      { wireId: 'rk-3', fromPart: 'frame', fromPin: 'PILLARS', toPart: 'canopy', toPin: 'ROOF CLIPS', colorName: 'Red', hex: '#dc2626', signal: 'Top Canopy', notes: 'Completes the classic 3-wheeler silhouette' },
    ],
    safetyNote: 'Leave a 2 mm gap between wheel hubs and frame side plates so friction stays tiny and wheels spin freely.',
    steps: [
      { title: 'Mount rear axle shaft & twin rear wheels', detail: 'Pass the steel rear axle through rear bushings and add spacer collars.' },
      { title: 'Attach front steering fork & handlebar', detail: 'Drop the vertical steering pin through the front collar and snap on the front tire.' },
      { title: 'Clip on passenger seat & yellow canopy', detail: 'Verify the center of gravity sits cleanly between all 3 wheels.' },
      { title: 'Run the Friction Ramp Race!', detail: 'Compare how far your Rickshaw rolls vs. a block without wheels down the same cardboard ramp.' },
    ],
    code: {
      arduino: `// Optional Optical Wheel Encoder Counter (Measures Distance Rolled!)
const int IR_ENC_PIN = 2;
volatile long ticks = 0;
void countTick() { ticks++; }
void setup() {
  Serial.begin(9600);
  pinMode(IR_ENC_PIN, INPUT);
  attachInterrupt(digitalPinToInterrupt(IR_ENC_PIN), countTick, RISING);
}
void loop() {
  float distCm = ticks * 1.02; // For 65mm wheel with 20 slots
  Serial.print("Rickshaw Distance: "); Serial.print(distCm); Serial.println(" cm");
  delay(300);
}`,
      python: `# Wheel Circumference Distance Calculator
import math
wheel_dia_cm = 6.5
for turns in [1, 3, 5, 10]:
    dist = round(math.pi * wheel_dia_cm * turns, 1)
    print(f"{turns:2d} wheel turns = {dist} cm traveled!")`,
      blocks: [
        { type: 'event', text: 'Place the 3-Wheel Rickshaw at the top of a gentle ramp', indent: false },
        { type: 'motion', text: 'Let go and watch the Wheel & Axle spin together!', indent: true },
        { type: 'sensor', text: 'Measure how far it rolls in centimeters with a ruler', indent: true },
        { type: 'logic', text: 'Turn handlebar Left or Right to steer around a cone!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Experiment Lab Level 1', type: 'curriculum', title: 'Simple Machines: Wheel & Axle Rickshaw (Ages 7–10)', snippet: 'Demonstrates rolling vs sliding friction and steering geometry for young makers.', url: 'https://home.rancholabs.com/#course', badge: 'Level 1' },
    ],
  },

  /* ===================== EXPERIMENT LAB 3D RIGS ===================== */
  {
    id: 'lever-experiment-lab',
    title: 'Lever Lab: Weight & Pipe Size',
    domain: 'stem',
    archetype: 'leverlab',
    gradeRange: '1–5',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: 'Spring Scale Lab',
    buildTime: '35 mins',
    costInr: 720,
    costUsd: 9,
    summary:
      'Interactive Experiment Lab rig: lift 0.5 kg, 1 kg, and 1.5 kg loads with a center fulcrum, then compare Short (1-pipe), Medium (2-pipe), and Long (3-pipe) levers to discover which needs the least effort!',
    curriculumTags: ['Experiment Lab™', 'Levers Exp 2 & 3', 'RanchoLabs 7–10 yrs'],
    abilities: [
      'Experiment 2: Lift 0.5 kg, 1.0 kg, and 1.5 kg weights at equal fulcrum distance and log spring-scale effort.',
      'Experiment 3: Compare Short (1 pipe), Medium (2 pipes), and Long (3 pipes) levers to lift 2 kg with less effort.',
      'Visualizes real-time spring scale stretch and mechanical advantage ratio.',
    ],
    components: [
      { partId: 'fulcrum', name: 'Fulcrum Bridge Stand + Collar', qty: 1, spec: 'Stable classroom workbench pivot mount', voltage: 'Mechanical', costInr: 180 },
      { partId: 'beam', name: '3-Size Pipe Lever Set (1 / 2 / 3 Pipes)', qty: 3, spec: 'Short, Medium & Long snap-fit lever tubes', voltage: 'Mechanical', costInr: 220 },
      { partId: 'weights', name: 'Lab Weight Set (0.5 / 1 / 1.5 / 2 kg)', qty: 3, spec: 'Color-coded hooked lab masses', voltage: 'Mechanical', costInr: 170 },
      { partId: 'scale', name: 'Calibrated Spring Scale Gauge', qty: 1, spec: 'Reads pull effort in kgf / Newtons', voltage: 'Mechanical', costInr: 150 },
    ],
    connections: [
      { wireId: 'lv-1', fromPart: 'weights', fromPin: 'LOAD HOOK', toPart: 'beam', toPin: 'LEFT END', colorName: 'Rose', hex: '#e11d48', signal: 'Load Force', notes: 'Hang 0.5 kg, 1.0 kg, or 1.5 kg test weight' },
      { wireId: 'lv-2', fromPart: 'fulcrum', fromPin: 'CENTER CRADLE', toPart: 'beam', toPin: 'FULCRUM PIN', colorName: 'Blue', hex: '#2563eb', signal: 'Pivot Point', notes: 'Supports lever bar during lifting trials' },
      { wireId: 'lv-3', fromPart: 'scale', fromPin: 'SPRING HOOK', toPart: 'beam', toPin: 'RIGHT END', colorName: 'Amber', hex: '#d97706', signal: 'Effort Pull', notes: 'Pull down on spring scale and record reading!' },
    ],
    safetyNote: 'Hook test weights securely over a desk pad before pulling the spring scale.',
    steps: [
      { title: 'Experiment 2: Keep medium lever centered', detail: 'Lift 0.5 kg, 1 kg, and 1.5 kg one by one and record which uses the most effort on the spring scale.' },
      { title: 'Experiment 3: Swap 1-pipe, 2-pipe & 3-pipe levers', detail: 'Keep load arm short and compare effort when pulling on Short, Medium, and Long lever arms!' },
      { title: 'Infer the golden rule of Levers!', detail: 'Longer effort arm = less pulling force needed to lift the exact same 2 kg load!' },
    ],
    code: {
      arduino: `// Virtual Spring Scale & Lever Effort Ratio Logger
void setup() {
  Serial.begin(9600);
  Serial.println("Load_kg,Effort_Arm_Pipes,Required_Effort_kgf");
  float loads[] = {0.5, 1.0, 1.5, 2.0};
  for (int i = 0; i < 4; i++) {
    for (int pipes = 1; pipes <= 3; pipes++) {
      float effort = loads[i] / pipes;
      Serial.print(loads[i]); Serial.print(",");
      Serial.print(pipes); Serial.print(",");
      Serial.println(effort, 2);
    }
  }
}
void loop() {}`,
      python: `# Experiment Lab: Lever Effort Predictor
for load_kg in [0.5, 1.0, 1.5]:
    print(f"Exp 2 (Center Fulcrum) Load {load_kg} kg -> Spring Scale Effort: {load_kg} kgf")

for name, ratio in [("Short (1 pipe)", 1), ("Medium (2 pipes)", 2), ("Long (3 pipes)", 3)]:
    print(f"Exp 3 ({name}) lifting 2.0 kg -> Effort needed: {round(2.0 / ratio, 2)} kgf")`,
      blocks: [
        { type: 'event', text: 'Experiment 2: Hang 0.5 kg, 1 kg, then 1.5 kg on left side', indent: false },
        { type: 'sensor', text: 'Read Spring Scale on right side → Heavier load needs MORE effort!', indent: true },
        { type: 'motion', text: 'Experiment 3: Swap to Long 3-pipe lever handle', indent: false },
        { type: 'logic', text: 'Result: Long 3-pipe lever lifts 2 kg with the LEAST effort!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Experiment Lab™', type: 'curriculum', title: 'Levers Experiment 2 & 3 — Effort vs Load & Length', snippet: 'Hands-on spring scale trials helping ages 7–10 discover torque and leverage.', url: 'https://home.rancholabs.com/#course', badge: 'Exp Lab' },
    ],
  },

  {
    id: 'gear-experiment-lab',
    title: 'Gear Lab: Chain & 3-Gear Train',
    domain: 'robotics',
    archetype: 'gearlab',
    gradeRange: '1–5',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: 'Gears & Chain',
    buildTime: '35 mins',
    costInr: 740,
    costUsd: 9,
    summary:
      'Interactive Gear Experiment rig: test Gear A & B connected with a chain vs. side-by-side (Exp 1), then spin 3 meshed gears A-B-C side by side (Exp 4) to discover rotation directions!',
    curriculumTags: ['Experiment Lab™', 'Gears Exp 1 & 4', 'RanchoLabs 7–10 yrs'],
    abilities: [
      'Experiment 1A (With Chain): Both connected gears turn in the SAME direction (↻ → ↻).',
      'Experiment 1B (Side-by-Side): Directly meshed gears turn in OPPOSITE directions (↻ → ↺).',
      'Experiment 4 (A-B-C Gear Train): Turning Gear A Left or Right makes Gear B flip opposite while Gear C matches Gear A!',
    ],
    components: [
      { partId: 'frame', name: 'Dual Experiment Baseboard', qty: 1, spec: 'Side-by-side 3-gear track + chain track', voltage: 'Mechanical', costInr: 200 },
      { partId: 'gears', name: 'Precision Meshing Spur Gears (A, B, C)', qty: 3, spec: 'Blue & coral 16-tooth modular gears', voltage: 'Mechanical', costInr: 260 },
      { partId: 'chain', name: 'Chain-Drive Sprocket Pair + Loop', qty: 1, spec: 'Shows same-direction chain transmission', voltage: 'Mechanical', costInr: 180 },
      { partId: 'axle', name: 'Crank Handle & Axle Shafts', qty: 5, spec: 'Hand crank turns Gear A left or right', voltage: 'Mechanical', costInr: 100 },
    ],
    connections: [
      { wireId: 'gr-1', fromPart: 'frame', fromPin: 'SHAFTS A-B-C', toPart: 'gears', toPin: '3-GEAR MESH', colorName: 'Blue', hex: '#2563eb', signal: 'Alternating Spin', notes: 'Gear A drives B opposite, B flips C back to match A!' },
      { wireId: 'gr-2', fromPart: 'axle', fromPin: 'DRIVE SPROCKET', toPart: 'chain', toPin: 'TIMING CHAIN', colorName: 'Green', hex: '#16a34a', signal: 'Same Direction', notes: 'Chain links transfer torque without reversing spin direction' },
    ],
    safetyNote: 'Align gear teeth cleanly on parallel axle holes before spinning rapidly so teeth never bind.',
    steps: [
      { title: 'Exp 1 (With Chain): Link Gear A & Gear B with chain', detail: 'Turn Gear A clockwise — notice Gear B ALSO spins clockwise!' },
      { title: 'Exp 1 (Side-by-Side): Mesh Gear A & Gear B teeth directly', detail: 'Turn Gear A clockwise — watch Gear B reverse to counter-clockwise!' },
      { title: 'Exp 4: Add Gear C next to Gear B (A-B-C train)', detail: 'Turn Gear A left then right and predict which way B and C spin!' },
    ],
    code: {
      arduino: `// Interactive Direction Logic for Gear Train (Exp 1 & Exp 4)
void setup() {
  Serial.begin(9600);
  Serial.println("=== Gears Experiment 1 ===");
  Serial.println("With Chain (A->B): A=CW  => B=CW (SAME)");
  Serial.println("Side-by-Side (A->B): A=CW => B=CCW (OPPOSITE)");
  Serial.println("=== Gears Experiment 4 (3 Gears) ===");
  Serial.println("Turn A LEFT (CCW): B=RIGHT (CW), C=LEFT (CCW)");
  Serial.println("Turn A RIGHT (CW): B=LEFT (CCW), C=RIGHT (CW)");
}
void loop() {}`,
      python: `# Gear Train Direction Solver (N meshed gears side-by-side)
def gear_directions(num_gears, start_dir="CW"):
    dirs = [start_dir]
    for _ in range(1, num_gears):
        dirs.append("CCW" if dirs[-1] == "CW" else "CW")
    return dirs

print("Exp 1 Chain (2 gears): Always [CW, CW]")
print("Exp 4 Train (A,B,C) A=CW ->", gear_directions(3, "CW"))`,
      blocks: [
        { type: 'event', text: 'Exp 1: Connect Gear A & B with a Chain → Spin Gear A ↻', indent: false },
        { type: 'sensor', text: 'Observe: Both Gear A and Gear B spin the SAME way!', indent: true },
        { type: 'motion', text: 'Exp 4: Mesh Gear A, B & C side-by-side and turn A Left ↺', indent: false },
        { type: 'logic', text: 'Observe: B turns Right ↻ and C turns Left ↺ (alternating)!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Experiment Lab™', type: 'curriculum', title: 'Gears Experiment 1 & 4 — Chain vs Meshed Direction', snippet: 'Visualizes clockwise vs counter-clockwise rotation across chain and side-by-side gears.', url: 'https://home.rancholabs.com/#course', badge: 'Exp Lab' },
    ],
  },

  {
    id: 'pulley-experiment-lab',
    title: 'Pulley Lab: Single vs. Double Pulley',
    domain: 'stem',
    archetype: 'pulleylab',
    gradeRange: '1–5',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: 'Pulley Gantry',
    buildTime: '40 mins',
    costInr: 790,
    costUsd: 10,
    summary:
      'Compare Single Fixed vs. Double Pulley setups lifting 0.5 kg, 1 kg, and 1.5 kg loads side by side (Exp 2 & Exp 5) and watch the Double Pulley cut spring-scale effort in half!',
    curriculumTags: ['Experiment Lab™', 'Pulley Exp 2 & 5', 'RanchoLabs 7–10 yrs'],
    abilities: [
      'Experiment 2: Compare Fixed Pulley (MA = 1×) vs. Movable Pulley lifting 0.5 kg, 1 kg, and 2 kg.',
      'Experiment 5: Measure effort on a Double Pulley lifting 0.5 kg, 1 kg, and 1.5 kg (~0.25, 0.5, 0.75 kgf!).',
      'Explains why sharing a load across 2 rope strands cuts your pulling force in half.',
    ],
    components: [
      { partId: 'frame', name: 'Overhead Pulley Test Gantry', qty: 1, spec: 'Side-by-side single & double pulley hooks', voltage: 'Mechanical', costInr: 230 },
      { partId: 'pulley', name: 'Single Fixed + Double Pulley Sheaves', qty: 3, spec: 'Low-friction grooved nylon wheels', voltage: 'Mechanical', costInr: 220 },
      { partId: 'weights', name: 'Calibrated Test Loads (0.5 / 1 / 1.5 kg)', qty: 3, spec: 'Hooked steel lab blocks', voltage: 'Mechanical', costInr: 190 },
      { partId: 'scale', name: 'Dual Spring Scales + Lifting Cord', qty: 2, spec: 'Instant comparison between setups', voltage: 'Mechanical', costInr: 150 },
    ],
    connections: [
      { wireId: 'plb-1', fromPart: 'frame', fromPin: 'LEFT BEAM', toPart: 'pulley', toPin: 'FIXED SHEAVE', colorName: 'Blue', hex: '#2563eb', signal: '1× Strand', notes: 'Changes pull direction only (effort ≈ load)' },
      { wireId: 'plb-2', fromPart: 'frame', fromPin: 'RIGHT BEAM', toPart: 'pulley', toPin: 'DOUBLE BLOCK', colorName: 'Teal', hex: '#0d9488', signal: '2× Strands', notes: 'Two supporting strands divide weight in half!' },
      { wireId: 'plb-3', fromPart: 'weights', fromPin: 'LOAD RING', toPart: 'scale', toPin: 'SPRING READOUT', colorName: 'Amber', hex: '#d97706', signal: 'Effort Cut 50%', notes: 'Double pulley lifts 1.5 kg with ~0.75 kgf effort' },
    ],
    safetyNote: 'Hold the gantry base steady before pulling straight down on the spring scale handle.',
    steps: [
      { title: 'Exp 2: Lift 0.5 kg, 1 kg & 1.5 kg on Single Fixed Pulley', detail: 'Notice pulling down lifts the weight up, and effort stays nearly equal to the weight.' },
      { title: 'Exp 5: Thread the Double Pulley (2-rope block)', detail: 'Lift 0.5 kg, 1 kg, and 1.5 kg again and read the new spring scale number!' },
      { title: 'Compare your results!', detail: 'Double pulley cuts effort in half (0.75 kgf for 1.5 kg), while pulling twice as much cord!' },
    ],
    code: {
      arduino: `// Pulley Mechanical Advantage Comparison Table
void setup() {
  Serial.begin(9600);
  float loads[] = {0.5, 1.0, 1.5};
  for (int i = 0; i < 3; i++) {
    Serial.print("Load "); Serial.print(loads[i]); Serial.print("kg -> Fixed: ");
    Serial.print(loads[i], 2); Serial.print(" kgf | Double: ");
    Serial.print(loads[i] * 0.5, 2); Serial.println(" kgf");
  }
}
void loop() {}`,
      python: `# Pulley Experiment 2 & 5 Helper
for kg in [0.5, 1.0, 1.5]:
    print(f"Weight {kg} kg -> Fixed Pulley: {kg} kgf | Double Pulley: {kg/2:.2f} kgf")`,
      blocks: [
        { type: 'event', text: 'Experiment 2: Lift 1 kg with a Single Fixed Pulley', indent: false },
        { type: 'sensor', text: 'Spring scale reads ~1.0 kgf (direction flips cleanly!)', indent: true },
        { type: 'motion', text: 'Experiment 5: Switch to the Double Pulley (2 strands)', indent: false },
        { type: 'logic', text: 'Spring scale drops to ~0.5 kgf — HALF the effort!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Experiment Lab™', type: 'curriculum', title: 'Pulley Experiment 2 & 5 — Single vs Double Effort', snippet: 'Demonstrates mechanical advantage by measuring effort on 0.5 kg, 1 kg, and 1.5 kg weights.', url: 'https://home.rancholabs.com/#course', badge: 'Exp Lab' },
    ],
  },
];

export const EXPERIMENT_LAB_CARDS = [
  {
    id: 'lever-exp',
    title: 'Lever Experiments',
    subtitle: 'Test load, fulcrum balance & lever pipe length with a spring scale.',
    badge: 'Levers · Exp 2 & 3',
    accent: '#d94826',
    softBg: '#fdf0ec',
    launchId: 'lever-experiment-lab',
    variants: [
      { key: 'exp2', label: 'Exp 2: Weight vs Effort' },
      { key: 'exp3', label: 'Exp 3: Short / Med / Long' },
    ],
  },
  {
    id: 'gear-exp',
    title: 'Gear Experiments',
    subtitle: 'Compare chain drive vs. side-by-side gears & 3-gear direction.',
    badge: 'Gears · Exp 1 & 4',
    accent: '#1d5fd6',
    softBg: '#edf3fd',
    launchId: 'gear-experiment-lab',
    variants: [
      { key: 'exp1', label: 'Exp 1: Chain vs Mesh' },
      { key: 'exp4', label: 'Exp 4: 3-Gear (A·B·C)' },
    ],
  },
  {
    id: 'pulley-exp',
    title: 'Pulley Experiments',
    subtitle: 'Measure effort on 0.5 kg, 1 kg & 1.5 kg using Single vs Double pulleys.',
    badge: 'Pulleys · Exp 2 & 5',
    accent: '#0f766e',
    softBg: '#e9f6f4',
    launchId: 'pulley-experiment-lab',
    variants: [
      { key: 'exp2', label: 'Exp 2: Fixed vs Movable' },
      { key: 'exp5', label: 'Exp 5: Double Pulley' },
    ],
  },
];
