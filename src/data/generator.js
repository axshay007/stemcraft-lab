import { PROJECTS, getGradeTier } from './projects.js';

function matchBaseProject(promptText) {
  const q = promptText.toLowerCase();

  // Direct ID or title hit
  const exact = PROJECTS.find((p) => p.title.toLowerCase() === q.trim() || p.id === q.trim());
  if (exact) return exact;

  const rules = [
    { id: 'seesaw-lever-lab', test: /seesaw|see saw|fulcrum|balancing beam/ },
    { id: 'tow-truck-pulley', test: /tow truck|crane winch|pulling machine/ },
    { id: 'rickshaw-wheel-axle', test: /rickshaw|wheel and axle|wheel & axle|three wheeler/ },
    { id: 'inclined-plane-lab', test: /inclined plane|ramp|slope|friction lab/ },
    { id: 'cam-crank-automaton', test: /cam|crank|automaton|oscillating/ },
    { id: 'scissor-claw-linkage', test: /scissor|linkage|pantograph|grabber|adaptation claw/ },
    { id: 'rack-pinion-actuator', test: /rack|pinion|worm gear|linear slide|gear ratio/ },
    { id: 'lever-experiment-lab', test: /lever.*experiment|spring scale|pipe lever|lever lab/ },
    { id: 'gear-experiment-lab', test: /gear.*experiment|gear train|with chain|side-by-side gear|gear lab/ },
    { id: 'pulley-experiment-lab', test: /pulley.*experiment|double pulley|fixed pulley|pulley lab/ },
    { id: 'waste-segregation-bin', test: /waste|segregat|sorter|sorting bin|dustbin|trapdoor|trash|recycle/ },
    { id: 'robo-soccer-kicker', test: /soccer|kicker|football|striker|acebott.*kick/ },
    { id: 'esp32cam-surveillance-rover', test: /esp32[- ]?cam|surveillance|spyrover|wifi video|wi-fi video/ },
    { id: 'huskylens-trisonar-rover', test: /huskylens|tri[- ]?sonar|three ultrasonic|3 ultrasonic/ },
    { id: 'dual-sonar-obstacle-car', test: /dual[- ]?sonar|2x hc-sr04|two ultrasonic|obstacle car|obstacle avoider/ },
    { id: 'microbit-joystick-rover', test: /acebott|joystick.*rover|micro:bit.*joystick|wireless rover/ },
    { id: 'microbit-gesture-tilt-rover', test: /tilt.*rover|micro:bit.*gesture|hand[- ]gesture.*rover/ },
    { id: 'water-bottle-rocket', test: /water rocket|bottle rocket|water bottle rocket|2l rocket/ },
    { id: 'rubber-prop-flyer', test: /rubber.*prop|rubber[- ]band.*plane|free[- ]flight|ama alpha/ },
    { id: 'chuck-glider-forces', test: /chuck glider|fpg-9|straw rocket|four forces|glider|aero\s*model/ },
    { id: 'esp32-rocket-avionics', test: /rocket avionics|apogee.*latch|bmp280.*rocket|flight computer|ejection bay/ },
    { id: 'openrocket-nose-impulse', test: /openrocket|nose cone|impulse curve|thrust curve|d12|c6-5|b6-4/ },
    { id: 'rocket-stability-cg-cp', test: /cg.*cp|center of pressure|model rocket|parachute recovery|nar safety|rocketeer/ },
    { id: 'autonomous-fixed-wing-uav', test: /fixed[- ]wing|flying wing|part 107|dgca.*uav|autopilot.*plane/ },
    { id: 'ft-tiny-trainer-rc', test: /tiny trainer|flite test|aileron|elevator|rudder|control surface|airfoil|rc plane/ },
    { id: 'autonomous-drone', test: /drone|quadcopter|\buav\b|fly|flight|helicopter|aerial/ },
    { id: 'robotic-arm-4dof', test: /\barm\b|gripper|claw|manipulator|pick and place|pick-and-place|sorting arm|scarecrow|ping pong|joystick/ },
    { id: 'smart-plant-watering', test: /plant|garden|irrigat|water dispenser|coffee dispenser|soil|moisture|hydropon|greenhouse|farm|agri|pump/ },
    { id: 'solar-tracker-stem', test: /solar|sun|photovoltaic|pv panel|heliostat|ldr tracker|street light|automatic street/ },
    { id: 'weather-aqi-station', test: /weather|air quality|aqi|pollution|co2|temp|humid|baromet|climate|seismo|rain/ },
    { id: 'wind-turbine-stem', test: /wind|turbine|generator|windmill|renewable|anemometer|hydro power|spin the wheel/ },
    { id: 'smart-traffic-ai', test: /traffic|signal|pedestrian|crosswalk|intersection|smart city|parking|gate|door lock|disco light|led pattern|security gate/ },
    { id: 'gesture-controlled-bot', test: /gesture|hand|glove|mediapipe|bluetooth|hc-05|wireless robot|voice controlled robot|keypad controlled/ },
    { id: 'pictoblox-emotion-detector', test: /pictoblox|emotion|face.*analy|facial expression|mblock.*ai/ },
    { id: 'teachable-pose-game', test: /teachable machine|pose.*game|ml for kids|machine learning for kids|scratch.*ai/ },
    { id: 'thunkable-ai-translator', test: /thunkable|translator|image scanner app|mobile.*ai/ },
    { id: 'edublocks-python-chatbot', test: /edublocks|moneywise|chatbot|financial literacy/ },
    { id: 'opencv-vision-classifier', test: /opencv|image classif|mobilenet|feature extraction|canny/ },
    { id: 'gemini-speech-neural-hub', test: /gemini|hugging face|neural network|llm|speech symphony|prompt engineering/ },
    { id: 'voice-assistant-hub', test: /voice|assistant|speech|text to speech|speech to text|sos app|mit app inventor|nlp|speaker|smart home hub|quiz bot/ },
    { id: 'ai-vision-station', test: /vision|camera|object|face|detect|classif|image|opencv|yolo|teachable|sign language|mask|burglar alarm|attendance|crowd management/ },
    { id: 'line-follower-bot', test: /line follow|line-follow|track follow|ir follow|maze|black line/ },
    { id: 'navigation-rover', test: /rover|navigat|obstacle|ultrasonic|mars|autonomous car|bot|robot car|path|lidar|explorer|fire fighting|edge detection|cleaning robot|wired rc|keyboard controlled|chassis/ },
  ];

  for (const r of rules) {
    if (r.test.test(q)) {
      return PROJECTS.find((p) => p.id === r.id) || PROJECTS[0];
    }
  }
  return PROJECTS[0];
}

