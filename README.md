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

## Controls and scoring

Choose Tap or Swipe for mobile in Settings. Swipe left or right selects a branch; Tap toggles it. On PC, click, press Space, or use the arrow keys. During play, the left HUD shows the level and pace, the centre shows distance in km, the distance best, and earned points, and the right shows camera and pause. A world unit equals ten metres of forward distance. Distance is independent of junction and bonus points. Historical point rankings are preserved; the new distance leaderboard starts with verified new submissions. Sound effects and music can be adjusted in Pause.

## Versions

`main` and `game/rail` contain the rail game. The other playable versions are preserved on `game/classic`, `game/3d`, and `game/traffic`.

## Deployment

The app is built into `dist/` with relative asset URLs. A static host should publish the contents of `dist/`, not the repository source. For GitHub Pages, select **GitHub Actions** as the Pages source. The workflow checks pull requests and deploys updates to `main` after formatting, lint, unit tests, browser tests, and the production build pass.

## Optional shared leaderboard

The Switchyard GitHub Pages deployment uses the managed Supabase project by
default. Other deployments can configure their own Supabase project. Local play
and local personal bests still work without a backend. Players create a profile with a public name and avatar; each device competes under a random private ID, without a login. Profile changes pending a backend upgrade or network recovery are saved locally and retried when the game opens.

1. Apply the migrations in `supabase/migrations/` to a dedicated Supabase project. Apply the player profiles migration before deploying the updated Edge Function.
2. Deploy `supabase/functions/leaderboard` with both files in
   `supabase/functions/_shared`. The function is publicly callable (JWT
   verification off); it checks the full deterministic replay before writing a
   score. The database itself denies direct anonymous writes and reads.
3. For an alternative deployment, set GitHub repository Actions variables `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_PUBLISHABLE_KEY` to the project URL and public publishable key.
   Never put the service-role or secret key into the client, GitHub variables or
   source. The function uses its server-only environment variables and validates
   the public API key before handling requests.
4. Run the Pages workflow. The game link does not change.

The server saves only each device's best verified result and returns the top ten names, avatars, scores and stages after the profile backend upgrade. Invincible runs never produce a replay. Runs longer
than the replay limits keep their local score but cannot be ranked online. Replay
verification rejects fabricated score values, but does not prevent automated
players from producing valid run inputs. Device IDs are not accounts and can be
lost when browser data is cleared.

When rules change, update `supabase/functions/_shared/simulation.mjs` and
`supabase/functions/_shared/replay.mjs` from the matching `src/` files and
increment the replay version for incompatible changes. Unit tests detect drift.

### Garage and Ghost Train

Complete normal runs to earn a separate wallet balance equal to your collected points. Spend wallet points on cosmetic locomotives in Train shop; the balance, purchases and equipped train persist in local browser storage on that device. Rankings and personal bests are not spent. Ghost Train runs earn no wallet points, and existing personal bests are not retroactively credited. Five taps on the logo reveal Cheat codes; GHOSTTRAIN enables a crimson psychedelic railway with non-fatal wrecks and returns to the menu. NORMAL restores regular play.
