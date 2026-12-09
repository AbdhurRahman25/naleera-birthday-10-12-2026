# Naleera Birthday Celebration

A mobile-first cinematic birthday surprise built with React, Vite, Tailwind CSS v4, React Three Fiber, Drei, Framer Motion and Canvas Confetti.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Customize
- Change the birthday name and messages in `src/App.jsx`.
- Change colors, spacing and typography in `src/index.css`.
- The 3D cake is generated from Three.js geometry in `src/App.jsx`; no external 3D model or image download is needed.

## Notes
- The sound toggle is a visual control placeholder; this starter project does not include background music.
- The cake can be viewed on mobile. The candle button simulates blowing out the candles and triggers the celebration.
