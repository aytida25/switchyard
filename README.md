# Switchyard Traffic — v0.6 experiment

An alternate version of Switchyard 3D, built with React, Vite and Three.js. The original 2D game and v0.5 preview stay unchanged.

## Gameplay
- Two parallel tracks for free lane dodging alternating with branching junctions.
- Opposing trains move continuously at varying speeds, some with wagons. The same positions drive collision and visuals.
- Tap anywhere or Space to toggle tracks. Swipe sideways or press the left/right arrows to choose a track. At junctions, select before the fork. Use the camera button for steady or cinematic view.
- Avoid the entire length of each train; close successful dodges award bonus points. Timed amber crossings and cargo routes remain available at junctions.
- The dynamic camera holds an overview for traffic zones and returns to scenic transitions in safe junction intervals.
- Fallback 2D renderer supports the same traffic simulation. Scores are saved separately from the previous version.

Opponent speed follows a fraction of the player's world speed. This makes traffic flow faster at later stages and preserves predictable, survivable encounter spacing without an independent physics timeline.

## Run locally

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

Browser checks: install Chromium with `npx playwright install chromium` and run `npm run test:browser` after the build.
