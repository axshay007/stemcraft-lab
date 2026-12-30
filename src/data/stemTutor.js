import { getGradeTier } from './projects.js';

// Verified live & embeddable (youtube.com/oembed HTTP 200) high-traction K-12 STEM videos
export const STEM_VIDEOS = [
  // ---- Electricity, Electrons, Ohm's Law & PWM ----
  {
    id: '3KePcASD0NQ',
    title: 'How Electricity Works - for visual learners',
    channel: 'The Engineering Mindset',
    domain: 'robotics',
    badge: '4.7M+ views · Visual Classic',
    popularity: 99,
    gradeRange: '4–12',
    keywords: ['electricity', 'electrons', 'current', 'voltage', 'circuit', 'battery', 'wire', 'charge', 'led'],
    why: 'Uses clear animated electron dots to show how electric fields push electrons through circuits.',
  },
  {
    id: 'mc979OhitAg',
    title: 'How ELECTRICITY works - working principle',
    channel: 'The Engineering Mindset',
    domain: 'robotics',
    badge: 'Top Rated · Fundamentals',
    popularity: 96,
    gradeRange: '5–12',
    keywords: ['electricity', 'electrons', 'electron', 'flow', 'direction', 'current', 'conventional', 'negative', 'positive'],
    why: 'Compares real electron flow (- to +) vs conventional current (+ to -) step by step.',
  },
  {
    id: 'O8M2z2hIbag',
    title: 'How LED Works - Unravel the Mysteries of How LEDs Work!',
    channel: 'The Engineering Mindset',
    domain: 'robotics',
    badge: '1.6M+ views · 25K likes',
    popularity: 94,
    gradeRange: '5–12',
    keywords: ['led', 'light', 'diode', 'electrons', 'resistor', 'electricity', 'semiconductor', 'blink'],
    why: 'Explains how electrons jump across an LED junction to emit photons safely with a resistor.',
  },
  {
    id: '11GrapTPsFU',
    title: 'Learning Electronics Ohms Law for Current through an LED Resistor Circuit',
    channel: 'electronzap',
    domain: 'robotics',
    badge: 'Clear Bench Demo',
    popularity: 88,
    gradeRange: '6–12',
    keywords: ['ohm', 'resistor', 'led', 'current', 'voltage', 'electricity', 'circuit', 'electrons'],
    why: 'Shows why resistors limit electron flow so classroom LEDs do not burn out.',
  },
  {
    id: 'mqML5RoDgf8',
    title: "Ohm's Law Explained in 3D: Why One LED Burns Out",
    channel: 'Circuit Crew',
    domain: 'robotics',
    badge: '3D Animated',
    popularity: 87,
    gradeRange: '4–12',
    keywords: ['ohm', 'led', 'voltage', 'current', 'resistor', 'burn', 'short circuit', 'electricity'],
    why: '3D visualization of voltage push, current flow, and resistance protection.',
  },
  {
    id: '0rY9KmD9sH8',
    title: 'How Electricity Works? | Electric Field | Energy Conversion',
    channel: 'Electric Simplified',
    domain: 'stem',
    badge: 'Concept Breakdown',
    popularity: 83,
    gradeRange: '6–12',
    keywords: ['electricity', 'electric field', 'electrons', 'drift', 'speed', 'bulb', 'energy'],
    why: 'Explains why electrons drift slowly yet bulbs turn on instantaneously via the electric field.',
  },
  {
    id: 'Jysd9oZ52-w',
    title: 'Arduino PWM Explained: Control LED Brightness & Motor Speed',
    channel: 'ATECHS',
    domain: 'robotics',
    badge: 'Arduino Practical',
    popularity: 86,
    gradeRange: '6–12',
    keywords: ['pwm', 'arduino', 'motor', 'speed', 'led', 'brightness', 'duty cycle', 'analogwrite'],
    why: 'Shows how rapid ON/OFF digital pulses smoothly dim LEDs and throttle rover motors.',
  },
  {
    id: 'KcOJSa2dNX4',
    title: 'Pulse Width Modulation (PWM) Explained: Control LEDs & Motors with Duty Cycle & Frequency',
    channel: 'Scott Hadzik',
    domain: 'robotics',
    badge: 'Visual Signal Guide',
    popularity: 84,
    gradeRange: '7–12',
    keywords: ['pwm', 'duty cycle', 'frequency', 'motor', 'speed', 'l298n', 'servo'],
    why: 'Breaks down PWM duty cycles for DC motors and servo positioning.',
  },

  // ---- Navigation Rover, Obstacle Car, Ultrasonic & L298N ----
  {
    id: 'nUas-A0THDo',
    title: 'Obstacle Avoiding Robot Car Using An Arduino',
    channel: 'Michael Klements',
    domain: 'robotics',
    badge: 'Popular Build · Servo Pan',
    popularity: 95,
    gradeRange: '5–12',
    keywords: ['navigation', 'rover', 'obstacle', 'robot', 'car', 'arduino', 'ultrasonic', 'servo', 'robotics'],
    why: 'Step-by-step 4WD rover with servo-sweeping ultrasonic sensor just like StemCraft’s Navigation Rover.',
  },
  {
    id: 'i__QrLiV8xE',
    title: 'Arduino Obstacle Avoiding Robot – Full Step-by-Step Tutorial',
    channel: 'Mahade DIY',
    domain: 'robotics',
    badge: 'Complete Wiring + Code',
    popularity: 92,
    gradeRange: '5–12',
    keywords: ['obstacle', 'robot', 'navigation', 'rover', 'arduino', 'ultrasonic', 'l298n', 'robotics'],
    why: 'Walks through chassis assembly, calibration, L298N wiring, and obstacle turns.',
  },
  {
    id: 'RgnT7DXslZM',
    title: 'Obstacle Avoiding Robot usIng L298N Motor Driver',
    channel: 'Lee Curiosity',
    domain: 'robotics',
    badge: 'Beginner Favorite',
    popularity: 90,
    gradeRange: '5–12',
    keywords: ['obstacle', 'l298n', 'motor driver', 'navigation', 'rover', 'robotics', 'arduino', 'car'],
    why: 'Focused tutorial on connecting Arduino, HC-SR04 sonar, and L298N H-bridge cleanly.',
  },
  {
    id: 'ZejQOX69K5M',
    title: 'Ultrasonic Sensor HC-SR04 and Arduino Tutorial',
    channel: 'How To Mechatronics',
    domain: 'robotics',
    badge: '1.4M+ views · 14K likes',
    popularity: 98,
    gradeRange: '5–12',
    keywords: ['ultrasonic', 'hc-sr04', 'sonar', 'distance', 'trig', 'echo', 'arduino', 'rover', 'navigation'],
    why: 'Crystal-clear explanation of 40 kHz sound pulses and time-of-flight distance math.',
  },
  {
    id: 'NdwmwgUiK3g',
    title: 'Arduino L298N Motor Driver Tutorial for Beginners | Control DC Motors Speed & Direction with PWM',
    channel: 'Electro Nerds Academy',
    domain: 'robotics',
    badge: 'H-Bridge Deep Dive',
    popularity: 89,
    gradeRange: '6–12',
    keywords: ['l298n', 'motor driver', 'h-bridge', 'dc motor', 'pwm', 'rover', 'wheels', 'robotics'],
    why: 'Explains IN1/IN2 forward-reverse logic and ENA/ENB speed pins clearly.',
  },
  {
    id: 'fsC7CB5IQOc',
    title: 'Control a DC Motor with an Ultrasonic Sensor and Arduino',
    channel: 'Rachel De Barros',
    domain: 'robotics',
    badge: 'Clear Code Walkthrough',
    popularity: 87,
    gradeRange: '5–11',
    keywords: ['ultrasonic', 'motor', 'rover', 'navigation', 'arduino', 'robot', 'robotics'],
    why: 'Shows how sonar distance triggers motor start/stop logic for beginners.',
  },
  {
    id: 'fJWR7dBuc18',
    title: 'Arduino Tutorial 1: Setting Up and Programming the Arduino for Absolute Beginners',
    channel: 'Paul McWhorter',
    domain: 'robotics',
    badge: '3.5M+ views · Educator Pick',
    popularity: 97,
    gradeRange: '4–12',
    keywords: ['arduino', 'beginner', 'setup', 'blink', 'led', 'code', 'robotics', 'breadboard'],
    why: 'The gold-standard K–12 introduction to Arduino pins, setup(), and loop().',
  },

  // ---- Line Follower & Robotic Arm ----
  {
    id: '5jh-5HGvC-I',
    title: 'Line Follower Robot using Arduino🔥',
    channel: 'hash include electronics',
    domain: 'robotics',
    badge: 'High Traction · 1.3K+ comments',
    popularity: 94,
    gradeRange: '5–12',
    keywords: ['line follower', 'line', 'ir', 'infrared', 'arduino', 'robot', 'robotics'],
    why: 'Shows clean 2-IR sensor wiring and fast black-line tracking code.',
  },
  {
    id: 'QEEIPAAoZdA',
    title: "DIY Line Following Robot Using Arduino – Let's Build Your First Robot!",
    channel: 'Lee Curiosity',
    domain: 'robotics',
    badge: 'Beginner Friendly',
    popularity: 90,
    gradeRange: '5–12',
    keywords: ['line follower', 'robot', 'ir sensor', 'arduino', 'robotics'],
    why: 'Step-by-step line follower assembly and sensor threshold tuning.',
  },
  {
    id: 'IZGd8xvNkGE',
    title: 'Line Follower Robot using Arduino And L293D Shield',
    channel: 'Play with Circuit',
    domain: 'robotics',
    badge: 'Shield Wiring Guide',
    popularity: 86,
    gradeRange: '5–12',
    keywords: ['line follower', 'l293d', 'shield', 'arduino', 'robotics'],
    why: 'Great for classroom builds using plug-in motor shields.',
  },
  {
    id: 'o89WD4vNm5U',
    title: 'Build a 4 DOF Robotic Arm with Arduino | Servo + Joystick Control',
    channel: 'Lee Curiosity',
    domain: 'robotics',
    badge: '4-DOF Servo Build',
    popularity: 92,
    gradeRange: '6–12',
    keywords: ['robotic arm', 'arm', '4 dof', 'servo', 'joystick', 'gripper', 'robotics'],
    why: 'Directly matches StemCraft’s 4-DOF joystick-controlled robotic arm.',
  },
  {
    id: 'SLFMAwz9274',
    title: 'DIY AutoArm: Interactive Robotic Arm using Arduino UNO, Servo Motors & Joystick',
    channel: 'Roboarmy',
    domain: 'robotics',
    badge: 'Kid-Friendly Build',
    popularity: 89,
    gradeRange: '4–10',
    keywords: ['robotic arm', 'arm', 'servo', 'joystick', 'arduino', 'robotics'],
    why: 'Simple craft-stick and SG90 servo arm you can build in one afternoon.',
  },
  {
    id: 'c6mrcNEFBoA',
    title: 'From 0 to building a robot arm with Arduino',
    channel: 'Back to Engineering',
    domain: 'robotics',
    badge: 'Clear Engineering Steps',
    popularity: 88,
    gradeRange: '7–12',
    keywords: ['robotic arm', 'arm', 'potentiometer', 'servo', 'arduino', 'robotics'],
    why: 'Covers servo wiring, angle constraints, and C++ joint mapping.',
  },

  // ---- Level 1 Mechanics (Levers, Pulleys, Gears, Inclined Planes) ----
  {
    id: 'LSfNYpCprw4',
    title: 'Simple Machines for Kids | Learn all about the 6 simple machines!',
    channel: 'Learn Bright',
    domain: 'stem',
    badge: '1M+ views · Grades 1–5',
    popularity: 96,
    gradeRange: '1–6',
    keywords: ['simple machines', 'lever', 'pulley', 'inclined plane', 'wheel', 'axle', 'seesaw', 'mechanics'],
    why: 'Kid-friendly visual tour of all 6 simple machines before building robots.',
  },
  {
    id: 'q4U-HpEVLW8',
    title: 'Solving Problems with Simple Machines! | SciShow Kids Compilation',
    channel: 'SciShow Kids',
    domain: 'stem',
    badge: 'Top Kids Channel',
    popularity: 95,
    gradeRange: '1–5',
    keywords: ['simple machines', 'lever', 'pulley', 'ramp', 'seesaw', 'mechanics', 'experiment'],
    why: 'Engaging classroom experiments showing how levers and pulleys lift heavy loads.',
  },
  {
    id: 'lueqE0lxLyc',
    title: 'Super Simple Machines: Levers',
    channel: 'SciShow Kids',
    domain: 'stem',
    badge: '660K+ views · Fulcrum Lab',
    popularity: 94,
    gradeRange: '1–5',
    keywords: ['lever', 'fulcrum', 'seesaw', 'load', 'effort', 'simple machines', 'mechanics'],
    why: 'Shows exactly how moving the fulcrum changes lifting effort on a seesaw.',
  },
  {
    id: 'tk9iUjMEnaY',
    title: 'What Are Simple Machines? | Types Of Simple Machines | The Dr Binocs Show',
    channel: 'Peekaboo Kidz',
    domain: 'stem',
    badge: 'Animated Favorite',
    popularity: 92,
    gradeRange: '1–5',
    keywords: ['simple machines', 'pulley', 'lever', 'gears', 'wheel', 'inclined plane', 'mechanics'],
    why: 'Short animated cartoon introducing gears, pulleys, and ramps.',
  },
  {
    id: 'Kc_q6AH_CWY',
    title: 'Simple Machines | KS2 Science | STEM and Beyond',
    channel: 'Explore Planet English',
    domain: 'stem',
    badge: 'Gears & Pulleys',
    popularity: 85,
    gradeRange: '2–6',
    keywords: ['pulley', 'gears', 'lever', 'simple machines', 'mechanics', 'torque'],
    why: 'Compares single fixed vs movable pulleys and gear directions.',
  },

  // ---- Aero-Modeling & Rocketry ----
  {
    id: '6_VqPvHNwUg',
    title: 'Water Rocket',
    channel: 'NASA Video',
    domain: 'aero',
    badge: 'Official NASA Visualization',
    popularity: 97,
    gradeRange: '2–12',
    keywords: ['water rocket', 'bottle rocket', 'nasa', 'rocket', 'thrust', 'newton', 'aero'],
    why: 'Official NASA animation illustrating water propellant reaction force and launch phases.',
  },
  {
    id: 'VYZLazFtjPs',
    title: 'How to Make a Water Bottle Rocket: Fun Science Experiment',
    channel: 'AssistanceTV-eng',
    domain: 'aero',
    badge: 'Step-by-Step Build',
    popularity: 91,
    gradeRange: '2–8',
    keywords: ['water rocket', 'bottle rocket', 'fins', 'nose cone', 'rocket', 'aero'],
    why: 'Clear classroom build for fins, nose cone, and pump launch safety.',
  },
  {
    id: 'YfQs56ksaYk',
    title: "Newton's Laws of Motion | Water Bottle Rockets",
    channel: 'MAD GARDEN Science',
    domain: 'aero',
    badge: 'Propellant Ratio Explained',
    popularity: 89,
    gradeRange: '3–10',
    keywords: ['water rocket', 'newton', 'mass', '33%', 'thrust', 'rocket', 'aero'],
    why: 'Explains why ~1/3 water fill hits the highest altitude instead of filling the bottle 100%.',
  },
  {
    id: '7EKOm7uiQJo',
    title: 'Amazing Water Bottle Rocket DIY: Step-by-Step Guide',
    channel: "J'pura Astronomy Club",
    domain: 'aero',
    badge: 'Student Club Demo',
    popularity: 86,
    gradeRange: '4–10',
    keywords: ['water rocket', 'bottle rocket', 'launch pad', 'rocket', 'aero'],
    why: 'Shows practical bottle alignment and launch pad setup outdoors.',
  },
  {
    id: 'CT5oMBN5W5M',
    title: 'How Airplane Wings REALLY Generate Lift',
    channel: 'Math and Science',
    domain: 'aero',
    badge: 'Physics Deep Dive',
    popularity: 95,
    gradeRange: '6–12',
    keywords: ['lift', 'wing', 'airfoil', 'angle of attack', 'aoa', 'stall', 'flight', 'glider', 'aero'],
    why: 'Clears up misconceptions about Bernoulli pressure and downward air deflection.',
  },
  {
    id: 'VhReoAJZzpE',
    title: 'How Do Airplanes Fly? | Neil deGrasse Tyson Explains...',
    channel: 'StarTalk',
    domain: 'aero',
    badge: 'Popular Science Explainer',
    popularity: 94,
    gradeRange: '5–12',
    keywords: ['airplane', 'fly', 'lift', 'thrust', 'drag', 'weight', 'four forces', 'aero', 'glider'],
    why: 'Engaging overview of the 4 forces of flight and wing lift.',
  },
  {
    id: 'RG4mQa94qaQ',
    title: 'How Do Airplanes Fly-Explained Simply',
    channel: 'Learn with Mike',
    domain: 'aero',
    badge: 'Kids 4 Forces',
    popularity: 88,
    gradeRange: '2–7',
    keywords: ['four forces', 'lift', 'thrust', 'drag', 'weight', 'glider', 'airplane', 'aero'],
    why: 'Simple kid-friendly explanation of Thrust, Lift, Drag, and Weight.',
  },
  {
    id: 'KJWg5HJBGGc',
    title: 'Flite Test | Tiny Trainer BUILD',
    channel: 'FliteTest',
    domain: 'aero',
    badge: '880K+ views · 7.2K likes',
    popularity: 98,
    gradeRange: '6–12',
    keywords: ['flite test', 'tiny trainer', 'rc plane', 'aileron', 'elevator', 'rudder', 'servo', 'foamboard', 'aero'],
    why: 'The official Flite Test foamboard Tiny Trainer build matching StemCraft’s A6 module.',
  },
  {
    id: 'tl9rAS_CXq0',
    title: 'Learning to fly is easier than ever! | Flite Test Tiny Trainer',
    channel: 'FliteTest',
    domain: 'aero',
    badge: '274K+ views · Flight School',
    popularity: 93,
    gradeRange: '6–12',
    keywords: ['flite test', 'tiny trainer', 'control surfaces', 'fly', 'rc', 'aero'],
    why: 'Demonstrates 3-axis trainer handling, trim, and beginner buddy-box flying.',
  },
  {
    id: 'XXrqAQOsJdA',
    title: 'How to Do a Model Rocket Swing Test - To Check Stability',
    channel: 'The Rocket N00b',
    domain: 'aero',
    badge: 'NAR Safety Essential',
    popularity: 91,
    gradeRange: '6–12',
    keywords: ['cg', 'cp', 'swing test', 'stability', 'model rocket', 'rocket', 'fins', 'aero'],
    why: 'Shows the exact string-swing test to verify CG is ahead of CP before launch.',
  },
  {
    id: 'jikEHfFwBd8',
    title: 'How to Find the Center of Pressure on a Rocket',
    channel: 'Apogee Components',
    domain: 'aero',
    badge: '84K+ views · Cardboard Cutout',
    popularity: 93,
    gradeRange: '6–12',
    keywords: ['cp', 'center of pressure', 'cg', 'rocket', 'stability', 'openrocket', 'aero'],
    why: 'Demonstrates the cardboard cutout method to locate Center of Pressure accurately.',
  },
  {
    id: 'pnY5hkmJS58',
    title: 'Rocket Stability',
    channel: 'Angelo State University Engineering',
    domain: 'aero',
    badge: 'Visual Physics',
    popularity: 89,
    gradeRange: '6–12',
    keywords: ['rocket', 'stability', 'cg', 'cp', 'center of gravity', 'center of pressure', 'aero'],
    why: 'Shows why a rocket flips if CP moves ahead of CG.',
  },
  {
    id: '2ci7FnZoqM8',
    title: 'Basic Model Rocket Stability',
    channel: 'Aerospace Engineering Explained',
    domain: 'aero',
    badge: 'Caliber Margin Guide',
    popularity: 87,
    gradeRange: '7–12',
    keywords: ['model rocket', 'stability', 'fins', 'cg', 'cp', 'openrocket', 'avionics', 'aero'],
    why: 'Covers weathercocking, 1–2 caliber stability, and fin sizing.',
  },

  // ---- AI / ML, Neural Networks & Teachable Machine ----
  {
    id: 'aircAruvnKk',
    title: 'But what is a neural network? | Deep learning chapter 1',
    channel: '3Blue1Brown',
    domain: 'ai',
    badge: '25M+ views · World Classic',
    popularity: 100,
    gradeRange: '8–12',
    keywords: ['neural network', 'deep learning', 'ai', 'layers', 'weights', 'neurons', 'ml'],
    why: 'The single clearest visual animation of layers, weights, and activations in AI.',
  },
  {
    id: 'IHZwWFHWa-w',
    title: 'Gradient descent, how neural networks learn | Deep Learning Chapter 2',
    channel: '3Blue1Brown',
    domain: 'ai',
    badge: 'Visual AI Learning',
    popularity: 96,
    gradeRange: '9–12',
    keywords: ['gradient descent', 'neural network', 'learn', 'training', 'ai', 'ml'],
    why: 'Visualizes how a model adjusts weights step by step to lower error.',
  },
  {
    id: 'wjZofJX0v4M',
    title: 'Transformers, the tech behind LLMs | Deep Learning Chapter 5',
    channel: '3Blue1Brown',
    domain: 'ai',
    badge: 'LLM & Gemini Explained',
    popularity: 97,
    gradeRange: '9–12',
    keywords: ['llm', 'transformer', 'gemini', 'chatbot', 'nlp', 'tokens', 'attention', 'ai'],
    why: 'Explains how modern chatbots predict tokens using attention layers.',
  },
  {
    id: 'DFBbSTvtpy4',
    title: 'Teachable Machine Tutorial 1: Gather',
    channel: 'Experiments with Google',
    domain: 'ai',
    badge: '785K+ views · Official Google',
    popularity: 96,
    gradeRange: '3–12',
    keywords: ['teachable machine', 'google', 'webcam', 'pose', 'image', 'classifier', 'pictoblox', 'ai'],
    why: 'Official Google guide on collecting balanced samples for no-code AI.',
  },
  {
    id: '6YFvMeVi3Uc',
    title: 'How to Use Teachable Machine to Build an Image Classifier No Code | Intro to Machine Learning',
    channel: 'CBT Nuggets',
    domain: 'ai',
    badge: 'No-Code Walkthrough',
    popularity: 90,
    gradeRange: '4–12',
    keywords: ['teachable machine', 'image classifier', 'emotion', 'vision', 'no code', 'ai', 'ml'],
    why: 'Walks through training and testing live webcam classes in minutes.',
  },
  {
    id: 'JThwlawbrXg',
    title: 'Google Teachable Machine Made Easy',
    channel: 'Eduonix Learning Solutions',
    domain: 'ai',
    badge: 'Beginner AI',
    popularity: 86,
    gradeRange: '4–10',
    keywords: ['teachable machine', 'ai', 'scratch', 'pictoblox', 'gesture', 'pose'],
    why: 'Easy classroom demo of training image & pose models without coding.',
  },

  // ---- STEM Science (Solar Tracker, Wind Turbine, Smart Irrigation) ----
  {
    id: 'nkPoRdrsRHE',
    title: 'Arduino Solar Tracker | Science Project',
    channel: 'Science Buddies',
    domain: 'stem',
    badge: 'Official Science Buddies',
    popularity: 96,
    gradeRange: '5–12',
    keywords: ['solar', 'solar tracker', 'ldr', 'servo', 'sun', 'arduino', 'stem'],
    why: 'Shows how comparing two LDR light sensors steers a servo toward sunlight.',
  },
  {
    id: 'zXX4d5eyvb8',
    title: 'How to make solar tracker using arduino | Dual axis solar tracker using arduino',
    channel: 'Simple Circuits',
    domain: 'stem',
    badge: 'Dual-Axis Pan/Tilt',
    popularity: 90,
    gradeRange: '6–12',
    keywords: ['solar', 'dual axis', 'tracker', 'ldr', 'arduino', 'stem'],
    why: 'Matches StemCraft’s dual-axis pan-tilt solar tracker wiring and code.',
  },
  {
    id: 'ufLIEoBBMPk',
    title: 'The Amazing Mini Windmill That Generates Electricity!',
    channel: 'DIY Electrix',
    domain: 'stem',
    badge: 'Wind Power Demo',
    popularity: 88,
    gradeRange: '3–10',
    keywords: ['wind', 'turbine', 'windmill', 'generator', 'electricity', 'led', 'stem'],
    why: 'Demonstrates spinning blades generating clean DC electricity to light LEDs.',
  },
  {
    id: 'f9HgXFdMvPU',
    title: 'Arduino powered by Hydroelectric Generator Turbine & Monitoring (I, V, P)',
    channel: 'Mohammad Shafinul Haque',
    domain: 'stem',
    badge: 'Voltage & Power Lab',
    popularity: 84,
    gradeRange: '7–12',
    keywords: ['turbine', 'generator', 'wind', 'voltage', 'current', 'power', 'arduino', 'stem'],
    why: 'Shows how to measure turbine voltage, current, and milliwatts on Arduino.',
  },
  {
    id: 'upxGJbHlws4',
    title: 'Build an Automatic Irrigation System || Fun Science Project',
    channel: 'Programming Hero',
    domain: 'stem',
    badge: 'Soil Moisture + Pump',
    popularity: 89,
    gradeRange: '4–11',
    keywords: ['plant', 'irrigation', 'soil', 'moisture', 'pump', 'relay', 'water', 'stem'],
    why: 'Fun walkthrough of soil moisture sensing and automatic plant watering.',
  },
];

