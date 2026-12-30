import React from 'react';
import { useSwitchyard } from './useSwitchyard.js';
import { Leaderboard, ScoreSubmission } from './Leaderboard.jsx';

function Icon({ children, size = 20 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function RailMark() {
  return (
    <svg
      viewBox="0 0 28 28"
      width="25"
      height="25"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="7" y="4" width="14" height="17" rx="4" />
      <rect x="10" y="7" width="8" height="5" rx="1.5" />
      <path d="M7 15h14M10 21l-3 4m11-4 3 4M8.5 23h11" />
      <circle cx="10.5" cy="18" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="18" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SoundIcon({ enabled }) {
  return (
    <Icon>
      <path d="M3 9h4l5-4v14l-5-4H3z" />
      {enabled ? (
        <path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" />
      ) : (
        <path d="m16 9 5 6m0-6-5 6" />
      )}
    </Icon>
  );
}

function MusicIcon({ enabled }) {
  return (
    <Icon>
      <path d="M9 17V5l11-2v12M9 8l11-2" />
      <ellipse cx="6" cy="18" rx="3" ry="2" />
      <ellipse cx="17" cy="16" rx="3" ry="2" />
      {!enabled && <path d="m3 3 18 18" />}
    </Icon>
  );
}

function PlayIcon() {
  return (
    <Icon>
      <path d="m9 5 11 7-11 7z" />
    </Icon>
  );
}

function PauseIcon() {
  return (
    <Icon>
      <path d="M8 5v14M16 5v14" />
    </Icon>
  );
}

function Hud({ state, pause, toggleSound, toggleMusic, toggleCamera, cinematic, rendererMode }) {
  const active = state.mode === 'running';
  return (
    <>
      <div className="hud" inert={!active}>
        <div className="wordmark">
          <div className="railmark">
            <RailMark />
          </div>
          <span>
            SWITCH<span className="mark-accent">YARD</span>
          </span>
        </div>
        <div className="stats">
          <div className="stat">
            <span>{state.invincible ? 'INVINCIBLE' : 'SCORE'}</span>
            <strong>{state.score}</strong>
          </div>
          <div className="stat best">
            <span>{state.invincible ? 'BEST · LOCKED' : 'BEST'}</span>
            <strong>{state.best}</strong>
          </div>
        </div>
        <div className="tools">
          {rendererMode === '3D' && (
            <button
              className="icon-button camera-button"
              aria-label={'Camera: ' + cinematic + '. Change camera mode'}
              title={'Camera: ' + cinematic + ' (tap to change)'}
              onClick={toggleCamera}
              aria-pressed={cinematic !== 'steady'}
            >
              <Icon>
                <rect x="3" y="6" width="13" height="12" rx="2" />
                <path d="m16 10 5-3v10l-5-3" />
              </Icon>
              <small>
                {cinematic === 'dynamic' ? 'DYN' : cinematic === 'cinematic' ? 'CINE' : 'FIX'}
              </small>
            </button>
          )}
          <button
            className="icon-button"
            id="sound"
            aria-label={state.sound ? 'Mute sound' : 'Enable sound'}
            title={state.sound ? 'Mute train effects' : 'Enable train effects'}
            aria-pressed={state.sound}
            onClick={toggleSound}
          >
            <SoundIcon enabled={state.sound} />
          </button>
          <button
            className="icon-button music-button"
            id="music"
            aria-label={state.music ? 'Mute music' : 'Enable music'}
            title={state.music ? 'Mute background music' : 'Enable background music'}
            aria-pressed={state.music}
            onClick={toggleMusic}
          >
            <MusicIcon enabled={state.music} />
          </button>
          <button
            className="icon-button"
            id="pause"
            aria-label={state.mode === 'paused' ? 'Resume game' : 'Pause game'}
            title="Pause or resume"
            disabled={!active && state.mode !== 'paused'}
            onClick={pause}
          >
            {state.mode === 'paused' ? <PlayIcon /> : <PauseIcon />}
          </button>
        </div>
      </div>
      <div id="pace" className="pace" title="Progress to next whole speed multiplier">
        <strong className="stage-name">
          {state.stage} · {state.stageName.toUpperCase()}
        </strong>
        <span className="pace-sep" />
        <span>PACE</span>
        <div id="paceTrack">
          <i id="paceFill" style={{ width: state.progress + '%' }} />
        </div>
        <b id="paceValue">{state.pace}</b>
      </div>
    </>
  );
}
function StartMenu({
  onPlay,
  rendererMode,
  cinematic,
  toggleCamera,
  state,
  toggleSound,
  toggleMusic,
  enterCheat,
}) {
  const [help, setHelp] = React.useState(false);
  const [leaderboard, setLeaderboard] = React.useState(false);
  const [cheats, setCheats] = React.useState(false);
  const [code, setCode] = React.useState('');
  const [message, setMessage] = React.useState('');
  const taps = React.useRef({ count: 0, started: 0 });

  function revealCheats() {
    const now = performance.now();
    if (!taps.current.count || now - taps.current.started > 5000)
      taps.current = { count: 0, started: now };
    if (++taps.current.count >= 5) {
      taps.current = { count: 0, started: now };
      setHelp(false);
      setLeaderboard(false);
      setCheats(true);
      setMessage('');
      setCode('');
    }
  }
  return (
    <section className="start-screen" aria-label="Start game">
      <div className="menu-vignette" aria-hidden="true" />
      <div className="menu-panel">
        <div className="menu-heading">
          <button className="menu-mark" aria-label="Switchyard logo" onClick={revealCheats}>
            <RailMark />
          </button>
        </div>
        <h1>
          Switch<span>yard</span>
          <i>.</i>
        </h1>
        {leaderboard ? (
          <Leaderboard back={() => setLeaderboard(false)} />
        ) : cheats ? (
          <form
            className="menu-cheats menu-help"
            aria-label="Cheat codes"
            onSubmit={(e) => {
              e.preventDefault();
              setMessage(enterCheat(code) ?? 'Game is loading. Try again.');
            }}
          >
            <h2>Cheat codes</h2>
            <label htmlFor="cheat-code">Enter code</label>
            <input
              id="cheat-code"
              autoFocus
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={32}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter cheat code"
            />
            {message && <p role="status">{message}</p>}
            <button className="primary" type="submit" disabled={!code.trim()}>
              Activate
            </button>
            <button className="menu-back" type="button" onClick={() => setCheats(false)}>
              <Icon>
                <path d="m10 5-7 7 7 7M3 12h18" />
              </Icon>
              <span>Back</span>
            </button>
          </form>
        ) : help ? (
          <div className="menu-help" aria-label="How to play">
            <h2>How to play</h2>
            <p>
              Tap or press Space before a fork to choose the next track. Left and right arrows
              select a branch directly.
            </p>
            <div className="menu-rules">
              <div>
                <i className="rule-dot clear" /> Clear track
              </div>
              <div>
                <i className="rule-dot danger" /> Incoming train
              </div>
              <div>
                <i className="rule-dot timed" /> Amber crossing · time it for +4
              </div>
            </div>
            <button className="menu-back" autoFocus onClick={() => setHelp(false)}>
              <Icon>
                <path d="m10 5-7 7 7 7M3 12h18" />
              </Icon>
              <span>Back</span>
            </button>
          </div>
        ) : (
          <>
            <p className="menu-tagline">One train. Endless junctions.</p>
            <div className="menu-record">
              <span>{state.invincible ? 'INVINCIBLE · BEST LOCKED' : 'PERSONAL BEST'}</span>
              <strong>{state.best.toLocaleString()}</strong>
            </div>
            <button className="menu-play" autoFocus onClick={onPlay}>
              <span>Play</span>
              <PlayIcon />
            </button>
            <div className="menu-navigation">
              <button className="menu-help-button" onClick={() => setHelp(true)}>
                How to play
              </button>
              <button className="menu-help-button" onClick={() => setLeaderboard(true)}>
                Leaderboard
              </button>
            </div>
            <div className="menu-settings">
              <button
                onClick={toggleSound}
                aria-label={state.sound ? 'Mute sound' : 'Enable sound'}
              >
                FX <b>{state.sound ? 'On' : 'Off'}</b>
              </button>
              <button
                onClick={toggleMusic}
                aria-label={state.music ? 'Mute music' : 'Enable music'}
              >
                Music <b>{state.music ? 'On' : 'Off'}</b>
              </button>
              {rendererMode === '3D' && (
                <button
                  onClick={toggleCamera}
                  aria-label={'Camera: ' + cinematic + '. Change camera mode'}
                >
                  Camera <b>{cinematic}</b>
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
function PauseMenu({ resume, menu }) {
  return (
    <section className="overlay" role="dialog" aria-modal="true" aria-labelledby="paused-title">
      <div className="dialog">
        <div className="dialog-mark" aria-hidden="true">
          <PauseIcon />
        </div>
        <h2 id="paused-title">Paused</h2>
        <button className="primary" autoFocus onClick={resume}>
          Resume
        </button>
        <button className="secondary" onClick={menu}>
          Main menu
        </button>
      </div>
    </section>
  );
}
function GameOver({ state, start, menu }) {
  return (
    <section className="overlay" role="dialog" aria-modal="true" aria-labelledby="game-over-title">
      <div className="dialog">
        <div className="dialog-mark" aria-hidden="true">
          <RailMark />
        </div>
        <span className="over-tag">{state.record ? 'NEW BEST!' : 'RUN COMPLETE'}</span>
        <h2 id="game-over-title">{state.reason}</h2>
        <div className="final-stats">
          <div>
            <span>SCORE</span>
            <strong>{state.score}</strong>
          </div>
          <div>
            <span>BEST</span>
            <strong>{state.best}</strong>
          </div>
        </div>
        <p className="run-detail">
          STAGE {state.stage} · {state.risky} TIMED {state.risky === 1 ? 'PASS' : 'PASSES'}
        </p>
        <ScoreSubmission state={state} />
        <button className="primary" autoFocus onClick={start}>
          Play again
        </button>
        <button className="secondary" onClick={menu}>
          Main menu
        </button>
      </div>
    </section>
  );
}
function SwitchControl({ onSwitch, selectedRoute }) {
  return (
    <div className="control">
      <button
        className="switch-button"
        aria-label={'Switch track: ' + selectedRoute}
        onPointerDown={(e) => {
          e.preventDefault();
          onSwitch();
        }}
        onClick={(e) => {
          if (e.detail === 0) onSwitch();
        }}
      >
        <Icon size={24}>
          <path d="M12 21V10c0-3-3-5-7-7m7 7c0-3 3-5 7-7" />
          <path d="m3 7 2-4 4 2m6 0 4-2 2 4" />
        </Icon>
        <span>SWITCH TRACK</span>
      </button>
    </div>
  );
}
export default function App() {
  const {
    canvasRef,
    state,
    start,
    menu,
    switchTrack,
    pause,
    toggleSound,
    toggleMusic,
    cinematic,
    rendererMode,
    toggleCamera,
    enterCheat,
  } = useSwitchyard();
  return (
    <main
      id="game"
      className={state.mode}
      data-celebrating={state.celebration ? 'yes' : 'no'}
      data-invincible={state.invincible ? 'yes' : 'no'}
      data-renderer={rendererMode}
      aria-label="Switchyard endless railway arcade game"
    >
      <canvas
        ref={canvasRef}
        id="track"
        aria-label="Railway gameplay surface. Tap or press Space to switch the upcoming junction."
        onPointerDown={(e) => {
          e.preventDefault();
          switchTrack();
        }}
      />
      {state.mode !== 'ready' && (
        <Hud
          state={state}
          pause={pause}
          toggleSound={toggleSound}
          toggleMusic={toggleMusic}
          cinematic={cinematic}
          toggleCamera={toggleCamera}
          rendererMode={rendererMode}
        />
      )}
      {state.mode === 'ready' && (
        <StartMenu
          onPlay={start}
          rendererMode={rendererMode}
          cinematic={cinematic}
          toggleCamera={toggleCamera}
          state={state}
          toggleSound={toggleSound}
          toggleMusic={toggleMusic}
          enterCheat={enterCheat}
        />
      )}
      {state.celebration && (
        <div className="record-celebration" role="status">
          <div className="record-emblem" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="35" height="35">
              <path
                d="M10 9h28v9c0 9-6 14-14 14S10 27 10 18V9ZM10 12H3v5c0 6 4 9 10 9m25-14h7v5c0 6-4 9-10 9M24 32v7m-9 2h18"
                stroke="currentColor"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <path
                d="m24 13 2.5 5 5.5.8-4 3.8.9 5.4-4.9-2.6-4.9 2.6.9-5.4-4-3.8 5.5-.8Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <div>
            <span>NEW PERSONAL BEST</span>
            <strong>
              {state.best.toLocaleString()} <small>POINTS</small>
            </strong>
          </div>
          <div className="record-whistle" aria-hidden="true">
            CHOO
            <br />
            CHOO!
          </div>
        </div>
      )}
      <div className={'moment' + (state.feedback ? ' show' : '')} aria-live="polite">
        {state.feedback}
      </div>
      {state.mode === 'running' && (
        <SwitchControl onSwitch={switchTrack} selectedRoute={state.nextSide} />
      )}
      {state.mode === 'paused' && <PauseMenu resume={pause} menu={menu} />}
      {state.mode === 'over' && <GameOver state={state} start={start} menu={menu} />}
    </main>
  );
}
