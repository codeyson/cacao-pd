# CacaoAI — Step-by-Step Project Guide

This guide walks you through the Cacao Fermentation Monitoring and AI-Based Quality Sorting System from setup to deployment. It is written for capstone presenters, reviewers, and developers who want to run, understand, or extend the project.

---

## Table of Contents

1. [What This Project Does](#1-what-this-project-does)
2. [System Architecture](#2-system-architecture)
3. [Prerequisites](#3-prerequisites)
4. [Step 1 — Clone the Repository](#step-1--clone-the-repository)
5. [Step 2 — Install Dependencies](#step-2--install-dependencies)
6. [Step 3 — Run the Development Server](#step-3--run-the-development-server)
7. [Step 4 — Explore the Landing Page](#step-4--explore-the-landing-page)
8. [Step 5 — Explore the Dashboard](#step-5--explore-the-dashboard)
9. [Step 6 — Build for Production](#step-6--build-for-production)
10. [Codebase Tour](#codebase-tour)
11. [Customizing the Project](#customizing-the-project)
12. [Connecting Real Hardware (Future)](#connecting-real-hardware-future)
13. [Deployment](#deployment)
14. [Troubleshooting](#troubleshooting)
15. [Demo Checklist for Presentations](#demo-checklist-for-presentations)

---

## 1. What This Project Does

The **Automated Cacao Bean Fermentation Checker and Sorting System** addresses a real problem in cacao processing: inconsistent fermentation and slow manual sorting.

This web application is the **monitoring and visualization layer** for that system. It shows:

| Stage | What happens | What the UI shows |
|-------|--------------|-------------------|
| Fermentation | ESP32 sensors track temp, humidity, pH, gas, weight | Live gauges, trend charts, alerts |
| AI Inspection | Camera + ML classify each bean | Simulated camera feed, confidence scores |
| Sorting | Servo gates route beans by grade | Conveyor animation, grade bins |
| Analytics | Cloud stores batch history | Pie charts, batch comparison, quality report |

> **Note:** Sensor and AI data are **simulated** in the current version. The UI is designed so real MQTT/WebSocket/API feeds can replace the mock hook later.

---

## 2. System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CacaoAI Web App (this repo)              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │ Landing Page │  │  Dashboard   │  │  Theme / Router  │  │
│  └──────┬───────┘  └──────┬───────┘  └──────────────────┘  │
│         │                  │                                  │
│         └────────┬─────────┘                                  │
│                  ▼                                            │
│         ┌─────────────────┐                                   │
│         │  useLiveData()  │  ← simulated (replaceable)        │
│         └─────────────────┘                                   │
└─────────────────────────────────────────────────────────────┘
                           │
              (future integration)
                           ▼
┌─────────────────────────────────────────────────────────────┐
│  Hardware Layer (not in this repo)                           │
│  ESP32 sensors │ AI camera │ Servo sorter │ Cloud DB         │
└─────────────────────────────────────────────────────────────┘
```

**Frontend stack:**

- Vite — build tool and dev server
- React — component UI
- Tailwind CSS v4 — styling and dark mode
- React Router — `/` and `/dashboard` routes
- Recharts — charts on the dashboard

---

## 3. Prerequisites

Before you begin, install:

| Tool | Minimum version | Check with |
|------|-----------------|------------|
| Node.js | 18.x | `node -v` |
| npm | 9.x | `npm -v` |
| Git | any recent | `git --version` |

Optional but recommended:

- [VS Code](https://code.visualstudio.com/) or Cursor IDE
- A modern browser (Chrome, Edge, Firefox)

---

## Step 1 — Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/codeyson/cacao-pd.git
cd cacao-pd
```

You should see folders like `src/`, `docs/`, and files like `package.json` and `vite.config.js`.

---

## Step 2 — Install Dependencies

From the project root:

```bash
npm install
```

This installs React, Vite, Tailwind, React Router, Recharts, and dev tools. The first run may take 30–60 seconds depending on your connection.

**Expected result:** A `node_modules/` folder is created with no errors.

---

## Step 3 — Run the Development Server

```bash
npm run dev
```

**Expected output:**

```
VITE v8.x.x  ready in XXX ms

➜  Local:   http://localhost:5173/
```

Open **http://localhost:5173/** in your browser. You should see the landing page hero:

![Landing page preview](../docs/screenshots/landing-desktop.png)

The page hot-reloads when you edit files in `src/`.

To stop the server: press `Ctrl + C` in the terminal.

---

## Step 4 — Explore the Landing Page

The landing page (`/`) is the public-facing product site.

### Navbar

- **CacaoAI logo** — returns to home
- **Overview / Technology / About** — scroll to sections
- **Sun/Moon icon** — toggle dark/light mode (saved in browser)
- **View Dashboard** — navigates to `/dashboard`

### Hero section

- Headline and supporting text describe the system
- Background image: intelligent fermentation chamber
- Animated HUD overlays: temperature, humidity, pH, fermentation index, quality score
- Floating chips: AI Vision, IoT Monitoring, Quality Classification, Real-Time Analytics
- Buttons: **View System Dashboard**, **Explore Technology**

### System Overview

Three workflow steps with visuals:

1. **Fermentation Monitoring** — sensor list and live-style progress bars
2. **AI Quality Inspection** — classification badges (Fully/Partially/Under Fermented, Defective)
3. **Automated Sorting** — conveyor animation and grade bins

### Technology

Four cards: IoT Architecture (ESP32), Artificial Intelligence, Cloud Database, Automation.

### About

Mission statement, key stats, and five benefits (quality, labor, speed, consistency, data-driven farming).

---

## Step 5 — Explore the Dashboard

Navigate to **http://localhost:5173/dashboard** or click **View Dashboard**.

![Dashboard preview](../docs/screenshots/dashboard-desktop.png)

### Fermentation Monitoring Panel

| Metric | Example value | UI element |
|--------|---------------|------------|
| Temperature | ~45°C | Radial gauge |
| Humidity | ~85% | Radial gauge |
| pH | ~5.2 | Radial gauge |
| Fermentation time | 72 h | Radial gauge |
| Progress | ~85% | Radial gauge |

Below the gauges:

- **Sensor Trends** — line chart (temperature, humidity, pH over time)
- **Alerts** — warning and success notifications

Values update every ~3 seconds via `useLiveData()` to simulate live sensors.

### AI Sorting Dashboard

- **Live Camera Feed** — bean image with scanning animation and detection box
- **Detected Beans** — list with classification and confidence (e.g. Bean #001, Fully Fermented, 96%)

The active bean rotates through sample detections automatically.

### Analytics

- Quality distribution (pie chart): Premium 82%, Standard 13%, Rejected 5%
- Batch comparison (stacked bar chart)
- Production efficiency & rejection rate (line chart)
- **Batch Quality Report** card: CACAO-2026-001, 10,000 beans

---

## Step 6 — Build for Production

Create an optimized static build:

```bash
npm run build
```

Output goes to the `dist/` folder. Preview it locally:

```bash
npm run preview
```

Open the URL shown (usually **http://localhost:4173**).

Use `dist/` when deploying to GitHub Pages, Netlify, Vercel, or any static host.

---

## Codebase Tour

### Entry points

| File | Role |
|------|------|
| `index.html` | HTML shell, page title |
| `src/main.jsx` | Mounts React app |
| `src/App.jsx` | Router: `/` → Landing, `/dashboard` → Dashboard |
| `src/index.css` | Tailwind import, color tokens, animations |

### Pages

| File | Content |
|------|---------|
| `src/pages/Landing.jsx` | Composes Navbar, Hero, Overview, Technology, About, Footer |
| `src/pages/Dashboard.jsx` | Fermentation panel, AI sorting, analytics |

### Key components

| Component | Purpose |
|-----------|---------|
| `Hero.jsx` | Hero image, HUD overlays, CTAs |
| `Overview.jsx` | Three-step workflow with sensor box and conveyor |
| `Technology.jsx` | Four technology cards |
| `About.jsx` | Benefits and stats |
| `Navbar.jsx` | Navigation and theme toggle |
| `RadialGauge.jsx` | SVG circular progress rings |
| `LiveChart.jsx` | Recharts sensor trend lines |
| `CameraFeed.jsx` | Simulated AI camera with scan line |
| `BeanFeed.jsx` | Detected bean list |
| `Analytics.jsx` | Pie, bar, line charts + batch report |

### Hooks

| Hook | Purpose |
|------|---------|
| `useLiveData.js` | Simulates sensor jitter, bean rotation, chart history |
| `useTheme.jsx` | Dark/light mode + `localStorage` persistence |
| `useInView.js` | Scroll-reveal animation trigger |

### Assets

| File | Used in |
|------|---------|
| `hero-fermentation-chamber.png` | Hero section |
| `sorting-conveyor.png` | Overview sorting step |
| `cacao-beans-closeup.png` | AI inspection, camera feed |

---

## Customizing the Project

### Change colors

Edit CSS variables in `src/index.css` under `@theme`:

```css
--color-cacao-900: #2b1a12;
--color-amber-gold: #e8a33d;
--color-forest: #2f6b3f;
--color-cream: #f5ead9;
```

### Change simulated sensor values

Edit defaults and jitter ranges in `src/hooks/useLiveData.js`:

```js
temperature: 45.0,
humidity: 85,
ph: 5.2,
fermentationProgress: 85,
```

### Change AI bean samples

Update the `BEAN_SAMPLES` array in `useLiveData.js` and the static list in `BeanFeed.jsx`.

### Change batch report numbers

Edit `qualityDistribution`, `batchComparison`, and `efficiencyTrend` exports in `useLiveData.js`, and the hardcoded batch ID in `Analytics.jsx`.

### Replace images

Drop new PNG/JPG files into `src/assets/` and update imports in `Hero.jsx`, `Overview.jsx`, and `CameraFeed.jsx`.

### Add a new page

1. Create `src/pages/YourPage.jsx`
2. Add a route in `src/App.jsx`:
   ```jsx
   <Route path="/your-page" element={<YourPage />} />
   ```
3. Link from `Navbar.jsx` if needed

---

## Connecting Real Hardware (Future)

The mock hook `useLiveData()` is the single integration point for live data.

**Suggested approach:**

1. Create `src/hooks/useRealSensorData.js` that fetches from your API or WebSocket
2. Return the same shape as `useLiveData` (temperature, humidity, ph, history, activeBean, alerts)
3. Swap the import in `Dashboard.jsx`

**Example data sources:**

| Source | Protocol | Typical use |
|--------|----------|-------------|
| ESP32 + MQTT | MQTT over WiFi | Sensor readings |
| Backend API | REST / WebSocket | Aggregated dashboard data |
| Edge AI service | HTTP POST | Bean classification results |

**Example REST endpoint shape:**

```json
{
  "temperature": 45.2,
  "humidity": 84,
  "ph": 5.18,
  "fermentationProgress": 86,
  "activeBean": {
    "id": "042",
    "classification": "Fully Fermented",
    "confidence": 95,
    "status": "good"
  }
}
```

---

## Deployment

### Option A — GitHub Pages (with base path)

If hosting at `https://username.github.io/cacao-pd/`:

1. Set base in `vite.config.js`:
   ```js
   export default defineConfig({
     base: '/cacao-pd/',
     plugins: [react(), tailwindcss()],
   })
   ```
2. Build: `npm run build`
3. Deploy `dist/` via GitHub Actions or push to `gh-pages` branch

### Option B — Netlify / Vercel

1. Connect the GitHub repo
2. Build command: `npm run build`
3. Publish directory: `dist`
4. No base path change needed for root domain deploys

### Option C — Static file server

After `npm run build`, serve the `dist/` folder with any static server or copy to your web root.

---

## Troubleshooting

### `npm install` fails

- Ensure Node.js 18+ is installed: `node -v`
- Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Build error: `@layer base` / Tailwind

This project uses Tailwind v4 via `@tailwindcss/vite`. A local `postcss.config.js` with empty plugins overrides parent configs. Do not add Tailwind v3 PostCSS plugins.

### Blank page after deploy

- Check browser console for 404s on JS/CSS
- If using GitHub Pages subpath, set `base` in `vite.config.js` (see Deployment)

### Charts not showing

- Ensure viewport is wide enough; Recharts needs container height (already set in components)
- Check that `useLiveData().history` has data (defaults to 24 points)

### Dark mode not persisting

Theme is stored in `localStorage` under key `cacao-theme`. Clear site data to reset.

### Port 5173 already in use

Vite will try the next port, or stop the other process using 5173.

---

## Demo Checklist for Presentations

Use this order for a capstone demo:

- [ ] Start dev server: `npm run dev`
- [ ] Show landing hero — explain IoT + AI + automation headline
- [ ] Scroll through **System Overview** — walk through 3 stages
- [ ] Highlight **Technology** cards — mention ESP32, CV/ML, cloud, actuators
- [ ] Toggle **dark/light mode**
- [ ] Open **Dashboard**
- [ ] Point out live-updating gauges and sensor chart
- [ ] Show AI camera feed and bean classification list
- [ ] Open **Analytics** — batch report (82/13/5% split)
- [ ] Mention future work: replace mock data with real ESP32 + camera pipeline

---

## Related Files

- [README.md](../README.md) — project overview and quick start
- [package.json](../package.json) — scripts and dependencies
- [vite.config.js](../vite.config.js) — Vite and Tailwind plugin config

---

*CacaoAI — Computer Engineering Capstone / Smart Agriculture Research Project*
