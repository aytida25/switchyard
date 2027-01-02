import React from 'react';
import { useSwitchyard } from './useSwitchyard.js';
import { Leaderboard, ScoreSubmission } from './Leaderboard.jsx';
import { ProfileButton, ProfileEditor } from './Profile.jsx';
import { leaderboardConfigured, progressRequest } from './leaderboardClient.mjs';
import { getOrCreatePlayer, createProgressStore, restorePlayer, freshGuest } from './progress.mjs';
import { createCheckpointStore, bestKey } from './checkpoint.mjs';
import { Recovery } from './Recovery.jsx';
import { Shop } from './Shop.jsx';
import { GraphicsPanel } from './GraphicsPanel.jsx';
import { formatDistance, formatPoints, trainFor } from './shop.mjs';
import { readControls, saveControls, swipeDirection } from './controls.mjs';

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

function Hud({ state, pause, toggleCamera, cinematic, rendererMode }) {
  const active = state.mode === 'running';
  return (
    <>
      <div className="hud" inert={!active}>
        <div
          id="pace"
          className="pace"
          title={
            state.paceTest
              ? 'Progress to trial maximum speed'
              : 'Progress to next whole speed multiplier'
          }
        >
          <strong className="stage-name">LEVEL {state.stage}</strong>
          <span className="stage-district">{state.stageName.toUpperCase()}</span>
          <div className="pace-row">
            <div id="paceTrack">
              <i id="paceFill" style={{ width: state.progress + '%' }} />
            </div>
            <b id="paceValue">{state.pace}</b>
          </div>
        </div>
        <div className="stats">
          <div className="stat">
            <span>
              {state.paceTest
                ? 'TEST DISTANCE'
                : state.invincible
                  ? 'INVINCIBLE · DISTANCE'
                  : 'DISTANCE'}
            </span>
            <strong>{formatDistance(state.distance)}</strong>
          </div>
          <div className="stat best">
            <span>{state.invincible || state.practice ? 'BEST · LOCKED' : 'BEST'}</span>
            <strong>{formatDistance(state.bestDistance)}</strong>
          </div>
          <div className="stat run-points">
            <span>{state.invincible || state.practice ? 'PRACTICE POINTS' : 'POINTS'}</span>
            <strong>{formatPoints(state.points)}</strong>
          </div>
          {state.invincible && <small className="wreck-counter">{state.wreckCount} WRECKS</small>}
        </div>
        <div className="tools">
          {rendererMode === '3D' && (
            <button
              className="icon-button camera-button"
              aria-label={'Camera: ' + cinematic + '. Change camera mode'}
              title={'Camera: ' + cinematic + ' (tap to change)'}
              onClick={(event) => {
                toggleCamera();
                if (event.detail) event.currentTarget.blur();
              }}
              aria-pressed={cinematic !== 'steady'}
            >
              <Icon>
                <rect x="3" y="6" width="13" height="12" rx="2" />
                <path d="m16 10 5-3v10l-5-3" />
              </Icon>
              <small>
                {({ dynamic: 'DYN', cinematic: 'CINE', steady: 'FIX', overhead: 'TOP' })[cinematic]}
              </small>
            </button>
          )}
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
    </>
  );
}
function AudioControls({ state, toggleSound, toggleMusic }) {
  return (
    <div className="audio-controls">
      <button
        className="sound-setting"
        aria-label={state.sound ? 'Mute sound' : 'Enable sound'}
        aria-pressed={state.sound}
        onClick={toggleSound}
      >
        <SoundIcon enabled={state.sound} /> <span>Sound FX</span>
        <b>{state.sound ? 'On' : 'Off'}</b>
      </button>
      <button
        className="sound-setting"
        aria-label={state.music ? 'Mute music' : 'Enable music'}
        aria-pressed={state.music}
        onClick={toggleMusic}
      >
        <MusicIcon enabled={state.music} /> <span>Music</span>
        <b>{state.music ? 'On' : 'Off'}</b>
      </button>
    </div>
  );
}

