# Switchyard Rail

The rail version of Switchyard, built with React, Three.js, and Vite.

## Development

Requires Node.js 22 or newer.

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

Browser tests use Playwright. Install a browser with `npx playwright install chromium`, then run `npm run test:browser` after building.

## Versions

`main` and `game/rail` contain the rail game. The other playable versions are preserved on `game/classic`, `game/3d`, and `game/traffic`.

## Deployment

The app is built into `dist/` with relative asset URLs. A static host should publish the contents of `dist/`, not the repository source. For GitHub Pages, select **GitHub Actions** as the Pages source; the workflow on `main` builds and deploys the app.
