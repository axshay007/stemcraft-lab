export const PARALLEL_FOUNDATIONS = {
  electronics: [
    { icon: '💡', label: 'LEDs & RGB Blinking', note: 'Outputs light signals & polarity (+ / -)' },
    { icon: '🔘', label: 'Buttons & Tilt Switches', note: 'Opens or closes a safe 3V–5V circuit' },
    { icon: '🔋', label: 'Battery & DC Motor', note: 'Turns electrical energy into spinning shafts' },
  ],
  mechanics: [
    { icon: '⚖️', label: 'Levers & Linkages', note: 'Seesaw balance & X-scissor robot claws' },
    { icon: '⭕', label: 'Pulleys & Inclined Planes', note: 'Tow crane lifting & low-effort ramps' },
    { icon: '⚙️', label: 'Gears, Cams & Rack-Pinion', note: 'Speed/torque ratios & rotary → linear motion' },
  ],
};

export const MECHANICS_PROJECTS = [
  /* ===================== LEVEL 1: MECHANICS BUILDS (AGES 7–10) ===================== */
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
      'Balances equal weights at equal distances and lights a green Balance LED at 0° level.',
      'Includes Step 7: Test the Fulcrum with snap-in short axle and removable seat weights.',
      'Electronics Parallel: Connects a tilt switch or level LED right at the pivot stand!',
    ],
    components: [
      { partId: 'fulcrum', name: 'A-Frame Fulcrum Stand + Balance LED', qty: 1, spec: 'Interlocking blue support beams + 0° green balance LED', voltage: 'Mechanical / 3V', costInr: 190 },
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
      { title: 'Place small weights on the seats!', detail: 'Drop equal weights on both sides to light the green Balance LED at 0°!' },
    ],
    code: {
      arduino: `// Optional Seesaw Digital Balance Helper (LED lights GREEN when level!)
const int BUZZER_PIN = 8, LED_BALANCED = 13;
void setup() {
  Serial.begin(9600);
  pinMode(BUZZER_PIN, OUTPUT);
  pinMode(LED_BALANCED, OUTPUT);
}
void loop() {
  int tiltRaw = analogRead(A0);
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
        return "BALANCED (0 deg - Green LED ON)"
    return "LEFT GOES DOWN" if torque_l > torque_r else "RIGHT GOES DOWN"

print(check_seesaw(1.0, 15, 0.5, 30))`,
      blocks: [
        { type: 'event', text: 'Place the lever beam onto the center Fulcrum Axle', indent: false },
        { type: 'motion', text: 'Put 1 weight on the Left Seat and 1 weight on the Right Seat', indent: true },
        { type: 'logic', text: 'If Left torque == Right torque → Green Balance LED turns ON!', indent: true },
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
      'Pairs with warning LED lights when building a motorized rescue robot.',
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
      'A rolling three-wheeler build that shows how wheels and axles turn sliding friction into smooth, effortless rolling motion for everyday transport and robot bases.',
    curriculumTags: ['Level 1: Mechanics', 'RanchoLabs 7–10 yrs', 'Simple Machines: Wheel & Axle'],
    abilities: [
      'Compares pushing a flat block (high sliding friction) vs. rolling a 3-wheel rickshaw.',
      'Uses a steerable single front wheel fork paired with a wide two-wheel rear axle.',
      'Directly teaches the drivetrain physics behind all wheeled 2WD/3WD robots.',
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
  float distCm = ticks * 1.02;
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

  {
    id: 'inclined-plane-lab',
    title: 'Inclined Plane & Friction Ramp',
    domain: 'stem',
    archetype: 'ramp',
    gradeRange: '1–5',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: 'Inclined Plane',
    buildTime: '40 mins',
    costInr: 710,
    costUsd: 9,
    summary:
      'Inspired by VEX GO & Engino STEM Labs: an adjustable 3-angle ramp comparing lifting straight up vs. pulling a cargo cart gently along a slope, plus wheel vs. block friction!',
    curriculumTags: ['VEX GO Inclined Plane', 'Engino STEM Mechanics', 'Ages 7–10 yrs'],
    abilities: [
      'Demonstrates why longer, gentler ramps (15°) need far less pulling force than steep ramps (45°).',
      'Compares a low-friction rolling cart against a flat sliding wood block on the same slope.',
      'Robotics Bridge: Explains motor stall limits when rovers climb classroom ramps!',
    ],
    components: [
      { partId: 'frame', name: '3-Angle Adjustable Ramp Base (15° / 30° / 45°)', qty: 1, spec: 'Notched support struts lock three repeatable slope angles', voltage: 'Mechanical', costInr: 260 },
      { partId: 'wheels', name: '4-Wheel Rolling Cargo Cart + Sled Block', qty: 1, spec: 'Swap wheels ON/OFF to measure sliding vs rolling friction', voltage: 'Mechanical', costInr: 210 },
      { partId: 'weights', name: '1.0 kg Test Load Weight', qty: 1, spec: 'Removable classroom block mass', voltage: 'Mechanical', costInr: 100 },
      { partId: 'scale', name: 'Spring Scale Tow Gauge', qty: 1, spec: 'Measures exact pulling force up the ramp', voltage: 'Mechanical', costInr: 140 },
    ],
    connections: [
      { wireId: 'rmp-1', fromPart: 'frame', fromPin: 'HINGE BASE', toPart: 'wheels', toPin: 'ROLLING PATH', colorName: 'Blue', hex: '#2563eb', signal: 'Slope Surface', notes: 'Sets 15°, 30°, or 45° angle trade-off between distance & effort' },
      { wireId: 'rmp-2', fromPart: 'wheels', fromPin: 'TOW HOOK', toPart: 'scale', toPin: 'SPRING CLIP', colorName: 'Amber', hex: '#d97706', signal: 'Pull Effort', notes: 'Pull gently parallel to ramp to read exact kgf force' },
      { wireId: 'rmp-3', fromPart: 'weights', fromPin: 'CART BED', toPart: 'wheels', toPin: 'CARGO TRAY', colorName: 'Red', hex: '#dc2626', signal: 'Gravity Load', notes: 'Steeper ramp pushes harder down along the slope' },
    ],
    safetyNote: 'Lock the support strut into both side notches before placing weights onto the ramp deck.',
    steps: [
      { title: 'Set the ramp to 15° gentle slope first', detail: 'Lock the prop bar in the lowest notch and weigh the 1 kg cart vertically.' },
      { title: 'Pull the wheeled cart smoothly up the ramp', detail: 'Read the spring scale (~0.26 kgf!) — less than a third of lifting straight up!' },
      { title: 'Raise to 30° & 45° and test a sliding block', detail: 'Notice steep slopes & flat sliding wood multiply required pulling force!' },
    ],
    code: {
      arduino: `// Optional Rover Slope / Tilt LED Warning (with MPU6050 or Tilt Sensor)
const int LED_SAFE = 12, LED_STEEP = 13;
void setup() { pinMode(LED_SAFE, OUTPUT); pinMode(LED_STEEP, OUTPUT); Serial.begin(9600); }
void loop() {
  int slopeDeg = 22; // Read from accelerometer in real build
  digitalWrite(LED_SAFE, slopeDeg <= 25);
  digitalWrite(LED_STEEP, slopeDeg > 25);
  Serial.print("Ramp angle: "); Serial.println(slopeDeg);
  delay(250);
}`,
      python: `# Inclined Plane Ideal Pull Effort: F = Load * sin(angle)
import math
load_kg = 1.0
for deg in [15, 30, 45, 90]:
    effort = round(load_kg * math.sin(math.radians(deg)), 2)
    print(f"Slope {deg:2d}° -> Ideal pull effort: {effort} kgf")`,
      blocks: [
        { type: 'event', text: 'Set the Ramp Angle notch to 15° (Gentle Slope)', indent: false },
        { type: 'motion', text: 'Pull the wheeled 1 kg cart smoothly to the top', indent: true },
        { type: 'sensor', text: 'Spring scale shows ONLY ~0.26 kgf instead of 1.0 kgf!', indent: true },
        { type: 'logic', text: 'Trade-off: Longer distance up the ramp = way less effort!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'VEX GO & Engino STEM', type: 'curriculum', title: 'Inclined Planes, Slope Angles & Friction (Grades 2–5)', snippet: 'Quantifies slope mechanical advantage and rolling vs sliding friction for young engineers.', url: 'https://builds.vex.com/go', badge: 'Global K-12' },
    ],
  },

  {
    id: 'cam-crank-automaton',
    title: 'Cam & Crank — Spin to Bounce',
    domain: 'robotics',
    archetype: 'camcrank',
    gradeRange: '2–5',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: 'Cam & Crank',
    buildTime: '45 mins',
    costInr: 720,
    costUsd: 9,
    summary:
      'Inspired by Engino Cams & Cranks and Thames & Kosmos: spin a hand crank turning an oval Cam wheel that lifts and drops a vertical Follower signal arm up and down!',
    curriculumTags: ['Engino Cams & Cranks', 'Thames & Kosmos Automata', 'Ages 7–10 yrs'],
    abilities: [
      'Converts smooth rotary motion (spinning axle) into reciprocating up-and-down motion.',
      'Teaches how cam shape (egg/oval bump height = "dwell & lift") times mechanical action.',
      'Robotics Bridge: Animates waving robot hands, walking legs & pumpjacks from a single DC motor!',
    ],
    components: [
      { partId: 'frame', name: 'Open-View Automaton Frame & Bushings', qty: 1, spec: 'Transparent / open-frame bearing uprights', voltage: 'Mechanical', costInr: 220 },
      { partId: 'cam', name: 'Beveled Egg / Oval Cam Rotor', qty: 1, spec: 'Off-center bump lobe pushes vertical follower', voltage: 'Mechanical', costInr: 180 },
      { partId: 'crank', name: 'Crankshaft Handle + Drive Pin', qty: 1, spec: 'Comfortable hand crank spins camshaft smoothly', voltage: 'Mechanical', costInr: 160 },
      { partId: 'follower', name: 'Guided Follower Rod & Signal Flag', qty: 1, spec: 'Flat tappet shoe + reciprocating flag rod', voltage: 'Mechanical', costInr: 160 },
    ],
    connections: [
      { wireId: 'cam-1', fromPart: 'crank', fromPin: 'DRIVE AXLE', toPart: 'cam', toPin: 'CENTER BORE', colorName: 'Blue', hex: '#2563eb', signal: 'Rotary Spin', notes: 'Turning hand crank spins oval cam 360°' },
      { wireId: 'cam-2', fromPart: 'cam', fromPin: 'CAM LOBE', toPart: 'follower', toPin: 'TAPPET SHOE', colorName: 'Red', hex: '#dc2626', signal: 'Up/Down Lift', notes: 'Pointed bump pushes follower straight up once per turn!' },
      { wireId: 'cam-3', fromPart: 'frame', fromPin: 'TOP GUIDE', toPart: 'follower', toPin: 'VERTICAL SHAFT', colorName: 'Amber', hex: '#d97706', signal: 'Linear Slide', notes: 'Keeps follower aligned so it lifts vertically without wobbling' },
    ],
    safetyNote: 'Align the flat circular tappet shoe directly centered over the oval cam wheel before spinning fast.',
    steps: [
      { title: 'Snap camshaft through frame bushings & oval Cam', detail: 'Make sure the off-center egg lobe sits right under the center guide hole.' },
      { title: 'Drop the guided Follower rod from top down', detail: 'Let the flat follower shoe rest gently on top of the spinning cam edge.' },
      { title: 'Turn the Crank steadily & watch the wave!', detail: 'Every full circle rotation lifts and lowers the flag once smoothly!' },
    ],
    code: {
      arduino: `// Optional Motorized Cam Waving Bot (Single DC Motor + Speed Knob)
const int MOTOR_PWM = 5, KNOB_PIN = A0;
void setup() { pinMode(MOTOR_PWM, OUTPUT); }
void loop() {
  int waveSpeed = map(analogRead(KNOB_PIN), 0, 1023, 80, 240);
  analogWrite(MOTOR_PWM, waveSpeed); // Smooth rotation -> rhythmic up/down waves!
  delay(40);
}`,
      python: `# Oval Cam Lift Height Profile across 360 degrees
import math
for deg in range(0, 360, 45):
    lift_mm = round(12 * (1 - math.cos(math.radians(deg))), 1)
    print(f"Crank {deg:3d}° -> Follower Lift = {lift_mm:4.1f} mm")`,
      blocks: [
        { type: 'event', text: 'Turn the Hand Crank or power a single DC Motor continuously', indent: false },
        { type: 'motion', text: 'Oval Cam wheel rotates round and round on the axle', indent: true },
        { type: 'logic', text: 'When pointy lobe faces UP → Follower Flag pops high!', indent: true },
        { type: 'sensor', text: 'Result: Continuous circle spin → Straight up-and-down bounce!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Engino & Thames & Kosmos', type: 'curriculum', title: 'Cams, Cranks & Automata Motion Conversion (Ages 7–10)', snippet: 'Shows how rotary shaft motion transforms into reciprocating linear movement in machines and robots.', url: 'https://engino.com/products/stem-mechanics-cams-cranks', badge: 'Global K-12' },
    ],
  },

  {
    id: 'scissor-claw-linkage',
    title: 'Scissor & Claw Linkage — Grabber',
    domain: 'robotics',
    archetype: 'linkage',
    gradeRange: '2–5',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: '4-Bar Linkage',
    buildTime: '45 mins',
    costInr: 760,
    costUsd: 10,
    summary:
      'Inspired by VEX GO Adaptation Claw & Engino Levers/Linkages: X-shaped crossed pivot bars extend outward and squeeze two robotic pinch jaws cleanly shut!',
    curriculumTags: ['VEX GO Helping Hand', 'Engino Levers & Linkages', 'Ages 7–10 yrs'],
    abilities: [
      'Uses crossed X-scissor linkages to multiply reach from a small squeeze handle.',
      'Links mirror-image gripper jaws so both fingers close symmetrically at once.',
      'Robotics Bridge: Identical linkage geometry used in servo-powered robot grabber arms!',
    ],
    components: [
      { partId: 'frame', name: 'Gripper Handle & Rear Pivot Anchor', qty: 1, spec: 'Squeeze trigger slides lower scissor pin forward', voltage: 'Mechanical', costInr: 210 },
      { partId: 'linkage', name: 'X-Scissor Pantograph Bar Pairs', qty: 4, spec: 'Precision drilled rigid linkage links + center rivets', voltage: 'Mechanical', costInr: 260 },
      { partId: 'claw', name: 'Dual Curved Robot Claw Jaws + Pads', qty: 2, spec: 'High-grip rubberized pinch tips', voltage: 'Mechanical', costInr: 190 },
      { partId: 'cube', name: 'Target Pick-Up Cube (40mm)', qty: 1, spec: 'Lightweight test block to grab & lift', voltage: '—', costInr: 100 },
    ],
    connections: [
      { wireId: 'lnk-1', fromPart: 'frame', fromPin: 'SQUEEZE HANDLE', toPart: 'linkage', toPin: 'BASE PINS', colorName: 'Blue', hex: '#2563eb', signal: 'Push Force', notes: 'Closing handle pushes scissor X-bars forward & together' },
      { wireId: 'lnk-2', fromPart: 'linkage', fromPin: 'FRONT TIPS', toPart: 'claw', toPin: 'JAW PIVOTS', colorName: 'Red', hex: '#dc2626', signal: 'Claw Pinch', notes: 'Pulls left & right claw jaws smoothly toward center' },
      { wireId: 'lnk-3', fromPart: 'claw', fromPin: 'GRIP PADS', toPart: 'cube', toPin: 'BLOCK SIDES', colorName: 'Teal', hex: '#0d9488', signal: 'Friction Hold', notes: 'Symmetric squeeze centers & holds the target cube' },
    ],
    safetyNote: 'Use loose shoulder-pin rivets in scissor joints so bars pivot smoothly with zero pinching resistance.',
    steps: [
      { title: 'Pin two X-scissor bars through their center hole', detail: 'Verify the X opens and flattens smoothly like lazy-tongs.' },
      { title: 'Join a second X stage for extra extended reach', detail: 'Connect outer holes symmetrically left and right.' },
      { title: 'Attach curved robot jaws & test picking the cube!', detail: 'Squeeze the handle gently — watch the linkage extend & pinch!' },
    ],
    code: {
      arduino: `// Optional SG90 Servo Grabber Upgrade (Pairs Linkages + Electronics!)
#include <Servo.h>
Servo claw;
void setup() { claw.attach(9); }
void loop() {
  claw.write(35);  delay(1200); // Open Scissor Linkage Jaws
  claw.write(115); delay(1200); // Close Claw onto Cube!
}`,
      python: `# Scissor Linkage Reach Multiplier (2 X-stages)
import math
bar_len_cm = 12
for spread_deg in [20, 45, 70]:
    reach = round(2 * bar_len_cm * math.cos(math.radians(spread_deg / 2)), 1)
    print(f"Handle angle {spread_deg}° -> Extended Claw Reach = {reach} cm")`,
      blocks: [
        { type: 'event', text: 'Squeeze the rear Scissor Handle together', indent: false },
        { type: 'motion', text: 'X-shaped Linkages stretch forward & pull both jaws inward', indent: true },
        { type: 'logic', text: 'Add a tiny Servo Motor later to automate Grab & Release!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'VEX GO & Engino STEM', type: 'curriculum', title: 'Adaptation Claw & Pantograph Linkages (Grades 2–5)', snippet: 'Teaches mechanical linkages, force amplification, and symmetrical claw actuation.', url: 'https://builds.vex.com/go', badge: 'Global K-12' },
    ],
  },

  {
    id: 'rack-pinion-actuator',
    title: 'Rack & Pinion — Slide Actuator',
    domain: 'robotics',
    archetype: 'rackpinion',
    gradeRange: '2–5',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: 'Rack & Pinion',
    buildTime: '45 mins',
    costInr: 790,
    costUsd: 10,
    summary:
      'Inspired by Engino Gears & Worm Drives + LEGO Technic: a round spinning Pinion gear meshes into a straight toothed Rack bar, turning wheel spin into a sliding robot gate or steering bar!',
    curriculumTags: ['Engino Gears & Worm', 'LEGO Technic Steering', 'Ages 7–10 yrs'],
    abilities: [
      'Converts rotary motor spin cleanly into straight-line (linear) push/pull travel.',
      'Powers car steering racks, sliding elevator doors, and automated toll barriers.',
      'Shows Gear Ratio & Worm Drive preview for Speed vs. Torque tradeoffs.',
    ],
    components: [
      { partId: 'frame', name: 'Linear Guide Rail + Bearing Channel', qty: 1, spec: 'Keeps toothed rack sliding straight with zero twist', voltage: 'Mechanical', costInr: 220 },
      { partId: 'pinion', name: 'Blue Pinion Spur Gear (12T) + Knob', qty: 1, spec: 'Rotates clockwise / counter-clockwise', voltage: 'Mechanical', costInr: 180 },
      { partId: 'rack', name: 'Red Toothed Rack Bar + Sliding Gate', qty: 1, spec: 'Straight gear strip travels left & right', voltage: 'Mechanical', costInr: 230 },
      { partId: 'worm', name: 'Companion Worm Screw Demo Shaft', qty: 1, spec: 'Self-locking high-torque screw gear reference', voltage: 'Mechanical', costInr: 160 },
    ],
    connections: [
      { wireId: 'rp-1', fromPart: 'frame', fromPin: 'CENTER BORE', toPart: 'pinion', toPin: 'PINION AXLE', colorName: 'Blue', hex: '#2563eb', signal: 'Rotary Input', notes: 'Turning pinion left or right drives meshed rack teeth' },
      { wireId: 'rp-2', fromPart: 'pinion', fromPin: 'GEAR TEETH', toPart: 'rack', toPin: 'RACK TEETH', colorName: 'Red', hex: '#dc2626', signal: 'Linear Slide', notes: 'Turns rotation directly into smooth straight-line travel' },
      { wireId: 'rp-3', fromPart: 'frame', fromPin: 'SIDE TRACK', toPart: 'worm', toPin: 'WORM SCREW', colorName: 'Teal', hex: '#0d9488', signal: 'High Torque', notes: 'Bonus demo: worm screw turns spur gear slowly & locks!' },
    ],
    safetyNote: 'Do not force the rack past the end-stop bumpers of the guide track so gear teeth never jump.',
    steps: [
      { title: 'Slide the toothed Rack bar inside the channel track', detail: 'Make sure it glides left and right smoothly without snagging.' },
      { title: 'Drop the Blue Pinion gear shaft into the mesh bore', detail: 'Teeth of the round Pinion should sit squarely inside the Rack grooves.' },
      { title: 'Spin clockwise then counter-clockwise!', detail: 'Watch circular knob turns push the sliding gate straight open & shut!' },
    ],
    code: {
      arduino: `// Automated Sliding Gate (DC Motor + Rack & Pinion + Limit LEDs)
const int IN1 = 4, IN2 = 5, LED_OPEN = 12;
void setup() { pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT); pinMode(LED_OPEN, OUTPUT); }
void loop() {
  digitalWrite(LED_OPEN, HIGH); digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW); delay(900);  // Slide Open
  digitalWrite(IN1, LOW); digitalWrite(IN2, LOW); delay(1500);                               // Pause
  digitalWrite(LED_OPEN, LOW); digitalWrite(IN1, LOW); digitalWrite(IN2, HIGH); delay(900); // Slide Shut
  digitalWrite(IN1, LOW); digitalWrite(IN2, LOW); delay(1500);
}`,
      python: `# Rack Travel Distance per Pinion Turn: D = pi * pitch_diameter
import math
pinion_pitch_mm = 30.0
for turns in [0.5, 1.0, 2.0]:
    slide = round(math.pi * pinion_pitch_mm * turns, 1)
    print(f"{turns} pinion turn(s) -> Rack slides {slide} mm!")`,
      blocks: [
        { type: 'event', text: 'Turn the round Pinion Gear Clockwise ↻', indent: false },
        { type: 'motion', text: 'Pinion teeth push the straight Rack Bar to the RIGHT →', indent: true },
        { type: 'logic', text: 'Reverse Pinion ↺ → Rack Bar slides smoothly back LEFT ←!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Engino & LEGO Technic', type: 'curriculum', title: 'Rack & Pinion + Worm Gears for Kids (Ages 7–10)', snippet: 'Teaches rotary-to-linear conversion for steering mechanisms, actuators, and gates.', url: 'https://engino.com/products/stem-mechanics-gears-worm-drives', badge: 'Global K-12' },
    ],
  },

  /* ===================== EXISTING EXPERIMENT LAB 3D RIGS ===================== */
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
