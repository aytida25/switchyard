import React from 'react';
import {
  getLeaderboard,
  leaderboardConfigured,
  readProfile,
  removeProfile,
  saveProfile,
  submitScore,
} from './leaderboardClient.mjs';

export function Leaderboard({ back }) {
  const [profile, setProfile] = React.useState(readProfile);
  const [nickname, setNickname] = React.useState(profile?.nickname ?? '');
  const [scores, setScores] = React.useState(null);
  const [message, setMessage] = React.useState('');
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
        <p>Online leaderboard setup is pending. Local personal bests still work.</p>
      ) : (
        <>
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
              <p>No scores yet. Be the first!</p>
            ) : (
              <table>
                <caption className="leaderboard-caption">Top 10 players</caption>
                <thead>
                  <tr>
                    <th scope="col">Rank</th>
                    <th scope="col">Player</th>
                    <th scope="col">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {scores.map((entry, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>{entry.nickname}</td>
                      <td>{entry.score.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <form
            className="leaderboard-profile"
            onSubmit={(event) => {
              event.preventDefault();
              try {
                setProfile(saveProfile(nickname));
                setMessage('Competition enabled.');
              } catch (error) {
                setMessage(error.message);
              }
            }}
          >
            <label htmlFor="player-nickname">Public nickname</label>
            <div className="leaderboard-input-row">
              <input
                id="player-nickname"
                value={nickname}
                onChange={(event) => setNickname(event.target.value)}
                maxLength={20}
                autoComplete="off"
                placeholder="Your nickname"
              />
              <button type="submit" className="menu-back" disabled={nickname.trim().length < 2}>
                Save
              </button>
            </div>
            <p>
              {profile
                ? 'Competing as ' + profile.nickname + '. Future normal runs submit automatically.'
                : 'Save a nickname to submit your normal runs publicly. No account required.'}
            </p>
            {profile && (
              <button
                type="button"
                className="menu-back"
                onClick={() => {
                  try {
                    removeProfile();
                    setProfile(null);
                    setMessage('Future scores will stay on this device.');
                  } catch {
                    setMessage('Could not update your preference.');
                  }
                }}
              >
                Stop competing
              </button>
            )}
            {message && <p role="status">{message}</p>}
          </form>
        </>
      )}
    </div>
  );
}

export function ScoreSubmission({ state }) {
  const [profile] = React.useState(readProfile);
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

  if (!leaderboardConfigured || state.score <= 0) return null;
  if (state.invincible) return <p className="score-status">Practice run · not ranked</p>;
  if (!profile)
    return <p className="score-status">Choose a nickname in Leaderboard to compete.</p>;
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
      {status === 'saved' ? 'Leaderboard score submitted' : 'Verifying score…'}
    </p>
  );
}
