# LabVerse AI

**Learn by Doing. Experiment Without Limits.**

LabVerse AI is an immersive, AI-assisted virtual science laboratory designed to make practical STEM learning more accessible. Students can explore scientific concepts through interactive simulations and guided explanations.

## Current MVP

- Interactive Ohm's Law simulator with adjustable voltage and resistance.
- Real-time current calculation using **I = V / R**.
- Circuit visualization with live component values.
- Rule-based instructor demo that explains the relationship between voltage, resistance and current.
- Responsive student dashboard and experiment discovery cards.

> The instructor is currently a transparent rule-based demo, not a live generative AI integration. The 3D/AR/VR lab experiences are planned extensions and are not yet implemented.

## Run locally

Requirements: Node.js 20+

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Tech stack

- React + TypeScript + Vite
- Custom responsive CSS
- Lucide icons
- Three.js dependency reserved for upcoming interactive 3D labs

## Roadmap

1. Add guided experiment steps and knowledge checks.
2. Add more physics and chemistry simulations.
3. Integrate an optional AI tutor with a secure backend (never expose API keys in frontend code).
4. Add interactive 3D models and accessible learning progress.

## Educational note

The Ohm's Law simulator uses the ideal relationship between voltage, resistance and current. It is an educational model, not a physical electrical safety guide.

## License

MIT