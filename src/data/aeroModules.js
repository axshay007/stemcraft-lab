export const AERO_AGE_TRACKS = [
  {
    age: '7–10 yrs',
    grades: 'Grades 2–5',
    badge: 'Beginner · Junior Aviators & Water Rockets',
    icon: '🪁',
    color: '#0284c7',
    bg: '#e0f2fe',
    program: 'NASA JPL · AMA FPG-9 · FT Chuck Glider',
    focus: 'Four Forces of Flight, Straw Rockets, Foam Chuck Gliders, Rubber-Band Flyers & 2-Liter Water Bottle Rockets (Zero Pyro!).',
    starterProjectId: 'water-bottle-rocket',
  },
  {
    age: '11–13 yrs',
    grades: 'Grades 6–8',
    badge: 'Intermediate · Control Surfaces & Stability',
    icon: '🛩️',
    color: '#0f766e',
    bg: '#e9f6f4',
    program: 'Flite Test Tiny Trainer · NAR Stability · Rocketeers',
    focus: 'Airfoil Camber & Stall AoA, 3-Axis Aileron/Elevator/Rudder Servos, CG vs. CP String-Swing Test & Recovery Altimeter Pod.',
    starterProjectId: 'ft-tiny-trainer-rc',
  },
  {
    age: '14–17 yrs',
    grades: 'Grades 9–12',
    badge: 'Advanced · OpenRocket, Avionics & UAVs',
    icon: '🚀',
    color: '#d94826',
    bg: '#fdf0ec',
    program: 'OpenRocket · ESP32 Telemetry · Part 107 / DGCA UAV',
    focus: 'Nose-Cone Drag Profiles, Motor Impulse Curves (A8–D12), ESP32 + BMP280/MPU6050 Apogee Latch & Brushless PID Fixed-Wing UAV.',
    starterProjectId: 'esp32-rocket-avionics',
  },
];

export const AERO_SYLLABUS_MODULES = [
  // ---- 7–10 yrs (Beginner) ----
  {
    id: 'aero-1',
    num: 'A1',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    title: 'Four Forces of Flight',
    reference: 'NASA Glenn · Vaayusastra (8–10 yrs)',
    platform: 'Paper & Foamboard Wing Kit',
    safety: 'No Pyro · Safe Indoor',
    focus: 'Balance Lift, Weight, Thrust, and Drag arrows to keep a flyer cruising without stalling.',
    launchId: 'chuck-glider-forces',
  },
  {
    id: 'aero-2',
    num: 'A2',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    title: 'Straw & Foam Glider Engineering',
    reference: 'NASA JPL · AMA FPG-9 · FT Chuck Glider',
    platform: 'Straw + Clay + 5mm Foamboard',
    safety: 'No Pyro · Air/Hand Launch',
    focus: 'Tune nose clay balance, fin alignment, launch angle (15°–75°), and elevon tabs for max glide distance.',
    launchId: 'chuck-glider-forces',
  },
  {
    id: 'aero-3',
    num: 'A3',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    title: 'Rubber-Band Free-Flight Flyer',
    reference: 'AMA Alpha Kit · Vaayusastra',
    platform: 'Balsa / Foam + Rubber Motor',
    safety: 'No Pyro · Elastic Prop',
    focus: 'Convert stored elastic torsion into steady propeller thrust and use wing dihedral for self-leveling roll.',
    launchId: 'rubber-prop-flyer',
  },
  {
    id: 'aero-4',
    num: 'A4',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    title: '2-Liter Water Bottle Rocket',
    reference: 'NASA Glenn Water Rocket · NAR Air/Water',
    platform: '2L PET Bottle + PVC Pump Pad',
    safety: 'No Pyro · Water & Air',
    focus: 'Explore Newton’s 3rd Law with ~33% water propellant + compressed air pressure and 3 vs. 4 fin drag.',
    launchId: 'water-bottle-rocket',
  },

  // ---- 11–13 yrs (Intermediate) ----
  {
    id: 'aero-5',
    num: 'A5',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    title: 'Airfoil Camber & Angle of Attack (AoA)',
    reference: 'NASA Aeronautics · Flite Test FT-STEM',
    platform: 'Wind-Tunnel Foil & Smoke Flow Lab',
    safety: 'Benchtop Wind Lab',
    focus: 'Measure how upper-wing curvature & AoA create lift—and why exceeding ~15° triggers airflow separation stall.',
    launchId: 'ft-tiny-trainer-rc',
  },
  {
    id: 'aero-6',
    num: 'A6',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    title: '3-Axis Control Surfaces (FT-Tiny Trainer)',
    reference: 'Flite Test FT-STEM · AMA Youth',
    platform: 'FT Foamboard + 3× SG90 Servos',
    safety: 'AMA TRUST · Buddy Box',
    focus: 'Master Pitch (Elevator), Roll (Opposing Ailerons), and Yaw (Rudder) using FT force-test control checks.',
    launchId: 'ft-tiny-trainer-rc',
  },
  {
    id: 'aero-7',
    num: 'A7',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    title: 'Rocket Stability: CG Ahead of CP',
    reference: 'NAR · Make: Rockets · Rocketeers India',
    platform: 'Cardboard CP Cutout + String Swing',
    safety: 'NAR Supervised',
    focus: 'Keep Center of Gravity (CG) at least 1–2 body diameters ahead of Center of Pressure (CP) to prevent spin.',
    launchId: 'rocket-stability-cg-cp',
  },
  {
    id: 'aero-8',
    num: 'A8',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    title: 'Flight Phases & Parachute Recovery Pod',
    reference: 'NASA Model Rockets · NAR Safety Code',
    platform: 'A/B Rocket + Arduino Nano BMP280',
    safety: 'NAR Supervised',
    focus: 'Master Launch → Powered Boost → Coast → Parachute Recovery, wadding protection, and optical/baro altitude logs.',
    launchId: 'rocket-stability-cg-cp',
  },

  // ---- 14–17 yrs (Advanced) ----
  {
    id: 'aero-9',
    num: 'A9',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    title: 'Nose Cone Geometry & Drag Profiles',
    reference: 'OpenRocket Technical Docs · NASA Glenn',
    platform: 'Conical / Ogive / Parabolic CAD',
    safety: 'Sim + NAR Field',
    focus: 'Compare pressure drag coefficient (Cd), fineness ratio, and skin friction across nose cones and beveled fins.',
    launchId: 'openrocket-nose-impulse',
  },
  {
    id: 'aero-10',
    num: 'A10',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    title: 'Motor Impulse Curves & Apogee Kinematics',
    reference: 'OpenRocket · NAR Standards · Rocketeers',
    platform: '1/4A–D Thrust Curves + Kinematics',
    safety: 'NAR LCO/RSO Rules',
    focus: 'Analyze total impulse (N·s), peak thrust, burn time, and delay charge selection (A8-3 to D12-5) for exact apogee.',
    launchId: 'openrocket-nose-impulse',
  },
  {
    id: 'aero-11',
    num: 'A11',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    title: 'ESP32 / Arduino Flight Avionics & Latch',
    reference: 'Vaayusastra · NAR Avionics Bay',
    platform: 'ESP32 + BMP280 + MPU6050 + SG90',
    safety: 'Pyro-Free Servo Latch',
    focus: 'Read barometric altitude + 6-axis tilt over I2C, log black-box telemetry, and trigger an SG90 parachute latch at apogee.',
    launchId: 'esp32-rocket-avionics',
  },
  {
    id: 'aero-12',
    num: 'A12',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    title: 'Fixed-Wing UAV & PID Autopilot',
    reference: 'FT-STEM Part 107 · Vaayusastra DGCA',
    platform: 'Brushless Flying Wing + ESP32/GPS',
    safety: 'AMA TRUST / VLOS',
    focus: 'Size brushless KV & ESCs, tune roll/pitch PID loops against wind gusts, and plan safe autonomous GPS waypoints.',
    launchId: 'autonomous-fixed-wing-uav',
  },
];

