import { getGradeTier } from './projects.js';

// Verified live & embeddable (youtube.com/oembed HTTP 200) K-12 STEM educational videos
export const STEM_VIDEOS = [
  // ---- I2C, Serial & Communication Protocols ----
  {
    id: '6IAkYpmA1DQ',
    title: 'How I2C Communication Works and How To Use It with Arduino',
    channel: 'How To Mechatronics',
    domain: 'robotics',
    badge: 'Visual Bus Guide',
    popularity: 98,
    keywords: ['i2c', 'i²c', 'communication', 'sda', 'scl', 'wire', 'protocol', 'arduino', 'bus', 'address'],
    why: 'Clearly animates SDA data, SCL clock pulses, and 7-bit slave addressing on Arduino.',
  },
  {
    id: 'NqmGpyxE3SE',
    title: 'ESP32 Arduino Tutorial | 07 I2C Communication',
    channel: 'Waveshare Electronics',
    domain: 'robotics',
    badge: 'ESP32 + I2C',
    popularity: 91,
    keywords: ['i2c', 'communication', 'esp32', 'sda', 'scl', 'oled', 'bmp280', 'sensor', 'address'],
    why: 'Demonstrates GPIO 21/22 two-wire I2C communication with sensors and displays.',
  },
  {
    id: 'vkSVgWsAk7c',
    title: 'Lesson: 24 - An Introduction to I2C Communication in Arduino | Wire Library Explained',
    channel: 'Electro Nerds Academy',
    domain: 'robotics',
    badge: 'Wire.h Step-by-Step',
    popularity: 89,
    keywords: ['i2c', 'wire', 'communication', 'master', 'slave', 'arduino', 'protocol'],
    why: 'Walks through Wire.beginTransmission() and reading sensor bytes cleanly.',
  },
  {
    id: 'PnG4fO5_vU4',
    title: 'I2C Part 1 - Using 2 Arduinos',
    channel: 'DroneBot Workshop',
    domain: 'robotics',
    badge: 'Deep Dive · Pull-ups',
    popularity: 93,
    keywords: ['i2c', 'communication', 'two arduinos', 'sda', 'scl', 'pullup', 'protocol'],
    why: 'Explains master-slave addressing and shared I2C bus wiring between devices.',
  },
  {
    id: '60ip28rjatc',
    title: 'Looking at an example of I2C on Arduino',
    channel: 'neosarchizo',
    domain: 'robotics',
    badge: 'Pinout & Code',
    popularity: 84,
    keywords: ['i2c', 'arduino', 'a4', 'a5', 'communication', 'sensor'],
    why: 'Shows practical Arduino A4 (SDA) and A5 (SCL) I2C wiring.',
  },

  // ---- Plant Monitoring, Soil Moisture & Smart Irrigation ----
  {
    id: 'TGcdpFjO0cY',
    title: 'Arduino Smart Plant System for Beginners | OLED + Soil Sensor + DHT11 + Relay',
    channel: 'Electronics Lab',
    domain: 'stem',
    badge: 'OLED + Soil + Relay',
    popularity: 95,
    keywords: ['plant', 'monitoring', 'soil', 'moisture', 'dht11', 'oled', 'relay', 'irrigation', 'watering', 'arduino'],
    why: 'Complete smart plant monitoring build with OLED readout, soil sensor & auto pump.',
  },
  {
    id: 'Pyyx_i_iwQw',
    title: 'Building a Smart Plant Monitoring System Using a Soil Moisture Sensor and LED with Arduino Uno',
    channel: 'CreAct Makers',
    domain: 'stem',
    badge: 'Beginner Friendly',
    popularity: 92,
    keywords: ['plant', 'monitoring', 'soil', 'moisture', 'arduino', 'led', 'watering'],
    why: 'Easy beginner build showing dry/wet soil threshold sensing on Arduino Uno.',
  },
  {
    id: 'Uo5rLt3hDsg',
    title: 'Smart Environment Monitoring System using ESP32 & Arduino IoT Cloud | Soil Moisture Monitor',
    channel: 'Tech Trends Shameer',
    domain: 'stem',
    badge: 'ESP32 Cloud Dashboard',
    popularity: 90,
    keywords: ['plant', 'monitoring', 'environment', 'esp32', 'soil', 'moisture', 'dht11', 'iot', 'cloud'],
    why: 'Monitors plant soil moisture, temperature & humidity live over Wi-Fi.',
  },
  {
    id: 'EX7sC-ksH4o',
    title: 'How to make Plant Watering system using ESP32 Webserver | Smart irrigation project',
    channel: 'Tech StudyCell',
    domain: 'stem',
    badge: 'Auto Pump + Web UI',
    popularity: 88,
    keywords: ['plant', 'watering', 'monitoring', 'irrigation', 'esp32', 'pump', 'soil', 'moisture'],
    why: 'Combines soil moisture automation with a live local web dashboard.',
  },
  {
    id: 'upxGJbHlws4',
    title: 'Build an Automatic Irrigation System || Fun Science Project',
    channel: 'Programming Hero',
    domain: 'stem',
    badge: 'School Science Build',
    popularity: 87,
    keywords: ['plant', 'irrigation', 'watering', 'soil', 'moisture', 'pump', 'monitoring'],
    why: 'Kid-friendly demonstration of moisture probes triggering a water pump.',
  },

  // ---- Electricity, Electrons, Ohm's Law & PWM ----
  {
    id: '3KePcASD0NQ',
    title: 'How Electricity Works - for visual learners',
    channel: 'The Engineering Mindset',
    domain: 'robotics',
    badge: '4.7M+ views · Visual Classic',
    popularity: 99,
    keywords: ['electricity', 'electrons', 'electron', 'current', 'voltage', 'circuit', 'battery', 'wire', 'charge', 'led'],
    why: 'Uses clear animated electron dots to show how electric fields push electrons through circuits.',
  },
  {
    id: 'mc979OhitAg',
    title: 'How ELECTRICITY works - working principle',
    channel: 'The Engineering Mindset',
    domain: 'robotics',
    badge: 'Top Rated · Fundamentals',
    popularity: 96,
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
    keywords: ['led', 'light', 'diode', 'electrons', 'resistor', 'electricity', 'semiconductor', 'blink'],
    why: 'Explains how electrons jump across an LED junction to emit light safely with a resistor.',
  },
  {
    id: 'mqML5RoDgf8',
    title: "Ohm's Law Explained in 3D: Why One LED Burns Out",
    channel: 'Circuit Crew',
    domain: 'robotics',
    badge: '3D Animated',
    popularity: 88,
    keywords: ['ohm', 'led', 'voltage', 'current', 'resistor', 'burn', 'short circuit', 'electricity'],
    why: '3D visualization of voltage push, current flow, and resistor protection.',
  },
  {
    id: 'Jysd9oZ52-w',
    title: 'Arduino PWM Explained: Control LED Brightness & Motor Speed',
    channel: 'ATECHS',
    domain: 'robotics',
    badge: 'Arduino Practical',
    popularity: 86,
    keywords: ['pwm', 'arduino', 'motor', 'speed', 'led', 'brightness', 'duty cycle', 'analogwrite'],
    why: 'Shows how rapid ON/OFF digital pulses dim LEDs and throttle rover motors.',
  },

  // ---- Navigation Rover, Obstacle Car, Ultrasonic, L298N, PID & Bluetooth ----
  {
    id: 'nUas-A0THDo',
    title: 'Obstacle Avoiding Robot Car Using An Arduino',
    channel: 'Michael Klements',
    domain: 'robotics',
    badge: 'Popular Build · Servo Pan',
    popularity: 95,
    keywords: ['navigation', 'rover', 'obstacle', 'robot', 'robotics', 'car', 'arduino', 'ultrasonic', 'servo'],
    why: 'Step-by-step 4WD rover with servo-sweeping ultrasonic sensor.',
  },
  {
    id: 'i__QrLiV8xE',
    title: 'Arduino Obstacle Avoiding Robot – Full Step-by-Step Tutorial',
    channel: 'Mahade DIY',
    domain: 'robotics',
    badge: 'Complete Wiring + Code',
    popularity: 92,
    keywords: ['obstacle', 'robot', 'robotics', 'navigation', 'rover', 'arduino', 'ultrasonic', 'l298n'],
    why: 'Walks through chassis assembly, calibration, L298N wiring, and obstacle turns.',
  },
  {
    id: 'ZejQOX69K5M',
    title: 'Ultrasonic Sensor HC-SR04 and Arduino Tutorial',
    channel: 'How To Mechatronics',
    domain: 'robotics',
    badge: '1.4M+ views · 14K likes',
    popularity: 98,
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
    keywords: ['l298n', 'motor driver', 'h-bridge', 'dc motor', 'pwm', 'rover', 'wheels', 'robotics'],
    why: 'Explains IN1/IN2 forward-reverse logic and ENA/ENB speed pins clearly.',
  },
  {
    id: 'fJWR7dBuc18',
    title: 'Arduino Tutorial 1: Setting Up and Programming the Arduino for Absolute Beginners',
    channel: 'Paul McWhorter',
    domain: 'robotics',
    badge: '3.5M+ views · Educator Pick',
    popularity: 97,
    keywords: ['arduino', 'beginner', 'setup', 'blink', 'led', 'code', 'robotics', 'breadboard'],
    why: 'Gold-standard K–12 introduction to Arduino pins, setup(), and loop().',
  },
  {
    id: 'U4j8tISfPno',
    title: 'PID Control Explained: P, I and D in One Simple Loop',
    channel: 'VIZZYBEES',
    domain: 'robotics',
    badge: 'Intuitive Loop',
    popularity: 90,
    keywords: ['pid', 'control', 'proportional', 'integral', 'derivative', 'drone', 'line follower', 'tuning'],
    why: 'Explains Proportional, Integral, and Derivative action in plain everyday language.',
  },
  {
    id: 'crw0Hcc67RY',
    title: 'PID control on arduino',
    channel: 'logMaker360',
    domain: 'robotics',
    badge: '360K+ views · 4.4K likes',
    popularity: 93,
    keywords: ['pid', 'arduino', 'control', 'motor', 'balance', 'tuning'],
    why: 'Hands-on hardware demonstration of Arduino PID stabilization.',
  },
  {
    id: 'aR-1wit8ymo',
    title: 'Wireless control using HC05 modules and Arduino Nano - RC Robot #2',
    channel: 'Big Face Robotics',
    domain: 'robotics',
    badge: 'Bluetooth RC',
    popularity: 86,
    keywords: ['bluetooth', 'hc-05', 'wireless', 'uart', 'serial', 'arduino', 'robot', 'robotics'],
    why: 'Shows pairing and serial commands with HC-05 Bluetooth modules.',
  },

  // ---- Line Follower & Robotic Arm ----
  {
    id: '5jh-5HGvC-I',
    title: 'Line Follower Robot using Arduino🔥',
    channel: 'hash include electronics',
    domain: 'robotics',
    badge: 'High Traction · 1.3K+ comments',
    popularity: 94,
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
    keywords: ['line follower', 'robot', 'ir', 'arduino', 'robotics'],
    why: 'Step-by-step line follower assembly and sensor threshold tuning.',
  },
  {
    id: 'o89WD4vNm5U',
    title: 'Build a 4 DOF Robotic Arm with Arduino | Servo + Joystick Control',
    channel: 'Lee Curiosity',
    domain: 'robotics',
    badge: '4-DOF Servo Build',
    popularity: 92,
    keywords: ['robotic arm', 'arm', '4 dof', 'servo', 'joystick', 'gripper', 'robotics'],
    why: 'Matches StemCraft’s 4-DOF joystick-controlled robotic arm.',
  },
  {
    id: 'SLFMAwz9274',
    title: 'DIY AutoArm: Interactive Robotic Arm using Arduino UNO, Servo Motors & Joystick',
    channel: 'Roboarmy',
    domain: 'robotics',
    badge: 'Kid-Friendly Build',
    popularity: 89,
    keywords: ['robotic arm', 'arm', 'servo', 'joystick', 'arduino', 'robotics'],
    why: 'Simple craft-stick and SG90 servo arm you can build in one afternoon.',
  },

  // ---- Simple Machines (Levers, Pulleys, Gears) ----
  {
    id: 'LSfNYpCprw4',
    title: 'Simple Machines for Kids | Learn all about the 6 simple machines!',
    channel: 'Learn Bright',
    domain: 'stem',
    badge: '1M+ views · Grades 1–5',
    popularity: 96,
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
    keywords: ['simple machines', 'lever', 'pulley', 'ramp', 'seesaw', 'mechanics'],
    why: 'Engaging classroom experiments showing how levers and pulleys lift heavy loads.',
  },
  {
    id: 'lueqE0lxLyc',
    title: 'Super Simple Machines: Levers',
    channel: 'SciShow Kids',
    domain: 'stem',
    badge: '660K+ views · Fulcrum Lab',
    popularity: 94,
    keywords: ['lever', 'fulcrum', 'seesaw', 'load', 'effort', 'simple machines', 'mechanics'],
    why: 'Shows how moving the fulcrum changes lifting effort on a seesaw.',
  },
  {
    id: 'Kc_q6AH_CWY',
    title: 'Simple Machines | KS2 Science | STEM and Beyond',
    channel: 'Explore Planet English',
    domain: 'stem',
    badge: 'Gears & Pulleys',
    popularity: 85,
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
    keywords: ['water rocket', 'newton', 'mass', 'thrust', 'rocket', 'aero'],
    why: 'Explains why ~1/3 water fill hits the highest altitude.',
  },
  {
    id: 'CT5oMBN5W5M',
    title: 'How Airplane Wings REALLY Generate Lift',
    channel: 'Math and Science',
    domain: 'aero',
    badge: 'Physics Deep Dive',
    popularity: 95,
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
    keywords: ['airplane', 'fly', 'lift', 'thrust', 'drag', 'weight', 'four forces', 'aero', 'glider'],
    why: 'Engaging overview of the 4 forces of flight and wing lift.',
  },
  {
    id: 'KJWg5HJBGGc',
    title: 'Flite Test | Tiny Trainer BUILD',
    channel: 'FliteTest',
    domain: 'aero',
    badge: '880K+ views · 7.2K likes',
    popularity: 98,
    keywords: ['flite test', 'tiny trainer', 'rc plane', 'aileron', 'elevator', 'rudder', 'servo', 'foamboard', 'aero'],
    why: 'Official Flite Test foamboard Tiny Trainer build matching StemCraft A6.',
  },
  {
    id: 'XXrqAQOsJdA',
    title: 'How to Do a Model Rocket Swing Test - To Check Stability',
    channel: 'The Rocket N00b',
    domain: 'aero',
    badge: 'NAR Safety Essential',
    popularity: 91,
    keywords: ['cg', 'cp', 'swing test', 'stability', 'model rocket', 'rocket', 'fins', 'aero'],
    why: 'Shows the string-swing test to verify CG is ahead of CP before launch.',
  },
  {
    id: 'jikEHfFwBd8',
    title: 'How to Find the Center of Pressure on a Rocket',
    channel: 'Apogee Components',
    domain: 'aero',
    badge: '84K+ views · Cardboard Cutout',
    popularity: 93,
    keywords: ['cp', 'center of pressure', 'cg', 'rocket', 'stability', 'openrocket', 'aero'],
    why: 'Demonstrates the cardboard cutout method to locate Center of Pressure accurately.',
  },

  // ---- AI / ML & Solar / Wind ----
  {
    id: 'aircAruvnKk',
    title: 'But what is a neural network? | Deep learning chapter 1',
    channel: '3Blue1Brown',
    domain: 'ai',
    badge: '25M+ views · World Classic',
    popularity: 100,
    keywords: ['neural network', 'deep learning', 'ai', 'layers', 'weights', 'neurons', 'ml'],
    why: 'Clear visual animation of layers, weights, and activations in AI.',
  },
  {
    id: 'wjZofJX0v4M',
    title: 'Transformers, the tech behind LLMs | Deep Learning Chapter 5',
    channel: '3Blue1Brown',
    domain: 'ai',
    badge: 'LLM & Gemini Explained',
    popularity: 97,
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
    keywords: ['teachable machine', 'google', 'webcam', 'pose', 'image', 'classifier', 'pictoblox', 'ai'],
    why: 'Official Google guide on collecting balanced samples for no-code AI.',
  },
  {
    id: '6YFvMeVi3Uc',
    title: 'How to Use Teachable Machine to Build an Image Classifier No Code',
    channel: 'CBT Nuggets',
    domain: 'ai',
    badge: 'No-Code Walkthrough',
    popularity: 90,
    keywords: ['teachable machine', 'image classifier', 'emotion', 'vision', 'no code', 'ai', 'ml'],
    why: 'Walks through training and testing live webcam classes in minutes.',
  },
  {
    id: 'nkPoRdrsRHE',
    title: 'Arduino Solar Tracker | Science Project',
    channel: 'Science Buddies',
    domain: 'stem',
    badge: 'Official Science Buddies',
    popularity: 96,
    keywords: ['solar', 'solar tracker', 'ldr', 'servo', 'sun', 'arduino', 'stem', 'energy'],
    why: 'Shows how comparing LDR light sensors steers a servo toward sunlight.',
  },
  {
    id: 'ufLIEoBBMPk',
    title: 'The Amazing Mini Windmill That Generates Electricity!',
    channel: 'DIY Electrix',
    domain: 'stem',
    badge: 'Wind Power Demo',
    popularity: 88,
    keywords: ['wind', 'turbine', 'windmill', 'generator', 'electricity', 'led', 'stem', 'energy'],
    why: 'Demonstrates spinning blades generating clean DC electricity.',
  },
];

