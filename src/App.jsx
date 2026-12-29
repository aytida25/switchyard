import React from 'react';
import { useSwitchyard } from './useSwitchyard.js';
function RailMark() {
  return (
    <svg viewBox="0 0 28 28" width="25" height="25" aria-hidden="true">
      <path
        d="M14 24V12Q14 8 6 4M14 12Q14 8 22 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <circle cx="14" cy="17" r="2.5" fill="#f4c965" />
    </svg>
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
            <span>SCORE</span>
            <strong>{state.score}</strong>
          </div>
          <div className="stat best">
            <span>BEST</span>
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
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <rect x="3" y="6" width="13" height="12" rx="2" />
                <path d="m16 10 5-3v10l-5-3" />
              </svg>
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
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M3 9h4l5-4v14l-5-4H3z" />
              {state.sound ? (
                <>
                  <path d="M16 8q4 4 0 8" />
                  <path d="M19 5q7 7 0 14" />
                </>
              ) : (
                <path d="m16 9 5 6m0-6-5 6" />
              )}
            </svg>
          </button>
          <button
            className="icon-button music-button"
            id="music"
            aria-label={state.music ? 'Mute music' : 'Enable music'}
            title={state.music ? 'Mute background music' : 'Enable background music'}
            aria-pressed={state.music}
            onClick={toggleMusic}
          >
            {state.music ? '♪' : '♪̸'}
          </button>
          <button
            className="icon-button"
            id="pause"
            aria-label={state.mode === 'paused' ? 'Resume game' : 'Pause game'}
            title="Pause or resume"
            disabled={!active && state.mode !== 'paused'}
            onClick={pause}
          >
            {state.mode === 'paused' ? '▶' : 'Ⅱ'}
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
      {active && (
        <div className="next-signal" data-kind={state.kind}>
          <span className="signal-dot" />
          <span>NEXT SWITCH</span>
          <strong>{state.nextSide}</strong>
        </div>
      )}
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
}) {
  const [help, setHelp] = React.useState(false);
  return (
    <section className="start-screen" aria-label="Start game">
      <div className="menu-vignette" aria-hidden="true" />
      <div className="menu-panel">
        <div className="menu-heading">
          <div className="menu-mark">
            <RailMark />
          </div>
          <div className="menu-game-kind">Endless railway arcade</div>
        </div>
        <h1>
          Switch<span>yard</span>
          <i>.</i>
        </h1>
        {help ? (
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
              ← Back
            </button>
          </div>
        ) : (
          <>
            <p className="menu-tagline">One train. Endless junctions.</p>
            <div className="menu-record">
              <span>PERSONAL BEST</span>
              <strong>{state.best.toLocaleString()}</strong>
            </div>
            <button className="menu-play" autoFocus onClick={onPlay}>
              <span>Play</span>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path fill="currentColor" d="M8 5v14l11-7z" />
              </svg>
            </button>
            <button className="menu-help-button" onClick={() => setHelp(true)}>
              How to play <span aria-hidden="true">↗</span>
            </button>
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
      <div className="menu-scenery-label">
        <i /> {rendererMode === '3D' ? 'Forest district' : '2D mode'}
      </div>
    </section>
  );
}
function PauseMenu({ resume, menu }) {
  return (
    <section className="overlay" role="dialog" aria-modal="true" aria-labelledby="paused-title">
      <div className="dialog">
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
        <button className="primary" autoFocus onClick={start}>
          Play again
        </button>
        <button className="secondary" onClick={menu}>
          Main menu
        </button>
        <small className="sub">Space also restarts the run.</small>
      </div>
    </section>
  );
}
function SwitchControl({ onSwitch }) {
  return (
    <div className="control">
      <button
        className="switch-button"
        onPointerDown={(e) => {
          e.preventDefault();
          onSwitch();
        }}
        onClick={(e) => {
          if (e.detail === 0) onSwitch();
        }}
      >
        <svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
          <path
            d="M18 30V14Q18 9 6 5M18 14Q18 9 30 5"
            stroke="currentColor"
            fill="none"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="18" cy="21" r="3" fill="currentColor" />
        </svg>
        <span>
          SWITCH TRACK<small>Tap anywhere or press Space</small>
        </span>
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
  } = useSwitchyard();
  return (
    <main
      id="game"
      className={state.mode}
      data-celebrating={state.celebration ? 'yes' : 'no'}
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
        />
      )}
      {state.tutorial && (
        <div className="tutorial">
          <span>TAP TO SWITCH</span>
          <small>Choose before the fork; then the route is locked.</small>
        </div>
      )}
      {state.riskHint && (
        <div className="risk-hint">
          AMBER CROSSING · +4 POINTS
          <br />
          <small>White needle = arrival; green arc = clear.</small>
        </div>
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
      {state.mode === 'running' && <SwitchControl onSwitch={switchTrack} />}
      {state.mode === 'paused' && <PauseMenu resume={pause} menu={menu} />}
      {state.mode === 'over' && <GameOver state={state} start={start} menu={menu} />}
    </main>
  );
}