export const AERO_PROJECTS = [
  /* ===================== 7–10 YRS (BEGINNER) ===================== */
  {
    id: 'water-bottle-rocket',
    title: '2-Liter Water Bottle Rocket & Pump Pad',
    domain: 'aero',
    archetype: 'waterrocket',
    gradeRange: '2–6',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: 'Air + Water Jet (No Pyro)',
    buildTime: '60 mins',
    costInr: 420,
    costUsd: 6,
    summary:
      'Curated from NASA Glenn & NAR Air/Water curricula: a safe, zero-pyrotechnic 2-liter PET rocket powered by compressed air and ~33% water reaction mass—teaching Newton’s 3rd Law and fin stability!',
    curriculumTags: ['NASA Glenn Water Rocket', 'NAR Beginner Safe', 'Ages 7–10 yrs'],
    abilities: [
      'Converts stored compressed air (30–60 PSI) into explosive water-jet thrust without fire or chemicals.',
      'Lets students test 20%, 33%, and 60% water fill levels to discover the highest apogee sweet spot.',
      'Compares 3-fin vs. 4-fin cardboard/coroplast alignment for straight vertical climb.',
      'Optional add-on: micro:bit launch accelerometer taped inside the foam nose cone!',
    ],
    components: [
      { partId: 'bottle', name: '2-Liter Soda PET Pressure Bottle', qty: 1, spec: 'Rated pressure vessel filled 1/3 with water', voltage: '60 PSI Air', costInr: 0 },
      { partId: 'nosecone', name: 'Soft Foam / Cardstock Nose Cone + Clay', qty: 1, spec: 'Cuts air drag & shifts Center of Gravity forward', voltage: 'Passive', costInr: 60 },
      { partId: 'fins', name: '4× Coroplast Swept Stability Fins', qty: 4, spec: 'Symmetrically spaced 90° around bottle tail', voltage: 'Aero', costInr: 80 },
      { partId: 'nozzle', name: 'Rubber Stopper & Quick-Release Nozzle', qty: 1, spec: 'Holds pressure tight until pull-pin release', voltage: 'Valve', costInr: 120 },
      { partId: 'pad', name: 'PVC H-Frame Launch Pad + Guide Rod', qty: 1, spec: 'Anchors rocket straight up during liftoff', voltage: 'Base', costInr: 160 },
    ],
    connections: [
      { wireId: 'wr-1', fromPart: 'pad', fromPin: 'AIR PUMP HOSE', toPart: 'nozzle', toPin: 'VALVE SEAL', colorName: 'Blue', hex: '#0284c7', signal: '30–60 PSI Air', notes: 'Bicycle pump pressurizes air pocket above the water' },
      { wireId: 'wr-2', fromPart: 'nozzle', fromPin: 'JET THRUST', toPart: 'bottle', toPin: 'WATER MASS', colorName: 'Teal', hex: '#0d9488', signal: 'Newton 3rd Law', notes: 'Water pushed down blasts the rocket straight up' },
      { wireId: 'wr-3', fromPart: 'fins', fromPin: 'TAIL DRAG', toPart: 'nosecone', toPin: 'CG BALANCE', colorName: 'Amber', hex: '#d97706', signal: 'Flight Stability', notes: 'Nose weight + rear fins keep the rocket arrow-straight' },
    ],
    safetyNote: 'Never exceed 60 PSI on a standard 2L PET bottle, use a pull-string release from at least 5 meters back, and always aim vertically in an open field.',
    steps: [
      { title: 'Cut & tape 4 symmetric coroplast fins', detail: 'Space fins evenly at 90° near the bottle neck (the tail when upside down).' },
      { title: 'Add rounded nose cone with 20g clay balance', detail: 'Balances weight near the top so the rocket never tumbles sideways.' },
      { title: 'Fill 1/3 with water & lock onto PVC pad', detail: 'Pump safely from 5m away to 45–60 PSI and pull the release cord!' },
    ],
    code: {
      arduino: `// Optional Launch Pad Countdown & Pressure Logger (Arduino + BMP/Piezo)
const int BUZZER = 8, BTN = 2;
void setup() {
  Serial.begin(9600);
  pinMode(BUZZER, OUTPUT); pinMode(BTN, INPUT_PULLUP);
}
void loop() {
  if (digitalRead(BTN) == LOW) {
    for (int c = 3; c >= 1; c--) {
      Serial.print("T-minus "); Serial.println(c);
      tone(BUZZER, 880, 200); delay(1000);
    }
    Serial.println("LAUNCH WATER ROCKET!");
    tone(BUZZER, 1400, 600);
    delay(2000);
  }
}`,
      python: `# Water Bottle Rocket Altitude Estimator (Newton 3rd Law Simplified)
def estimate_apogee_m(water_pct=33, psi=50):
    # Optimal propellant mix peaks around ~33% water mass
    mix_efficiency = max(0.2, 1.0 - abs(water_pct - 33) / 45.0)
    apogee = (psi / 50.0) * 34.0 * mix_efficiency
    return round(apogee, 1)

for fill in [15, 33, 50, 70]:
    print(f"Fill {fill}% at 50 PSI -> {estimate_apogee_m(fill, 50)} meters")`,
      blocks: [
        { type: 'event', text: 'Fill 2L bottle 1/3 full (33% Water) + 2/3 Air', indent: false },
        { type: 'motion', text: 'Lock bottle onto PVC Launch Pad & stand 5m clear', indent: true },
        { type: 'sensor', text: 'Pump air safely up to 50 PSI pressure gauge', indent: true },
        { type: 'logic', text: 'Pull release cord → Water blasts DOWN, Rocket flies UP!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'NASA Glenn', type: 'curriculum', title: 'Water Rocket Physics & Propellant Ratio', snippet: 'Explains compressed air energy, water reaction mass, and flight phases.', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/water-rocket/', badge: 'NASA STEM' },
      { source: 'NAR Safety', type: 'guide', title: 'Air & Water Rocket Classroom Progression', snippet: 'Safe starter propulsion before advancing to solid model rocket motors.', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/guide-to-rockets/', badge: 'Safety' },
    ],
  },

  {
    id: 'chuck-glider-forces',
    title: 'Four Forces Glider & JPL Straw Rocket',
    domain: 'aero',
    archetype: 'chuckglider',
    archetypeConfig: { variant: 'glider' },
    gradeRange: '1–5',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: 'Hands-On Foam / Straw Kit',
    buildTime: '35 mins',
    costInr: 220,
    costUsd: 3,
    summary:
      'Combines Flite Test FT Chuck Glider, AMA FPG-9 Foam Glider, and NASA JPL Straw Rocket labs—letting kids test Lift, Weight, Thrust, Drag, nose clay trim, and elevon angles in 3D.',
    curriculumTags: ['Flite Test FT-STEM', 'AMA FPG-9', 'NASA JPL Straw Rocket'],
    abilities: [
      'Visualizes all 4 Forces of Flight (Lift, Weight, Thrust, Drag) in animated 3D.',
      'Tests up-elevon (climb) vs. down-elevon (dive) trim like the famous AMA FPG-9 foam glider.',
      'Experiments with nose clay balance to turn porpoising stalls into smooth long glides.',
    ],
    components: [
      { partId: 'fuselage', name: '5mm Foamboard / Balsa Fuselage', qty: 1, spec: 'Lightweight profile body with nose slot', voltage: 'Aero', costInr: 70 },
      { partId: 'wing', name: 'Main Wing w/ Dihedral Angle', qty: 1, spec: 'Creates upward Lift & automatic roll stability', voltage: 'Aero', costInr: 60 },
      { partId: 'tail', name: 'Horizontal Stabilizer & Vertical Tail', qty: 1, spec: 'Prevents nose-up flips & side fishtailing', voltage: 'Aero', costInr: 40 },
      { partId: 'elevons', name: 'Bendable Elevon Trim Tabs', qty: 2, spec: 'Bend up slightly for gentle climb & smooth flare', voltage: 'Control', costInr: 20 },
      { partId: 'noseweight', name: 'Nose Modeling Clay / Washer', qty: 1, spec: 'Tunes Center of Gravity to front 1/3 wing chord', voltage: 'Balance', costInr: 30 },
    ],
    connections: [
      { wireId: 'cg-1', fromPart: 'noseweight', fromPin: 'CG FRONT', toPart: 'wing', toPin: '30% CHORD', colorName: 'Amber', hex: '#d97706', signal: 'Balance Point', notes: 'Places Center of Gravity near front 1/3 of wing' },
      { wireId: 'cg-2', fromPart: 'wing', fromPin: 'AIRFLOW', toPart: 'tail', toPin: 'STABILIZER', colorName: 'Blue', hex: '#0284c7', signal: 'Lift & Trim', notes: 'Clean airflow reaches rear stabilizer for steady glide' },
      { wireId: 'cg-3', fromPart: 'tail', fromPin: 'HINGE', toPart: 'elevons', toPin: 'UP 3° TRIM', colorName: 'Teal', hex: '#0f766e', signal: 'Pitch Control', notes: 'Slight up-elevon keeps glider nose level' },
    ],
    safetyNote: 'Launch foam gliders and straw rockets in open hallways or fields away from faces; blunt foam noses prevent scratches.',
    steps: [
      { title: 'Cut FPG-9 / Chuck Glider wing & fuselage', detail: 'Trace wing & tail templates onto 5mm foamboard or foam plate.' },
      { title: 'Balance at front 1/3 of the wing', detail: 'Press nose clay onto the tip until the glider balances gently nose-down.' },
      { title: 'Bend elevons up 3° and test glide!', detail: 'If it climbs & stalls, add tiny nose clay; if it dives fast, bend elevons up more.' },
    ],
    code: {
      arduino: `// Optional Micro:bit / Uno Glider Flight Logger (Serial Altitude & Pitch)
void setup() {
  Serial.begin(9600);
  Serial.println("Chuck Glider Trim Checklist: CG at 30% Wing Chord!");
}
void loop() {
  int pitchAngle = analogRead(A0) / 20 - 25; // Simulated AoA sensor
  Serial.print("Glide AoA (deg): ");
  Serial.println(pitchAngle);
  delay(400);
}`,
      python: `# Four Forces Glider Glide-Ratio Calculator
def glide_distance_m(launch_height_m=1.8, lift_to_drag=8.5):
    return round(launch_height_m * lift_to_drag, 1)

print("Balanced FT Chuck Glider range:", glide_distance_m(1.8, 9.2), "m")`,
      blocks: [
        { type: 'event', text: 'Check 4 Forces before throwing your Glider:', indent: false },
        { type: 'motion', text: 'THRUST (your gentle forward toss) pushes plane ahead', indent: true },
        { type: 'sensor', text: 'LIFT from wide wings fights WEIGHT (gravity)', indent: true },
        { type: 'logic', text: 'If nose rises & stalls → Add tiny Nose Clay!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Flite Test STEM', type: 'curriculum', title: 'FT Chuck Glider & 4 Forces Curriculum', snippet: 'Hands-on K–5 foamboard glider engineering and CG trim testing.', url: 'https://www.flitetest.com/collections/stem-steam', badge: 'FT-STEM' },
      { source: 'NASA JPL', type: 'project', title: 'Make a Straw Rocket STEM Activity', snippet: 'Variables experiment with fin count, nose length, and launch angle logs.', url: 'https://www.jpl.nasa.gov/edu/resources/project/make-a-straw-rocket/', badge: 'NASA JPL' },
    ],
  },

  {
    id: 'rubber-prop-flyer',
    title: 'Rubber-Band Free-Flight Propeller Plane',
    domain: 'aero',
    archetype: 'chuckglider',
    archetypeConfig: { variant: 'rubber-prop' },
    gradeRange: '2–6',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: 'Elastic Torsion Motor',
    buildTime: '45 mins',
    costInr: 360,
    costUsd: 5,
    summary:
      'Inspired by the AMA Alpha & Vaayusastra youth kits: wind up a twisted rubber band to turn elastic potential energy into real spinning propeller thrust for long indoor flights!',
    curriculumTags: ['AMA Alpha Flyer', 'Vaayusastra 8–10 yrs', 'Ages 7–10 yrs'],
    abilities: [
      'Demonstrates elastic potential energy converting directly into rotary propeller thrust.',
      'Uses wing dihedral (upward V-tilt) so the airplane rolls back upright automatically.',
      'Tests wind-up turn counts (30 vs 60 vs 100 turns) vs. flight duration.',
    ],
    components: [
      { partId: 'fuselage', name: 'Balsa Stick Motor Beam', qty: 1, spec: 'Rigid lightweight beam supporting rubber tension', voltage: 'Structural', costInr: 80 },
      { partId: 'wing', name: 'Dihedral High-Lift Wing', qty: 1, spec: '5° upward V-angle stabilizes roll naturally', voltage: 'Aero', costInr: 90 },
      { partId: 'propeller', name: '140mm Plastic Free-Flight Propeller', qty: 1, spec: 'Low-friction nose bearing + hook', voltage: 'Thrust', costInr: 90 },
      { partId: 'rubberband', name: 'Competition FAI Rubber Motor Loop', qty: 2, spec: 'Stores up to 120 torsion twists safely', voltage: 'Elastic', costInr: 50 },
      { partId: 'tail', name: 'Balsa Tail Fin & Rudder Tab', qty: 1, spec: 'Sets gentle wide turning circle indoors', voltage: 'Control', costInr: 50 },
    ],
    connections: [
      { wireId: 'rp-a', fromPart: 'rubberband', fromPin: 'TORSION TWIST', toPart: 'propeller', toPin: 'HOOK SHAFT', colorName: 'Amber', hex: '#d97706', signal: 'Mechanical Torque', notes: 'Untwisting rubber spins the front propeller' },
      { wireId: 'rp-b', fromPart: 'propeller', fromPin: 'THRUST', toPart: 'wing', toPin: 'AIRSPEED', colorName: 'Blue', hex: '#0284c7', signal: 'Forward Airflow', notes: 'Prop wash accelerates air over the dihedral wing' },
      { wireId: 'rp-c', fromPart: 'wing', fromPin: 'STABILITY', toPart: 'tail', toPin: 'CIRCLE TRIM', colorName: 'Teal', hex: '#0f766e', signal: 'Gentle Turn', notes: 'Slight rudder tab keeps plane circling inside gym' },
    ],
    safetyNote: 'Use a winder or count turns carefully so the rubber loop does not snap; keep fingers clear of the spinning prop on release.',
    steps: [
      { title: 'Snap nose propeller bearing onto balsa beam', detail: 'Make sure the prop spins freely with zero rubbing.' },
      { title: 'Slide dihedral wing to balance point', detail: 'Adjust wing slightly forward or back until glider glides level.' },
      { title: 'Wind 60 turns & hand-launch smoothly!', detail: 'Hold fuselage gently, release prop first, then push forward level.' },
    ],
    code: {
      arduino: `// Optical Tachometer Flight Counter (Optional Bench Test)
const int IR_PIN = 2;
volatile unsigned long clicks = 0;
void countBlade() { clicks++; }
void setup() { Serial.begin(9600); attachInterrupt(digitalPinToInterrupt(IR_PIN), countBlade, RISING); }
void loop() {
  clicks = 0; delay(1000);
  Serial.print("Prop RPM: "); Serial.println((clicks / 2) * 60);
}`,
      python: `# Rubber Motor Turns vs Flight Seconds Model
for turns in [30, 60, 90, 120]:
    flight_s = round(turns * 0.14, 1)
    print(f"{turns} turns -> ~{flight_s}s powered flight")`,
      blocks: [
        { type: 'event', text: 'Hook rubber motor onto nose propeller & tail peg', indent: false },
        { type: 'motion', text: 'Wind 60 turns clockwise (stores elastic energy!)', indent: true },
        { type: 'sensor', text: 'Launch gently forward (not straight up!)', indent: true },
        { type: 'logic', text: 'Dihedral wing keeps plane circling level until rubber unwinds', indent: true },
      ],
    },
    defaultSources: [
      { source: 'AMA Youth', type: 'curriculum', title: 'AMA Alpha Rubber-Powered Free Flight', snippet: 'Classic youth aeromodeling introduction to prop thrust and dihedral stability.', url: 'https://www.modelaircraft.org/sites/default/files/HistoryOfTheAMA1936to1966Book.pdf', badge: 'AMA' },
      { source: 'Vaayusastra', type: 'curriculum', title: 'Hands-On Aeronautics for Ages 8–10', snippet: 'Project-based flight energy and airfoil exploration for kids.', url: 'https://www.vaayusastra.com/academics', badge: 'ISRO Tutor' },
    ],
  },

  /* ===================== 11–13 YRS (INTERMEDIATE) ===================== */
  {
    id: 'ft-tiny-trainer-rc',
    title: 'FT-Tiny Trainer RC Control Surfaces',
    domain: 'aero',
    archetype: 'rctrainer',
    archetypeConfig: { variant: 'trainer' },
    gradeRange: '6–9',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    difficulty: 'Intermediate',
    controllerLabel: 'Arduino / RC + 3× SG90 Servos',
    buildTime: '3–4 hrs',
    costInr: 2250,
    costUsd: 29,
    summary:
      'Modeled directly on the Flite Test FT-Tiny Trainer curriculum: build a foamboard wing & tail with 3 SG90 servos driving opposing Ailerons (Roll), Elevator (Pitch), and Rudder (Yaw), plus an Arduino servo tester!',
    curriculumTags: ['Flite Test Tiny Trainer', '3-Axis Servos', 'Ages 11–13 yrs'],
    abilities: [
      'Demonstrates Roll via opposing ailerons (left down + right up = bank right).',
      'Controls Pitch via rear horizontal elevator and Yaw via vertical tail rudder.',
      'Includes Flite Test pre-flight Force Test checklist & Arduino bench servo mixer.',
    ],
    components: [
      { partId: 'airframe', name: 'Foamboard Trainer Wing & Fuselage', qty: 1, spec: 'Water-resistant 5mm dollar-tree / Adams foamboard', voltage: 'Aero', costInr: 320 },
      { partId: 'ailerons', name: 'Left & Right Hinged Ailerons', qty: 2, spec: 'Deflect in opposite directions to roll', voltage: 'Control', costInr: 90 },
      { partId: 'tailcontrol', name: 'Elevator & Rudder Tail Surfaces', qty: 1, spec: 'Controls Pitch (nose up/down) & Yaw (left/right)', voltage: 'Control', costInr: 90 },
      { partId: 'servos', name: '3× SG90 9g Micro Servos + Pushrods', qty: 3, spec: 'Drives aileron torque rod, elevator & rudder horns', voltage: '5V PWM', costInr: 360 },
      { partId: 'prop', name: '2204 Brushless Motor + 6×4 Prop + ESC', qty: 1, spec: 'Clean electric thrust + 5V BEC power', voltage: '7.4V 2S', costInr: 940 },
      { partId: 'controller', name: 'Arduino Nano / RC Receiver + LiPo', qty: 1, spec: 'Mixes pilot stick commands or bench servo sweeps', voltage: '5V / 7.4V', costInr: 450 },
    ],
    connections: [
      { wireId: 'rc-1', fromPart: 'controller', fromPin: 'D9 PWM', toPart: 'servos', toPin: 'AILERON SERVO', colorName: 'Orange', hex: '#ea580c', signal: 'Roll Signal', notes: 'Tilts left/right ailerons in opposite directions' },
      { wireId: 'rc-2', fromPart: 'controller', fromPin: 'D10 PWM', toPart: 'tailcontrol', toPin: 'ELEVATOR SERVO', colorName: 'Blue', hex: '#2563eb', signal: 'Pitch Signal', notes: 'Raises nose for climb or lowers nose for dive' },
      { wireId: 'rc-3', fromPart: 'controller', fromPin: 'D11 PWM', toPart: 'prop', toPin: 'ESC SIGNAL', colorName: 'Teal', hex: '#0d9488', signal: 'Throttle', notes: '50Hz ESC pulse sets propeller RPM; BEC supplies 5V' },
    ],
    safetyNote: 'Always remove the propeller during bench Arduino/servo testing, check control direction with the FT Force Test, and fly under AMA TRUST buddy-box supervision.',
    steps: [
      { title: 'Fold foamboard wing airfoil & tape hinges', detail: 'Score inner paper lightly to fold a smooth cambered wing.' },
      { title: 'Mount 3× SG90 servos & wire pushrods', detail: 'Zero all servos at 90° before snapping control horns in place.' },
      { title: 'Run Flite Test Force Test before flying', detail: 'Stick Right → Right aileron UP, Left aileron DOWN. Stick Back → Elevator UP!' },
    ],
    code: {
      arduino: `// Flite Test 3-Axis Servo Force-Test & Mixer Bench (Arduino Nano/Uno)
#include <Servo.h>
Servo ailServo, elevServo, rudServo;

void setup() {
  ailServo.attach(9); elevServo.attach(10); rudServo.attach(11);
  Serial.begin(9600);
}
void loop() {
  int roll  = map(analogRead(A0), 0, 1023, 55, 125); // Left/Right stick
  int pitch = map(analogRead(A1), 0, 1023, 55, 125); // Up/Down stick
  ailServo.write(roll);
  elevServo.write(pitch);
  rudServo.write(90 + (roll - 90) / 2); // Coordinated turn yaw mix
  delay(20);
}`,
      python: `# Control Surface Deflection & Roll Moment Check
def control_check(aileron_deg, elevator_deg):
    roll_dir = "BANK RIGHT" if aileron_deg > 0 else "BANK LEFT" if aileron_deg < 0 else "LEVEL"
    pitch_dir = "CLIMB" if elevator_deg > 0 else "DIVE" if elevator_deg < 0 else "CRUISE"
    return f"Roll: {roll_dir} | Pitch: {pitch_dir}"

print(control_check(18, 12))`,
      blocks: [
        { type: 'event', text: 'Center Aileron (D9), Elevator (D10) & Rudder (D11) at 90°', indent: false },
        { type: 'sensor', text: 'Read Joystick X (Roll) & Y (Pitch)', indent: true },
        { type: 'motion', text: 'Roll Right → Right Aileron UP + Left Aileron DOWN', indent: true },
        { type: 'logic', text: 'Pull Back → Elevator goes UP to push tail down & climb!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Flite Test STEM', type: 'curriculum', title: 'FT-Tiny Trainer Control Surfaces & Force Test', snippet: 'Teaches aileron, elevator, and rudder physics using foamboard RC builds.', url: 'https://www.flitetest.com/collections/stem-steam', badge: 'FT-STEM' },
      { source: 'NASA Aeronautics', type: 'reference', title: 'Airfoil Camber, Stall AoA & Three Axes of Flight', snippet: 'Covers Pitch, Roll, Yaw, and angle-of-attack stall behavior.', url: 'https://www.nasa.gov/aeronautics/aeronautics-stem/', badge: 'NASA' },
    ],
  },

  {
    id: 'rocket-stability-cg-cp',
    title: 'Rocket CG vs. CP & Parachute Recovery Lab',
    domain: 'aero',
    archetype: 'modelrocket',
    archetypeConfig: { variant: 'stability' },
    gradeRange: '6–10',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    difficulty: 'Intermediate',
    controllerLabel: 'NAR A/B Rocket + Nano BMP280 Pod',
    buildTime: '90 mins',
    costInr: 1380,
    costUsd: 18,
    summary:
      'Brings NASA Model Rocket Flight Phases, NAR CG-vs-CP stability, and Rocketeers India kits to life: verify a 1–2 caliber stability margin, pack flameproof recovery wadding, and log peak altitude with Arduino Nano + BMP280.',
    curriculumTags: ['NAR Safety Code', 'Make: Rockets', 'Rocketeers India'],
    abilities: [
      'Visually contrasts gold Center of Gravity (CG) vs. cyan Center of Pressure (CP) stability.',
      'Simulates all 4 NASA Model Rocket Flight Phases: Launch, Powered Boost, Coast & Parachute Recovery.',
      'Includes an optional Arduino Nano + BMP280 altimeter payload bay.',
    ],
    components: [
      { partId: 'nose', name: 'Lightweight Nose Cone + Eye Screw', qty: 1, spec: 'Anchored to elastic shock cord for recovery', voltage: 'Aero', costInr: 180 },
      { partId: 'body', name: 'Cardboard Airframe Tube + Launch Lug', qty: 1, spec: '41mm diameter body guiding rocket along steel rod', voltage: 'Airframe', costInr: 160 },
      { partId: 'fins', name: '3× Swept Balsa / Basswood Fins', qty: 3, spec: 'Shifts Center of Pressure behind CG', voltage: 'Aero', costInr: 140 },
      { partId: 'recovery', name: 'Parachute, Shock Cord & Recovery Wadding', qty: 1, spec: 'Slows landing below 4.5 m/s safely', voltage: 'Recovery', costInr: 220 },
      { partId: 'motor', name: 'Motor Mount Tube + A8-3 / B6-4 Motor', qty: 1, spec: 'Solid motor w/ 3–4s coast delay & ejection', voltage: 'Impulse', costInr: 240 },
      { partId: 'avionics', name: 'Arduino Nano + BMP280 Altimeter Pod', qty: 1, spec: 'Logs peak barometric altitude in meters', voltage: '5V I2C', costInr: 440 },
    ],
    connections: [
      { wireId: 'mr-1', fromPart: 'avionics', fromPin: 'A4/A5 I2C', toPart: 'nose', toPin: 'PAYLOAD BAY', colorName: 'Blue', hex: '#2563eb', signal: 'Pressure Log', notes: 'Nano reads BMP280 barometric altitude 20×/sec' },
      { wireId: 'mr-2', fromPart: 'motor', fromPin: 'EJECTION GAS', toPart: 'recovery', toPin: 'WADDING SHIELD', colorName: 'Red', hex: '#dc2626', signal: 'Chute Deploy', notes: 'Flameproof wadding protects nylon parachute from hot gas' },
      { wireId: 'mr-3', fromPart: 'fins', fromPin: 'CP REAR', toPart: 'body', toPin: 'CG FRONT', colorName: 'Teal', hex: '#0d9488', signal: '1.5 Cal Margin', notes: 'Keeping CG ahead of CP guarantees straight flight' },
    ],
    safetyNote: 'Follow the NAR Model Rocket Safety Code: keep CG at least 1 body diameter ahead of CP (verify with string swing test!), stand 5m+ behind a key-interlock pad, and launch under adult RSO supervision.',
    steps: [
      { title: 'Find CP (cardboard cutout) & CG (finger balance)', detail: 'Make sure CG is 1–2 tube diameters closer to the nose than CP!' },
      { title: 'Pack 3 sheets of flameproof wadding + folded chute', detail: 'Never let bare ejection charge touch the plastic/nylon parachute.' },
      { title: 'Perform string-swing test & arm LCO launch pad', detail: 'Spin rocket safely on a string—nose must point forward smoothly!' },
    ],
    code: {
      arduino: `// Arduino Nano + BMP280 Rocket Peak Altitude Logger (I2C)
#include <Wire.h>
#include <Adafruit_BMP280.h>
Adafruit_BMP280 bmp;
float baseAlt = 0, maxAlt = 0;

void setup() {
  Serial.begin(9600);
  bmp.begin(0x76);
  baseAlt = bmp.readAltitude(1013.25);
}
void loop() {
  float agl = bmp.readAltitude(1013.25) - baseAlt;
  if (agl > maxAlt) maxAlt = agl;
  Serial.print("Alt(m): "); Serial.print(agl, 1);
  Serial.print(" | Peak(m): "); Serial.println(maxAlt, 1);
  delay(80);
}`,
      python: `# NAR CG-vs-CP Stability Caliber Calculator
def stability_calibers(cg_cm_from_nose, cp_cm_from_nose, body_diam_cm):
    margin = (cp_cm_from_nose - cg_cm_from_nose) / body_diam_cm
    status = "STABLE (Ready!)" if 1.0 <= margin <= 2.5 else "OVERSTABLE" if margin > 2.5 else "UNSTABLE (Add Nose Mass!)"
    return round(margin, 2), status

print(stability_calibers(22.0, 29.0, 4.1))`,
      blocks: [
        { type: 'event', text: 'Measure Nose-to-CG and Nose-to-CP distances', indent: false },
        { type: 'logic', text: 'Check: Is (CP − CG) >= 1× Body Diameter?', indent: true },
        { type: 'sensor', text: 'YES → Safe to launch! Record BMP280 peak altitude', indent: true },
        { type: 'motion', text: 'NO → Add nose clay or enlarge rear fins first!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'NASA Glenn', type: 'curriculum', title: 'Flight of Model Rockets (4 Phases)', snippet: 'Diagrams Launch, Powered Flight, Coasting, and Parachute Recovery.', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/guide-to-rockets/', badge: 'NASA' },
      { source: 'Make: Rockets / NAR', type: 'guide', title: 'CG vs. CP String-Swing & Safety Code', snippet: 'Hands-on stability verification and low-power motor safety rules.', url: 'https://api.pageplace.de/preview/DT0400.9781457186332_A23803565/preview-9781457186332_A23803565.pdf', badge: 'NAR Guide' },
      { source: 'Rocketeers India', type: 'curriculum', title: 'NEP Model Rocketry STEM Progression', snippet: 'Classroom fin alignment, launch pad safety & altitude tracking.', url: 'https://www.rocketeers.in/services', badge: 'STEM Kit' },
    ],
  },

  /* ===================== 14–17 YRS (ADVANCED) ===================== */
  {
    id: 'openrocket-nose-impulse',
    title: 'OpenRocket Drag Profiles & Motor Impulse Sim',
    domain: 'aero',
    archetype: 'modelrocket',
    archetypeConfig: { variant: 'openrocket' },
    gradeRange: '9–12',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    difficulty: 'Advanced',
    controllerLabel: 'OpenRocket + C6-5 / D12-5',
    buildTime: '2–3 hrs',
    costInr: 1750,
    costUsd: 23,
    summary:
      'Based on OpenRocket Technical Documentation & NAR Impulse Standards: engineer Conical vs. Tangent-Ogive nose cones, compare Cd drag loss, and match motor thrust curves (A8-3 to D12-5) to exact coast delays.',
    curriculumTags: ['OpenRocket Docs', 'NAR Impulse A–D', 'Ages 14–17 yrs'],
    abilities: [
      'Compares pressure & skin-friction drag across Conical, Elliptical, and Tangent-Ogive nose cones.',
      'Simulates motor burn time, peak acceleration (Gs), and optimum coast delay before ejection.',
      'Builds kinematic altitude predictions verified against barometric flight logs.',
    ],
    components: [
      { partId: 'nose', name: '3D-Printed Tangent-Ogive Nose Cone', qty: 1, spec: 'Fineness ratio 3:1 cuts transonic/subsonic pressure drag', voltage: 'Cd 0.42', costInr: 290 },
      { partId: 'body', name: 'BT-60 Heavy-Wall Airframe', qty: 1, spec: '41.6mm low-roughness sanded & painted body tube', voltage: 'Airframe', costInr: 220 },
      { partId: 'fins', name: 'Airfoil-Beveled Birch Fins (×4)', qty: 4, spec: 'Beveled leading & trailing edges drop fin drag 28%', voltage: 'Aero', costInr: 240 },
      { partId: 'motor', name: '24mm Motor Retainer + C6/D12 Class', qty: 1, spec: '10 N·s to 20 N·s total impulse thrust curve', voltage: 'Mid Impulse', costInr: 380 },
      { partId: 'recovery', name: '18" Ripstop Parachute + Kevlar Shock Cord', qty: 1, spec: 'Tuned for 4.2 m/s descent rate in moderate breeze', voltage: 'Recovery', costInr: 320 },
      { partId: 'avionics', name: 'OpenRocket Altimeter Comparison Pod', qty: 1, spec: 'Validates simulated vs actual peak apogee', voltage: '5V', costInr: 300 },
    ],
    connections: [
      { wireId: 'or-1', fromPart: 'nose', fromPin: 'OGIVE WAVE', toPart: 'body', toPin: 'BOUNDARY LAYER', colorName: 'Blue', hex: '#0284c7', signal: 'Low Cd Airflow', notes: 'Smooth ogive curve prevents turbulent flow separation' },
      { wireId: 'or-2', fromPart: 'motor', fromPin: 'THRUST CURVE', toPart: 'avionics', toPin: 'ACCEL INTEGRAL', colorName: 'Red', hex: '#dc2626', signal: 'Impulse (N·s)', notes: 'Integrating (Thrust - Weight - Drag)/m gives velocity & apogee' },
      { wireId: 'or-3', fromPart: 'avionics', fromPin: 'COAST TIMER', toPart: 'recovery', toPin: 'APOGEE EJECT', colorName: 'Green', hex: '#16a34a', signal: 'Delay Match', notes: 'Select 5s delay so chute opens near zero vertical speed' },
    ],
    safetyNote: 'Use NAR-certified motors only inside an approved motor mount with positive retention, verify OpenRocket CG-CP > 1.2 calibers, and maintain full NAR launch standoff distance.',
    steps: [
      { title: 'Model rocket geometry in OpenRocket', detail: 'Compare Conical vs. Ogive nose cones and square vs. airfoil fin edges.' },
      { title: 'Sweep motor delay options (3s, 5s, 7s)', detail: 'Pick the delay charge closest to apogee so recovery deploys at < 8 m/s.' },
      { title: 'Fly & compare actual BMP280 apogee vs OpenRocket', detail: 'Compute % prediction error and tune Cd roughness!' },
    ],
    code: {
      arduino: `// Rocket Apogee Kinematics Estimator (Euler Integration Preview)
float massKg = 0.145, cd = 0.45, areaM2 = 0.00136, alt = 0, vel = 0;
void setup() {
  Serial.begin(115200);
  float dt = 0.05;
  for (int step = 0; step < 160; step++) {
    float t = step * dt;
    float thrust = (t < 1.6) ? 12.0 : 0.0; // C6-5 average curve
    float drag = 0.5 * 1.225 * cd * areaM2 * vel * abs(vel);
    float acc = (thrust - massKg * 9.81 - drag) / massKg;
    vel += acc * dt; alt += vel * dt;
    if (alt >= 0) { Serial.print(t); Serial.print(","); Serial.println(alt); }
  }
}
void loop() {}`,
      python: `# OpenRocket-Style 1D Vertical Flight Integrator (C6-5 Motor)
def simulate_apogee(mass_kg=0.14, cd=0.45, thrust_n=12.0, burn_s=1.6):
    dt, t, v, h, max_h = 0.02, 0.0, 0.0, 0.0, 0.0
    area = 0.00136  # ~41.6mm BT-60 tube
    while v >= 0 or t < burn_s:
        thrust = thrust_n if t <= burn_s else 0.0
        drag = 0.5 * 1.225 * cd * area * v * abs(v)
        a = (thrust - mass_kg * 9.81 - drag) / mass_kg
        v += a * dt
        h += v * dt
        max_h = max(max_h, h)
        t += dt
    return round(max_h, 1), round(t - burn_s, 1)

alt, ideal_delay = simulate_apogee()
print(f"Predicted Apogee: {alt} m | Ideal Coast Delay: {ideal_delay} s")`,
      blocks: [
        { type: 'event', text: 'Select Nose Cone Shape (Ogive Cd 0.42 vs Conical Cd 0.60)', indent: false },
        { type: 'motion', text: 'Integrate Net Force = Thrust − Weight − Drag every 0.02s', indent: true },
        { type: 'sensor', text: 'Track Peak Altitude when Vertical Velocity reaches 0 m/s', indent: true },
        { type: 'logic', text: 'Choose Motor Delay matching Coast Time (e.g. C6-5)', indent: true },
      ],
    },
    defaultSources: [
      { source: 'OpenRocket Docs', type: 'reference', title: 'OpenRocket Aerodynamic Drag & Barrowman Equations', snippet: 'Mathematical models for nose cone pressure drag, fin interference, and 6-DOF flight.', url: 'https://www.scribd.com/document/162689470/OpenRocket-Technical-Documentation', badge: 'Physics' },
      { source: 'NAR Standards', type: 'curriculum', title: 'Model Rocket Motor Impulse & Delay Selection', snippet: 'How total impulse classes (1/4A through D) determine apogee and safe ejection.', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/guide-to-rockets/', badge: 'NAR' },
    ],
  },

  {
    id: 'esp32-rocket-avionics',
    title: 'ESP32 Rocket Avionics & Pyro-Free Apogee Latch',
    domain: 'aero',
    archetype: 'rocketavionics',
    gradeRange: '9–12',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    difficulty: 'Advanced',
    controllerLabel: 'ESP32 + BMP280 + MPU6050',
    buildTime: '3–4 hrs',
    costInr: 1920,
    costUsd: 25,
    summary:
      'An educational, zero-pyrotechnic flight computer sled: ESP32 reads BMP280 altitude and MPU6050 pitch-over over I2C, logs black-box CSV telemetry to MicroSD, and fires an SG90 mechanical parachute latch at apogee!',
    curriculumTags: ['ESP32 Avionics', 'Pyro-Free Recovery', 'Ages 14–17 yrs'],
    abilities: [
      'Detects liftoff automatically when vertical acceleration exceeds 2.2 G.',
      'Confirms true apogee using dual-voting: barometric dH/dt <= 0 AND IMU nose-over tilt.',
      'Drives a mechanical SG90 servo pin to release a spring-loaded parachute hatch—no black powder needed!',
    ],
    components: [
      { partId: 'sled', name: 'Laser-Cut 38mm Avionics Sled + Bulkhead', qty: 1, spec: 'Slides cleanly inside BT-60 / 50mm payload bay', voltage: 'Structural', costInr: 220 },
      { partId: 'controller', name: 'ESP32 DevKit V1 Flight Computer', qty: 1, spec: 'Dual-core 240 MHz + Wi-Fi post-flight download', voltage: '3.3V / 5V', costInr: 480 },
      { partId: 'barometer', name: 'BMP280 Barometric Altitude Sensor', qty: 1, spec: 'I2C 0x76 pressure sensor, ±0.3m relative resolution', voltage: '3.3V I2C', costInr: 180 },
      { partId: 'imu', name: 'MPU6050 6-Axis Gyro + Accelerometer', qty: 1, spec: 'I2C 0x68 tracks G-load launch & nose pitch-over', voltage: '3.3V I2C', costInr: 210 },
      { partId: 'servo', name: 'SG90 Pyro-Free Parachute Latch Servo', qty: 1, spec: 'Rotates 0° → 90° to pop rubber-band chute hatch', voltage: '5V PWM', costInr: 140 },
      { partId: 'sd', name: 'MicroSD SPI Black-Box Logger + Buzzer', qty: 1, spec: 'Logs 50Hz CSV flight telemetry & locator beep', voltage: '3.3V SPI', costInr: 280 },
      { partId: 'battery', name: '2S 7.4V 450mAh LiPo + 5V Regulator', qty: 1, spec: 'Clean brownout-proof servo + logic power rail', voltage: '7.4V → 5V', costInr: 410 },
    ],
    connections: [
      { wireId: 'av-1', fromPart: 'barometer', fromPin: 'SDA / SCL', toPart: 'controller', toPin: 'GPIO 21 / 22', colorName: 'Blue', hex: '#2563eb', signal: 'I2C Baro', notes: 'Reads atmospheric pressure at 50Hz for vertical speed' },
      { wireId: 'av-2', fromPart: 'imu', fromPin: 'SDA / SCL', toPart: 'controller', toPin: 'GPIO 21 / 22', colorName: 'Teal', hex: '#0d9488', signal: 'I2C IMU', notes: 'Shared I2C bus detects launch boost & pitch-over' },
      { wireId: 'av-3', fromPart: 'controller', fromPin: 'GPIO 13 PWM', toPart: 'servo', toPin: 'ORANGE PWM', colorName: 'Amber', hex: '#d97706', signal: 'Apogee Deploy', notes: 'Releases parachute latch pin at apogee' },
      { wireId: 'av-4', fromPart: 'controller', fromPin: 'SPI CS5', toPart: 'sd', toPin: 'MOSI/MISO/SCK', colorName: 'Purple', hex: '#7c3aed', signal: '50Hz CSV Log', notes: 'Saves time, altitude, G-force & deploy flag' },
      { wireId: 'av-5', fromPart: 'battery', fromPin: '5V BEC', toPart: 'controller', toPin: 'VIN / GND', colorName: 'Red', hex: '#dc2626', signal: 'Regulated 5V', notes: 'Prevents servo current spike from resetting ESP32' },
    ],
    safetyNote: 'Drill two 3mm static pressure vent holes in the payload tube wall so BMP280 reads true outside altitude without false ejection-pressure spikes; always test the latch on the ground with a hairdryer/vacuum jar.',
    steps: [
      { title: 'Wire BMP280 & MPU6050 onto shared I2C bus (GPIO 21/22)', detail: 'Confirm 0x76 and 0x68 appear cleanly in an I2C scanner sketch.' },
      { title: 'Bench-calibrate ground altitude & servo lock angle', detail: 'Verify latch holds securely at 0° and pops open cleanly at 90°.' },
      { title: 'Test apogee state machine (IDLE → BOOST → APOGEE)', detail: 'Raise & lower the sled 2m by hand in test mode to trigger deployment beep!' },
    ],
    code: {
      arduino: `// ESP32 Pyro-Free Rocket Avionics & Apogee Latch (BMP280 + MPU6050 + SG90)
#include <Wire.h>
#include <ESP32Servo.h>
#include <Adafruit_BMP280.h>

Adafruit_BMP280 bmp;
Servo latchServo;
float groundAlt = 0, peakAlt = 0;
bool launched = false, deployed = false;

void setup() {
  Serial.begin(115200);
  Wire.begin(21, 22);
  bmp.begin(0x76);
  latchServo.attach(13);
  latchServo.write(0); // Locked
  groundAlt = bmp.readAltitude(1013.25);
}

void loop() {
  float alt = bmp.readAltitude(1013.25) - groundAlt;
  if (!launched && alt > 4.0) launched = true;
  if (alt > peakAlt) peakAlt = alt;

  // Dual-check: launched AND dropped 1.5m below peak -> Apogee passed!
  if (launched && !deployed && (peakAlt - alt) > 1.5) {
    latchServo.write(90); // Pop parachute hatch!
    deployed = true;
    Serial.println("APOGEE REACHED -> CHUTE LATCH RELEASED!");
  }
  delay(25);
}`,
      python: `# Ground Telemetry Apogee Detector (Post-Flight / Live Simulation)
alt_samples = [0, 3, 12, 28, 45, 58, 64, 65.2, 64.8, 63.1]
peak = 0.0
for t_idx, h in enumerate(alt_samples):
    peak = max(peak, h)
    if h > 5 and (peak - h) >= 1.5:
        print(f"t={t_idx*0.2:.1f}s: APOGEE DEPLOY at {h}m (peak {peak}m)")
        break`,
      blocks: [
        { type: 'event', text: 'Lock SG90 Parachute Latch at 0° & tare BMP280 = 0m', indent: false },
        { type: 'sensor', text: 'Climb Phase: Continuously update Peak Altitude', indent: true },
        { type: 'logic', text: 'If Altitude drops 1.5m below Peak → APOGEE PASSED!', indent: true },
        { type: 'motion', text: 'Rotate Latch Servo to 90° → Deploy Chute & Beep!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Vaayusastra', type: 'curriculum', title: 'Rocket Avionics & Satellite Telemetry Labs', snippet: 'Introduces Teens to barometric sensors, IMUs, and flight computers.', url: 'https://www.vaayusastra.com/course', badge: 'ISRO Tutor' },
      { source: 'NAR Avionics', type: 'reference', title: 'Dual-Event Barometric Apogee Detection Best Practices', snippet: 'Static vent port sizing and brownout-safe power wiring for flight computers.', url: 'https://www.scribd.com/document/162689470/OpenRocket-Technical-Documentation', badge: 'Avionics' },
    ],
  },

  {
    id: 'autonomous-fixed-wing-uav',
    title: 'Fixed-Wing Autonomous UAV & PID Autopilot',
    domain: 'aero',
    archetype: 'rctrainer',
    archetypeConfig: { variant: 'uav' },
    gradeRange: '10–12',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    difficulty: 'Advanced',
    controllerLabel: 'ESP32 / Pixhawk + GPS + PID',
    buildTime: '4–5 hrs',
    costInr: 4200,
    costUsd: 54,
    summary:
      'Capstone high-school UAV track inspired by Flite Test Part 107 & Vaayusastra DGCA Drone programs: equip a foamboard plane with IMU + GPS + brushless motor and tune Roll/Pitch PID gains against wind gusts.',
    curriculumTags: ['FT-STEM Part 107', 'Vaayusastra DGCA', 'Ages 14–17 yrs'],
    abilities: [
      'Stabilizes Roll and Pitch automatically against crosswind gusts using closed-loop PID math.',
      'Tracks GPS heading waypoints & battery voltage telemetry in real time.',
      'Bridges aeromodeling airframes directly with autonomous robotics.',
    ],
    components: [
      { partId: 'airframe', name: '1000mm Foamboard / EPP Fixed-Wing UAV', qty: 1, spec: 'High-efficiency cruiser airframe with equipment bay', voltage: 'Aero', costInr: 650 },
      { partId: 'controller', name: 'Flight Controller (Pixhawk / ESP32-IMU)', qty: 1, spec: '400Hz PID roll/pitch stabilization & mission waypoints', voltage: '5V BEC', costInr: 1450 },
      { partId: 'gps', name: 'NEO-6M GPS + Compass Mast', qty: 1, spec: 'Sends 5Hz latitude/longitude & ground speed', voltage: '3.3V UART', costInr: 520 },
      { partId: 'servos', name: '3× Metal-Gear Servos (Aileron/Elev/Rud)', qty: 3, spec: 'Fast precision PID surface corrections', voltage: '5V PWM', costInr: 540 },
      { partId: 'prop', name: '2212 1400KV Brushless + 30A ESC + 3S LiPo', qty: 1, spec: 'High-efficiency cruise powerplant', voltage: '11.1V 3S', costInr: 1040 },
    ],
    connections: [
      { wireId: 'uav-1', fromPart: 'gps', fromPin: 'TX / RX', toPart: 'controller', toPin: 'UART2', colorName: 'Blue', hex: '#2563eb', signal: 'GPS Waypoints', notes: 'Feeds live coordinates & heading error' },
      { wireId: 'uav-2', fromPart: 'controller', fromPin: 'CH1 / CH2 PWM', toPart: 'servos', toPin: 'AIL / ELEV', colorName: 'Amber', hex: '#d97706', signal: 'PID Surface Out', notes: 'Auto-levels wings within 40 milliseconds of a gust' },
      { wireId: 'uav-3', fromPart: 'controller', fromPin: 'CH3 THROTTLE', toPart: 'prop', toPin: '30A ESC', colorName: 'Red', hex: '#dc2626', signal: 'Cruise Thrust', notes: 'Maintains target airspeed along mission leg' },
    ],
    safetyNote: 'Always retain manual override switch on your RC transmitter, complete AMA TRUST / DGCA Nano guidelines, and fly strictly within Visual Line of Sight (VLOS).',
    steps: [
      { title: 'Mount flight controller aligned with fuselage nose arrow', detail: 'Vibration-dampen with foam tape so gyro stays noise-free.' },
      { title: 'Verify stabilized PID response on bench', detail: 'Tilt left wing down → left aileron MUST dip down to push wing back up!' },
      { title: 'Run manual glide & auto-level switch test', detail: 'Confirm clean climb before engaging Stabilize or Waypoint mode.' },
    ],
    code: {
      arduino: `// Fixed-Wing Roll PID Stabilizer Loop (Conceptual ESP32 + MPU6050)
float kp = 1.4, ki = 0.08, kd = 0.22;
float prevErr = 0, integral = 0;

int computeAileronUs(float targetRollDeg, float currentRollDeg, float dt) {
  float err = targetRollDeg - currentRollDeg;
  integral = constrain(integral + err * dt, -25.0, 25.0);
  float deriv = (err - prevErr) / dt;
  prevErr = err;
  float corr = kp * err + ki * integral + kd * deriv;
  return constrain(1500 + (int)(corr * 8), 1100, 1900);
}
void setup() { Serial.begin(115200); }
void loop() { Serial.println(computeAileronUs(0.0, -12.5, 0.02)); delay(100); }`,
      python: `# Roll Gust PID Response Simulator
def pid_step(roll_deg, kp=1.4, kd=0.22, vel_deg_s=0.0):
    err = 0.0 - roll_deg
    return round(kp * err - kd * vel_deg_s, 2)

print("Wind gust +15° roll -> Aileron correction:", pid_step(15.0, vel_deg_s=8.0), "deg")`,
      blocks: [
        { type: 'event', text: 'Read IMU Roll & Pitch Angles (400× per second)', indent: false },
        { type: 'sensor', text: 'Compute Error = Target Angle − Current Plane Angle', indent: true },
        { type: 'logic', text: 'Calculate P (instant) + I (trim) + D (gust damping)', indent: true },
        { type: 'motion', text: 'Command Aileron & Elevator Servos to keep wings level!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Flite Test STEM', type: 'curriculum', title: 'High School Aviation & FAA Part 107 Pathway', snippet: 'Advances from foamboard trainers to stabilized UAVs and airspace rules.', url: 'https://www.flitetest.com/collections/stem-steam', badge: 'Part 107' },
      { source: 'Vaayusastra', type: 'curriculum', title: 'DGCA Drone Piloting & Autonomous Aircraft Program', snippet: 'Teaches teens flight controllers, GPS navigation & air law.', url: 'https://www.vaayusastra.com/course', badge: 'UAV Track' },
    ],
  },
];