const STOP_WORDS = new Set([
  'what', 'is', 'are', 'the', 'how', 'does', 'do', 'for', 'and', 'with', 'about',
  'explain', 'help', 'me', 'project', 'system', 'model', 'work', 'works', 'working',
  'can', 'you', 'tell', 'show', 'want', 'use', 'using', 'into', 'like', 'this',
]);

// Returns 0 to 5 strictly relevant videos (never pads with unrelated topics!)
export function recommendVideos(query = '', activeProject = null) {
  const raw = String(query || '').toLowerCase().trim();
  const q = raw || (activeProject?.title || 'navigation rover').toLowerCase();
  const meaningfulTokens = q
    .split(/[^a-z0-9²]+/)
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));

  if (meaningfulTokens.length === 0) {
    return STEM_VIDEOS.slice(0, 4);
  }

  const scored = [];
  for (const v of STEM_VIDEOS) {
    const titleLow = v.title.toLowerCase();
    const kwLow = v.keywords.join(' ').toLowerCase();
    const hay = `${titleLow} ${v.channel.toLowerCase()} ${kwLow} ${v.why.toLowerCase()}`;

    let matchScore = 0;
    let hits = 0;
    for (const tk of meaningfulTokens) {
      if (v.keywords.some((k) => k === tk || k.includes(tk))) {
        matchScore += 22;
        hits++;
      } else if (titleLow.includes(tk)) {
        matchScore += 16;
        hits++;
      } else if (hay.includes(tk)) {
        matchScore += 8;
        hits++;
      }
    }

    if (hits > 0) {
      // Strong relevance bonus when multiple meaningful query words match
      if (hits >= 2) matchScore += hits * 10;
      const total = matchScore + v.popularity * 0.08;
      scored.push({ ...v, _matchScore: matchScore, _score: total });
    }
  }

  scored.sort((a, b) => b._score - a._score);
  // Keep only genuinely relevant items (if top match is strong, require reasonable fraction)
  const topScore = scored[0]?._matchScore || 0;
  const filtered = scored.filter((v) => v._matchScore >= Math.max(12, topScore * 0.42));
  return filtered.slice(0, 5);
}