export function recommendTop5Videos(query = '', activeProject = null) {
  const q = String(query || '').toLowerCase().trim();
  const tokens = q.split(/[^a-z0-9+]+/).filter((t) => t.length >= 2);
  const projTitle = (activeProject?.title || '').toLowerCase();
  const projArch = (activeProject?.archetype || '').toLowerCase();
  const projDomain = (activeProject?.domain || '').toLowerCase();

  const scored = STEM_VIDEOS.map((v) => {
    let score = v.popularity * 0.12; // baseline traction score
    const hay = `${v.title} ${v.channel} ${v.keywords.join(' ')} ${v.why}`.toLowerCase();

    if (tokens.length > 0) {
      let tokenHits = 0;
      for (const tk of tokens) {
        if (v.keywords.some((k) => k === tk || k.includes(tk))) {
          score += 18;
          tokenHits++;
        } else if (hay.includes(tk)) {
          score += 9;
          tokenHits++;
        }
      }
      // Bonus if multiple query words match together
      if (tokenHits >= 2) score += 14;
      // Domain keyword boosts
      if (/robot|rover|navig|obstacle|arduino|arm|line/.test(q) && v.domain === 'robotics') score += 8;
      if (/electr|electron|volt|ohm|led|pwm|current/.test(q) && v.keywords.includes('electricity')) score += 14;
      if (/rocket|flight|wing|airfoil|glider|aero|trainer/.test(q) && v.domain === 'aero') score += 10;
      if (/ai|neural|machine|vision|emotion|llm|teachable/.test(q) && v.domain === 'ai') score += 10;
      if (/solar|wind|plant|lever|pulley|simple machine|seesaw/.test(q) && v.domain === 'stem') score += 10;
    } else if (activeProject) {
      // No search text typed yet -> match the currently open 3D project!
      if (v.domain === projDomain) score += 12;
      for (const kw of v.keywords) {
        if (projTitle.includes(kw) || projArch.includes(kw)) score += 15;
      }
    }
    return { ...v, _score: score };
  });

  scored.sort((a, b) => b._score - a._score);
  return scored.slice(0, 5);
}

