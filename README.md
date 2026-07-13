# CacaoAI — Smart Fermentation Monitoring & AI Quality Sorting

A modern web interface for an **Automated Cacao Bean Fermentation Checker and Sorting System**. This capstone project demonstrates how IoT sensors, computer vision, and automation come together to improve cacao bean quality assessment.

**Live repo:** [github.com/codeyson/cacao-pd](https://github.com/codeyson/cacao-pd)

---

## Overview

CacaoAI is a premium smart-agriculture platform that simulates:

- **Fermentation monitoring** — temperature, humidity, pH, and progress tracking via IoT sensors
- **AI quality inspection** — color, shape, defect, and fermentation-level classification
- **Automated sorting** — conveyor-based routing into Premium, Standard, and Rejected bins
- **Live dashboard** — real-time gauges, charts, alerts, and batch analytics

The frontend is built with React and presents a commercial-grade product experience suitable for a Computer Engineering research capstone demo.

---

## Features

| Area | Highlights |
|------|------------|
| **Landing page** | Hero with HUD overlays, workflow overview, technology cards, about section |
| **Dashboard** | Fermentation panel, AI sorting feed, analytics & batch quality report |
| **Design** | Cacao-inspired palette, glassmorphism, scroll animations, dark/light mode |
| **Data** | Simulated live sensor jitter and rotating AI bean detections |

---

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (included with Node.js)

### Install & run

```bash
git clone https://github.com/codeyson/cacao-pd.git
cd cacao-pd
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint on the codebase |

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Marketing landing page — hero, system overview, technology, about |
| `/dashboard` | Live monitoring dashboard — fermentation, AI sorting, analytics |

Use **View Dashboard** in the navbar or go directly to `/dashboard`.

---

## Tech Stack

- **React 19** + **Vite 8** — fast SPA development
- **Tailwind CSS v4** — utility-first styling with custom cacao theme tokens
- **React Router** — client-side routing
- **Recharts** — sensor trends, quality distribution, batch comparison charts

---

## Project Structure

```
cacao-pd/
├── src/
│   ├── assets/           # Hero, conveyor, and bean images
│   ├── components/       # UI sections (Hero, Overview, Dashboard widgets)
│   ├── hooks/            # useLiveData, useTheme, useInView
│   ├── pages/            # Landing.jsx, Dashboard.jsx
│   ├── App.jsx           # Router setup
│   └── index.css         # Theme tokens, animations, glass utilities
├── docs/
│   ├── GUIDE.md          # Full step-by-step project guide
│   └── screenshots/      # README preview images
├── scripts/
│   └── capture-screenshots.mjs
├── index.html
├── vite.config.js
└── package.json
```

---

## Documentation

For a complete walkthrough — setup, architecture, customization, and deployment — see:

**[docs/GUIDE.md](docs/GUIDE.md)**

Topics covered:

1. Project goals and system workflow
2. Environment setup (step by step)
3. Running and building the app
4. Codebase tour (components, hooks, routing)
5. Customizing theme, data, and content
6. Connecting real IoT / AI hardware (future integration)
7. Deploying to GitHub Pages, Netlify, or Vercel
8. Troubleshooting

---

## System Workflow

```
Cacao Beans → Fermentation Box (IoT sensors)
           → AI Camera Inspection (CV / ML)
           → Automated Sorting (servo gates)
           → Quality bins (Premium / Standard / Rejected)
           → Cloud analytics & batch reports
```

---

## Screenshots

### Landing page

![CacaoAI landing page — hero with fermentation chamber and HUD overlays](docs/screenshots/landing-desktop.png)

### Dashboard

![CacaoAI system dashboard — fermentation monitoring, AI sorting, and analytics](docs/screenshots/dashboard-desktop.png)

### Mobile

![CacaoAI landing page on mobile](docs/screenshots/landing-mobile.png)

To regenerate screenshots after UI changes:

```bash
npm run build
npm run screenshots
```

---

## License

This project was developed as a Computer Engineering capstone / research demonstration. Use and adapt it for educational purposes.

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes
4. Push and open a Pull Request

For detailed development steps, see [docs/GUIDE.md](docs/GUIDE.md).
