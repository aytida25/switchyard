import React from 'react';
import { recoveryCode } from './progress.mjs';

export function Recovery({ profile, progress, restore, reset, back }) {
  const [showCode, setShowCode] = React.useState(false);
  const [code, setCode] = React.useState('');
  const [replace, setReplace] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [message, setMessage] = React.useState('');
  const blocked = Boolean(progress?.pending || profile.pendingSync);
  async function recover(event) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      await restore(code);
    } catch (error) {
      setMessage(
        error.status === 401
          ? 'Recovery code not recognized. Check the code; deleted accounts cannot be restored.'
          : error.message,
      );
      setBusy(false);
    }
  }
  return (
    <div className="menu-help profile-panel" aria-label="Account recovery">
      <div className="panel-heading">
        <h2>Account recovery</h2>
        <button className="menu-back compact" onClick={back} disabled={busy}>
          Back
        </button>
      </div>
      <p>Keep your distance records, points and trains when you change devices.</p>
      {!progress?.unavailable && (
        <>
          <button
            className="secondary"
            onClick={() => setShowCode(!showCode)}
            disabled={!profile.registered}
          >
            {showCode ? 'Hide recovery code' : 'Show my recovery code'}
          </button>
          {!profile.registered && <p>Connect once to create your cloud profile.</p>}
          {showCode && (
            <>
              <p>Keep this code private. Anyone who has it can access your game profile.</p>
              <input
                aria-label="My recovery code"
                readOnly
                value={recoveryCode(profile)}
                onFocus={(e) => e.target.select()}
              />
              <button
                className="secondary"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(recoveryCode(profile));
                    setMessage('Code copied.');
                  } catch {
                    setMessage('Select and copy the code manually.');
                  }
                }}
              >
                Copy code
              </button>
            </>
          )}
        </>
      )}
      <form className="recovery-form" onSubmit={recover}>
        <label htmlFor="restore-code">Restore another device</label>
        <input
          id="restore-code"
          type="password"
          autoComplete="off"
          spellCheck={false}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste recovery code"
          disabled={busy}
        />
        <label className="recovery-confirm">
          <input type="checkbox" checked={replace} onChange={(e) => setReplace(e.target.checked)} />
          Replace this device's active profile (accounts will not merge).
        </label>
        {blocked && !progress?.unavailable && (
          <p>Sync pending changes and runs before switching profiles.</p>
        )}
        <button
          className="primary"
          type="submit"
          disabled={busy || !replace || !code.trim() || (blocked && !progress?.unavailable)}
        >
          {busy ? 'Restoring…' : 'Restore profile'}
        </button>
      </form>
      {progress?.unavailable && (
        <>
          <p>
            This profile is no longer recognized. Start a new guest if you cannot restore it.
            Unsynced progress from the removed profile will be discarded.
          </p>
          <button
            className="secondary"
            disabled={!replace || busy}
            onClick={() => {
              try {
                reset();
              } catch (error) {
                setMessage(error.message);
              }
            }}
          >
            Start new guest
          </button>
        </>
      )}
      {message && <p role="status">{message}</p>}
    </div>
  );
}
