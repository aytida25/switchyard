# Switchyard — Railway Junctions v0.12

A new prototype based on the original Switchyard 3D, with realistic rail-following oncoming train encounters. No sideways movement: the switch controls the upcoming fork, then the locomotive and its wagon follow the locked route.

## Features
- A 1.3-second cinematic crash sequence: layered synthesized metal impact, falling rail squeal, debris clinks, music fade, visual-only derailment, smoke and sparks. Reduced-motion mode suppresses crash camera movement.
- Original 16-bar instrumental loop "Window Seat", synthesized in Web Audio (no downloaded music or samples); independent music/FX toggles; speed-dependent rail clatter, engine rumble, directional warning horns and approaching-train sound. Audio begins after a user gesture and is attenuated on pause or hidden tabs.
- Four richly detailed procedural districts (forest, freight yard, snow pass, neon city), distinct lighting, terrain details, train shadows and animated camera showcase on the responsive title screen.
- Original low-poly fleet: Golden Switcher with timber cargo, Ironhaul with coal wagons, Silverline passenger/express, and Ember Steamer for maintenance and timed crossings. Shared geometry, spinning axles, bright headlights and subtle animated exhaust.
- Passenger, freight, express and maintenance trains; some pull multiple wagons. Every opposing train follows connected railway geometry through its encounter.
- Green/red signals, warning horn, elevated bridge branches, short tunnel portals, and timed amber crossings.
- Dynamic camera (default, 17° maximum), Cinematic (27° maximum), and Steady. Camera motion is limited to clear committed routes and goes back to overview before the next junction; reduced-motion preference forces steady mode.
- Close-switch bonus with brief slow motion only when there is enough time before another decision.
- Separate local high score and camera preference; fallback Canvas renderer keeps the original top-down look.

The train speeds are tied to player progression to preserve predictable, survivable encounters. The rails and 3D scenery implement the concept, not a pixel-for-pixel recreation of the generated concept image.

## Development

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

Browser tests: `npx playwright install chromium` and `npm run test:browser` after building.

The 2D original, V0.5 3D preview, and V0.6 traffic experiment are preserved separately.

### Personal-best celebration
The first score exceeding the saved record in each run triggers a 2.25-second slow-motion sequence, two original steam-whistle calls, musical chimes, steam and confetti. The score is saved immediately, and further improvements are saved without repeating the celebration. A verified-safe simulation step preserves scoring, track choice and train collision rules; the camera returns to overview before the next decision. Steady camera and reduced-motion preferences are respected.