export function detectDoubtVisualType(question = '', activeProject = null) {
  const q = `${question} ${activeProject?.archetype || ''} ${activeProject?.title || ''}`.toLowerCase();
  const qOnly = question.toLowerCase();

  if (/electron|electric|current|voltage|volt|ohm|resistor|led|circuit|charge|battery|wire/.test(qOnly)) return 'electrons';
  if (/ultrasonic|hc-sr04|sonar|echo|trig|obstacle|rover|navigation|distance/.test(qOnly)) return 'sonar';
  if (/pwm|l298n|h-bridge|motor driver|duty cycle|speed/.test(qOnly)) return 'pwm';
  if (/lever|seesaw|fulcrum|pulley|gear|torque|inclined|ramp|simple machine/.test(qOnly)) return 'mechanics';
  if (/rocket|water rocket|cg|cp|center of pressure|center of gravity|thrust|apogee|parachute/.test(qOnly)) return 'rocket';
  if (/wing|lift|airfoil|stall|glider|aileron|elevator|rudder|angle of attack|fly/.test(qOnly)) return 'airfoil';
  if (/neural|ai|teachable|emotion|layer|weight|llm|robot brain/.test(qOnly)) return 'neural';

  // Fallback based on active 3D model
  if (/rover|soccer|sorter/.test(q)) return 'sonar';
  if (/seesaw|lever|gear|pulley|towtruck|ramp|camcrank|linkage|rackpinion|rickshaw/.test(q)) return 'mechanics';
  if (/waterrocket|modelrocket|rocketavionics/.test(q)) return 'rocket';
  if (/chuckglider|rctrainer|drone/.test(q)) return 'airfoil';
  if (/emotioncam|neuralnet|camera/.test(q)) return 'neural';
  return 'electrons';
}

