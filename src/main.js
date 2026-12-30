import './styles.css';
import { PROJECTS, PROMPT_SUGGESTIONS, AGE_GROUPS, SKILL_LEVELS } from './data/projects.js';
import { CURRICULUM_MODULES, REFERENCE_CURRICULA, RANCHO_AGE_TRACKS } from './data/curricula.js';
import { AI_AGE_TRACKS } from './data/aiModules.js';
import { AERO_AGE_TRACKS } from './data/aeroModules.js';
import { ROBOTICS_EXPLORER_SYLLABUS, SYLLABUS_GROUPS } from './data/roboticsSyllabus.js';
import { adaptProjectForGrade, generateProjectFromPrompt } from './data/generator.js';
import { Stem3DViewer } from './three/viewer.js';
import { highlightCode } from './ui/highlight.js';
import {
  renderHowItWorksFlow,
  getPartVisual,
  renderWiringInfographic,
  renderVisualStepTimeline,
  renderUnitJourneyCards,
  renderLevel1MechanicsModule,
  renderAILabModule,
  renderAISyllabusPanel,
  renderAeroLabModule,
  renderAeroSyllabusPanel,
} from './ui/infographics.js';
import { mountStemTutorWidget } from './ui/tutorWidget.js';

const STORAGE_KEY = 'stemcraft_custom_projects_v1';
const SYLLABUS_DONE_KEY = 'stemcraft_robotics_syllabus_done_v1';
const THEME_KEY = 'stemcraft_theme_v1';

function loadTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || 'light';
  } catch {
    return 'light';
  }
}

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  try {
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  } catch {
    // ignore
  }
}

