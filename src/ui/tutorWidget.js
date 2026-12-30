import { recommendVideos, resolveStudentDoubt } from '../data/stemTutor.js';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatSimpleMd(text) {
  return esc(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function renderDotsVisual(visualType, elecMode = 'electrons', voltage = 5) {
  if (visualType === 'electrons') {
    const isConventional = elecMode === 'conventional';
    const dur = voltage >= 9 ? '1.8s' : '3.6s';
    const dotColor = isConventional ? '#f97316' : '#38bdf8';
    const dotStroke = isConventional ? '#c2410c' : '#0284c7';
    const pathD = isConventional
      ? 'M 65 44 L 305 44 L 305 118 L 65 118 Z' // + (left-top) -> LED -> - (left-bot)
      : 'M 65 118 L 305 118 L 305 44 L 65 44 Z'; // - (left-bot) -> LED -> + (left-top)

    const dots = [0, 0.16, 0.33, 0.5, 0.66, 0.83].map(
      (frac, i) => `
      <g>
        <circle r="6" fill="${dotColor}" stroke="${dotStroke}" stroke-width="1.5">
          <animateMotion dur="${dur}" begin="-${(frac * parseFloat(dur)).toFixed(2)}s" repeatCount="indefinite" path="${pathD}" />
        </circle>
        <text font-size="8" font-weight="900" fill="#0f172a" text-anchor="middle" dy="2.8">${isConventional ? '+' : '−'}
          <animateMotion dur="${dur}" begin="-${(frac * parseFloat(dur)).toFixed(2)}s" repeatCount="indefinite" path="${pathD}" />
        </text>
      </g>`
    );

    return `
      <div class="tutor-visual-box" data-elec-box>
        <svg viewBox="0 0 360 154" width="100%" height="154" class="mech-svg" aria-label="Animated electron movement diagram">
          <rect x="0" y="0" width="360" height="154" rx="10" class="mech-svg-bg" fill="#f8fafc"/>
          <!-- Wire loop -->
          <path d="M 65 44 L 305 44 L 305 118 L 65 118 Z" fill="none" stroke="#94a3b8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Battery -->
          <rect x="34" y="34" width="42" height="94" rx="8" fill="#1e293b"/>
          <rect x="42" y="42" width="26" height="22" rx="4" fill="#ef4444"/>
          <text x="55" y="57" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">+</text>
          <rect x="42" y="96" width="26" height="22" rx="4" fill="#0284c7"/>
          <text x="55" y="111" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">−</text>
          <text x="55" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#facc15">${voltage}V</text>
          <!-- Resistor -->
          <rect x="148" y="34" width="60" height="20" rx="5" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
          <text x="178" y="48" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">220Ω</text>
          <!-- LED Bulb -->
          <circle cx="305" cy="81" r="${voltage >= 9 ? 20 : 15}" fill="${voltage >= 9 ? 'rgba(250,204,21,0.45)' : 'rgba(250,204,21,0.22)'}"/>
          <circle cx="305" cy="81" r="11" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
          <text x="305" y="85" text-anchor="middle" font-size="9" font-weight="800" fill="#713f12">LED</text>
          <!-- Animated Dots -->
          ${dots.join('')}
          <text x="188" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="${dotStroke}">
            ${isConventional ? 'Conventional Current Arrow: + Positive → − Negative' : 'Real Electron Dots (e⁻): − Negative → + Positive'}
          </text>
        </svg>
        <div class="exp-mini-controls" style="margin-top:6px;">
          <button type="button" class="exp-chip ${!isConventional ? 'active' : ''}" data-elec-mode="electrons">🔵 Electron Dots (− → +)</button>
          <button type="button" class="exp-chip ${isConventional ? 'active' : ''}" data-elec-mode="conventional">🟠 Conventional (+ → −)</button>
          <button type="button" class="exp-chip ${voltage >= 9 ? 'active' : ''}" data-elec-volt="${voltage >= 9 ? 5 : 9}">⚡ ${voltage >= 9 ? '9V Fast' : '5V Normal'}</button>
        </div>
      </div>
    `;
  }

  if (visualType === 'sonar') {
    const outPath = 'M 78 74 L 278 74';
    const backPath = 'M 278 90 L 78 90';
    return `
      <div class="tutor-visual-box">
        <svg viewBox="0 0 360 144" width="100%" height="144" class="mech-svg" aria-label="Animated ultrasonic pulse dots">
          <rect x="0" y="0" width="360" height="144" rx="10" class="mech-svg-bg" fill="#f8fafc"/>
          <rect x="24" y="46" width="54" height="62" rx="8" fill="#1d5fd6"/>
          <circle cx="44" cy="68" r="10" fill="#e2e8f0"/><circle cx="62" cy="88" r="10" fill="#e2e8f0"/>
          <text x="51" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="#1d5fd6">HC-SR04</text>
          <rect x="282" y="34" width="32" height="84" rx="6" fill="#d94826"/>
          <text x="298" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#d94826">Wall</text>
          <line x1="78" y1="74" x2="278" y2="74" stroke="#bae6fd" stroke-width="2" stroke-dasharray="4 4"/>
          <line x1="278" y1="90" x2="78" y2="90" stroke="#a7f3d0" stroke-width="2" stroke-dasharray="4 4"/>
          ${[0, 0.35, 0.7]
            .map(
              (d) => `
            <circle r="5.5" fill="#0284c7"><animateMotion dur="1.8s" begin="-${d}s" repeatCount="indefinite" path="${outPath}"/></circle>
            <circle r="5.5" fill="#16a34a"><animateMotion dur="1.8s" begin="-${d + 0.9}s" repeatCount="indefinite" path="${backPath}"/></circle>
          `
            )
            .join('')}
          <text x="178" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0284c7">TRIG Sound Dots →→→</text>
          <text x="178" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16a34a">←←← ECHO Bounce (÷ 2)</text>
        </svg>
      </div>`;
  }

  if (visualType === 'pwm') {
    const p1 = 'M 36 82 L 154 82';
    const p2 = 'M 218 82 L 292 82';
    return `
      <div class="tutor-visual-box">
        <svg viewBox="0 0 360 144" width="100%" height="144" class="mech-svg" aria-label="Animated PWM pulse dots">
          <rect x="0" y="0" width="360" height="144" rx="10" class="mech-svg-bg" fill="#f8fafc"/>
          <!-- PWM Square Wave -->
          <path d="M 32 42 H 64 V 22 H 96 V 42 H 116 V 22 H 148 V 42" fill="none" stroke="#0f766e" stroke-width="3"/>
          <text x="90" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">PWM ON/OFF Pulses</text>
          <rect x="154" y="56" width="64" height="52" rx="8" fill="#d94826"/>
          <text x="186" y="86" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">L298N</text>
          <circle cx="312" cy="82" r="24" fill="#1f2937" stroke="#facc15" stroke-width="3"/>
          <text x="312" y="86" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">MOTOR</text>
          <line x1="36" y1="82" x2="154" y2="82" stroke="#cbd5e1" stroke-width="5"/>
          <line x1="218" y1="82" x2="288" y2="82" stroke="#cbd5e1" stroke-width="5"/>
          ${[0, 0.45, 0.9]
            .map(
              (d) => `
            <circle r="5" fill="#0f766e"><animateMotion dur="1.4s" begin="-${d}s" repeatCount="indefinite" path="${p1}"/></circle>
            <circle r="6" fill="#f59e0b"><animateMotion dur="1.1s" begin="-${d}s" repeatCount="indefinite" path="${p2}"/></circle>
          `
            )
            .join('')}
          <text x="186" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">More ON pulses = Faster Wheel Spin!</text>
        </svg>
      </div>`;
  }

  if (visualType === 'rocket') {
    const exhaust = 'M 180 86 L 180 136';
    return `
      <div class="tutor-visual-box">
        <svg viewBox="0 0 360 148" width="100%" height="148" class="mech-svg" aria-label="Animated rocket thrust and CG CP dots">
          <rect x="0" y="0" width="360" height="148" rx="10" class="mech-svg-bg" fill="#f8fafc"/>
          <!-- Vertical Rocket -->
          <polygon points="180,14 162,38 198,38" fill="#d94826"/>
          <rect x="162" y="38" width="36" height="48" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
          <polygon points="162,68 144,92 162,86" fill="#1e293b"/>
          <polygon points="198,68 216,92 198,86" fill="#1e293b"/>
          <!-- CG & CP -->
          <circle cx="180" cy="52" r="7" fill="#facc15" stroke="#b45309" stroke-width="2"/>
          <text x="210" y="55" font-size="10.5" font-weight="800" fill="#b45309">← CG (Front)</text>
          <polygon points="180,72 187,79 180,86 173,79" fill="#06b6d4" stroke="#0e7490" stroke-width="1.5"/>
          <text x="210" y="83" font-size="10.5" font-weight="800" fill="#0e7490">← CP (Tail)</text>
          <!-- Animated Reaction Dots Down -->
          ${[0, 0.25, 0.5, 0.75]
            .map(
              (d, i) => `
            <circle r="5" fill="${i % 2 === 0 ? '#0284c7' : '#f97316'}">
              <animateMotion dur="0.9s" begin="-${d}s" repeatCount="indefinite" path="${exhaust}"/>
            </circle>`
            )
            .join('')}
          <text x="72" y="42" font-size="11" font-weight="800" fill="#16a34a">▲ Rocket UP</text>
          <text x="72" y="120" font-size="11" font-weight="800" fill="#0284c7">▼ Exhaust DOWN</text>
        </svg>
      </div>`;
  }

  if (visualType === 'airfoil') {
    const topAir = 'M 24 68 Q 175 24 336 74';
    const botAir = 'M 24 94 Q 175 102 336 96';
    return `
      <div class="tutor-visual-box">
        <svg viewBox="0 0 360 144" width="100%" height="144" class="mech-svg" aria-label="Animated airfoil flow dots">
          <rect x="0" y="0" width="360" height="144" rx="10" class="mech-svg-bg" fill="#f8fafc"/>
          <path d="${topAir}" fill="none" stroke="#bae6fd" stroke-width="2"/>
          <path d="${botAir}" fill="none" stroke="#cbd5e1" stroke-width="2"/>
          <path d="M 102 82 C 132 52, 200 54, 266 78 C 208 88, 134 90, 102 82 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2.5"/>
          ${[0, 0.35, 0.7]
            .map(
              (d) => `
            <circle r="5" fill="#0284c7"><animateMotion dur="1.3s" begin="-${d}s" repeatCount="indefinite" path="${topAir}"/></circle>
            <circle r="4.5" fill="#64748b"><animateMotion dur="1.9s" begin="-${d}s" repeatCount="indefinite" path="${botAir}"/></circle>`
            )
            .join('')}
          <text x="180" y="24" text-anchor="middle" font-size="10.5" font-weight="800" fill="#16a34a">▲ Faster Top Dots = Lower Pressure = LIFT!</text>
        </svg>
      </div>`;
  }

  if (visualType === 'neural') {
    const pA = 'M 64 46 L 180 42 L 296 74';
    const pB = 'M 64 98 L 180 104 L 296 74';
    return `
      <div class="tutor-visual-box">
        <svg viewBox="0 0 360 144" width="100%" height="144" class="mech-svg" aria-label="Animated neural network signal dots">
          <rect x="0" y="0" width="360" height="144" rx="10" class="mech-svg-bg" fill="#f8fafc"/>
          <path d="${pA}" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
          <path d="${pB}" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
          <line x1="64" y1="46" x2="180" y2="104" stroke="#e2e8f0" stroke-width="2"/>
          <line x1="64" y1="98" x2="180" y2="42" stroke="#e2e8f0" stroke-width="2"/>
          <circle cx="64" cy="46" r="14" fill="#38bdf8"/><circle cx="64" cy="98" r="14" fill="#38bdf8"/>
          <circle cx="180" cy="42" r="15" fill="#d94826"/><circle cx="180" cy="104" r="15" fill="#d94826"/>
          <circle cx="296" cy="74" r="18" fill="#16a34a"/>
          ${[0, 0.5, 1.0]
            .map(
              (d) => `
            <circle r="5.5" fill="#facc15"><animateMotion dur="1.7s" begin="-${d}s" repeatCount="indefinite" path="${pA}"/></circle>
            <circle r="5.5" fill="#38bdf8"><animateMotion dur="1.7s" begin="-${d + 0.3}s" repeatCount="indefinite" path="${pB}"/></circle>`
            )
            .join('')}
          <text x="64" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#0284c7">Inputs</text>
          <text x="180" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#d94826">Weights</text>
          <text x="296" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#16a34a">Answer</text>
        </svg>
      </div>`;
  }

  if (visualType === 'i2c') {
    const sdaOut = 'M 106 58 L 236 58';
    const sdaIn = 'M 236 66 L 106 66';
    const sclPulse = 'M 106 102 L 236 102';
    return `
      <div class="tutor-visual-box">
        <svg viewBox="0 0 360 152" width="100%" height="152" class="mech-svg" aria-label="Animated I2C SDA and SCL bus dots">
          <rect x="0" y="0" width="360" height="152" rx="10" class="mech-svg-bg" fill="#f8fafc"/>
          <!-- Controller Master -->
          <rect x="18" y="34" width="88" height="88" rx="8" fill="#1e293b"/>
          <text x="62" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Controller</text>
          <text x="62" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#38bdf8">Master (A4/A5)</text>
          <!-- Bus Wires -->
          <line x1="106" y1="62" x2="236" y2="62" stroke="#bae6fd" stroke-width="5" stroke-linecap="round"/>
          <line x1="106" y1="102" x2="236" y2="102" stroke="#fde68a" stroke-width="5" stroke-linecap="round"/>
          <text x="171" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="#0284c7">SDA (Address + Data Bits)</text>
          <text x="171" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">SCL (Shared Clock Ticks)</text>
          <!-- Slaves on same 2 wires -->
          <rect x="236" y="28" width="108" height="42" rx="7" fill="#0f766e"/>
          <text x="290" y="47" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">OLED Screen</text>
          <text x="290" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="#a7f3d0">Addr 0x3C</text>
          <rect x="236" y="84" width="108" height="42" rx="7" fill="#1d5fd6"/>
          <text x="290" y="103" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">BMP280 Sensor</text>
          <text x="290" y="117" text-anchor="middle" font-size="9.5" font-weight="700" fill="#bfdbfe">Addr 0x76</text>
          <!-- Animated Bus Dots -->
          ${[0, 0.55, 1.1]
            .map(
              (d) => `
            <circle r="5" fill="#0284c7"><animateMotion dur="1.65s" begin="-${d}s" repeatCount="indefinite" path="${sdaOut}"/></circle>
            <circle r="4.5" fill="#16a34a"><animateMotion dur="1.65s" begin="-${d + 0.8}s" repeatCount="indefinite" path="${sdaIn}"/></circle>
            <circle r="4.5" fill="#f59e0b"><animateMotion dur="0.9s" begin="-${d}s" repeatCount="indefinite" path="${sclPulse}"/></circle>`
            )
            .join('')}
          <text x="180" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">2 Shared Wires Talk to 100+ Devices by Address!</text>
        </svg>
      </div>`;
  }

  if (visualType === 'plant') {
    const drySignal = 'M 94 74 L 166 74';
    const relaySignal = 'M 228 74 L 274 74';
    const waterArc = 'M 294 98 Q 200 132 72 96';
    return `
      <div class="tutor-visual-box">
        <svg viewBox="0 0 360 152" width="100%" height="152" class="mech-svg" aria-label="Animated smart plant monitoring dots">
          <rect x="0" y="0" width="360" height="152" rx="10" class="mech-svg-bg" fill="#f8fafc"/>
          <!-- Potted Plant + Sensor -->
          <rect x="22" y="54" width="72" height="46" rx="8" fill="#92400e"/>
          <path d="M 58 54 Q 44 26 30 34 Q 44 48 58 54 Z" fill="#16a34a"/>
          <path d="M 58 54 Q 72 22 86 32 Q 72 48 58 54 Z" fill="#22c55e"/>
          <text x="58" y="81" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fde68a">Moisture Probe</text>
          <!-- Controller -->
          <rect x="166" y="48" width="62" height="52" rx="8" fill="#1e293b"/>
          <text x="197" y="72" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">MCU</text>
          <text x="197" y="86" text-anchor="middle" font-size="9" font-weight="700" fill="#38bdf8">Read A0</text>
          <!-- Relay + Pump -->
          <rect x="274" y="48" width="66" height="52" rx="8" fill="#0284c7"/>
          <text x="307" y="72" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">Relay</text>
          <text x="307" y="86" text-anchor="middle" font-size="9" font-weight="700" fill="#e0f2fe">+ Pump</text>
          <line x1="94" y1="74" x2="166" y2="74" stroke="#cbd5e1" stroke-width="4"/>
          <line x1="228" y1="74" x2="274" y2="74" stroke="#cbd5e1" stroke-width="4"/>
          <path d="${waterArc}" fill="none" stroke="#bae6fd" stroke-width="3" stroke-dasharray="4 4"/>
          ${[0, 0.55, 1.1]
            .map(
              (d) => `
            <circle r="5" fill="#f59e0b"><animateMotion dur="1.5s" begin="-${d}s" repeatCount="indefinite" path="${drySignal}"/></circle>
            <circle r="5" fill="#16a34a"><animateMotion dur="1.2s" begin="-${d}s" repeatCount="indefinite" path="${relaySignal}"/></circle>
            <circle r="5" fill="#0ea5e9"><animateMotion dur="1.8s" begin="-${d}s" repeatCount="indefinite" path="${waterArc}"/></circle>`
            )
            .join('')}
          <text x="180" y="24" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">Dry Reading Dots → Controller → Water Pump Loop!</text>
        </svg>
      </div>`;
  }

  if (visualType === 'lever' || visualType === 'mechanics') {
    return `
      <div class="tutor-visual-box">
        <svg viewBox="0 0 360 144" width="100%" height="144" class="mech-svg" aria-label="Animated lever force dots">
          <rect x="0" y="0" width="360" height="144" rx="10" class="mech-svg-bg" fill="#f8fafc"/>
          <polygon points="155,118 175,84 195,118" fill="#1d5fd6"/>
          <line x1="60" y1="84" x2="310" y2="84" stroke="#d94826" stroke-width="8" stroke-linecap="round"/>
          <rect x="112" y="54" width="30" height="26" rx="4" fill="#0f766e"/>
          <text x="127" y="71" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">2 kg</text>
          <circle cx="292" cy="64" r="10" fill="#f59e0b"/>
          <text x="292" y="46" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">Small Effort Dots</text>
          <circle r="5.5" fill="#16a34a"><animateMotion dur="1.6s" repeatCount="indefinite" path="M 292 48 L 292 84"/></circle>
          <circle r="5.5" fill="#0f766e"><animateMotion dur="1.6s" repeatCount="indefinite" path="M 127 78 L 127 42"/></circle>
          <text x="180" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d5fd6">Far from Fulcrum = Less Force Needed!</text>
        </svg>
      </div>`;
  }

  // Generic Input -> Controller -> Output signal dots ('flow')
  const flowLeft = 'M 94 74 L 148 74';
  const flowRight = 'M 212 74 L 266 74';
  return `
    <div class="tutor-visual-box">
      <svg viewBox="0 0 360 140" width="100%" height="140" class="mech-svg" aria-label="Animated system signal flow dots">
        <rect x="0" y="0" width="360" height="140" rx="10" class="mech-svg-bg" fill="#f8fafc"/>
        <rect x="20" y="46" width="74" height="56" rx="8" fill="#0284c7"/>
        <text x="57" y="78" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">INPUT</text>
        <rect x="148" y="42" width="64" height="64" rx="10" fill="#1e293b"/>
        <text x="180" y="78" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">LOGIC</text>
        <rect x="266" y="46" width="74" height="56" rx="8" fill="#16a34a"/>
        <text x="303" y="78" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">ACTION</text>
        <line x1="94" y1="74" x2="148" y2="74" stroke="#cbd5e1" stroke-width="5"/>
        <line x1="212" y1="74" x2="266" y2="74" stroke="#cbd5e1" stroke-width="5"/>
        ${[0, 0.55, 1.1]
          .map(
            (d) => `
          <circle r="5.5" fill="#38bdf8"><animateMotion dur="1.4s" begin="-${d}s" repeatCount="indefinite" path="${flowLeft}"/></circle>
          <circle r="5.5" fill="#facc15"><animateMotion dur="1.4s" begin="-${d + 0.45}s" repeatCount="indefinite" path="${flowRight}"/></circle>`
          )
          .join('')}
        <text x="180" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#1d5fd6">Sense Data Dots → Process Rules → Real-World Action!</text>
      </svg>
    </div>`;
}

let puterLoadPromise = null;
function ensurePuterLoaded() {
  if (window.puter?.ai?.chat) return Promise.resolve(true);
  if (puterLoadPromise) return puterLoadPromise;
  puterLoadPromise = new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = 'https://js.puter.com/v2/';
    s.async = true;
    s.onload = () => resolve(Boolean(window.puter?.ai?.chat));
    s.onerror = () => resolve(false);
    document.head.appendChild(s);
  });
  return puterLoadPromise;
}

