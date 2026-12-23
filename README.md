# Switchyard 3D — v0.5 prototype

An original endless railway game, built with React, Vite and Three.js. The previous 2D game is preserved. This version adds a real WebGL renderer and camera director while retaining deterministic one-tap gameplay.

## Run locally

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

Browser checks: `npx playwright install chromium`, then `npm run test:browser` after building.

## Controls

Tap anywhere on the gameplay surface, use the Switch Track button, or press Space. Left/right arrows choose the upcoming branch directly. Green: clear. Red: blocked. Amber: timed crossing (arrive while the forecast needle is green). Camera icon toggles dynamic/steady view, and Escape or P pauses. High scores and settings are stored locally. Unsupported WebGL automatically falls back to the original Canvas 2D renderer.

## What is new

- Original low-poly 3D locomotive and wagon, rails and sleepers, signs and hazards.
- Forest, freight yard, snowy viaducts and neon city scenery; milestones reuse the existing progression.
- Cinematic camera automatically returns to an elevated, readable overview for upcoming choices. The steady option and system reduced-motion preference disable scenic shifts.
- Recycled section meshes, batched static geometry, floating origin, capped render resolution, fog and lighting.
- Existing score, speed, timed crossings and pause logic remain unchanged.

## Architecture

React HUD lives in App.jsx. Simulation, controller and renderer are independent.
Three.js is used directly through the renderer interface, so the React UI does not rerender at 60fps. `camera.mjs` is a pure camera policy and `world3d.mjs` implements the WebGL renderer. `preferredRenderer.mjs` manages the 2D fallback. The 3D prototype remains an experimental preview.