function loadDoneClasses() {
  try {
    const raw = localStorage.getItem(SYLLABUS_DONE_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveDoneClasses(set) {
  try {
    localStorage.setItem(SYLLABUS_DONE_KEY, JSON.stringify([...set]));
  } catch {
    // ignore storage errors
  }
}

function loadCustomProjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCustomProjects(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
}

const initialTheme = loadTheme();
applyTheme(initialTheme);

const state = {
  view: 'studio', // studio | robotics | ai | stem | curriculum
  theme: initialTheme,
  grade: 10,
  prompt: 'Autonomous Navigation Rover',
  domainHint: 'auto',
  activeTab: 'overview', // overview | components | connections | code | steps | sources
  codeLang: 'arduino', // arduino | python | blocks
  loading: false,
  apiOnline: false,
  selectedPart: null,
  doneSteps: new Set(),
  doneClasses: loadDoneClasses(),
  syllabusGroup: 'All',
  syllabusSearch: '',
  customProjects: loadCustomProjects(),
  activeProject: adaptProjectForGrade(PROJECTS[0], 10),
  filterDomain: 'all',
  filterAge: 'all',
  filterLevel: 'all',
  showAllCatalog: false,
  modalOpen: false,
  viewerMounted: false,
  simulating: true,
  showWires: true,
  showLabels: false,
  darkStudio: initialTheme === 'dark',
  explode: 0,
};

let viewer = null;
let tutorCtrl = null;

function allProjects() {
  return [...PROJECTS, ...state.customProjects];
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function domainLabel(domain) {
  if (domain === 'ai') return 'AI / ML';
  if (domain === 'aero') return 'Aero & Rocketry';
  if (domain === 'stem') return 'STEM';
  return 'Robotics';
}

function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

async function checkApiHealth() {
  const isLocal = /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);
  if (isLocal) {
    try {
      const res = await fetch('/api/health');
      state.apiOnline = res.ok;
    } catch {
      state.apiOnline = false;
    }
  } else {
    state.apiOnline = navigator.onLine;
  }
  const chip = document.getElementById('api-status-chip');
  if (chip) {
    chip.className = `status-chip ${state.apiOnline ? '' : 'offline'}`;
    chip.innerHTML = `<span class="pulse"></span>${state.apiOnline ? 'Live Web Research' : 'Built-in KB Mode'}`;
  }
}

function renderShell() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <header class="topbar">
      <div class="topbar-inner">
        <button class="brand" id="btn-home" type="button" aria-label="StemCraft Lab Home">
          <span class="brand-mark">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2L3 7l9 5 9-5-9-5z"/>
              <path d="M3 17l9 5 9-5"/>
              <path d="M3 12l9 5 9-5"/>
            </svg>
          </span>
          <span class="brand-text">
            <span class="brand-name">StemCraft Lab</span>
            <span class="brand-sub">K-12 STEM Studio</span>
          </span>
        </button>

        <nav class="nav-tabs" aria-label="Primary sections">
          <button class="nav-tab active" data-view="studio" type="button">3D Studio</button>
          <button class="nav-tab" data-view="robotics" type="button"><span class="domain-dot robotics"></span>Robotics</button>
          <button class="nav-tab" data-view="ai" type="button"><span class="domain-dot ai"></span>AI / ML</button>
          <button class="nav-tab" data-view="aero" type="button"><span class="domain-dot aero"></span>Aero</button>
          <button class="nav-tab" data-view="stem" type="button"><span class="domain-dot stem"></span>STEM</button>
          <button class="nav-tab" data-view="curriculum" type="button">Curriculum</button>
        </nav>

        <div class="topbar-actions">
          <button class="btn btn-sm theme-toggle-btn" id="btn-theme-toggle" type="button" aria-label="Toggle dark mode">
            ${state.theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </div>
    </header>

    <main class="container">
      <!-- Persistent Studio View (keeps WebGL canvas alive!) -->
      <section id="view-studio">
        <div class="hero-visual-banner">
          <div class="hero-visual-copy">
            <h1>Build Robots, AI, Rockets &amp; Science in 3D</h1>
            <p class="hero-clean-sub">Pick a project or ask for any build — explore interactive 3D models, step-by-step wiring, and instant STEM doubt solving.</p>
            <div class="hero-metrics">
              <div class="metric-card">
                <div class="metric-val" id="metric-projects">${allProjects().length}</div>
                <div class="metric-lbl">3D Projects</div>
              </div>
              <div class="metric-card">
                <div class="metric-val">78+</div>
                <div class="metric-lbl">Modules</div>
              </div>
              <div class="metric-card">
                <div class="metric-val">G1–G12</div>
                <div class="metric-lbl">All Grades</div>
              </div>
            </div>
          </div>
          <div class="hero-art-wrap">
            <img src="./images/hero_kids_lab.jpg" alt="Students building an Arduino robotics rover at a classroom workbench" />
          </div>
        </div>

        <form class="prompt-shell" id="prompt-form">
          <div class="prompt-row">
            <div class="prompt-input-wrap">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--ink-muted);flex-shrink:0;">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>
              </svg>
              <input
                id="prompt-input"
                type="text"
                placeholder="Describe any project e.g. 'navigation rover', 'plant monitoring system', 'water rocket'…"
                value="${esc(state.prompt)}"
                aria-label="Project prompt"
              />
            </div>

            <select id="prompt-grade" class="select-pill" aria-label="Student grade level">
              ${Array.from({ length: 12 }, (_, i) => {
                const g = i + 1;
                return `<option value="${g}" ${g === state.grade ? 'selected' : ''}>Grade ${g}</option>`;
              }).join('')}
            </select>

            <select id="prompt-domain" class="select-pill" aria-label="Project domain">
              <option value="auto">Auto Domain</option>
              <option value="robotics">Robotics</option>
              <option value="ai">AI / ML</option>
              <option value="aero">Aero &amp; Rocketry</option>
              <option value="stem">STEM</option>
            </select>

            <button class="btn btn-primary prompt-submit" id="btn-generate" type="submit">
              Build 3D
            </button>
          </div>

          <div class="prompt-suggestions">
            <span class="sugg-label">Try:</span>
            ${PROMPT_SUGGESTIONS.slice(0, 4).map((s) => `<button type="button" class="sugg-btn" data-prompt="${esc(s)}">${esc(s)}</button>`).join('')}
          </div>
        </form>

        <div id="loading-container"></div>

        <div class="workbench-header" id="wb-header"></div>

        <div class="workbench-grid">
          <div class="viewer-card">
            <div class="viewer-stage ${state.darkStudio ? 'dark-studio' : ''}" id="viewer-stage">
              <div class="label-layer" id="label-layer" style="display:none;"></div>

              <div class="viewer-overlay-top">
                <div class="viewer-hud-group">
                  <button class="hud-btn active" id="hud-sim" type="button">Pause Sim</button>
                  <button class="hud-btn active" id="hud-wires" type="button">Wires</button>
                  <button class="hud-btn" id="hud-labels" type="button">Labels</button>
                  <button class="hud-btn ${state.darkStudio ? 'active' : ''}" id="hud-theme" type="button">${state.darkStudio ? 'Light Studio' : 'Dark Studio'}</button>
                </div>
                <div class="viewer-hud-group">
                  <button class="hud-btn" id="hud-zoom-in" type="button" aria-label="Zoom in">Zoom +</button>
                  <button class="hud-btn" id="hud-zoom-out" type="button" aria-label="Zoom out">Zoom −</button>
                </div>
              </div>

              <div class="telemetry-strip">
                <div class="telemetry-box" id="telemetry-box">
                  <div class="tele-item"><span class="tele-label">Status</span><span class="tele-val">READY</span></div>
                </div>
                <span class="viewer-hint">Drag to orbit · Scroll to zoom · Click any part</span>
              </div>
            </div>

            <div class="viewer-bottom-bar">
              <div class="inspector-left" id="inspector-info">
                <span class="inspector-kicker">3D Part Inspector</span>
                <span class="inspector-name">Click any component on the model</span>
                <span class="inspector-desc">Inspect pins, role, and voltage or trace wires.</span>
              </div>
              <div class="viewer-bottom-controls">
                <div class="explode-control">
                  <label for="explode-slider">Explode</label>
                  <input id="explode-slider" type="range" min="0" max="100" value="0" />
                  <span id="explode-val" style="font-family:var(--font-mono);width:32px;text-align:right;">0%</span>
                </div>
                <div class="cam-group">
                  <button class="cam-btn" data-cam="iso" type="button">Iso</button>
                  <button class="cam-btn" data-cam="top" type="button">Top</button>
                  <button class="cam-btn" data-cam="wiring" type="button">Wiring</button>
                  <button class="cam-btn" data-cam="reset" type="button">Reset</button>
                  <span class="cam-lbl" id="archetype-badge">Rover</span>
                </div>
              </div>
            </div>
          </div>

          <aside class="blueprint-panel">
            <div class="bp-tabs" role="tablist">
              <button class="bp-tab active" data-tab="overview" type="button">Overview</button>
              <button class="bp-tab" data-tab="components" type="button">Components</button>
              <button class="bp-tab" data-tab="connections" type="button">Connections</button>
              <button class="bp-tab" data-tab="code" type="button">Code</button>
              <button class="bp-tab" data-tab="steps" type="button">Steps</button>
              <button class="bp-tab" data-tab="sources" type="button">Sources</button>
            </div>
            <div class="bp-body" id="bp-body"></div>
          </aside>
        </div>

        <!-- 4 Real-Photo Track World Cards -->
        <div class="section-head">
          <div>
            <h2>Explore Labs &amp; Projects</h2>
            <p style="font-size:13px;">Choose a subject lab or filter featured builds by age and skill.</p>
          </div>
          <div class="filter-bar">
            <button class="filter-pill active" data-filter="all" type="button">All</button>
            <button class="filter-pill" data-filter="robotics" type="button">Robotics</button>
            <button class="filter-pill" data-filter="ai" type="button">AI / ML</button>
            <button class="filter-pill" data-filter="aero" type="button">Aero</button>
            <button class="filter-pill" data-filter="stem" type="button">STEM</button>
            <button class="btn btn-primary btn-sm" id="btn-open-import" type="button">+ Add Project</button>
          </div>
        </div>
        <div class="track-showcase">
          <button type="button" class="track-world-card" data-jump-view="robotics">
            <img class="track-world-img" src="./images/track_robotics.jpg" alt="4WD Arduino robotics rover with ultrasonic sensor on classroom bench" />
            <div class="track-world-foot">
              <div>
                <div class="track-world-title">🤖 Robotics Lab</div>
                <div class="track-world-meta">Rovers · Arms · 50 Classes</div>
              </div>
              <span class="domain-tag robotics">Open →</span>
            </div>
          </button>
          <button type="button" class="track-world-card" data-jump-view="ai">
            <img class="track-world-img" src="./images/track_ai.jpg" alt="Students testing AI vision camera tracking colored blocks" />
            <div class="track-world-foot">
              <div>
                <div class="track-world-title">🧠 AI / ML Lab</div>
                <div class="track-world-meta">Vision · Gesture · Voice</div>
              </div>
              <span class="domain-tag ai">Open →</span>
            </div>
          </button>
          <button type="button" class="track-world-card" data-jump-view="aero">
            <img class="track-world-img" src="./images/track_aero.jpg" alt="Students preparing model rocket and foamboard RC airplane outdoors" />
            <div class="track-world-foot">
              <div>
                <div class="track-world-title">🚀 Aero &amp; Rocketry</div>
                <div class="track-world-meta">Gliders · Rockets · Avionics</div>
              </div>
              <span class="domain-tag aero">Open →</span>
            </div>
          </button>
          <button type="button" class="track-world-card" data-jump-view="stem">
            <img class="track-world-img" src="./images/track_stem.jpg" alt="Smart potted plant monitoring setup with soil moisture sensor, Arduino, and solar panel" />
            <div class="track-world-foot">
              <div>
                <div class="track-world-title">🌱 STEM Science</div>
                <div class="track-world-meta">Solar · Plants · Wind</div>
              </div>
              <span class="domain-tag stem">Open →</span>
            </div>
          </button>
        </div>
        <div id="studio-age-level-filters" style="margin-top:16px;"></div>
        <div class="project-grid" id="studio-catalog-grid" style="margin-top:12px;"></div>
        <div id="studio-catalog-more" class="catalog-more-row"></div>
      </section>

      <!-- Dedicated Section Views -->
      <section id="view-robotics" style="display:none;"></section>
      <section id="view-ai" style="display:none;"></section>
      <section id="view-aero" style="display:none;"></section>
      <section id="view-stem" style="display:none;"></section>
      <section id="view-curriculum" style="display:none;"></section>
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <span><strong>StemCraft Lab</strong> — Interactive K-12 Robotics, AI/ML, Aero &amp; STEM Workbench</span>
        <span>Curated with Flite Test, NASA STEM, OpenRocket, Rancho Labs, AI Genius/Expert &amp; CMU Robotics Academy.</span>
      </div>
    </footer>

    <div id="modal-root"></div>
  `;

  bindShellEvents();
  initViewer();
  renderWorkbenchHeader();
  renderBlueprintBody();
  renderAgeLevelFilterStrip('studio-age-level-filters', () => {
    renderCatalogGrid('studio-catalog-grid', state.filterDomain);
  });
  renderCatalogGrid('studio-catalog-grid', state.filterDomain);
}

function initViewer() {
  const stage = document.getElementById('viewer-stage');
  const labels = document.getElementById('label-layer');
  viewer = new Stem3DViewer(stage, labels, {
    onSelectPart: (part) => {
      state.selectedPart = part;
      renderInspector();
      if (state.activeTab === 'components') renderBlueprintBody();
    },
    onTelemetry: (items) => {
      const box = document.getElementById('telemetry-box');
      if (!box) return;
      box.innerHTML = items
        .map((it) => `<div class="tele-item"><span class="tele-label">${esc(it.label)}</span><span class="tele-val">${esc(it.value)}</span></div>`)
        .join('');
    },
  });
  viewer.loadArchetype(state.activeProject.archetype, state.activeProject.archetypeConfig || {});
  if (state.darkStudio) viewer.setDarkStudio(true);
  state.viewerMounted = true;
}

function renderInspector() {
  const el = document.getElementById('inspector-info');
  if (!el) return;
  if (!state.selectedPart) {
    el.innerHTML = `
      <span class="inspector-kicker">3D Part Inspector</span>
      <span class="inspector-name">Click any component on the model</span>
      <span class="inspector-desc">Inspect pins, role, and voltage or hover a row in Connections to trace its exact wire.</span>
    `;
    return;
  }
  el.innerHTML = `
    <span class="inspector-kicker">Selected Component</span>
    <span class="inspector-name">${esc(state.selectedPart.name)}</span>
    <span class="inspector-desc">${esc(state.selectedPart.desc)}</span>
  `;
}

function renderWorkbenchHeader() {
  const p = state.activeProject;
  const header = document.getElementById('wb-header');
  if (!header) return;
  header.innerHTML = `
    <div class="wb-title-block">
      <div class="wb-meta-row">
        <span class="domain-tag ${p.domain}">${domainLabel(p.domain)}</span>
        <span class="meta-pill">Grade ${p.activeGrade} (${esc(p.gradeTier.short)})</span>
        <span class="meta-pill">${esc(p.difficulty)}</span>
      </div>
      <h2 class="wb-title">${esc(p.title)}</h2>
    </div>
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
      <button class="btn btn-sm" id="btn-wb-videos" type="button">🎬 Watch Videos</button>
      <div class="wb-grade-switcher">
        <label for="wb-grade-select">Adapt Grade</label>
        <select id="wb-grade-select">
          ${Array.from({ length: 12 }, (_, i) => {
            const g = i + 1;
            return `<option value="${g}" ${g === p.activeGrade ? 'selected' : ''}>Grade ${g}</option>`;
          }).join('')}
        </select>
      </div>
    </div>
  `;
  const archBadge = document.getElementById('archetype-badge');
  if (archBadge) {
    archBadge.textContent = p.archetype.charAt(0).toUpperCase() + p.archetype.slice(1);
  }

  document.getElementById('btn-wb-videos')?.addEventListener('click', () => {
    tutorCtrl?.openTab('videos', p.title);
  });

  document.getElementById('wb-grade-select')?.addEventListener('change', (e) => {
    const newGrade = Number(e.target.value);
    state.grade = newGrade;
    const promptGrade = document.getElementById('prompt-grade');
    if (promptGrade) promptGrade.value = String(newGrade);
    const base = allProjects().find((x) => x.id === p.baseProjectId) || PROJECTS[0];
    state.activeProject = adaptProjectForGrade(base, newGrade, {
      customTitle: p.isCustomPrompt ? p.title : undefined,
      research: p.researchLive ? { live: true, sources: p.sources, summary: p.researchSummary, detectedKeywords: p.detectedKeywords } : null,
    });
    if (newGrade <= 5) state.codeLang = 'blocks';
    renderWorkbenchHeader();
    renderBlueprintBody();
    showToast(`Adapted blueprint for Grade ${newGrade} (${state.activeProject.gradeTier.label})`);
  });
}

function renderBlueprintBody() {
  const body = document.getElementById('bp-body');
  if (!body) return;
  const p = state.activeProject;

  document.querySelectorAll('.bp-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === state.activeTab);
  });

  if (state.activeTab === 'overview') {
    body.innerHTML = `
      ${renderHowItWorksFlow(p)}

      <div class="stat-row">
        <div class="stat-mini"><div class="k">🧠 System</div><div class="v">${p.controllerLabel ? esc(p.controllerLabel) : p.activeGrade <= 5 ? 'Uno/Shield' : p.domain === 'ai' ? 'ESP32 / RPi' : 'Arduino Uno'}</div></div>
        <div class="stat-mini"><div class="k">💰 Kit Cost</div><div class="v">₹${p.costInr}</div></div>
        <div class="stat-mini"><div class="k">⏱️ Time</div><div class="v">${esc(p.buildTime)}</div></div>
        <div class="stat-mini"><div class="k">🎓 Grades</div><div class="v">G${esc(p.gradeRange)}</div></div>
      </div>

      <h3 class="bp-section-title">✨ Superpowers (What It Can Do)</h3>
      <div class="ability-grid-visual">
        ${p.abilities
          .slice(0, 4)
          .map((a, idx) => {
            const ic = ['🎯', '⚡', '📡', '🚀'][idx % 4];
            const short = a.split('.')[0].split(',')[0];
            return `<div class="ability-chip-card"><span style="font-size:17px;">${ic}</span><span>${esc(short)}</span></div>`;
          })
          .join('')}
      </div>

      <div class="grade-note">
        <strong>Grade ${p.activeGrade} Tip:</strong> ${esc(p.gradeNote.split('.')[0])}.
      </div>
    `;

    body.querySelectorAll('.flow-node').forEach((node) => {
      node.addEventListener('click', () => {
        body.querySelectorAll('.flow-node').forEach((n) => n.classList.remove('selected'));
        node.classList.add('selected');
        const tipBox = document.getElementById('flow-tip-box');
        if (tipBox) {
          tipBox.innerHTML = `<strong>${node.querySelector('.flow-icon').textContent} ${node.querySelector('.flow-title').textContent}:</strong> ${esc(node.dataset.tip)}`;
        }
      });
    });
    return;
  }

  if (state.activeTab === 'components') {
    body.innerHTML = `
      <div class="flow-head" style="margin-bottom:8px;">
        <span>Tap any part card to glow it in 3D!</span>
        <span class="flow-loop-tag">${p.components.length} parts · ₹${p.costInr}</span>
      </div>
      <div class="bom-visual-grid">
        ${p.components
          .map((c) => {
            const vis = getPartVisual(c.partId, c.name);
            return `
              <button type="button" class="bom-vcard ${state.selectedPart?.partId === c.partId ? 'selected' : ''}" data-part="${esc(c.partId)}">
                <div class="bom-vtop">
                  <span class="bom-vicon" style="background:${vis.bg};">${vis.icon}</span>
                  <span class="bom-qty">${c.qty}×</span>
                </div>
                <div class="bom-vname">${esc(c.name.split('(')[0].trim())}</div>
                <div class="bom-vmeta">
                  <span>${esc(c.voltage)}</span>
                  <span>₹${c.costInr || 0}</span>
                </div>
              </button>`;
          })
          .join('')}
      </div>
      <div class="bom-total">
        <span>Total Kit Estimate</span>
        <span>₹${p.costInr.toLocaleString()} (~$${p.costUsd})</span>
      </div>
    `;
    body.querySelectorAll('.bom-vcard').forEach((el) => {
      el.addEventListener('click', () => {
        const pid = el.dataset.part;
        const found = viewer?.parts?.find((x) => x.partId === pid);
        if (found) {
          viewer.selectPart(pid);
          state.selectedPart = found;
          renderInspector();
          renderBlueprintBody();
        }
      });
    });
    return;
  }

  if (state.activeTab === 'connections') {
    body.innerHTML = `
      ${renderWiringInfographic(p)}
      <div class="safety-note" style="margin-top:0;margin-bottom:10px;">
        <strong>🛡️ Safety Rule:</strong> ${esc(p.safetyNote.split('.')[0])}.
      </div>
      <details class="pin-details">
        <summary>
          <span>📋 Detailed Pin Table (${p.connections.length} wires)</span>
          <span style="color:var(--ink-muted);">Tap to expand ▾</span>
        </summary>
        <table class="wire-table" style="margin-top:8px;">
          <thead>
            <tr>
              <th>From → To</th>
              <th>Color</th>
              <th>Signal</th>
            </tr>
          </thead>
          <tbody>
            ${p.connections
              .map(
                (w) => `
              <tr class="wire-row" data-wire="${esc(w.wireId)}">
                <td><span class="pin-code">${esc(w.fromPin)}</span> → <span class="pin-code">${esc(w.toPin)}</span></td>
                <td><span class="wire-swatch" style="background:${esc(w.hex)};"></span>${esc(w.colorName)}</td>
                <td style="font-family:var(--font-mono);font-size:11px;font-weight:600;">${esc(w.signal)}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </details>
    `;
    body.querySelectorAll('.svg-wire, .wire-row').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        viewer?.highlightWire(el.dataset.wire);
      });
      el.addEventListener('mouseleave', () => {
        viewer?.highlightWire(null);
      });
    });
    return;
  }

  if (state.activeTab === 'code') {
    const lang = state.codeLang;
    const isBlocks = lang === 'blocks';
    const rawCode = lang === 'python' ? p.code.python : p.code.arduino;

    body.innerHTML = `
      <div class="code-toolbar">
        <div class="code-langs">
          <button class="code-lang-btn ${lang === 'arduino' ? 'active' : ''}" data-lang="arduino" type="button">Arduino C++</button>
          <button class="code-lang-btn ${lang === 'python' ? 'active' : ''}" data-lang="python" type="button">Python / MicroPython</button>
          <button class="code-lang-btn ${lang === 'blocks' ? 'active' : ''}" data-lang="blocks" type="button">Visual Blocks</button>
        </div>
        ${
          !isBlocks
            ? `<div style="display:flex;gap:6px;">
                <button class="btn btn-sm" id="btn-copy-code" type="button">Copy</button>
                <button class="btn btn-sm" id="btn-dl-code" type="button">Download ${lang === 'python' ? '.py' : '.ino'}</button>
              </div>`
            : ''
        }
      </div>

      ${
        isBlocks
          ? `<p class="bp-summary" style="margin-bottom:10px;">Designed for younger students (Grades 1–5) to grasp control flow before typing code.</p>
             <div class="blocks-view">
               ${(p.code.blocks || [])
                 .map((b) => `<div class="scratch-block ${esc(b.type)} ${b.indent ? 'indent' : ''}">${esc(b.text)}</div>`)
                 .join('')}
             </div>`
          : `<pre class="code-block"><code>${highlightCode(rawCode, lang)}</code></pre>`
      }
    `;

    body.querySelectorAll('.code-lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.codeLang = btn.dataset.lang;
        renderBlueprintBody();
      });
    });

    document.getElementById('btn-copy-code')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(rawCode);
        showToast('Code copied to clipboard!');
      } catch {
        showToast('Select code to copy manually.');
      }
    });

    document.getElementById('btn-dl-code')?.addEventListener('click', () => {
      const ext = lang === 'python' ? 'py' : 'ino';
      const blob = new Blob([rawCode], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${p.id}.${ext}`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`Downloaded ${p.id}.${ext}`);
    });
    return;
  }

  if (state.activeTab === 'steps') {
    body.innerHTML = renderVisualStepTimeline(p, state.doneSteps);
    body.querySelectorAll('.vstep-card').forEach((card) => {
      card.addEventListener('click', () => {
        const k = card.dataset.stepKey;
        if (state.doneSteps.has(k)) state.doneSteps.delete(k);
        else state.doneSteps.add(k);
        renderBlueprintBody();
      });
    });
    return;
  }

  if (state.activeTab === 'sources') {
    body.innerHTML = `
      <div class="sources-banner">
        <span>${esc(p.researchSummary)}</span>
        <span class="meta-pill">${p.researchLive ? 'Live Extracted' : 'Curated Base'}</span>
      </div>
      ${
        p.detectedKeywords?.length
          ? `<h3 class="bp-section-title">Detected Technical Keywords</h3>
             <div class="kw-chips">${p.detectedKeywords.map((k) => `<span class="kw-chip">${esc(k.label)}</span>`).join('')}</div>`
          : ''
      }
      <h3 class="bp-section-title">Referenced Websites &amp; Curriculum Sources</h3>
      <div class="source-list">
        ${(p.sources || [])
          .map(
            (s) => `
          <a class="source-card" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">
            <div class="source-top">
              <span class="source-provider">${esc(s.source)}</span>
              <span class="source-badge">${esc(s.badge || 'Web')}</span>
            </div>
            <div class="source-title">${esc(s.title)}</div>
            <div class="source-snippet">${esc(s.snippet)}</div>
          </a>`
          )
          .join('')}
      </div>
    `;
  }
}

function getArchetypeEmoji(arch) {
  return (
    {
      waterrocket: '🚀',
      chuckglider: '🪁',
      rctrainer: '🛩️',
      modelrocket: '🚀',
      rocketavionics: '📡',
      seesaw: '⚖️',
      towtruck: '🚚',
      rickshaw: '🛺',
      leverlab: '📏',
      gearlab: '⚙️',
      pulleylab: '⭕',
      ramp: '📐',
      camcrank: '🥚',
      linkage: '✂️',
      rackpinion: '🪜',
      emotioncam: '😊',
      neuralnet: '🕸️',
      rover: '🛞',
      soccer: '⚽',
      sorter: '♻️',
      arm: '🦾',
      solar: '☀️',
      camera: '📷',
      plant: '🌱',
      drone: '🚁',
      traffic: '🚦',
      wind: '🌀',
    }[arch] || '🤖'
  );
}

function getDomainImage(domain) {
  if (domain === 'ai') return './images/track_ai.jpg';
  if (domain === 'aero') return './images/track_aero.jpg';
  if (domain === 'stem') return './images/track_stem.jpg';
  return './images/track_robotics.jpg';
}

function matchesAgeAndLevel(proj) {
  const ageOk = state.filterAge === 'all' || proj.ageGroup === state.filterAge;
  const levelOk = state.filterLevel === 'all' || (proj.level || 'Intermediate') === state.filterLevel;
  return ageOk && levelOk;
}

function renderAgeLevelFilterStrip(containerId, onChange) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `
    <div class="curator-filter-strip">
      <div class="filter-group-row">
        <span class="filter-group-lbl">Age Group:</span>
        <button type="button" class="filter-pill ${state.filterAge === 'all' ? 'active' : ''}" data-age-filter="all">All Ages</button>
        ${AGE_GROUPS.map(
          (a) => `<button type="button" class="filter-pill ${state.filterAge === a ? 'active' : ''}" data-age-filter="${esc(a)}">${esc(a)}</button>`
        ).join('')}
      </div>
      <div class="filter-group-row">
        <span class="filter-group-lbl">Level:</span>
        <button type="button" class="filter-pill ${state.filterLevel === 'all' ? 'active' : ''}" data-lvl-filter="all">All Levels</button>
        ${SKILL_LEVELS.map(
          (l) => `<button type="button" class="filter-pill ${state.filterLevel === l ? 'active' : ''}" data-lvl-filter="${esc(l)}">${esc(l)}</button>`
        ).join('')}
      </div>
    </div>
  `;

  el.querySelectorAll('[data-age-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filterAge = btn.dataset.ageFilter;
      renderAgeLevelFilterStrip(containerId, onChange);
      onChange?.();
    });
  });

  el.querySelectorAll('[data-lvl-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filterLevel = btn.dataset.lvlFilter;
      renderAgeLevelFilterStrip(containerId, onChange);
      onChange?.();
    });
  });
}

function renderProjectCardHtml(proj) {
  const isActive = state.activeProject.baseProjectId === proj.id || state.activeProject.id === proj.id;
  const shortLine = proj.summary.split('.')[0];
  const lvl = proj.level || 'Intermediate';
  const lvlCls = lvl.toLowerCase();
  const age = proj.ageGroup || '11–13 yrs';
  return `
    <article class="project-card ${isActive ? 'active' : ''}" data-open-project="${esc(proj.id)}">
      <div class="pc-thumb">
        <img src="${getDomainImage(proj.domain)}" alt="${esc(proj.title)}" loading="lazy" />
        <span class="pc-thumb-icon" aria-hidden="true">${getArchetypeEmoji(proj.archetype)}</span>
      </div>
      <div class="pc-top">
        <span class="domain-tag ${proj.domain}">${domainLabel(proj.domain)}</span>
        <span class="age-pill">${esc(age)}</span>
      </div>
      <h3 class="pc-title">${esc(proj.title)}</h3>
      <p class="pc-desc">${esc(shortLine.length > 78 ? `${shortLine.slice(0, 75)}…` : shortLine)}</p>
      <div class="pc-footer">
        <span class="level-badge ${lvlCls}">${esc(lvl)}</span>
        <span style="color:var(--ink);">₹${proj.costInr} · 3D Lab →</span>
      </div>
    </article>
  `;
}

function renderCatalogGrid(containerId, domainFilter = 'all') {
  const el = document.getElementById(containerId);
  if (!el) return;
  const list = allProjects().filter(
    (p) => (domainFilter === 'all' || p.domain === domainFilter) && matchesAgeAndLevel(p)
  );
  const isStudioHome = containerId === 'studio-catalog-grid';
  const visible = isStudioHome && !state.showAllCatalog && list.length > 6 ? list.slice(0, 6) : list;

  el.innerHTML =
    visible.length > 0
      ? visible.map(renderProjectCardHtml).join('')
      : `<div style="grid-column:1/-1;padding:28px;text-align:center;background:var(--surface);border:1px solid var(--border);border-radius:14px;color:var(--ink-secondary);">No projects match <strong>${esc(state.filterAge)}</strong> · <strong>${esc(state.filterLevel)}</strong>. Tap <em>All Ages</em> or <em>All Levels</em> above to reset.</div>`;
  el.querySelectorAll('[data-open-project]').forEach((card) => {
    card.addEventListener('click', () => {
      openProjectInStudio(card.dataset.openProject);
    });
  });

  if (isStudioHome) {
    const moreWrap = document.getElementById('studio-catalog-more');
    if (moreWrap) {
      moreWrap.innerHTML =
        list.length > 6
          ? `<button type="button" class="btn btn-sm" id="btn-toggle-catalog">
               ${state.showAllCatalog ? `Show Fewer Projects ↑` : `Show All ${list.length} Projects ↓`}
             </button>`
          : '';
      document.getElementById('btn-toggle-catalog')?.addEventListener('click', () => {
        state.showAllCatalog = !state.showAllCatalog;
        renderCatalogGrid(containerId, domainFilter);
      });
    }
  }
}

function renderRoboticsSyllabusPanel(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const q = state.syllabusSearch.trim().toLowerCase();
  const filtered = ROBOTICS_EXPLORER_SYLLABUS.filter((row) => {
    const matchGroup = state.syllabusGroup === 'All' || row.group === state.syllabusGroup;
    const matchQuery =
      !q ||
      row.project.toLowerCase().includes(q) ||
      row.focus.toLowerCase().includes(q) ||
      row.category.toLowerCase().includes(q) ||
      String(row.cls) === q;
    return matchGroup && matchQuery;
  });

  const doneCount = state.doneClasses.size;
  const pct = Math.round((doneCount / ROBOTICS_EXPLORER_SYLLABUS.length) * 100);

  container.innerHTML = `
    <div class="syllabus-panel" id="robotics-syllabus">
      <div class="syllabus-header">
        <div>
          <span class="domain-tag robotics" style="margin-bottom:6px;">50-Class Adventure Map</span>
          <h3>Robotics Explorer V2 — Interactive Journey</h3>
        </div>
        <div class="syllabus-progress-wrap">
          <div class="syllabus-progress-text">
            <span>Progress</span>
            <span>${doneCount} / 50 (${pct}%)</span>
          </div>
          <div class="syllabus-bar"><div class="syllabus-bar-fill" style="width:${pct}%;"></div></div>
        </div>
      </div>

      ${renderUnitJourneyCards(ROBOTICS_EXPLORER_SYLLABUS, state.doneClasses, state.syllabusGroup)}

      <div class="syllabus-controls">
        <input
          type="search"
          class="syllabus-search"
          id="${containerId}-search"
          placeholder="Search class #, project, or sensor…"
          value="${esc(state.syllabusSearch)}"
        />
        <div class="filter-bar">
          ${SYLLABUS_GROUPS.map(
            (grp) => `<button type="button" class="filter-pill ${state.syllabusGroup === grp ? 'active' : ''}" data-syl-group="${esc(grp)}">${esc(grp)}</button>`
          ).join('')}
        </div>
      </div>

      <div class="syllabus-table-wrap">
        <table class="syllabus-table">
          <thead>
            <tr>
              <th style="width:42px;">Done</th>
              <th style="width:64px;">Class</th>
              <th>Topic / Project</th>
              <th>Concept / Focus</th>
              <th>Category</th>
              <th style="width:110px;">3D Lab</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map((row) => {
                const done = state.doneClasses.has(row.cls);
                return `
                  <tr class="${done ? 'completed-row' : ''}">
                    <td><input type="checkbox" class="syllabus-check" data-cls-done="${row.cls}" ${done ? 'checked' : ''} aria-label="Mark class ${row.cls} done" /></td>
                    <td><span class="cls-badge">#${row.cls}</span></td>
                    <td><strong>${esc(row.project)}</strong></td>
                    <td style="color:var(--ink-secondary);">${esc(row.focus)}</td>
                    <td><span class="cat-pill">${esc(row.category)}</span></td>
                    <td><button type="button" class="btn btn-sm" data-launch-cls="${row.cls}">Open 3D →</button></td>
                  </tr>`;
              })
              .join('')}
            ${filtered.length === 0 ? `<tr><td colspan="6" style="text-align:center;color:var(--ink-muted);padding:24px;">No classes match your filter.</td></tr>` : ''}
          </tbody>
        </table>
      </div>
    </div>
  `;

  container.querySelector(`#${containerId}-search`)?.addEventListener('input', (e) => {
    state.syllabusSearch = e.target.value;
    renderRoboticsSyllabusPanel(containerId);
    const nextInput = document.getElementById(`${containerId}-search`);
    if (nextInput) {
      nextInput.focus();
      nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
    }
  });

  container.querySelectorAll('[data-syl-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.syllabusGroup = btn.dataset.sylGroup;
      renderRoboticsSyllabusPanel(containerId);
    });
  });

  container.querySelectorAll('[data-cls-done]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const clsNum = Number(cb.dataset.clsDone);
      if (cb.checked) state.doneClasses.add(clsNum);
      else state.doneClasses.delete(clsNum);
      saveDoneClasses(state.doneClasses);
      renderRoboticsSyllabusPanel(containerId);
    });
  });

  container.querySelectorAll('[data-launch-cls]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = ROBOTICS_EXPLORER_SYLLABUS.find((r) => r.cls === Number(btn.dataset.launchCls));
      if (!row) return;
      const promptQuery = row.project === row.focus ? row.project : `${row.project} (${row.focus})`;
      state.prompt = promptQuery;
      state.grade = row.grade;
      const pInput = document.getElementById('prompt-input');
      const pGrade = document.getElementById('prompt-grade');
      if (pInput) pInput.value = promptQuery;
      if (pGrade) pGrade.value = String(row.grade);
      switchView('studio');
      handlePromptGenerate(promptQuery, row.grade, 'robotics');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function renderDomainSection(domainKey) {
  const target = document.getElementById(`view-${domainKey}`);
  if (!target) return;
  const meta = {
    robotics: {
      title: '🤖 Robotics Lab',
      chips: ['🛞 Rovers', '⚽ Robo Soccer', '♻️ Waste Sorter', '🗺️ 50 Classes'],
      img: './images/track_robotics.jpg',
    },
    ai: {
      title: '🧠 AI / Machine Learning',
      chips: ['📷 Vision', '✋ Gestures', '🎙️ Voice', '🚦 Smart City'],
      img: './images/track_ai.jpg',
    },
    aero: {
      title: '🚀 Aero-Modeling & Rocketry',
      chips: ['🪁 Gliders', '💧 Water Rockets', '🛩️ RC Surfaces', '📡 Avionics'],
      img: './images/track_aero.jpg',
    },
    stem: {
      title: '🌱 STEM Science Lab',
      chips: ['☀️ Solar', '💧 Smart Plants', '🌬️ Wind', '🌤️ Weather'],
      img: './images/track_stem.jpg',
    },
  }[domainKey];

  const ageTracks =
    domainKey === 'ai' ? AI_AGE_TRACKS : domainKey === 'aero' ? AERO_AGE_TRACKS : domainKey === 'robotics' ? RANCHO_AGE_TRACKS : null;

  target.innerHTML = `
    <div class="domain-hero-card">
      <div>
        <span class="domain-tag ${domainKey}" style="margin-bottom:8px;">${domainLabel(domainKey)} Track</span>
        <h2 style="margin:0 0 10px;font-family:var(--font-display);font-size:28px;letter-spacing:-0.03em;">${meta.title}</h2>
        <div class="hero-step-ribbon" style="margin-bottom:14px;">
          ${meta.chips.map((c) => `<span class="hero-step-chip">${c}</span>`).join('')}
        </div>
        <button class="btn btn-primary" type="button" data-quick-add="${domainKey}">+ Add Project to ${domainLabel(domainKey)}</button>
      </div>
      <img class="domain-hero-art" src="${meta.img}" alt="${esc(meta.title)} illustration" />
    </div>
    ${
      ageTracks
        ? `<div class="rancho-age-grid">
             ${ageTracks.map(
               (r) => `
               <button type="button" class="rancho-age-card ${state.filterAge === r.age ? 'active' : ''}" data-rancho-age="${esc(r.age)}" style="--r-color:${r.color};--r-bg:${r.bg};">
                 <div class="rancho-age-top">
                   <span class="rancho-age-title">${r.icon} ${esc(r.age)}</span>
                   <span class="age-pill">${esc(r.grades)}</span>
                 </div>
                 <div class="rancho-age-sub">${esc(r.badge)}</div>
                 <div class="rancho-age-desc">${esc(r.focus)}</div>
               </button>`
             ).join('')}
           </div>`
        : ''
    }
    <div id="${domainKey}-age-level-filters"></div>
    ${domainKey === 'robotics' || domainKey === 'stem' ? `<div id="${domainKey}-level1-mechanics-slot"></div>` : ''}
    ${domainKey === 'ai' ? `<div id="ai-lab-slot"></div>` : ''}
    ${domainKey === 'aero' ? `<div id="aero-lab-slot"></div>` : ''}
    <div class="project-grid" id="grid-${domainKey}"></div>
    ${
      domainKey === 'robotics' || domainKey === 'ai' || domainKey === 'aero'
        ? `<details class="roadmap-collapse">
             <summary>📋 View Full Module Roadmap &amp; Class Checklist</summary>
             <div class="roadmap-collapse-body">
               ${domainKey === 'robotics' ? '<div id="robotics-syllabus-slot"></div>' : ''}
               ${domainKey === 'ai' ? '<div id="ai-syllabus-slot"></div>' : ''}
               ${domainKey === 'aero' ? '<div id="aero-syllabus-slot"></div>' : ''}
             </div>
           </details>`
        : ''
    }
  `;

  const syncDomainMechanics = () => {
    const slotId = `${domainKey}-level1-mechanics-slot`;
    const slotEl = document.getElementById(slotId);
    if (!slotEl) return;
    const showL1 = (state.filterAge === 'all' || state.filterAge === '7–10 yrs') && (state.filterLevel === 'all' || state.filterLevel === 'Beginner');
    if (showL1) {
      renderLevel1MechanicsModule(slotId, (pid) => openProjectInStudio(pid));
    } else {
      slotEl.innerHTML = '';
    }
  };

  const refreshGrid = () => {
    renderCatalogGrid(`grid-${domainKey}`, domainKey);
    syncDomainMechanics();
  };
  renderAgeLevelFilterStrip(`${domainKey}-age-level-filters`, refreshGrid);
  refreshGrid();

  target.querySelectorAll('[data-rancho-age]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.ranchoAge;
      state.filterAge = state.filterAge === chosen ? 'all' : chosen;
      renderDomainSection(domainKey);
    });
  });

  target.querySelector('[data-quick-add]')?.addEventListener('click', () => {
    openImportModal(domainKey);
  });
  if (domainKey === 'robotics') {
    renderRoboticsSyllabusPanel('robotics-syllabus-slot');
  }
  if (domainKey === 'ai') {
    renderAILabModule('ai-lab-slot', (pid) => openProjectInStudio(pid));
    renderAISyllabusPanel('ai-syllabus-slot', (pid) => openProjectInStudio(pid));
  }
  if (domainKey === 'aero') {
    renderAeroLabModule('aero-lab-slot', (pid) => openProjectInStudio(pid));
    renderAeroSyllabusPanel('aero-syllabus-slot', (pid) => openProjectInStudio(pid));
  }
}

