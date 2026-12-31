# Phase 1: reliable player progress

## Release scope

- A guest receives a randomly generated UUID and a separate 256-bit device secret at first visit. No account or display name is required to play.
- Completed eligible normal runs are queued at the collision or voluntary end-run, before game-over UI. The queue is stored per run and survives a reload. The online/focus events and a 15-second interval retry uploads. An offline run is not an online record until verified.
- The backend stores individual verified runs, one best distance, a points wallet and cosmetic purchases. Exact duplicate run IDs and replay traces cannot credit twice. Database transactions serialize credits and purchases per player.
- Unnamed guests are not in the public list. A later name/appearance edit updates the same identity and publishes its existing best. The public API never returns player IDs or device secrets. A named player sees their own rank even outside the top ten.
- The game still plays locally when offline. Purchases require a successful connection. The previous local-only preview behavior continues when a backend is not configured.
- Ghost Train runs never queue replays, earn spendable points, or set normal ranked results.

## Migration and compatibility

The database script is additive. The previous leaderboard tables and endpoint remain unchanged; unclaimed legacy distance records appear in the new leaderboard. Existing named clients retain their previous private UUID and adopt a new secret. The first registration copies old verified best distance and the legacy profile when available, plus a bounded one-time cosmetic-only wallet snapshot (maximum 10,000 points). Old local wallets were not verifiable, so these grandfathered points are explicitly labeled in the transaction history. The import is a convenience, not evidence of earned competitive skill. All subsequent wallet credits require a verified replay.

Old locally stored best distances cannot be reconstructed as verified runs. They stay local. The previous client cannot update a migrated player's new ledger, so players should reload after release.

## Phase 1a limitations (superseded by the completion section below)

- A current, unfinished run abandoned by closing/reloading the page is not finalized; only completed or deliberately ended runs are submitted. An offline queue can be lost if the browser's data is erased or refuses storage.
- Password/account linking or a recovery flow is a separate step. Device secrets must never be shared publicly. A migrated player retains their existing game on the same browser.
- Replays remain capped by event count, simulated duration and upload size. The replay verifier detects changed claimed metrics, not bots or all synthesized valid inputs. Compact fixed-step replay, server-issued run challenges and abuse rate controls are follow-up foundation tasks.
- Valid but identical replay traces are deduplicated to prevent repeated credit. A future server-issued unique run challenge will remove ambiguity between intentional replay and identical legitimate input.
- Cosmetics are not competitive advantages, have no monetary value, and legacy import is not trusted as proof of play.

## Release sequence (approval required)

1. Review and run the JavaScript and isolated PostgreSQL tests.
2. Generate a migration for the reviewed `supabase/phase1-progress.sql` using the target project's Supabase migration tooling. Apply it to the target only with owner approval.
3. Deploy the separate `progress` Edge Function (JWT gateway verification disabled; the Function and database check the player's independent secret). Verify a test guest, profile publication, idempotent run and purchase, and leaderboard privacy using non-production fixtures/staging.
4. Merge the frontend pull request after backend readiness. The existing frontend uses the old endpoint until this step. Roll back by reverting the frontend if needed; leave data intact.

## Phase 1 completion: reliability and ranked integrity

- Account recovery: a player can reveal/copy a private recovery code from Account recovery and restore that same profile on a second device. The server checks the existing identity; recovery never creates a new account. Require explicit replacement and synced pending changes before switching. Accounts are not merged. If a deleted identity is rejected, the player can explicitly start a new guest, without importing its old wallet or best.
- Interrupted normal runs: save a fixed-step trace locally approximately every two seconds, on pause and page hide. Reload restores the latest valid interrupted run paused; the player can resume or voluntarily end it. The stable run ID protects against duplicate credit. Browser-storage loss, simultaneous tabs, and abrupt process termination still impose limits.
- Version 4 uses a 30Hz deterministic simulation, compact switch-tick positions and a 45-minute simulation cap (ends cleanly at the cap). The server reconstructs distance and points, not trusting the client totals. Rendering and slow-motion remain independent. Ghost Train remains local practice.
- One server-issued unpredictable ticket is cached ahead of time for immediate play, including one offline ranked run. A first-time offline guest or player without a ticket can play unranked practice, with no spendable points or ranked best. Reconnect to replenish tickets. Tickets expire after seven days. A run's verified duration cannot substantially exceed the ticket's elapsed wall time. Each player may issue or authorize up to 30 requests per minute.
- This is stronger integrity, not complete bot prevention: skilled scripted inputs can still pass replay verification, and identity-specific limits are not an IP-level abuse solution. Previously queued v1–3 proofs remain accepted for 14 days after migration; the older unauthenticated leaderboard write RPCs are frozen immediately. Existing records remain readable. Fresh v4 guests cannot import arbitrary local garage points; legacy clients retain their migration allowance for the same 14 days.
- Deploy in this order **after owner approval**: apply `supabase/phase1-finish.sql` as a new migration, deploy the updated `progress` function, verify the live API's issue/state/authorization behavior using an isolated test guest only with approval, then merge the web PR. Keep the old frontend until backend readiness. A cached older page continues to submit v1–3 proofs during the upgrade window. Do not delete historical ledger rows during rollback.