export function mountStemTutorWidget({ getActiveProject, getGrade }) {
  if (document.getElementById('stem-tutor-root')) return;

  const root = document.createElement('div');
  root.id = 'stem-tutor-root';
  document.body.appendChild(root);

  const ui = {
    open: false,
    tab: 'doubt', // doubt | videos
    useLiveAi: false,
    loadingAi: false,
    loadingText: 'Searching STEM knowledge & preparing dot visual…',
    elecMode: 'electrons',
    elecVolt: 5,
    videoQuery: '',
    playingVideoId: 'nUas-A0THDo',
    messages: [
      {
        role: 'bot',
        title: 'Hi! I am your StemCraft Tutor 👋',
        answer:
          'Ask any specific topic (like **I2C communication**, **plant monitoring system**, or **how electrons move**) or ask about the **open 3D project** — I will explain it clearly with **moving dot visuals** and find relevant **YouTube videos**!',
        analogy: 'Specific questions fetch live STEM facts; "help me with this project" zooms in on your active 3D build.',
        socraticCheck: 'What topic or project doubt can we solve right now?',
        visualType: 'electrons',
        videoQuery: 'navigation rover ultrasonic arduino',
      },
    ],
  };

  function getProjectVideoSeed() {
    const proj = getActiveProject?.();
    return ui.videoQuery || proj?.title || 'navigation robot arduino';
  }

  function renderVideosPanel() {
    const query = getProjectVideoSeed();
    const proj = getActiveProject?.();
    const matches = recommendVideos(query, proj);
    const activeVid = matches.find((v) => v.id === ui.playingVideoId) || matches[0];
    if (activeVid) ui.playingVideoId = activeVid.id;

    return `
      <div class="tutor-videos-pane">
        <form id="tutor-video-search-form" class="tutor-search-row">
          <input id="tutor-video-query" type="search" value="${esc(ui.videoQuery)}" placeholder="Search topic e.g. 'plant monitoring system', 'I2C', 'rover'…" aria-label="Search recommended STEM videos" />
          <button type="submit" class="btn btn-sm btn-primary">Search</button>
        </form>

        <div class="tutor-quick-chips">
          ${['Plant monitoring system', 'I2C communication', 'Navigation robot', 'How electrons move', 'Water rocket']
            .map((t) => `<button type="button" class="exp-chip" data-vid-chip="${esc(t)}">${esc(t)}</button>`)
            .join('')}
        </div>

        ${
          activeVid
            ? `<div class="tutor-player-card">
                 <div class="tutor-iframe-wrap">
                   <iframe
                     src="https://www.youtube-nocookie.com/embed/${esc(activeVid.id)}?rel=0"
                     title="${esc(activeVid.title)}"
                     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                     allowfullscreen
                   ></iframe>
                 </div>
                 <div class="tutor-player-meta">
                   <strong>${esc(activeVid.title)}</strong>
                   <span>${esc(activeVid.channel)} · ${esc(activeVid.badge)}</span>
                 </div>
               </div>`
            : `<div class="tutor-vid-empty">
                 <strong>No curated video matched "${esc(ui.videoQuery || query)}".</strong>
                 <p>Try searching a broader topic like <strong>Plant monitoring system</strong>, <strong>I2C communication</strong>, <strong>Navigation rover</strong>, or open live results:</p>
                 <a class="btn btn-sm btn-primary" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query=${encodeURIComponent(ui.videoQuery || query)}">Search on YouTube ↗</a>
               </div>`
        }

        ${
          matches.length
            ? `<div class="tutor-vid-list">
                ${matches
                  .map(
                    (v, idx) => `
                  <button type="button" class="tutor-vid-item ${v.id === activeVid?.id ? 'active' : ''}" data-play-vid="${esc(v.id)}">
                    <span class="tutor-vid-rank">${idx + 1}</span>
                    <div class="tutor-vid-info">
                      <div class="tutor-vid-title">${esc(v.title)}</div>
                      <div class="tutor-vid-sub">${esc(v.channel)} · <span class="tutor-vid-badge">${esc(v.badge)}</span></div>
                      <div class="tutor-vid-why">${esc(v.why)}</div>
                    </div>
                    <span class="tutor-vid-play">${v.id === activeVid?.id ? 'Playing ▶' : 'Watch ▶'}</span>
                  </button>`
                  )
                  .join('')}
              </div>`
            : ''
        }
      </div>
    `;
  }

  function renderDoubtPanel() {
    return `
      <div class="tutor-chat-pane">
        <div class="tutor-mode-bar">
          <span class="age-pill">Grade ${getGrade?.() || 8} Mode</span>
          <div class="exp-toggles">
            <button type="button" class="exp-tab ${!ui.useLiveAi ? 'active' : ''}" data-tutor-engine="instant">⚡ Smart Tutor (Free)</button>
            <button type="button" class="exp-tab ${ui.useLiveAi ? 'active' : ''}" data-tutor-engine="puter">✨ Live AI (Free)</button>
          </div>
        </div>

        <div class="tutor-quick-chips">
          ${[
            '🔌 What is I2C communication?',
            '🌱 Plant monitoring system',
            '⚡ How do electrons move?',
            '📡 Ultrasonic distance',
            '🛠️ Help me with this project',
          ]
            .map((q) => `<button type="button" class="exp-chip" data-ask-chip="${esc(q)}">${esc(q)}</button>`)
            .join('')}
        </div>

        <div class="tutor-thread" id="tutor-thread">
          ${ui.messages
            .map((m) => {
              if (m.role === 'user') {
                return `<div class="tutor-msg user">${esc(m.text)}</div>`;
              }
              return `
                <div class="tutor-msg bot">
                  <div class="tutor-bot-title">${esc(m.title)}</div>
                  <div class="tutor-bot-text">${formatSimpleMd(m.answer)}</div>
                  ${m.analogy ? `<div class="tutor-analogy">💡 <strong>Analogy:</strong> ${formatSimpleMd(m.analogy)}</div>` : ''}
                  ${renderDotsVisual(m.visualType, ui.elecMode, ui.elecVolt)}
                  ${
                    m.webRef
                      ? `<a class="tutor-web-ref" href="${esc(m.webRef.url)}" target="_blank" rel="noopener noreferrer">
                           <span>📖 <strong>${esc(m.webRef.source)}:</strong> ${esc(m.webRef.title)}</span>
                           <span>Open ↗</span>
                         </a>`
                      : ''
                  }
                  ${m.socraticCheck ? `<div class="tutor-check">🤔 <strong>Think Check:</strong> ${formatSimpleMd(m.socraticCheck)}</div>` : ''}
                  <button type="button" class="btn btn-sm tutor-jump-vids" data-jump-vidq="${esc(m.videoQuery)}">🎬 Watch Related Videos →</button>
                </div>`;
            })
            .join('')}
          ${ui.loadingAi ? `<div class="tutor-msg bot tutor-loading">${esc(ui.loadingText)}</div>` : ''}
        </div>

        <form id="tutor-doubt-form" class="tutor-search-row">
          <input id="tutor-doubt-input" type="text" placeholder="Ask e.g. 'I2C communication', 'plant monitoring system', or 'help me'…" aria-label="Ask your STEM doubt" required />
          <button type="submit" class="btn btn-sm btn-primary" ${ui.loadingAi ? 'disabled' : ''}>Ask →</button>
        </form>
      </div>
    `;
  }

  async function submitDoubt(questionText) {
    const q = questionText.trim();
    if (!q || ui.loadingAi) return;
    const grade = getGrade?.() || 8;
    const proj = getActiveProject?.();

    ui.messages.push({ role: 'user', text: q });
    ui.loadingAi = true;
    ui.loadingText = ui.useLiveAi
      ? 'Searching live STEM knowledge & AI Tutor…'
      : 'Looking up STEM knowledge & preparing dot visual…';
    render();

    const instant = await resolveStudentDoubt(q, grade, proj);
    ui.videoQuery = instant.videoQuery || q;

    if (ui.useLiveAi) {
      const loaded = await ensurePuterLoaded();
      if (loaded && window.puter?.ai?.chat) {
        try {
          const sys = `You are a warm Khanmigo-style K-12 STEM Tutor for a Grade ${grade} student. Active 3D project on screen: "${proj?.title || 'STEM project'}". ONLY talk about the active 3D project if the student explicitly asks about "this project" or asks vaguely; otherwise answer the exact topic asked (${q}). Reply in max 3 clear short sentences + 1 Socratic check question.`;
          const res = await window.puter.ai.chat(`${sys}\n\nStudent question: ${q}`);
          const text = typeof res === 'string' ? res : res?.message?.content || res?.text || instant.answer;
          ui.messages.push({
            role: 'bot',
            title: `Live AI Tutor · Grade ${grade}`,
            answer: text,
            analogy: instant.analogy,
            socraticCheck: 'Look at the animated dots above — what changes if a signal stops?',
            visualType: instant.visualType,
            videoQuery: instant.videoQuery || q,
            webRef: instant.webRef,
          });
          ui.loadingAi = false;
          render();
          return;
        } catch {
          // fall back gracefully to instant + web STEM tutor
        }
      }
    }

    ui.loadingAi = false;
    ui.messages.push({ role: 'bot', ...instant });
    render();
  }

  function render() {
    root.innerHTML = `
      <button type="button" class="tutor-fab" id="tutor-fab-btn" aria-label="Open Doubt Solver & Video Search">
        💬 Doubt Solver &amp; Videos
      </button>

      ${
        ui.open
          ? `<div class="tutor-drawer" role="dialog" aria-label="StemCraft Doubt Solver and Video Search">
               <div class="tutor-drawer-head">
                 <div>
                   <strong>🤖 StemCraft Tutor</strong>
                   <span class="tutor-drawer-sub">Dot Visuals · Smart Doubt Help · Video Search</span>
                 </div>
                 <button type="button" class="btn btn-sm" id="tutor-close-btn">✕ Close</button>
               </div>
               <div class="tutor-tabs-bar">
                 <button type="button" class="bp-tab ${ui.tab === 'doubt' ? 'active' : ''}" data-tutor-tab="doubt">🧠 Doubt Solver</button>
                 <button type="button" class="bp-tab ${ui.tab === 'videos' ? 'active' : ''}" data-tutor-tab="videos">🎬 Watch Videos</button>
               </div>
               <div class="tutor-drawer-body">
                 ${ui.tab === 'doubt' ? renderDoubtPanel() : renderVideosPanel()}
               </div>
             </div>`
          : ''
      }
    `;

    document.getElementById('tutor-fab-btn')?.addEventListener('click', () => {
      ui.open = !ui.open;
      if (ui.open && !ui.videoQuery) {
        ui.videoQuery = getActiveProject?.()?.title || '';
      }
      render();
    });

    document.getElementById('tutor-close-btn')?.addEventListener('click', () => {
      ui.open = false;
      render();
    });

    root.querySelectorAll('[data-tutor-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.tab = b.dataset.tutorTab;
        render();
      });
    });

    root.querySelectorAll('[data-tutor-engine]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.useLiveAi = b.dataset.tutorEngine === 'puter';
        render();
      });
    });

    root.querySelectorAll('[data-ask-chip]').forEach((b) => {
      b.addEventListener('click', () => submitDoubt(b.dataset.askChip.replace(/^[^\w]+\s*/, '')));
    });

    document.getElementById('tutor-doubt-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('tutor-doubt-input');
      if (inp?.value) submitDoubt(inp.value);
    });

    root.querySelectorAll('[data-elec-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.elecMode = b.dataset.elecMode;
        render();
      });
    });

    root.querySelectorAll('[data-elec-volt]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.elecVolt = Number(b.dataset.elecVolt);
        render();
      });
    });

    root.querySelectorAll('[data-jump-vidq]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.videoQuery = b.dataset.jumpVidq || getProjectVideoSeed();
        const top = recommendVideos(ui.videoQuery, getActiveProject?.());
        ui.playingVideoId = top[0]?.id || '';
        ui.tab = 'videos';
        render();
      });
    });

    document.getElementById('tutor-video-search-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('tutor-video-query')?.value || '';
      ui.videoQuery = val.trim();
      const top = recommendVideos(ui.videoQuery, getActiveProject?.());
      ui.playingVideoId = top[0]?.id || '';
      render();
    });

    root.querySelectorAll('[data-vid-chip]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.videoQuery = b.dataset.vidChip;
        const top = recommendVideos(ui.videoQuery, getActiveProject?.());
        ui.playingVideoId = top[0]?.id || '';
        render();
      });
    });

    root.querySelectorAll('[data-play-vid]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.playingVideoId = b.dataset.playVid;
        render();
      });
    });

    const thread = document.getElementById('tutor-thread');
    if (thread) thread.scrollTop = thread.scrollHeight;
  }

  render();

  return {
    openTab(tabName = 'doubt', searchSeed = '') {
      ui.open = true;
      ui.tab = tabName;
      if (searchSeed) {
        ui.videoQuery = searchSeed;
        const top = recommendVideos(searchSeed, getActiveProject?.());
        ui.playingVideoId = top[0]?.id || '';
      }
      render();
    },
  };
}