function renderCurriculumView() {
  const el = document.getElementById('view-curriculum');
  if (!el) return;
  el.innerHTML = `
    <div class="section-head top">
      <div>
        <span class="meta-pill" style="margin-bottom:8px;display:inline-block;">Ages 7–17 · Beginner → Intermediate → Advanced</span>
        <h2>Structured K-12 Robotics, AI, Aero &amp; STEM Curriculum</h2>
        <p>Curated with Flite Test FT-STEM, NASA Glenn/JPL, OpenRocket, Rancho Labs age pathways (7–10, 11–13, 14–17 yrs), Robotics Explorer V2, AI Genius/Expert, and CMU Robotics Academy.</p>
      </div>
      <button class="btn btn-primary" type="button" id="curr-add-btn">+ Import Custom Syllabus Projects</button>
    </div>

    <div class="rancho-age-grid">
      ${RANCHO_AGE_TRACKS.map(
        (r) => `
        <button type="button" class="rancho-age-card" data-starter-proj="${esc(r.starterProjectId)}" style="--r-color:${r.color};--r-bg:${r.bg};">
          <div class="rancho-age-top">
            <span class="rancho-age-title">${r.icon} ${esc(r.age)}</span>
            <span class="age-pill">${esc(r.grades)}</span>
          </div>
          <div class="rancho-age-sub">${esc(r.badge)} · ${esc(r.program)}</div>
          <div class="rancho-age-desc">${esc(r.focus)}</div>
          <span style="font-size:11.5px;font-weight:700;color:var(--ink);margin-top:4px;">Launch Starter Build in 3D →</span>
        </button>`
      ).join('')}
    </div>

    <div class="curriculum-grid">
      ${CURRICULUM_MODULES.map(
        (m) => `
        <article class="curr-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="curr-stage">${esc(m.stage)}</span>
            <span class="domain-tag ${m.track}">${domainLabel(m.track)}</span>
          </div>
          <h3 class="curr-title">${esc(m.title)}</h3>
          <div class="curr-source">${esc(m.reference)} · ${esc(m.duration)}</div>
          <p class="pc-desc" style="flex:0;">${esc(m.goal)}</p>
          <div class="meta-pill" style="align-self:flex-start;">Kit: ${esc(m.controller)}</div>
          <ul class="curr-topics">
            ${m.topics.map((t) => `<li>${esc(t)}</li>`).join('')}
          </ul>
          <div class="curr-actions">
            ${m.projectIds
              .map((pid) => {
                const proj = PROJECTS.find((p) => p.id === pid);
                return proj
                  ? `<button class="btn btn-sm" type="button" data-launch="${esc(pid)}">3D: ${esc(proj.title.split(' ').slice(0, 3).join(' '))}</button>`
                  : '';
              })
              .join('')}
          </div>
        </article>`
      ).join('')}
    </div>

    <div id="curriculum-syllabus-slot"></div>
    <div id="curriculum-ai-syllabus-slot"></div>
    <div id="curriculum-aero-syllabus-slot"></div>

    <table class="curr-source-table">
      <thead>
        <tr>
          <th>Reference Framework</th>
          <th>Target Scope</th>
          <th>How StemCraft Structures Modules</th>
          <th>Link</th>
        </tr>
      </thead>
      <tbody>
        ${REFERENCE_CURRICULA.map(
          (r) => `
          <tr>
            <td><strong>${esc(r.org)}</strong></td>
            <td>${esc(r.focus)}</td>
            <td style="color:var(--ink-secondary);">${esc(r.structure)}</td>
            <td>${
              r.url.startsWith('#')
                ? `<a href="${esc(r.url)}">Jump ↓</a>`
                : `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Visit ↗</a>`
            }</td>
          </tr>`
        ).join('')}
      </tbody>
    </table>
  `;

  el.querySelectorAll('[data-starter-proj]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectInStudio(btn.dataset.starterProj));
  });
  el.querySelectorAll('[data-launch]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectInStudio(btn.dataset.launch));
  });
  document.getElementById('curr-add-btn')?.addEventListener('click', () => openImportModal('robotics'));
  renderRoboticsSyllabusPanel('curriculum-syllabus-slot');
  renderAISyllabusPanel('curriculum-ai-syllabus-slot', (pid) => openProjectInStudio(pid));
  renderAeroSyllabusPanel('curriculum-aero-syllabus-slot', (pid) => openProjectInStudio(pid));
}