function SettingsPanel({
  state,
  toggleSound,
  toggleMusic,
  controls,
  setControls,
  rendererMode,
  cinematic,
  toggleCamera,
  back,
  openRecovery,
  openGraphics,
  onPaceTest,
}) {
  return (
    <div className="menu-help settings-panel" aria-label="Settings">
      <div className="panel-heading">
        <h2>Settings</h2>
        <button className="menu-back compact" onClick={back}>
          Back
        </button>
      </div>
      <label>Mobile controls</label>
      <div className="control-options" role="group" aria-label="Mobile controls">
        <button aria-pressed={controls === 'tap'} onClick={() => setControls('tap')}>
          Tap
        </button>
        <button aria-pressed={controls === 'swipe'} onClick={() => setControls('swipe')}>
          Swipe
        </button>
      </div>
      <p>
        {controls === 'tap'
          ? 'Tap the track to switch branches.'
          : 'Swipe left or right to choose that branch.'}
      </p>
      <p>Desktop: click the track or press Space. Arrow keys choose a side.</p>
      <AudioControls state={state} toggleSound={toggleSound} toggleMusic={toggleMusic} />
      {rendererMode === '3D' && (
        <button
          className="sound-setting"
          onClick={toggleCamera}
          aria-label={'Camera: ' + cinematic + '. Change camera mode'}
        >
          <span>Camera</span>
          <b>{cinematic}</b>
        </button>
      )}
      <button className="sound-setting" onClick={openGraphics}>
        <span>Graphics</span>
        <b aria-hidden="true">›</b>
      </button>
      <button className="sound-setting" onClick={onPaceTest}>
        <span>Speed test</span>
        <b>Unranked</b>
      </button>
      {openRecovery && (
        <button className="sound-setting" onClick={openRecovery}>
          <span>Account recovery</span>
          <b aria-hidden="true">›</b>
        </button>
      )}
    </div>
  );
}

