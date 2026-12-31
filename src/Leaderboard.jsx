import React from 'react';
import { getLeaderboard, leaderboardConfigured } from './leaderboardClient.mjs';
import { formatDistance } from './shop.mjs';
import { Avatar } from './Profile.jsx';

export function Leaderboard({ back, progress, profile }) {
  const [scores, setScores] = React.useState(null);
  const [refresh, setRefresh] = React.useState(0);
  const [loadError, setLoadError] = React.useState(false);
  React.useEffect(() => {
    if (!leaderboardConfigured) return;
    let active = true;
    getLeaderboard()
      .then((rows) => {
        if (active) setScores(rows);
      })
      .catch(() => {
        if (active) setLoadError(true);
      });
    return () => {
      active = false;
    };
  }, [refresh]);

  return (
    <div className="leaderboard-panel menu-help" aria-label="Global leaderboard">
      <div className="leaderboard-heading">
        <h2>Leaderboard</h2>
        <button className="menu-back leaderboard-close" onClick={back} autoFocus>
          Back
        </button>
      </div>
      {!leaderboardConfigured ? (
        <p>Online leaderboard is unavailable in this preview. Local personal bests still work.</p>
      ) : (
        <div className="leaderboard-list" aria-live="polite">
          {progress?.snapshot && (
            <div className="leaderboard-empty">
              <p>Your verified best: {formatDistance(progress.snapshot.bestDistance)}</p>
              <p>
                {profile?.nickname
                  ? progress.snapshot.rank
                    ? 'Your rank: #' + progress.snapshot.rank
                    : 'Complete a run to rank.'
                  : 'Guest results are saved privately. Choose a name to appear on the leaderboard.'}
              </p>
            </div>
          )}
          {progress?.pending > 0 && <p>{progress.pending} run(s) awaiting sync.</p>}
          {loadError ? (
            <div className="leaderboard-empty">
              <p>Could not load scores.</p>
              <button
                className="menu-back"
                onClick={() => {
                  setLoadError(false);
                  setScores(null);
                  setRefresh((value) => value + 1);
                }}
              >
                Retry
              </button>
            </div>
          ) : scores === null ? (
            <p>Loading scores…</p>
          ) : scores.length === 0 ? (
            <p>No distance records yet. Be the first!</p>
          ) : (
            <table>
              <caption className="leaderboard-caption">Top 10 players</caption>
              <thead>
                <tr>
                  <th scope="col">Rank</th>
                  <th scope="col">Player</th>
                  <th scope="col">Distance</th>
                </tr>
              </thead>
              <tbody>
                {scores.map((entry, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>
                      <div className="leaderboard-player">
                        <Avatar id={entry.avatar} size="small" />
                        <span>{entry.nickname}</span>
                      </div>
                    </td>
                    <td>{formatDistance(entry.distance_meters)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

export function ScoreSubmission({ state, profile, progress }) {
  if (state.invincible || state.practice)
    return <p className="score-status">Practice run · no ranked distance or spendable points</p>;
  if (!leaderboardConfigured || state.distance <= 0) return null;
  if (!state.completedReplay)
    return <p className="score-status">This run is not eligible for online ranking.</p>;
  if (!state.completedRunId)
    return <p className="score-status">Could not queue this run. Local best retained.</p>;
  const receipt = progress?.receipts?.[state.completedRunId];
  const label =
    receipt === 'saved'
      ? profile?.nickname
        ? 'Distance and points saved'
        : 'Guest result saved privately · name your profile anytime'
      : receipt === 'rejected'
        ? 'Run could not be verified · local best retained'
        : 'Run queued · will sync automatically';
  return (
    <p className="score-status" role="status">
      {label}
    </p>
  );
}