function openProjectInStudio(projectId) {
  const found = allProjects().find((p) => p.id === projectId) || PROJECTS[0];
  state.activeProject = adaptProjectForGrade(found, state.grade);
  state.prompt = found.title;
  state.selectedPart = null;
  state.activeTab = 'overview';
  state.explode = 0;
  if (state.grade <= 5) state.codeLang = 'blocks';

  const input = document.getElementById('prompt-input');
  if (input) input.value = found.title;
  const slider = document.getElementById('explode-slider');
  if (slider) slider.value = '0';
  const eVal = document.getElementById('explode-val');
  if (eVal) eVal.textContent = '0%';

  switchView('studio');
  viewer?.setExplode(0);
  viewer?.loadArchetype(found.archetype, found.archetypeConfig || {});
  renderInspector();
  renderWorkbenchHeader();
  renderBlueprintBody();
  renderCatalogGrid('studio-catalog-grid', state.filterDomain);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchView(viewName) {
  state.view = viewName;
  document.querySelectorAll('.nav-tab').forEach((t) => {
    t.classList.toggle('active', t.dataset.view === viewName);
  });
  ['studio', 'robotics', 'ai', 'aero', 'stem', 'curriculum'].forEach((v) => {
    const el = document.getElementById(`view-${v}`);
    if (el) el.style.display = v === viewName ? 'block' : 'none';
  });
  if (viewName === 'robotics' || viewName === 'ai' || viewName === 'aero' || viewName === 'stem') {
    renderDomainSection(viewName);
  } else if (viewName === 'curriculum') {
    renderCurriculumView();
  }
}

async function handlePromptGenerate(promptText, grade, domainHint) {
  const loading = document.getElementById('loading-container');
  const btn = document.getElementById('btn-generate');
  state.loading = true;
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Researching…';
  }
  if (loading) {
    loading.innerHTML = `<div class="loading-strip"><span class="spinner"></span>Extracting web references &amp; building Grade ${grade} 3D blueprint for "${esc(promptText)}"…</div>`;
  }

  const generated = await generateProjectFromPrompt(promptText, grade, domainHint);
  state.activeProject = generated;
  state.selectedPart = null;
  state.explode = 0;
  if (grade <= 5) state.codeLang = 'blocks';
  else if (state.codeLang === 'blocks') state.codeLang = 'arduino';

  const slider = document.getElementById('explode-slider');
  if (slider) slider.value = '0';
  const eVal = document.getElementById('explode-val');
  if (eVal) eVal.textContent = '0%';

  viewer?.setExplode(0);
  viewer?.loadArchetype(generated.archetype, generated.archetypeConfig || {});
  renderInspector();
  renderWorkbenchHeader();
  renderBlueprintBody();
  renderCatalogGrid('studio-catalog-grid', state.filterDomain);

  if (loading) loading.innerHTML = '';
  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Build Blueprint';
  }
  state.loading = false;
  showToast(
    generated.researchLive
      ? `Built "${generated.title}" using ${generated.sources.length} references!`
      : `Built Grade ${grade} blueprint for "${generated.title}"`
  );
}