function StartMenu({
  onPlay,
  onPractice,
  onPaceTest,
  graphics,
  setGraphics,
  rendererMode,
  cinematic,
  toggleCamera,
  state,
  toggleSound,
  toggleMusic,
  enterCheat,
  purchaseTrain,
  profile,
  setProfile,
  controls,
  setControls,
  progress,
  restore,
  reset,
}) {
  const [recovery, setRecovery] = React.useState(false);
  const [shop, setShop] = React.useState(false);
  const [showProfile, setShowProfile] = React.useState(false);
  const [settings, setSettings] = React.useState(false);
  const [showGraphics, setShowGraphics] = React.useState(false);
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
      setShop(false);
      setRecovery(false);
      setLeaderboard(false);
      setShowProfile(false);
      setSettings(false);
      setShowGraphics(false);
      setCheats(true);
      setMessage('');
      setCode('');
    }
  }
  return (
    <section className="start-screen" aria-label="Start game">
      <div className="menu-vignette" aria-hidden="true" />
      <div
        className="menu-panel"
        data-menu-subview={
          showProfile || settings || showGraphics || leaderboard || cheats || shop || recovery
        }
      >
        <div className="menu-heading">
          <button className="menu-mark" aria-label="Switchyard logo" onClick={revealCheats}>
            <RailMark />
          </button>
        </div>
        <h1>
          Switch<span>yard</span>
          <i>.</i>
        </h1>
        {shop ? (
          <Shop
            garage={state.garage}
            purchaseTrain={purchaseTrain}
            back={() => setShop(false)}
            progress={progress}
          />
        ) : showProfile ? (
          <ProfileEditor
            profile={profile}
            onSave={(updated) => {
              setProfile(updated);
              setShowProfile(false);
            }}
            back={() => setShowProfile(false)}
          />
        ) : recovery ? (
          <Recovery
            profile={profile}
            progress={progress}
            restore={restore}
            reset={reset}
            back={() => setRecovery(false)}
          />
        ) : showGraphics ? (
          <GraphicsPanel
            graphics={graphics}
            setGraphics={setGraphics}
            rendererMode={rendererMode}
            back={() => setShowGraphics(false)}
          />
        ) : settings ? (
          <SettingsPanel
            state={state}
            toggleSound={toggleSound}
            toggleMusic={toggleMusic}
            controls={controls}
            setControls={setControls}
            rendererMode={rendererMode}
            cinematic={cinematic}
            toggleCamera={toggleCamera}
            back={() => setSettings(false)}
            openRecovery={leaderboardConfigured ? () => setRecovery(true) : null}
            openGraphics={() => setShowGraphics(true)}
            onPaceTest={onPaceTest}
          />
        ) : leaderboard ? (
          <Leaderboard back={() => setLeaderboard(false)} progress={progress} profile={profile} />
        ) : cheats ? (
          <form
            className="menu-cheats menu-help"
            aria-label="Cheat codes"
            onSubmit={(e) => {
              e.preventDefault();
              const result = enterCheat(code) ?? 'Game is loading. Try again.';
              setMessage(result);
              if (/^(Invincible mode enabled|Normal mode restored)/.test(result)) {
                setCheats(false);
                setCode('');
              }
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
        ) : (
          <>
            {message && (
              <p className="cheat-notice" role="status">
                {message}
              </p>
            )}
            <ProfileButton profile={profile} onClick={() => setShowProfile(true)} />
            {progress?.pending > 0 && (
              <p className="score-status">{progress.pending} run(s) awaiting sync</p>
            )}
            {progress?.unavailable ? (
              <p className="score-status">Profile unavailable · open Settings to recover.</p>
            ) : leaderboardConfigured &&
              progress?.checked &&
              !progress.rankedReady &&
              !state.invincible ? (
              <p className="score-status">
                Practice only until a ranked run is ready. No ranked distance or spendable points.
              </p>
            ) : (
              progress?.lastError &&
              !progress?.online && (
                <p className="score-status">Playing offline · progress sync pending</p>
              )
            )}
            <button className="garage-link" onClick={() => setShop(true)} aria-label="Train shop">
              <span
                className="garage-color"
                style={{ '--train-color': trainFor(state.garage.selected).color }}
                aria-hidden="true"
              >
                <RailMark />
              </span>
              <span>
                <small>Train shop</small>
                <strong>{trainFor(state.garage.selected).name}</strong>
              </span>
              <b>{formatPoints(state.garage.balance)}</b>
            </button>
            <div className="menu-record">
              <span>{state.invincible ? 'INVINCIBLE · BEST LOCKED' : 'BEST DISTANCE'}</span>
              <strong>{formatDistance(state.bestDistance)}</strong>
            </div>
            <button
              className="menu-play"
              autoFocus
              onClick={onPlay}
              disabled={
                leaderboardConfigured &&
                !progress?.checked &&
                !progress?.rankedReady &&
                !state.invincible
              }
            >
              <span>
                {leaderboardConfigured &&
                !state.invincible &&
                progress?.checked &&
                !progress.rankedReady
                  ? 'Practice'
                  : 'Play'}
              </span>
              <PlayIcon />
            </button>
            <div className="menu-navigation">
              <button className="menu-help-button" onClick={onPractice}>
                How to play
              </button>
              <button className="menu-help-button" onClick={() => setLeaderboard(true)}>
                Leaderboard
              </button>
            </div>
            <button className="menu-help-button settings-link" onClick={() => setSettings(true)}>
              <Icon>
                <path d="M4 7h16M4 12h16M4 17h16M8 5v4m8 1v4m-6 1v4" />
              </Icon>
              <span>Settings</span>
              <small>{controls === 'tap' ? 'Tap' : 'Swipe'}</small>
            </button>
          </>
        )}
      </div>
    </section>
  );
}
function TutorialGuide({ lesson, controls }) {
  const direction = lesson.side < 0 ? 'left' : 'right';
  const status =
    lesson.side === 0
      ? 'Keep going'
      : lesson.selected
        ? direction === 'left'
          ? 'Left branch selected'
          : 'Right branch selected'
        : (controls === 'swipe' ? 'Swipe ' + direction : 'Tap to switch ' + direction) +
          ' · or press ' +
          (lesson.side < 0 ? '←' : '→');
  return (
    <aside className="training-guide" aria-label="Guided practice" aria-live="polite">
      <div className={'training-arrow' + (lesson.selected ? ' selected' : '')} aria-hidden="true">
        {lesson.selected ? '✓' : lesson.side < 0 ? '←' : '→'}
      </div>
      <div className="training-copy">
        <small>
          PRACTICE · {lesson.lesson}/{lesson.total}
        </small>
        <strong>{lesson.title}</strong>
        <p>{lesson.detail}</p>
        <b>{status}</b>
      </div>
    </aside>
  );
}

function TutorialResult({ failed, retry, menu }) {
  return (
    <section className="overlay" role="dialog" aria-modal="true" aria-labelledby="practice-title">
      <div className="dialog">
        <div className="dialog-mark" aria-hidden="true">
          <RailMark />
        </div>
        <h2 id="practice-title">{failed ? 'Try the lesson again' : 'Practice complete'}</h2>
        <p className="run-detail">
          {failed
            ? 'Read the guide and select the clear branch before each switch.'
            : 'You learned clear branches, changing tracks, cargo and amber crossings. Ready for the real railway?'}
        </p>
        <button className="primary" autoFocus onClick={menu}>
          Main menu
        </button>
        <button className="secondary" onClick={retry}>
          Replay practice
        </button>
      </div>
    </section>
  );
}

function PauseMenu({ resume, menu, state, toggleSound, toggleMusic, profile, setProfile }) {
  const [editing, setEditing] = React.useState(false);
  return (
    <section className="overlay" role="dialog" aria-modal="true" aria-labelledby="paused-title">
      <div className="dialog pause-dialog">
        {editing ? (
          <>
            <h2 id="paused-title" className="visually-hidden">
              Paused
            </h2>
            <ProfileEditor
              profile={profile}
              onSave={(updated) => {
                setProfile(updated);
                setEditing(false);
              }}
              back={() => setEditing(false)}
            />
          </>
        ) : (
          <>
            <div className="dialog-mark" aria-hidden="true">
              <PauseIcon />
            </div>
            <h2 id="paused-title">{state.recovered ? 'Run recovered' : 'Paused'}</h2>
            {state.recovered && (
              <p className="run-detail">Continue from the last saved checkpoint.</p>
            )}
            {state.checkpointFailed && (
              <p className="run-detail">
                This run cannot be saved on your device. Keep this page open.
              </p>
            )}
            <AudioControls state={state} toggleSound={toggleSound} toggleMusic={toggleMusic} />
            <ProfileButton profile={profile} onClick={() => setEditing(true)} />
            <button className="primary" autoFocus onClick={resume}>
              Resume
            </button>
            <button className="secondary" onClick={menu}>
              Main menu
            </button>
            {!state.invincible && !state.practice && (
              <p className="run-detail">Ends this run and saves eligible distance and points.</p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
function GameOver({ state, start, menu, profile, progress }) {
  return (
    <section className="overlay" role="dialog" aria-modal="true" aria-labelledby="game-over-title">
      <div className="dialog">
        <div className="dialog-mark" aria-hidden="true">
          <RailMark />
        </div>
        <span className="over-tag">
          {state.paceTest ? 'SPEED TEST COMPLETE' : state.record ? 'NEW BEST!' : 'RUN COMPLETE'}
        </span>
        <h2 id="game-over-title">{state.reason}</h2>
        <div className="final-stats">
          <div>
            <span>DISTANCE</span>
            <strong>{formatDistance(state.distance)}</strong>
          </div>
          <div>
            <span>BEST</span>
            <strong>{formatDistance(state.bestDistance)}</strong>
          </div>
        </div>
        <p className="run-detail">
          STAGE {state.stage} · {state.risky} TIMED {state.risky === 1 ? 'PASS' : 'PASSES'}
        </p>
        <div className="wallet-earned">
          <strong>{formatPoints(state.points)}</strong>{' '}
          {state.practice || state.invincible ? 'practice points only' : 'earned this run'}
          {state.earned > 0 && !leaderboardConfigured ? ' · added to your shop balance' : ''}
        </div>
        <ScoreSubmission state={state} profile={profile} progress={progress} />
        <button className="primary" autoFocus onClick={start}>
          {state.paceTest
            ? 'Test again'
            : leaderboardConfigured && !progress?.rankedReady && !state.invincible
              ? 'Practice again'
              : 'Play again'}
        </button>
        <button className="secondary" onClick={menu}>
          Main menu
        </button>
      </div>
    </section>
  );
}
export default function App() {
  const [profile, setPlayer] = React.useState(getOrCreatePlayer);
  const [progress, setProgress] = React.useState(null);
  const [progressStore] = React.useState(() =>
    leaderboardConfigured
      ? createProgressStore({
          player: profile,
          request: progressRequest,
          changed: (view) => {
            setProgress(view);
            setPlayer(view.profile);
          },
        })
      : null,
  );
  const onCompleted = React.useCallback(
    (proof, runId) => {
      const id = progressStore?.enqueue(proof, runId);
      void progressStore?.sync();
      return id;
    },
    [progressStore],
  );
  const {
    canvasRef,
    state,
    start,
    startTutorial,
    startPaceTest,
    menu,
    switchTrack,
    selectTrack,
    pause,
    toggleSound,
    toggleMusic,
    cinematic,
    rendererMode,
    graphics,
    setGraphics,
    toggleCamera,
    enterCheat,
    purchaseTrain: localPurchase,
    updateGarage,
  } = useSwitchyard({
    cloudGarage: leaderboardConfigured,
    onCompleted,
    initialGarage:
      progressStore?.snapshot()?.garage ??
      (progressStore ? { balance: 0, owned: ['golden'], selected: 'golden' } : null),
    bestStorageKey: progressStore ? bestKey(profile.playerId) : undefined,
    initialBest: progressStore?.snapshot()?.bestDistance,
    checkpoint: progressStore ? createCheckpointStore(profile.playerId) : null,
    takeTicket: progressStore?.takeTicket,
    canStart: progressStore?.canStart,
  });
  const purchaseTrain = progressStore ? progressStore.purchase : localPurchase;
  const setProfile = (updated) => {
    setPlayer(updated);
    progressStore?.setProfile(updated);
    void progressStore?.sync();
  };
  React.useEffect(() => {
    if (!progressStore) return;
    const sync = () => {
      void progressStore.sync();
    };
    sync();
    const timer = setInterval(sync, 15000);
    window.addEventListener('online', sync);
    window.addEventListener('focus', sync);
    return () => {
      clearInterval(timer);
      window.removeEventListener('online', sync);
      window.removeEventListener('focus', sync);
    };
  }, [progressStore]);
  React.useEffect(() => {
    if (progress?.snapshot?.garage)
      updateGarage(progress.snapshot.garage, progress.snapshot.bestDistance);
  }, [progress?.snapshot?.garage, progress?.snapshot?.bestDistance, updateGarage]);
  const [controls, setControlChoice] = React.useState(readControls);
  const swipe = React.useRef(null);
  const setControls = (value) => setControlChoice(saveControls(value));
  function trackDown(event) {
    if (state.mode !== 'running' || event.button !== 0 || event.isPrimary === false) return;
    event.preventDefault();
    if (event.pointerType === 'touch' && controls === 'swipe') {
      swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
      try {
        event.currentTarget.setPointerCapture?.(event.pointerId);
      } catch {
        // Synthetic test events may not have an active pointer.
      }
    } else switchTrack();
  }
  function trackUp(event) {
    const start = swipe.current;
    if (!start || start.id !== event.pointerId) return;
    swipe.current = null;
    if (state.mode !== 'running') return;
    const side = swipeDirection(start, { x: event.clientX, y: event.clientY });
    if (side) selectTrack(side);
  }
  return (
    <main
      id="game"
      className={state.mode}
      data-celebrating={state.celebration ? 'yes' : 'no'}
      data-invincible={state.invincible ? 'yes' : 'no'}
      data-renderer={rendererMode}
      data-next-side={state.nextSide}
      data-dual-crossing={state.dualCrossing ? 'yes' : 'no'}
      data-control-mode={controls}
      data-train-model={state.garage.selected}
      data-wreck-count={state.wreckCount}
      aria-label="Switchyard endless railway arcade game"
    >
      <canvas
        ref={canvasRef}
        id="track"
        aria-label={
          'Railway gameplay surface. ' +
          (controls === 'swipe' ? 'Swipe left or right' : 'Tap') +
          ' or press Space to switch tracks.'
        }
        onPointerDown={trackDown}
        onPointerUp={trackUp}
        onPointerCancel={() => {
          swipe.current = null;
        }}
      />
      {state.mode !== 'ready' && (
        <Hud
          state={state}
          pause={pause}
          cinematic={cinematic}
          toggleCamera={toggleCamera}
          rendererMode={rendererMode}
        />
      )}
      {state.mode === 'ready' && (
        <StartMenu
          onPlay={start}
          onPractice={startTutorial}
          onPaceTest={startPaceTest}
          graphics={graphics}
          setGraphics={setGraphics}
          rendererMode={rendererMode}
          cinematic={cinematic}
          toggleCamera={toggleCamera}
          state={state}
          toggleSound={toggleSound}
          toggleMusic={toggleMusic}
          enterCheat={enterCheat}
          purchaseTrain={purchaseTrain}
          profile={profile}
          setProfile={setProfile}
          controls={controls}
          setControls={setControls}
          progress={progress}
          restore={async (code) => {
            await restorePlayer(code, progressRequest);
            location.reload();
          }}
          reset={() => {
            freshGuest(profile);
            location.reload();
          }}
        />
      )}
      {state.mode === 'running' && state.tutorial && (
        <TutorialGuide lesson={state.tutorial} controls={controls} />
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
            <strong>{formatDistance(state.bestDistance)}</strong>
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
      {state.mode === 'paused' && (
        <PauseMenu
          resume={pause}
          menu={menu}
          state={state}
          toggleSound={toggleSound}
          toggleMusic={toggleMusic}
          profile={profile}
          setProfile={setProfile}
        />
      )}
      {(state.mode === 'tutorial-complete' || (state.mode === 'over' && state.tutorial)) && (
        <TutorialResult failed={state.mode === 'over'} retry={startTutorial} menu={menu} />
      )}
      {state.mode === 'over' && !state.tutorial && (
        <GameOver
          state={state}
          start={state.paceTest ? startPaceTest : start}
          menu={menu}
          profile={profile}
          progress={progress}
        />
      )}
    </main>
  );
}
