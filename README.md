# Switchyard Rail

The rail version of Switchyard, built with React, Three.js, and Vite.

## Development

Requires Node.js 22.13 or newer on the 22 release line, or Node.js 24 or newer.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To check a production build:

```sh
npm test
npm run build
npm run preview
```

Run `npm run check` to check formatting, lint the code, run the unit tests, and build the app. Use `npm run format` to apply the project's spacing and indentation rules.

Browser tests use Playwright. Install a browser with `npx playwright install chromium`, then run `npm run test:browser` after building. You can set `SWITCHYARD_BROWSER=msedge` or `chrome` to use an installed browser, and `SWITCHYARD_TEST_PORT` to choose a free preview port (default: 4173).

## Code layout

- `src/App.jsx` and `src/useSwitchyard.js` connect the React interface to the game controller.
- `src/controller.mjs` handles input, game states, animation frames, audio, and saved preferences.
- `src/simulation.mjs` defines deterministic track generation, movement, collisions, and scoring.
- `src/world3d.mjs`, `src/scenery.mjs`, and `src/trainModels.mjs` render the Three.js world. `src/renderer.mjs` provides the Canvas fallback.
- `src/sound.mjs` and `src/music.mjs` manage the existing synthesized audio.
- `tests/` covers simulation and controller behavior. `browser-tests/` checks controls, rendering, audio, and layout.

The game runs entirely in the browser. High scores and preferences use local storage when available; no backend or database is required.

## Versions

`main` and `game/rail` contain the rail game. The other playable versions are preserved on `game/classic`, `game/3d`, and `game/traffic`.

## Deployment

The app is built into `dist/` with relative asset URLs. A static host should publish the contents of `dist/`, not the repository source. For GitHub Pages, select **GitHub Actions** as the Pages source. The workflow checks pull requests and deploys updates to `main` after formatting, lint, unit tests, browser tests, and the production build pass.
