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

The game simulation and rendering run in the browser. Local preview needs no backend; the hosted game uses Supabase for verified distance records, wallet, garage, and recoverable guest profiles.

## Controls and scoring

Choose Tap or Swipe for mobile in Settings. Swipe left or right selects a branch; Tap toggles it. On PC, click, press Space, or use the arrow keys. During play, the left HUD shows the level and pace, the centre shows distance in km, the distance best, and earned points, and the right shows camera and pause. A world unit equals ten metres of forward distance. Distance is independent of junction and bonus points. Historical point rankings are preserved; the new distance leaderboard starts with verified new submissions. Sound effects and music can be adjusted in Pause.

## Presentation

District lighting, fog, ground colours, and optional HDRI skies blend over four track sections. The Overhead camera mode offers a closer top-down view and automatically pulls out for upcoming junctions. The player locomotive pulls four connected coaches along the actual rail route. The additional coaches are visual only, retaining the existing two-body collision and ranked replay rules.

The 3D rolling stock uses [Kenney Train Kit 1.1](https://kenney.nl/assets/train-kit), CC0 licensed. The models are bundled locally, loaded on demand, and fall back to the existing procedural models if unavailable. See `public/models/kenney/LICENSE.txt` and `manifest.json` for the license and verified asset provenance. Existing shop names, prices, and unlocks are unchanged.

## Versions

`main` and `game/rail` contain the rail game. The other playable versions are preserved on `game/classic`, `game/3d`, and `game/traffic`.

## Deployment

The app is built into `dist/` with relative asset URLs. A static host should publish the contents of `dist/`, not the repository source. For GitHub Pages, select **GitHub Actions** as the Pages source. The workflow checks pull requests and deploys updates to `main` after formatting, lint, unit tests, browser tests, and the production build pass.

## Optional shared leaderboard

The hosted game uses the managed Supabase project. Other deployments can configure
their own project. A guest identity is created without a display name; naming
the profile later publishes its existing verified best. Wallet, owned trains,
and verified scores are synchronized to that identity. In Settings, Account
recovery reveals a private recovery code for another device.

For an independent deployment:

1. Apply the migrations in `supabase/migrations/`, then the reviewed
   `supabase/phase1-progress.sql` and `supabase/phase1-finish.sql`.
2. Deploy `supabase/functions/progress` with the shared simulation and replay
   dependencies. See [Phase 1](docs/phase-1.md) for deployment order and security
   details. The legacy leaderboard endpoint's write RPCs are frozen.
3. Set GitHub Actions variables `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_PUBLISHABLE_KEY`. Never expose a service-role or secret key.
4. Run the Pages workflow.

Verified play uses one pre-issued ranked-run ticket, so a cached ticket supports
one offline ranked run. Without a ticket, local practice is available. Completed
eligible runs are queued for retry; interrupted ranked runs resume from a local
checkpoint. Replay verification checks the server-recomputed results and prevents
duplicate credits, but cannot eliminate all automation.

When ranked rules change, update the shared server simulation and replay format
with a versioned rollout. Tests detect drift between client and server.

### Garage and Ghost Train

Complete normal runs to earn a separate wallet balance equal to your collected points. Spend wallet points on cosmetic locomotives in Train shop; the balance, purchases and equipped train persist on the cloud profile in the hosted game (or locally in preview). Rankings and personal bests are not spent. Ghost Train runs earn no wallet points, and existing personal bests are not retroactively credited. Five taps on the logo reveal Cheat codes; GHOSTTRAIN enables a crimson psychedelic railway with non-fatal wrecks and returns to the menu. NORMAL restores regular play.

### Phase 2: gameplay refinement

**How to play** immediately starts four optional lessons on real track geometry. The train waits before a switch until the correct branch is selected. Training pays no points and changes no record. See [Phase 2 design and acceptance checks](docs/phase-2.md).

**Settings > Speed test** tries the revised Phase 2.2 speed curve (3.4× ceiling) and Phase 2.3 junction phrases on fresh, unranked routes. Paired timed crossings require reading both gauges. Test runs never spend a ranked ticket, change your best, or earn shop points. The current ranked speed rules remain active until the trial is validated. Run `node scripts/benchmark-pace.mjs` to reproduce the seeded comparison.

### Optional graphics

Open **Settings → Graphics** to independently enable displacement, clearcoat, ambient occlusion,
HDRI sky, roughness, planar reflections, particles, volumetric fog, motion blur and colour grading.
The existing particle effects remain on by default; the other effects start off. Preferences are
saved on this device. Textures and HDR skies are procedurally generated, reflections appear on
bridge water, side fog uses a local ray-marched volume, and motion blur is a subtle screen-space
approximation that respects reduced-motion preferences. In 2D fallback only the particle toggle
applies. Graphics choices do not change collision detection, rewards or rankings.