function isVagueProjectQuestion(q) {
  if (!q) return true;
  const refersToCurrent =
    /\b(this project|this model|this robot|this circuit|this build|current project|open project|open model)\b/.test(q);
  const genericHelp =
    /^(help|help me|explain|how does this work|how it works|what is this|wiring|connections|code|parts|components|steps)[?.!]*$/.test(q);
  return refersToCurrent || genericHelp;
}

export function detectDoubtVisualType(question = '', activeProject = null, useProjectFallback = false) {
  const qOnly = question.toLowerCase();
  if (/\b(i2c|i²c|sda|scl|spi|uart|two[- ]wire|bus|protocol|address)\b/.test(qOnly)) return 'i2c';
  if (/plant|soil|moisture|irrigat|watering|humidity|dht11/.test(qOnly)) return 'plant';
  if (/electron|electric|current|voltage|volt|ohm|resistor|led|circuit|charge|battery|wire/.test(qOnly)) return 'electrons';
  if (/ultrasonic|hc-sr04|sonar|echo|trig|obstacle|rover|navigation|distance/.test(qOnly)) return 'sonar';
  if (/pwm|l298n|h-bridge|motor driver|duty cycle|pid/.test(qOnly)) return 'pwm';
  if (/lever|seesaw|fulcrum|pulley|gear|torque|inclined|ramp|simple machine/.test(qOnly)) return 'mechanics';
  if (/rocket|water rocket|cg|cp|center of pressure|center of gravity|thrust|apogee|parachute/.test(qOnly)) return 'rocket';
  if (/wing|lift|airfoil|stall|glider|aileron|elevator|rudder|angle of attack|fly/.test(qOnly)) return 'airfoil';
  if (/neural|ai|teachable|emotion|layer|weight|llm|vision/.test(qOnly)) return 'neural';

  if (useProjectFallback && activeProject) {
    const p = `${activeProject.archetype || ''} ${activeProject.title || ''}`.toLowerCase();
    if (/plant|irrigat/.test(p)) return 'plant';
    if (/rover|soccer|sorter/.test(p)) return 'sonar';
    if (/seesaw|lever|gear|pulley|towtruck|ramp|camcrank|linkage|rackpinion|rickshaw/.test(p)) return 'mechanics';
    if (/waterrocket|modelrocket|rocketavionics/.test(p)) return 'rocket';
    if (/chuckglider|rctrainer|drone/.test(p)) return 'airfoil';
    if (/emotioncam|neuralnet|camera/.test(p)) return 'neural';
  }
  return 'flow';
}