function titleCasePrompt(text) {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned) return 'Autonomous Navigation Rover';
  return cleaned
    .split(' ')
    .map((w) => (w.length <= 3 && /^(ai|ml|iot|ir|led|pid|dof|aqi|uav)$/i.test(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(' ');
}

export function adaptProjectForGrade(baseProject, grade, options = {}) {
  const g = Math.max(1, Math.min(12, Number(grade) || 10));
  const tier = getGradeTier(g);
  const customTitle = options.customTitle?.trim();
  const research = options.research || null;

  const extraComponents = [];
  if (research?.detectedKeywords?.length) {
    const existingText = baseProject.components.map((c) => c.name.toLowerCase()).join(' ');
    for (const kw of research.detectedKeywords) {
      if (kw.key === 'lidar' && !existingText.includes('lidar') && g >= 10) {
        extraComponents.push({
          partId: baseProject.components[0]?.partId || 'sensor',
          name: 'VL53L0X Laser ToF / LiDAR (Web Upgrade)',
          qty: 1,
          spec: 'Suggested from extracted web sources for precision ranging',
          voltage: '3.3–5V',
          costInr: 260,
        });
      }
      if (kw.key === 'imu' && !existingText.includes('mpu6050') && g >= 9) {
        extraComponents.push({
          partId: 'controller',
          name: 'MPU6050 6-Axis IMU Module (Upgrade)',
          qty: 1,
          spec: 'Heading stabilization & turn-angle feedback',
          voltage: '3.3–5V',
          costInr: 180,
        });
      }
    }
  }

  let controllerOverride = baseProject.components.find((c) => /controller|sbc/i.test(c.partId))?.name;
  let gradeNote = '';
  let costDelta = 0;

  if (tier.id === 'foundational') {
    gradeNote = baseProject.controllerLabel
      ? `Adapted for Grade ${g} (Level 1 Mechanics · Ages 7–10): Snap the color-coded beams, axles, gears, and pulleys together by hand first, then test load, balance, and effort before adding optional sensors.`
      : `Adapted for Grade ${g} (Foundational): Swap bare jumper breadboarding for a plug-and-play Sensor Shield or BBC micro:bit. Use the Visual Blocks tab to understand Sense → Think → Act before introducing C++ syntax.`;
    controllerOverride = 'Arduino Uno + Easy Sensor Shield / micro:bit';
  } else if (tier.id === 'middle') {
    gradeNote = `Adapted for Grade ${g} (Middle Stage / Playto Explorer): Build directly on Arduino Uno R3 with color-coded jumper wires. Focus on reading sensor values in Serial Monitor and tuning simple if/else thresholds.`;
  } else if (tier.id === 'secondary') {
    gradeNote = `Adapted for Grade ${g} (Secondary / CBSE AI 417): Use structured C++ functions, PWM speed control, and optional Python data logging to connect hardware metrics to real graphs and math equations.`;
  } else {
    gradeNote = `Adapted for Grade ${g} (Senior Secondary / CBSE AI 843 Capstone): Upgrade to ESP32 or companion Raspberry Pi for wireless telemetry, PID tuning, sensor fusion, or OpenCV edge inference. Document schematics & benchmarks.`;
    costDelta = baseProject.domain === 'ai' ? 0 : 350;
  }

  const components = [...baseProject.components, ...extraComponents].map((c, idx) => {
    if (idx === 1 && tier.id === 'foundational' && /arduino|esp32/i.test(c.name)) {
      return { ...c, name: controllerOverride, spec: 'Kid-safe labeled plug-in header shield' };
    }
    return c;
  });

  const totalInr = components.reduce((s, c) => s + (c.costInr || 0), 0) + costDelta;
  const totalUsd = Math.max(10, Math.round(totalInr / 78));

  const sources = research?.sources?.length
    ? [...research.sources, ...baseProject.defaultSources]
    : [...baseProject.defaultSources];

  const isCustomPrompt = Boolean(customTitle && customTitle.toLowerCase() !== baseProject.title.toLowerCase());
  const title = isCustomPrompt ? customTitle : baseProject.title;

  const headerComment = `// ${title} — Adapted for Grade ${g} (${tier.label})\n// Recommended Controller: ${tier.controller}\n`;
  const adaptedArduino = baseProject.code.arduino.startsWith('//')
    ? baseProject.code.arduino.replace(/^\/\/[^\n]*\n/, headerComment)
    : headerComment + baseProject.code.arduino;

  return {
    ...baseProject,
    activeGrade: g,
    gradeTier: tier,
    gradeNote,
    title,
    baseProjectId: baseProject.id,
    isCustomPrompt,
    components,
    costInr: totalInr,
    costUsd: totalUsd,
    sources,
    researchSummary: research?.summary || `Built-in engineering blueprint adapted for Grade ${g}. Submit any prompt to extract live references from Wikipedia, GitHub, DuckDuckGo & OpenAlex.`,
    researchLive: Boolean(research?.live),
    detectedKeywords: research?.detectedKeywords || [],
    code: {
      ...baseProject.code,
      arduino: adaptedArduino,
    },
  };
}

const CLIENT_KEYWORDS = [
  { key: 'ultrasonic', match: /ultrasonic|hc-sr04|sonar|distance sensor/i, label: 'HC-SR04 Ultrasonic Sensor' },
  { key: 'lidar', match: /lidar|tof|vl53l0x/i, label: 'LiDAR / ToF Sensor' },
  { key: 'ir', match: /\bir sensor\b|infrared|line follow/i, label: 'IR Sensor Array' },
  { key: 'servo', match: /servo|sg90|pan[- ]tilt/i, label: 'Servo Actuator' },
  { key: 'l298n', match: /l298n|l293d|h-bridge|motor driver/i, label: 'Motor Driver (L298N)' },
  { key: 'arduino', match: /arduino|atmega328|uno/i, label: 'Arduino Uno / Nano' },
  { key: 'esp32', match: /esp32|esp8266|nodemcu|bluetooth|hc-05/i, label: 'ESP32 / Wireless' },
  { key: 'imu', match: /imu|mpu6050|gyroscope|accelerometer/i, label: 'IMU / Gyroscope' },
  { key: 'camera', match: /camera|vision|opencv|yolo|object detection/i, label: 'Camera / Vision Module' },
  { key: 'solar', match: /solar|photovoltaic|ldr|tracker/i, label: 'Solar Panel + LDR' },
  { key: 'moisture', match: /moisture|soil|pump|relay|irrigation/i, label: 'Soil Moisture & Pump' },
  { key: 'barometer', match: /bmp280|baromet|altimet|apogee|parachute/i, label: 'BMP280 Altimeter & Recovery' },
  { key: 'airfoil', match: /airfoil|aileron|glider|rocket|cg.*cp|openrocket/i, label: 'Aerodynamics & Stability' },
];

async function fetchJsonSafe(url, timeoutMs = 4500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function stripTags(str, max = 190) {
  const clean = String(str || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trim()}…` : clean;
}

async function clientSideResearch(query, grade) {
  const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=3&format=json&origin=*`;
  const ghUrl = `https://api.github.com/search/repositories?q=${encodeURIComponent(query + ' arduino OR robotics OR stem')}&sort=stars&order=desc&per_page=3`;
  const alexUrl = `https://api.openalex.org/works?search=${encodeURIComponent(query + ' robotics education')}&per-page=2`;

  const [wiki, gh, alex] = await Promise.all([
    fetchJsonSafe(wikiUrl),
    fetchJsonSafe(ghUrl),
    fetchJsonSafe(alexUrl),
  ]);

  const sources = [];
  for (const item of wiki?.query?.search || []) {
    sources.push({
      source: 'Wikipedia',
      type: 'encyclopedia',
      title: item.title,
      snippet: stripTags(item.snippet),
      url: `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/\s+/g, '_'))}`,
      badge: 'Reference',
    });
  }
  for (const repo of gh?.items || []) {
    sources.push({
      source: 'GitHub',
      type: 'repository',
      title: repo.full_name,
      snippet: stripTags(repo.description || `Open-source ${repo.language || 'STEM'} project`),
      url: repo.html_url,
      badge: repo.stargazers_count ? `★ ${repo.stargazers_count.toLocaleString()}` : 'Repo',
    });
  }
  for (const w of alex?.results || []) {
    if (!w?.title) continue;
    sources.push({
      source: 'OpenAlex',
      type: 'academic',
      title: stripTags(w.title, 90),
      snippet: `Published ${w.publication_year || 'recent'} · Cited by ${w.cited_by_count || 0}`,
      url: w.doi || w.id,
      badge: w.publication_year ? String(w.publication_year) : 'Paper',
    });
  }

  if (!sources.length) return null;
  const corpus = `${query} ${sources.map((s) => `${s.title} ${s.snippet}`).join(' ')}`;
  const detectedKeywords = CLIENT_KEYWORDS.filter((k) => k.match.test(corpus)).map(({ key, label }) => ({ key, label }));
  return {
    live: true,
    sources,
    detectedKeywords,
    summary: `Extracted ${sources.length} live references across ${new Set(sources.map((s) => s.source)).size} public web sources for "${query}" (Grade ${grade}).`,
  };
}

export async function generateProjectFromPrompt(promptText, grade = 10, domainHint = 'auto') {
  const cleanPrompt = promptText.trim() || 'Autonomous Navigation Rover';
  const matched = matchBaseProject(cleanPrompt);

  let research = null;
  const isLocalHost =
    typeof window !== 'undefined' &&
    /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);

  if (isLocalHost) {
    try {
      const url = `/api/research?q=${encodeURIComponent(cleanPrompt)}&grade=${encodeURIComponent(grade)}`;
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        research = await res.json();
      }
    } catch {
      // fall through to client-side CORS research
    }
  }

  if (!research) {
    research = await clientSideResearch(cleanPrompt, grade);
  }

  const adapted = adaptProjectForGrade(matched, grade, {
    customTitle: cleanPrompt.toLowerCase() === matched.title.toLowerCase() ? matched.title : titleCasePrompt(cleanPrompt),
    research,
  });

  if (domainHint && domainHint !== 'auto') {
    adapted.domain = domainHint;
  }

  return adapted;
}
