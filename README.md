# StemCraft Lab — Interactive K-12 Robotics, AI/ML & STEM 3D Studio

An interactive K-12 learning workbench where students and teachers enter any project idea (e.g., *"navigation rover"*, *"solar tracker"*, *"AI vision camera"*) and grade level (`Grade 1–12`) to get:

- **Live Web Reference Extraction**: Queries public endpoints (Wikipedia, GitHub, DuckDuckGo, OpenAlex) via `/api/research` and extracts relevant technical references and detected hardware keywords (gracefully falls back to built-in engineering knowledge if offline).
- **Interactive 3D Hardware Workbench (Three.js)**: Orbit, zoom in/out, pan, explode assemblies (`0%–100%`), toggle color-coded jumper wires with animated signal pulses, toggle part labels, switch Light/Dark studio backdrop, click components to inspect, and run live motion simulations!
- **Grade-Adaptive Blueprints**: Adapts controller recommendations, coding style (Visual Blocks for G1–5, Arduino C++ / Python for G6–12), component specs, pin-to-pin wiring tables, safety notes, BOM costing (₹ INR / $ USD), and build checklists.
- **Three Dedicated Tracks**: **Robotics**, **AI / ML**, and **STEM Projects**, plus a **Curriculum Hub** inspired by Playto Labs, CBSE AI (Codes 417 & 843), CMU Robotics Academy, and NEP 2020.
- **Add / Bulk-Import Custom Project Lists**: Click **+ Add / Import Projects** in the header to paste single or multiple project titles directly into Robotics, AI/ML, or STEM (stored locally in `localStorage`).

## Running Locally

```bash
npm install
node server/index.js   # Live web research API on http://127.0.0.1:8787
npm run dev            # Vite frontend on http://localhost:5173
```

## Architecture

- `src/data/projects.js` — Curated K-12 catalog (Robotics, AI/ML, STEM), components, pinouts, code (`arduino`, `python`, `blocks`), and steps.
- `src/data/curricula.js` — Stage 1–4 K-12 curriculum syllabus modules inspired by Playto Labs, CBSE AI 417/843, and CMU Robotics Academy.
- `src/data/generator.js` — Prompt matcher, grade adapter, and `/api/research` integration.
- `src/three/assemblies.js` — Procedural 3D hardware assemblies (`rover`, `arm`, `solar`, `camera`, `plant`, `drone`, `traffic`, `wind`).
- `src/three/viewer.js` — Interactive Three.js WebGL studio engine (OrbitControls, raycasting, wire pulses, exploded view, telemetry).
- `server/index.js` — Zero-dependency Node 22 live web research API server.

## Adding Tomorrow's Project List

You can either:
1. Paste titles directly using the **+ Add / Import Projects** button inside the website, OR
2. Add structured entries directly into `PROJECTS` in `src/data/projects.js` linking each project to one of the 8 3D archetypes (`rover`, `arm`, `solar`, `camera`, `plant`, `drone`, `traffic`, `wind`) — or add a new 3D builder function in `src/three/assemblies.js`.