export function solveStudentDoubt(question, grade = 8, activeProject = null) {
  const g = Math.max(1, Math.min(12, Number(grade) || 8));
  const tier = getGradeTier(g);
  const q = (question || '').trim().toLowerCase();
  const visualType = detectDoubtVisualType(q, activeProject);

  const levelPrefix =
    g <= 5
      ? `Grade ${g} Easy Picture:`
      : g <= 8
      ? `Grade ${g} Explorer Intuition:`
      : `Grade ${g} Physics & Engineering:`;

  // 1. Electricity & Electrons Movement (User's exact example!)
  if (/electron|electric|current|voltage|ohm|resistor|led|circuit|charge/.test(q)) {
    return {
      title: 'How Electrons Move in a Circuit',
      visualType: 'electrons',
      answer:
        g <= 5
          ? `${levelPrefix} Imagine the wire is a tube completely full of tiny blue marbles called **electrons**! When you connect a battery, its Negative (−) side pushes every marble at the exact same moment toward the Positive (+) side—making the LED glow right away!`
          : `${levelPrefix} Free **electrons** carry a negative (−) charge, so they are repelled by the battery's **Negative (−)** terminal and attracted to the **Positive (+)** terminal (**− → +**). Even though each electron drifts slowly (~mm/sec), the electric field travels near light speed, nudging all electrons at once! *(Note: Old textbook diagrams draw "Conventional Current" going **+ → −** opposite to electrons.)*`,
      analogy: 'Think of a bicycle chain or a full water hose: pushing one end makes the far end move instantly!',
      socraticCheck: 'Look at the animated dots below: if you double the battery Voltage, will the electron dots speed up or slow down—and why do we add a Resistor before an LED?',
      videoQuery: 'how electricity works electron flow',
    };
  }

  // 2. Ultrasonic Sonar / Navigation Rover
  if (/ultrasonic|hc-sr04|sonar|echo|trig|obstacle|rover|navigation|distance/.test(q)) {
    return {
      title: 'How an Ultrasonic Rover "Sees" Obstacles',
      visualType: 'sonar',
      answer:
        g <= 5
          ? `${levelPrefix} Just like a bat or dolphin, the HC-SR04 eyes shout an invisible sound beep (**TRIG**) and wait for the bounce back (**ECHO**)! Closer wall = super fast bounce!`
          : `${levelPrefix} Sending a 10 µs pulse to **TRIG** fires eight 40 kHz sound waves. The **ECHO** pin stays HIGH until the reflection returns. Because sound travels ~343 m/s (0.0343 cm/µs) round-trip, we divide by 2: \`distance_cm = (duration * 0.0343) / 2\`.`,
      analogy: 'Shout "Hello!" in a canyon: counting seconds until the echo tells you how far away the cliff is.',
      socraticCheck: 'If the echo takes 2,000 microseconds to come back (round trip), why do we divide by 2 before comparing against 25 cm?',
      videoQuery: 'ultrasonic sensor arduino obstacle avoiding robot',
    };
  }

  // 3. PWM & L298N Motor Speed
  if (/pwm|l298n|h-bridge|motor|driver|duty|speed/.test(q)) {
    return {
      title: 'How PWM & L298N Control Motor Speed',
      visualType: 'pwm',
      answer:
        `${levelPrefix} Arduino pins cannot output 2.5V directly—they switch between **0V (LOW)** and **5V (HIGH)** hundreds of times per second (**PWM**). Keeping power ON 75% of each cycle spins the motor fast; ON 25% spins it slowly! An **L298N H-Bridge** acts like 4 electronic switches to flip motor polarity forward or reverse.`,
      analogy: 'Tapping a light switch super fast: longer ON blinks make a room look brighter (or wheels spin faster)!',
      socraticCheck: 'If `analogWrite(ENA, 128)` is halfway between 0 and 255, what % Duty Cycle of dot pulses do you expect in the diagram below?',
      videoQuery: 'arduino pwm l298n motor driver',
    };
  }

  // 4. Simple Machines (Levers, Pulleys, Gears)
  if (/lever|seesaw|fulcrum|pulley|gear|torque|ramp|inclined|machine/.test(q)) {
    return {
      title: 'How Simple Machines Multiply Your Force',
      visualType: 'mechanics',
      answer:
        `${levelPrefix} You cannot create free energy—instead, simple machines trade **distance for force**! Moving a seesaw weight closer to the fulcrum, adding a double pulley rope strand, or driving a big gear with a small gear lets a small push lift a much heavier load.`,
      analogy: 'Opening a heavy door near the hinge is hard, but pushing near the outer edge feels effortless!',
      socraticCheck: 'With a 2-strand movable pulley lifting a 2 kg brick, how much pulling force do you need—and why do you pull twice as much rope?',
      videoQuery: 'simple machines lever pulley kids',
    };
  }

  // 5. Rocket Stability (Water Rocket, CG vs CP, Thrust)
  if (/rocket|cg|cp|center of pressure|center of gravity|parachute|apogee|water rocket/.test(q)) {
    return {
      title: 'Why Rockets Fly Straight (Thrust & CG vs. CP)',
      visualType: 'rocket',
      answer:
        `${levelPrefix} A rocket launches by **Newton's 3rd Law**: shooting water or hot gas dots **DOWN** pushes the rocket **UP**. To fly arrow-straight instead of spinning, the **Gold CG (balance point)** must sit 1–2 body widths closer to the nose than the **Cyan CP (fin wind push)**!`,
      analogy: 'Throw a badminton shuttlecock or arrow: heavy tip in front + wide feathers/fins at the tail always corrects itself into the wind.',
      socraticCheck: 'If your rocket tumbles sideways right after leaving the pad, should you add clay to the nose cone or shrink the tail fins?',
      videoQuery: 'rocket stability center of gravity center of pressure',
    };
  }

  // 6. Aerodynamics, Wing Lift & Control Surfaces
  if (/wing|lift|airfoil|stall|glider|aileron|elevator|rudder|angle of attack|fly/.test(q)) {
    return {
      title: 'How Wings Make Lift & Control Surfaces Steer',
      visualType: 'airfoil',
      answer:
        `${levelPrefix} Notice the **airflow dots** curving over the wing: the curved upper surface & Angle of Attack accelerate air over the top (lower pressure) and deflect air downward—creating upward **Lift**! Tilt too steeply (>14°), and smooth dots swirl into a turbulent **Stall**.`,
      analogy: 'Hold your hand flat out of a breezy car window and tilt your thumb slightly up—you feel the wind push your hand skyward!',
      socraticCheck: 'On an FT-Tiny Trainer, if the RIGHT aileron tilts UP and the LEFT aileron tilts DOWN, which wing drops to start the turn?',
      videoQuery: 'how airplane wings generate lift flite test',
    };
  }

  // 7. AI / Neural Networks / Teachable Machine
  if (/neural|ai|teachable|emotion|layer|weight|llm|vision/.test(q)) {
    return {
      title: 'How Neural Networks Pass Information Dots',
      visualType: 'neural',
      answer:
        `${levelPrefix} Think of a neural network as a team passing weighted clues! Input dots (pixels, audio, or words) multiply by **weights** inside hidden layers—strong weights light up important patterns (like smile curve or wheel shape) until the winning output score wins.`,
      analogy: 'Guessing an animal behind a curtain: Friend 1 checks ears, Friend 2 checks whiskers, and the Captain combines their scores!',
      socraticCheck: 'In Teachable Machine, if you train 50 happy smiles and only 3 surprised faces, why might the AI get confused on surprised faces?',
      videoQuery: 'neural network explained 3blue1brown teachable machine',
    };
  }

  // 8. Active Project Contextual Guide (when student asks about current 3D model)
  const projTitle = activeProject?.title || 'STEM Project';
  const parts = (activeProject?.components || []).slice(0, 3).map((c) => c.name.split('(')[0].trim()).join(', ');
  return {
    title: `Guiding Your "${projTitle}" Doubt`,
    visualType,
    answer:
      `${levelPrefix} For **${projTitle}** (${tier.label}), signal dots flow through **${parts || 'Sensors → Controller → Actuators'}**: first your input sensor measures the world, your controller compares it against a threshold, and then your output moves or lights up!`,
    analogy: 'Just like your eyes (Sense) → brain (Think) → hands/feet (Act) loop!',
    socraticCheck: `Which part of "${projTitle}" are you stuck on right now—wiring pins, how the physics works, or tuning the code? Try asking: "How do electrons move?" or "How does PWM work?"`,
    videoQuery: `${projTitle} ${activeProject?.domain || 'robotics'}`,
  };
}
