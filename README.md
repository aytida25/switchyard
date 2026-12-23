# Switchyard — React migration (V0.4)

The same endless arcade game, reorganized as a React + Vite application.
The current 2D version remains playable on GitHub Pages until this migration is built and verified.

## Development

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

The production build is generated into `dist/`. Vite uses a relative base path for project-based GitHub Pages.

## Architecture

- `src/App.jsx`: HUD, start, pause and game-over components, touch controls.
- `src/useSwitchyard.js`: React hook that mounts and disposes the game.
- `src/controller.mjs`: input, game loop, save preferences and read-only UI snapshots.
- `src/simulation.mjs`: deterministic track generation, route locks, collision rules, score and progression.
- `src/renderer.mjs`: Canvas 2D drawing and effects. The renderer factory can later be replaced by a Three.js implementation.
- `src/sound.mjs`: synthesized original sound cues.
- `tests/simulation.test.mjs`: deterministic gameplay regression tests.

## 3D roadmap

A cinematic elevated camera that remains readable at junctions and smoothly changes during bridges, tunnels and milestones. Reuse the simulation, controller and React HUD; replace the renderer with a 3D implementation.

## Controls

Tap or press Space to switch the next junction. Green is clear, red blocked, amber is a timed crossing worth four points. Scores and preferences stay on the device; there is no player telemetry.
