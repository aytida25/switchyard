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

- Open **How to play > Guided practice** from the main menu. Always replayable,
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