function openImportModal(defaultDomain = 'robotics') {
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" id="modal-backdrop">
      <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-head">
          <h3 id="modal-title">Add or Bulk-Import Projects</h3>
          <button class="btn btn-ghost btn-sm" id="modal-close" type="button">Close</button>
        </div>
        <p class="bp-summary" style="margin-bottom:14px;">
          Ready for your project list! Add a single project or paste multiple titles (one per line) to add them straight into Robotics, AI/ML, Aero &amp; Rocketry, or STEM. They save locally in your browser.
        </p>
        <form id="import-form" class="field-grid">
          <div class="field-row-2">
            <div class="field">
              <label for="imp-domain">Section / Track</label>
              <select id="imp-domain">
                <option value="robotics" ${defaultDomain === 'robotics' ? 'selected' : ''}>Robotics</option>
                <option value="ai" ${defaultDomain === 'ai' ? 'selected' : ''}>AI / ML</option>
                <option value="aero" ${defaultDomain === 'aero' ? 'selected' : ''}>Aero &amp; Rocketry</option>
                <option value="stem" ${defaultDomain === 'stem' ? 'selected' : ''}>STEM Projects</option>
              </select>
            </div>
            <div class="field">
              <label for="imp-grade">Grade Range</label>
              <input id="imp-grade" type="text" value="6–12" placeholder="e.g. 8–12" />
            </div>
          </div>
          <div class="field">
            <label for="imp-arch">3D Hardware Base Model</label>
            <select id="imp-arch">
              <option value="rover">Navigation Rover (2WD / 4WD)</option>
              <option value="waterrocket">2-Liter Water Bottle Rocket + Pad</option>
              <option value="chuckglider">Four Forces Chuck Glider / Straw Flyer</option>
              <option value="rctrainer">FT-Tiny Trainer 3-Axis RC Airplane</option>
              <option value="modelrocket">Model Rocket (CG vs. CP &amp; Parachute)</option>
              <option value="rocketavionics">ESP32 Rocket Avionics &amp; Apogee Latch</option>
              <option value="soccer">Robo Soccer Bot (Dual L298N + Kicker)</option>
              <option value="sorter">Waste Segregation Bin (Stepper + Servo)</option>
              <option value="arm">4-DOF Robotic Arm</option>
              <option value="camera">AI Vision Camera Station</option>
              <option value="solar">Solar Tracker / Weather Rig</option>
              <option value="plant">Smart Plant Irrigation</option>
              <option value="drone">Quadcopter Drone</option>
              <option value="traffic">Smart Traffic AI Intersection</option>
              <option value="wind">Wind Turbine Generator</option>
            </select>
          </div>
          <div class="field">
            <label for="imp-titles">Project Title(s) — one per line for bulk import</label>
            <textarea id="imp-titles" rows="4" placeholder="Mars Crater Explorer Rover&#10;Two-Stage Water Rocket&#10;Classroom Attendance Face AI" required></textarea>
          </div>
          <div class="field">
            <label for="imp-summary">Short Description (optional)</label>
            <input id="imp-summary" type="text" placeholder="Auto-filled from template if left blank" />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;">
            <button class="btn" id="modal-cancel" type="button">Cancel</button>
            <button class="btn btn-primary" type="submit">Add to Catalog</button>
          </div>
        </form>
      </div>
    </div>
  `;

  const close = () => {
    root.innerHTML = '';
  };
  document.getElementById('modal-close')?.addEventListener('click', close);
  document.getElementById('modal-cancel')?.addEventListener('click', close);
  document.getElementById('modal-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'modal-backdrop') close();
  });

  document.getElementById('import-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const domain = document.getElementById('imp-domain').value;
    const gradeRange = document.getElementById('imp-grade').value.trim() || '6–12';
    const archetype = document.getElementById('imp-arch').value;
    const lines = document
      .getElementById('imp-titles')
      .value.split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const customSummary = document.getElementById('imp-summary').value.trim();

    if (!lines.length) return;
    const template = PROJECTS.find((p) => p.archetype === archetype) || PROJECTS[0];

    const created = lines.map((title, idx) => ({
      ...template,
      id: `custom-${Date.now()}-${idx}`,
      title,
      domain,
      archetype,
      gradeRange,
      summary: customSummary || `${title} — K-12 hands-on ${domainLabel(domain)} build using ${template.components[1]?.name || 'Arduino Uno'} with interactive 3D simulation and wiring guide.`,
    }));

    state.customProjects = [...created, ...state.customProjects];
    saveCustomProjects(state.customProjects);
    const metricEl = document.getElementById('metric-projects');
    if (metricEl) metricEl.textContent = String(allProjects().length);

    renderCatalogGrid('studio-catalog-grid', state.filterDomain);
    if (['robotics', 'ai', 'aero', 'stem'].includes(state.view)) renderDomainSection(state.view);
    close();
    showToast(`Added ${created.length} project${created.length > 1 ? 's' : ''} to ${domainLabel(domain)}!`);
  });
}

function syncStudioTheme(dark) {
  state.darkStudio = Boolean(dark);
  viewer?.setDarkStudio(state.darkStudio);
  document.getElementById('viewer-stage')?.classList.toggle('dark-studio', state.darkStudio);
  const hudBtn = document.getElementById('hud-theme');
  if (hudBtn) {
    hudBtn.classList.toggle('active', state.darkStudio);
    hudBtn.textContent = state.darkStudio ? 'Light Studio' : 'Dark Studio';
  }
}

function bindShellEvents() {
  document.getElementById('btn-home')?.addEventListener('click', () => switchView('studio'));
  document.getElementById('btn-theme-toggle')?.addEventListener('click', (e) => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(state.theme);
    e.currentTarget.innerHTML = state.theme === 'dark' ? '☀️ Light' : '🌙 Dark';
    syncStudioTheme(state.theme === 'dark');
  });
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });
  document.querySelectorAll('[data-jump-view]').forEach((card) => {
    card.addEventListener('click', () => {
      switchView(card.dataset.jumpView);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
  document.getElementById('btn-open-import')?.addEventListener('click', () => openImportModal('robotics'));

  document.getElementById('prompt-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const promptVal = document.getElementById('prompt-input').value.trim();
    const gradeVal = Number(document.getElementById('prompt-grade').value);
    const domainVal = document.getElementById('prompt-domain').value;
    state.prompt = promptVal;
    state.grade = gradeVal;
    state.domainHint = domainVal;
    handlePromptGenerate(promptVal, gradeVal, domainVal);
  });

  document.querySelectorAll('.sugg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = btn.dataset.prompt;
      document.getElementById('prompt-input').value = p;
      handlePromptGenerate(p, Number(document.getElementById('prompt-grade').value), 'auto');
    });
  });

  document.querySelectorAll('.bp-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      renderBlueprintBody();
    });
  });

  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filterDomain = btn.dataset.filter;
      document.querySelectorAll('.filter-pill').forEach((x) => x.classList.toggle('active', x === btn));
      renderCatalogGrid('studio-catalog-grid', state.filterDomain);
    });
  });

  // 3D HUD controls
  document.getElementById('hud-sim')?.addEventListener('click', (e) => {
    state.simulating = !state.simulating;
    viewer?.setSimulating(state.simulating);
    e.currentTarget.classList.toggle('active', state.simulating);
    e.currentTarget.textContent = state.simulating ? 'Pause Sim' : 'Play Sim';
  });

  document.getElementById('hud-wires')?.addEventListener('click', (e) => {
    state.showWires = !state.showWires;
    viewer?.setShowWires(state.showWires);
    e.currentTarget.classList.toggle('active', state.showWires);
  });

  document.getElementById('hud-labels')?.addEventListener('click', (e) => {
    state.showLabels = !state.showLabels;
    viewer?.setShowLabels(state.showLabels);
    e.currentTarget.classList.toggle('active', state.showLabels);
  });

  document.getElementById('hud-theme')?.addEventListener('click', (e) => {
    state.darkStudio = !state.darkStudio;
    viewer?.setDarkStudio(state.darkStudio);
    document.getElementById('viewer-stage')?.classList.toggle('dark-studio', state.darkStudio);
    e.currentTarget.classList.toggle('active', state.darkStudio);
    e.currentTarget.textContent = state.darkStudio ? 'Light Studio' : 'Dark Studio';
  });

  document.getElementById('hud-zoom-in')?.addEventListener('click', () => viewer?.zoom(0.8));
  document.getElementById('hud-zoom-out')?.addEventListener('click', () => viewer?.zoom(1.25));

  document.getElementById('explode-slider')?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    state.explode = val;
    document.getElementById('explode-val').textContent = `${val}%`;
    viewer?.setExplode(val / 100);
  });

  document.querySelectorAll('.cam-btn').forEach((btn) => {
    btn.addEventListener('click', () => viewer?.setCameraPreset(btn.dataset.cam));
  });
}

renderShell();
checkApiHealth();
tutorCtrl = mountStemTutorWidget({
  getActiveProject: () => state.activeProject,
  getGrade: () => state.grade,
});
