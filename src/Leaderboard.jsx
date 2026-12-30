import React from 'react';
import { getLeaderboard, leaderboardConfigured, submitScore } from './leaderboardClient.mjs';
import { formatDistance } from './shop.mjs';
import { Avatar } from './Profile.jsx';

export function Leaderboard({ back }) {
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

export function ScoreSubmission({ state, profile }) {
  const [status, setStatus] = React.useState('');
  const [attempt, setAttempt] = React.useState(0);
  const proof = state.completedReplay;
  React.useEffect(() => {
    if (!leaderboardConfigured || state.invincible || !profile || !proof) return;
    let active = true;
    submitScore(profile, proof)
      .then(() => {
        if (active) setStatus('saved');
      })
      .catch(() => {
        if (active) setStatus('failed');
      });
    return () => {
      active = false;
    };
  }, [profile, proof, state.invincible, attempt]);
  if (state.invincible) return <p className="score-status">Practice run · not ranked</p>;
  if (!leaderboardConfigured || state.distance <= 0) return null;
  if (!profile)
    return <p className="score-status">Create your player profile to join the leaderboard.</p>;
  if (!proof) return <p className="score-status">This run is not eligible for online ranking.</p>;
  if (status === 'failed')
    return (
      <button
        className="secondary score-status"
        onClick={() => {
          setStatus('');
          setAttempt((value) => value + 1);
        }}
      >
        Score not saved · Retry
      </button>
    );
  return (
    <p className="score-status" role="status">
      {status === 'saved' ? 'Leaderboard distance submitted' : 'Verifying run…'}
    </p>
  );
}