async function fetchLiveInternetReference(query) {
  const clean = query
    .replace(/^(what is|what are|how does|how do|explain|tell me about|define|how to make)\s+/i, '')
    .replace(/[?!.]+$/, '')
    .trim();
  if (!clean || clean.length < 2) return null;

  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(clean)}&srlimit=2&format=json&origin=*`;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4500);
    const res = await fetch(searchUrl, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    const first = data?.query?.search?.[0];
    if (!first?.title) return null;

    // Fetch clean REST summary for the top hit
    const sumUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(first.title.replace(/\s+/g, '_'))}`;
    const sRes = await fetch(sumUrl);
    if (sRes.ok) {
      const sJson = await sRes.json();
      if (sJson?.extract) {
        const sentences = sJson.extract.split(/(?<=[.!?])\s+/).slice(0, 3).join(' ');
        return {
          title: sJson.title || first.title,
          extract: sentences,
          url: sJson.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(first.title.replace(/\s+/g, '_'))}`,
          source: 'Wikipedia Live Reference',
        };
      }
    }
    return {
      title: first.title,
      extract: String(first.snippet || '').replace(/<[^>]*>/g, ''),
      url: `https://en.wikipedia.org/wiki/${encodeURIComponent(first.title.replace(/\s+/g, '_'))}`,
      source: 'Wikipedia Search',
    };
  } catch {
    return null;
  }
}

