# Phase 2: gameplay refinement

Phase 1 established reliable identity, progress, wallet, recovery and ranked
replay. Phase 2 makes the actual game easier to learn, fairer to read and more
interesting to master. We should not rebalance rules before we have a baseline.

## 2.1: The first five minutes

The player fantasy is operating a fast locomotive: read a junction, choose a
branch before the switch locks, then watch the train commit. Skill comes from
reading ahead and weighing optional rewards, not operating a menu.

| Elapsed time (target, not a forced timer) | Player experience                                                                                                                        | Design intent                                                                                          |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 0–15 s                                    | Clear main menu; Play remains the obvious action. Account recovery is under Settings. A player can open How to play without registering. | Respect returning players; avoid clutter and mandatory sign-up.                                        |
| 15–75 s                                   | Optional guided practice on real railway geometry. Four lessons: right safe branch, left safe branch, bonus cargo, amber crossing.       | Learn both directions and read track colors; use the same tap/swipe/keyboard controls as ranked games. |
| 75–120 s                                  | Complete practice and return to the main menu. Start a normal run, no forced tutorial.                                                   | Clearly distinguish training from ranked runs; no practice points are spendable.                       |
| 2–3 min                                   | Play normal routes; observe the first district transition and increasing pace. A short failed run is an understandable learning attempt. | Recognize progress in distance, not just points.                                                       |
| 3–5 min                                   | Retry, improve distance, experiment with safe bonus cargo and amber risk. Check the personal best or garage after the run.               | Encourage one more run without forcing purchases or account creation.                                  |

### Guided practice design

- Open **How to play** from the main menu to immediately start guided practice. Always replayable,
  optional and available without the network; the primary Play action stays
  unchanged for experienced players.
- Use the existing deterministic route seed 2: clear right, clear left, cargo
  right, timed right at an amber crossing. The guide reads the same predicted
  arrival as the gauge: green teaches the +4-point timed branch, red recommends
  the always-clear branch. In normal play the timed reward remains optional.
- A compact bottom guide presents a direction arrow, track cue and one action.
  The train approaches at a reduced pace and waits before the switch if the
  correct branch has not been selected. No pop-up blocks the track or forces
  instant reading. The actual track switch, lock and physics are unchanged.
- Use the same camera, audio settings, train model and input handlers as normal
  gameplay. Pausing or closing practice cannot credit a ranked run, consume a
  ticket, change a personal best, or award wallet points. Practice is a short
  repeatable lesson, not an interrupted ranked run.
- Finish only after the fourth junction is cleared. Offer replay practice or
  return to the main menu. Do not automatically start a competitive run.
- Recovery is a subpage of Settings; Back returns to Settings, and the code
  remains hidden until deliberately revealed.

### Baseline from the current simulation

An ideal safe-branch route at seed 2, advanced at 30 Hz without UI slow motion,
reaches levels 2–5 at approximately 34, 54, 68 and 80 simulated seconds. The
corresponding distances are 2.73, 5.33, 7.93 and 10.53 km. The interval for a
26-world-unit segment shrinks from approximately 2.39 s at level 2 to 1.16 s at
level 5. Leaving the initial unsafe branch selected causes a collision at about
4.26 s / 0.256 km. These are simulation observations, not measured human
reaction times; they identify the urgency of onboarding and speed calibration.

### Acceptance checks

1. New player can locate, start, exit, repeat and finish guided practice using
   the existing mobile or desktop controls.
2. Wrong branch stops before the switch without a collision; selecting the
   correct branch resumes movement. All four lessons teach distinct decisions.
3. Tutorial requires no cloud ticket and cannot update wallet, best or outbox;
   normal ranked mode and invincible mode are unaffected when returning.
4. Layout leaves the gameplay surface, top HUD, camera and pause accessible in
   portrait and landscape. No permanent guide in normal play.
5. Account recovery is reachable from Settings (not a main-menu button);
   navigating back hides the revealed code and preserves preferences.

## Next milestones (separate reviewable changes)

| Milestone                                   | Design and implementation                                                                                                           | Validation                                                                                             |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 2.2 Difficulty and speed                    | Measure human reaction time and run-length distribution; tune speed ramp and minimum readable decision window.                      | No sudden spikes; consistent reaction windows, compare baseline and candidate on fixed seeds.          |
| 2.3 Track generation and collision fairness | Constrain unfair sequences, provide safe branches, validate collision envelopes and timing; introduce patterns only where readable. | Seeded stress suite, safe-route completion, near-miss checks, deterministic versioned rules.           |
| 2.4 Camera, controls and feedback           | Readable approach framing, predictable tap/swipe/keyboard, clear crash reasons, risk/reward signals.                                | Phone portrait/landscape, 2D fallback, desktop, reduced-motion checks.                                 |
| 2.5 Playtesting and balancing               | Test with first-time and returning players; tune reward pacing with score/shop data.                                                | Record first-clear rate, sessions, failure reasons, and time-to-first-record from consented playtests. |

Rule changes in 2.2 and 2.3 require a replay-version and backend compatibility
plan before release. This milestone intentionally changes no ranked physics,
scoring, database, or verification rules.

## 2.2: Difficulty and speed trial

### Game design goals

- Build challenge gradually with reading and decision-making, not simply
  faster movement. Keep the familiar starting speed of 1.0×.