export async function resolveStudentDoubt(question, grade = 8, activeProject = null) {
  const g = Math.max(1, Math.min(12, Number(grade) || 8));
  const tier = getGradeTier(g);
  const rawQ = (question || '').trim();
  const q = rawQ.toLowerCase();

  const levelPrefix =
    g <= 5 ? `Grade ${g} Simple View:` : g <= 8 ? `Grade ${g} Builder Guide:` : `Grade ${g} Engineering Concept:`;

  // 1. VAGUE / CURRENT-PROJECT QUESTION -> explain the active open 3D model!
  if (isVagueProjectQuestion(q) && activeProject) {
    const parts = (activeProject.components || []).slice(0, 3).map((c) => c.name.split('(')[0].trim()).join(', ');
    return {
      title: `About Your Open Project: ${activeProject.title}`,
      visualType: detectDoubtVisualType(q, activeProject, true),
      answer: `${levelPrefix} Your currently open 3D model (**${activeProject.title}**) uses **${parts || 'Sensors → Controller → Actuators'}**. Ask me anything specific like *"I2C communication"*, *"how do electrons move?"*, or *"what is a plant monitoring system?"*!`,
      analogy: 'Like your eyes (Sensor) → brain (Controller) → hands (Motor/Output) loop!',
      socraticCheck: `Which part of ${activeProject.title} would you like to inspect—its wiring, code, or a science concept behind it?`,
      videoQuery: activeProject.title,
      webRef: null,
    };
  }

  // 2. SPECIFIC TOPIC HANDLERS (Never hijacked by open project!)

  // 2a. I2C / SPI / UART Communication
  if (/\b(i2c|i²c|sda|scl|two[- ]wire)\b/.test(q)) {
    const webRef = await fetchLiveInternetReference('I2C communication protocol');
    return {
      title: 'I2C (Inter-Integrated Circuit) Communication',
      visualType: 'i2c',
      answer:
        g <= 5
          ? `${levelPrefix} **I2C** lets one controller talk to lots of sensors using **just 2 wires**: **SDA** carries the message dots, and **SCL** ticks the beat like a metronome so every chip stays in sync!`
          : `${levelPrefix} **I2C** is a synchronous 2-wire serial bus (**SDA** = Serial Data, **SCL** = Serial Clock) with pull-up resistors. The Master controller calls each Slave device by its **7-bit address** (e.g., OLED \`0x3C\`, BMP280 \`0x76\`, MPU6050 \`0x68\`) so many sensors share the exact same **A4/A5** (Uno) or **GPIO 21/22** (ESP32) pins!`,
      analogy: 'Imagine a teacher (**SCL clock**) calling students by roll number (**0x76, 0x3C**) over one classroom microphone (**SDA**) so they never talk over each other.',
      socraticCheck: 'If both an OLED screen (`0x3C`) and a BMP280 sensor (`0x76`) connect to the same SDA & SCL pins, how does the Arduino know which one is replying?',
      videoQuery: 'I2C communication arduino SDA SCL',
      webRef,
    };
  }

  // 2b. Plant Monitoring / Smart Irrigation / Soil Moisture
  if (/plant|soil|moisture|irrigat|watering|greenhouse|crop/.test(q)) {
    const webRef = await fetchLiveInternetReference(rawQ.includes('plant') ? 'Automated plant watering soil moisture sensor' : rawQ);
    return {
      title: 'Smart Plant Monitoring & Auto-Irrigation System',
      visualType: 'plant',
      answer:
        `${levelPrefix} A **Plant Monitoring System** measures root **soil moisture** (plus optional **DHT11 temperature/humidity** & light). When dry soil crosses a threshold (e.g. \`moisture < 35%\`), the Arduino/ESP32 displays an alert on an OLED/IoT dashboard and switches a **5V relay + water pump** until the soil is hydrated again!`,
      analogy: 'Like a thermostat for your plant—instead of checking temperature for an AC, it checks soil wetness to turn on water.',
      socraticCheck: 'Why should we pause for a few seconds after pumping water before taking the next soil moisture reading?',
      videoQuery: 'plant monitoring system arduino esp32 soil moisture',
      webRef,
    };
  }

  // 2c. Electricity & Electrons Movement
  if (/electron|electric|current|voltage|ohm|resistor|led|circuit|charge/.test(q)) {
    const webRef = await fetchLiveInternetReference('Electric current electron flow');
    return {
      title: 'How Electrons Move in a Circuit',
      visualType: 'electrons',
      answer:
        g <= 5
          ? `${levelPrefix} Think of a wire completely full of tiny blue marbles called **electrons**. Connecting a battery's **Negative (−)** side pushes all marbles toward **Positive (+)** at once—lighting the LED right away!`
          : `${levelPrefix} Negatively charged **electrons (e⁻)** are pushed away from the battery's **Negative (−)** terminal toward **Positive (+)** (**− → +**). The electric field travels near light speed, nudging all electrons simultaneously, while textbook **"Conventional Current"** arrows are drawn **+ → −** by historical convention.`,
      analogy: 'Like a bicycle chain or a full water hose: pushing one link moves the whole loop immediately!',
      socraticCheck: 'Toggle the animation below between Electron Dots (− → +) and 9V Fast—why do we put a 220Ω resistor in series with an LED?',
      videoQuery: 'how electricity works electron flow',
      webRef,
    };
  }

  // 2d. Ultrasonic Distance / Sonar
  if (/ultrasonic|hc-sr04|sonar|echo|trig|obstacle|navigation rover/.test(q)) {
    return {
      title: 'How Ultrasonic Distance Sensing Works',
      visualType: 'sonar',
      answer:
        `${levelPrefix} The HC-SR04 sends out an inaudible 40 kHz sound burst on **TRIG** and times how many microseconds **ECHO** takes to bounce back from an obstacle. Dividing round-trip time by 2 gives one-way distance: \`cm = duration * 0.0343 / 2\`.`,
      analogy: 'Just like bats using echolocation in the dark to dodge walls.',
      socraticCheck: 'If sound travels out AND back in 1,166 µs, roughly how many centimeters away is the wall?',
      videoQuery: 'ultrasonic sensor hc-sr04 obstacle avoiding robot',
      webRef: null,
    };
  }

  // 2e. PWM & L298N / PID Control
  if (/pwm|l298n|h-bridge|motor driver|duty cycle|\bpid\b/.test(q)) {
    const isPid = /\bpid\b/.test(q);
    const webRef = isPid ? await fetchLiveInternetReference('PID controller') : null;
    return {
      title: isPid ? 'How PID Control Loops Stabilize Robots & Drones' : 'How PWM & L298N Control Motor Speed',
      visualType: 'pwm',
      answer: isPid
        ? `${levelPrefix} A **PID Controller** computes continuous correction from error = Target − Measured: **P** reacts to present error, **I** fixes leftover drift over time, and **D** damps overshoot before reaching the target.`
        : `${levelPrefix} **PWM (Pulse Width Modulation)** switches a pin between 0V and 5V rapidly—longer ON pulses deliver higher average power to spin motors faster, while the **L298N H-Bridge** flips motor direction forward or reverse.`,
      analogy: isPid ? 'Steering a bike smoothly: P turns toward the lane, I trims wind drift, D prevents jerking past center.' : 'Tapping a light switch faster/longer ON blinks controls wheel speed.',
      socraticCheck: isPid ? 'What happens if Proportional gain Kp is cranked way too high with zero D damping?' : 'What duty cycle % corresponds to `analogWrite(ENA, 128)`?',
      videoQuery: isPid ? 'PID control explained arduino' : 'arduino pwm l298n motor driver',
      webRef,
    };
  }

  // 2f. Simple Machines
  if (/lever|seesaw|fulcrum|pulley|gear|torque|ramp|inclined|simple machine/.test(q)) {
    return {
      title: 'How Levers, Pulleys & Gears Trade Force for Distance',
      visualType: 'mechanics',
      answer: `${levelPrefix} Simple machines trade **distance for force**: placing a load closer to a seesaw fulcrum, using a 2-strand movable pulley, or driving a large gear with a small pinion multiplies lifting force.`,
      analogy: 'Pushing near the outer handle of a heavy door is effortless compared to pushing near the hinge!',
      socraticCheck: 'If a double pulley cuts your pulling force in half, how much more rope do you have to pull?',
      videoQuery: 'simple machines lever pulley gears kids',
      webRef: null,
    };
  }

  // 2g. Rocketry & Aerodynamics
  if (/rocket|cg|cp|center of pressure|center of gravity|parachute|apogee|water rocket/.test(q)) {
    return {
      title: 'Rocket Propulsion & CG vs. CP Stability',
      visualType: 'rocket',
      answer: `${levelPrefix} Rockets obey **Newton's 3rd Law**: blasting water or gas **DOWN** drives the rocket **UP**. Keeping **CG (balance point)** at least 1–2 body widths ahead of **CP (tail fin push)** keeps flight arrow-straight.`,
      analogy: 'Like throwing a dart or shuttlecock: nose weight in front + tail fins in back self-stabilize into the airflow.',
      socraticCheck: 'Why does filling a 2L water rocket 1/3 with water fly higher than filling it 100% full?',
      videoQuery: 'water bottle rocket rocket stability cg cp',
      webRef: null,
    };
  }

  if (/wing|lift|airfoil|stall|glider|aileron|elevator|rudder|angle of attack|fly/.test(q)) {
    return {
      title: 'How Airfoils Create Lift & Control Surfaces Steer',
      visualType: 'airfoil',
      answer: `${levelPrefix} Cambered wings & slight Angle of Attack accelerate airflow over the top (lower pressure) and deflect air downward to create **Lift**. Beyond ~14°, airflow separates into a **Stall**.`,
      analogy: 'Tilting your flat hand out of a moving car window pushes your hand up with airflow deflection.',
      socraticCheck: 'To roll right on an RC trainer, which way do the left and right ailerons deflect?',
      videoQuery: 'how airplane wings generate lift flite test',
      webRef: null,
    };
  }

  // 2h. AI / ML / Neural Nets
  if (/neural|teachable|emotion|layer|weight|llm|machine learning|computer vision/.test(q)) {
    return {
      title: 'How Neural Networks & AI Models Learn Patterns',
      visualType: 'neural',
      answer: `${levelPrefix} Neural networks pass numerical features through **weighted layers**. During training, gradient descent nudges those weights whenever predictions miss until the model reliably recognizes faces, poses, or text.`,
      analogy: 'A team of judges scoring clues—some look for edges, others for smiles—combining votes for the final answer.',
      socraticCheck: 'Why does balanced training data (equal samples per class) matter so much in Teachable Machine?',
      videoQuery: 'neural network explained 3blue1brown teachable machine',
      webRef: null,
    };
  }

  // 3. LIVE INTERNET KNOWLEDGE EXTRACTION FOR ANY OTHER SPECIFIC QUESTION!
  const webRef = await fetchLiveInternetReference(rawQ);
  if (webRef) {
    return {
      title: `${webRef.title} (Extracted from Web)`,
      visualType: detectDoubtVisualType(q, activeProject, false),
      answer: `${levelPrefix} ${webRef.extract}`,
      analogy: `Connect this concept back to hands-on STEM: observe how **Signal Dots** carry energy or data from Input → Controller → Output.`,
      socraticCheck: `Would you like to watch video tutorials on "${rawQ}" or switch to ✨ Live AI (Free) to ask a deeper follow-up?`,
      videoQuery: rawQ,
      webRef,
    };
  }

  return {
    title: `Exploring "${rawQ}"`,
    visualType: detectDoubtVisualType(q, activeProject, false),
    answer: `${levelPrefix} Good question! Try breaking **"${rawQ}"** into **Input (what is sensed/measured)** → **Processing (rule or math)** → **Output (motion, light, or telemetry)**, or tap **✨ Live AI (Free)** above for open-ended conversation!`,
    analogy: 'Every engineering system breaks down into small Sense → Think → Act steps.',
    socraticCheck: `Which component or concept inside "${rawQ}" should we test first?`,
    videoQuery: rawQ,
    webRef: null,
  };
}