- Set an initial target of at least 1.5 simulated seconds between switch locks,
  even with the shortest spacing in current track geometry. This is a design
  target, not a measured human reaction time or a guarantee of visual cue time.
- Keep the acceleration continuous: no speed jump when crossing a stage or
  collecting cargo. Reach a hard ceiling of 2.6× near 19 km. Later difficulty
  should come from readable patterns, not endlessly shrinking switch windows.

### Playable candidate

Use **Settings > Speed test** to try the candidate curve on a repeatable seed
(2), with normal collisions, cargo, timed crossings, mobile controls and
camera. It is a regular endless run, not the four-lesson guided tutorial.
The speed gauge fills toward the trial ceiling. Retry keeps the same seed,
so a player can compare attempts. No new ticket is consumed; no checkpoint,
best, leaderboard result or shop balance is changed. Returning to Play uses
the existing ranked curve and restores the prior cheat preference.

The trial uses the existing 30 Hz fixed-step clock and unchanged collision
rules. Only the speed formula changes on this path. Normal ranked runs,
legacy proofs and in-progress checkpoints still use the original formula.

### Measured comparison

Seed 2, ideal safe-branch driver at 30 Hz, no rendering slowdown or delay:

| Level entry | Distance | Current speed | Trial speed | Current segment time | Trial segment time |
| ----------- | -------- | ------------- | ----------- | -------------------- | ------------------ |
| 2           | 2.73 km  | 1.88×         | 1.59×       | 2.39 s               | 2.81 s             |
| 3           | 5.33 km  | 2.72×         | 2.00×       | 1.65 s               | 2.24 s             |
| 4           | 7.93 km  | 3.44×         | 2.28×       | 1.30 s               | 1.96 s             |
| 5           | 10.53 km | 3.87×         | 2.46×       | 1.16 s               | 1.82 s             |
| 6           | 13.13 km | 4.17×         | 2.55×       | 1.07 s               | 1.76 s             |
| 10          | 23.53 km | 4.89×         | 2.60×       | 0.92 s               | 1.72 s             |

The segment time is 26 world units divided by speed at the level entry,
not time from actually noticing a cue. Across seeds 1–32, all 32 ideal
safe-branch runs cleared 100 junctions with each curve; shortest measured
lock-to-lock interval was 0.80 s on current rules and 1.53 s on the trial.
Reproduce with `node scripts/benchmark-pace.mjs`.

### Playtest and release gate

- Try three runs on the phone using the same camera and controls. Record
  distance, failure reason and whether levels 1–3 feel slow, comfortable or
  abrupt. Try tap and swipe separately; avoid treating ideal simulation
  results as human feedback.
- Compare against normal Play, including the first district change.
- Do not promote the new curve to ranked until we decide how to compare old
  and new leaderboard records. A ranked rollout requires a versioned proof
  and server-issued ticket, old checkpoint compatibility, and backend-first
  deployment; no database migration is needed for this test.

## 2.2 trial 2 / 2.3 prototype: playtest feedback

First user playtest: easily reached 20 km. User identified all three causes:
pace too slow, safe track choice too obvious, and repeated obstacles. Preserve
the first trial above as a historical baseline; it is now superseded in Speed
test by a harder unranked candidate.

### Difficulty decisions

- The first trial capped speed at 2.6×; the revised trial starts at 1.0×,
  builds pressure from 2 km, and smoothly reaches 3.4× near 16 km.
  Faster than trial 1 without restoring the old unbounded ramp.
- Fresh seed every trial attempt. First four encounters introduce the existing
  mechanics. From junction 10, mix six-junction phrases (traffic, cargo,
  single timed crossing) with different timings and route sides. From
  junction 22, introduce paired crossings alongside the existing encounters.
  Track signals remain truthful and readable; hiding information is not
  difficulty.
- Paired crossing: both tracks are amber, each with an independent gauge.
  The second crossing is a quarter cycle out of phase with the first:
  at every possible arrival, at least one branch is open. The widest
  geometry keeps the two shuttle tracks separated. No static safe branch;
  make the player compare predicted arrivals. Trial forecast projects the
  actual fixed-step acceleration to the collision line. Colored needles
  and exact ring boundaries agree with the prediction in both renderers.
- Preview only; Play, legacy proofs, saved runs, points and rankings use the
  same classic routes and original speed formula. No production database
  changes. If a paired crossing later goes into ranked play, the mandatory
  timed bonus will need an economy review and versioned proof/route rules.

| Level entry | Trial 1 | Trial 2 | Trial 2 nominal segment time |
| ----------- | ------- | ------- | ---------------------------- |
| 2           | 1.59×   | 1.69×   | 2.65 s                       |
| 3           | 2.00×   | 2.26×   | 1.99 s                       |
| 4           | 2.28×   | 2.74×   | 1.64 s                       |
| 5           | 2.46×   | 3.12×   | 1.44 s                       |
| 6           | 2.55×   | 3.35×   | 1.34 s                       |
| 8           | 2.60×   | 3.40×   | 1.32 s                       |

The ideal driver clears 100 junctions in all 64 tested trial seeds, with
a minimum measured switch lock interval of 1.167 s. Test paired phase
windows analytically and at sampled phases; test open and blocked collision
outcomes on both branches. This is a challenge target for experienced players
and not a human readability guarantee. Continue phone playtests, specifically
first paired-crossing readability and distance distribution before ranked
promotion.
