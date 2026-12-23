import React,{useRef} from 'react';
import {useSwitchyard} from './useSwitchyard.js';
function RailMark(){return <svg viewBox="0 0 28 28" width="25" height="25" aria-hidden="true"><path d="M14 24V12Q14 8 6 4M14 12Q14 8 22 4" fill="none" stroke="currentColor" strokeWidth="3.8" strokeLinecap="round"/><circle cx="14" cy="17" r="2.5" fill="#f4c965"/></svg>}
function Logo(){return <svg viewBox="0 0 64 64" width="57" height="57" aria-hidden="true"><path d="M20 54 L44 54 M22 48 L42 48 M23 44H41M24 39H40" stroke="#d2d5ac" strokeWidth="3.7" strokeLinecap="round"/><rect x="19" y="12" width="26" height="31" rx="8" fill="#e4a83e" stroke="#ffdc7f" strokeWidth="2"/><rect x="24" y="17" width="16" height="8" rx="2" fill="#b9e4dd"/><path d="M24 31H40" stroke="#a85c29" strokeWidth="3"/><circle cx="26" cy="37" r="3" fill="#fff6bb"/><circle cx="38" cy="37" r="3" fill="#fff6bb"/></svg>}
function Hud({state,pause,toggleSound,toggleCamera,cinematic,rendererMode}){
 const active=state.mode==='running';
 return <>
  <div className="hud">
   <div className="wordmark"><div className="railmark"><RailMark/></div><span>SWITCH<span className="mark-accent">YARD</span></span></div>
   <div className="stats"><div className="stat"><span>SCORE</span><strong>{state.score}</strong></div><div className="stat best"><span>BEST</span><strong>{state.best}</strong></div></div>
   <div className="tools">{rendererMode==='3D'&&<button className="icon-button camera-button" aria-label={cinematic?'Use steady camera':'Use cinematic camera'} title={cinematic?'Cinematic camera on':'Steady camera'} onClick={toggleCamera} aria-pressed={cinematic}><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg></button>}<button className="icon-button" id="sound" aria-label={state.sound?'Mute sound':'Enable sound'} title={state.sound?'Mute sound':'Enable sound'} onClick={toggleSound}>{state.sound?'♪':'×'}</button><button className="icon-button" id="pause" aria-label={state.mode==='paused'?'Resume game':'Pause game'} title="Pause or resume" disabled={!active&&state.mode!=='paused'} onClick={pause}>{state.mode==='paused'?'▶':'Ⅱ'}</button></div>
  </div>
  <div id="pace" className="pace" title="Progress to next whole speed multiplier"><strong className="stage-name">{state.stage} · {state.stageName.toUpperCase()}</strong><span className="pace-sep"/><span>PACE</span><div id="paceTrack"><i id="paceFill" style={{width:state.progress+'%'}}/></div><b id="paceValue">{state.pace}</b></div>
  {active&&<div className="next-signal" data-kind={state.kind}><span className="signal-dot"/><span>{state.traffic?'TRAFFIC':'NEXT SWITCH'}</span><strong>{state.nextSide}</strong></div>}
 </>;
}
function StartMenu({onPlay,rendererMode}){return <section className="overlay" aria-label="Start game"><div className="start-card">
 <div className="mini-logo"><Logo/></div><h1>Switch<span>yard.</span></h1><p>Dodge oncoming trains. <b className="mode-label">{rendererMode}</b></p>
 <div className="instruction"><div className="signal-mini safe"><i/> Clear track</div><div className="signal-mini danger"><i/> Incoming train</div><div className="signal-mini timed"><i/> Timed +4</div></div>
 <button className="primary" onClick={onPlay}>Play</button><p className="sub">Tap or swipe to dodge moving trains. At branching junctions, switch before the fork. Amber crossings offer +4 points.</p></div></section>}
function PauseMenu({resume,menu}){return <section className="overlay" aria-label="Paused"><div className="dialog"><h2>Paused</h2><button className="primary" onClick={resume}>Resume</button><button className="secondary" onClick={menu}>Main menu</button></div></section>}
function GameOver({state,start,menu}){return <section className="overlay" aria-label="Run complete"><div className="dialog">
 <span className="over-tag">{state.record?'NEW BEST!':'RUN COMPLETE'}</span><h2>{state.reason}</h2>
 <div className="final-stats"><div><span>SCORE</span><strong>{state.score}</strong></div><div><span>BEST</span><strong>{state.best}</strong></div></div>
 <p className="run-detail">STAGE {state.stage} · {state.risky} TIMED {state.risky===1?'PASS':'PASSES'}</p>
 <button className="primary" onClick={start}>Play again</button><button className="secondary" onClick={menu}>Main menu</button><small className="sub">Space also restarts the run.</small>
 </div></section>}
function SwitchControl({onSwitch}){return <div className="control"><button className="switch-button" onPointerDown={e=>{e.preventDefault();onSwitch()}} onClick={e=>{if(e.detail===0)onSwitch()}}><svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><path d="M18 30V14Q18 9 6 5M18 14Q18 9 30 5" stroke="currentColor" fill="none" strokeWidth="4.5" strokeLinecap="round"/><circle cx="18" cy="21" r="3" fill="currentColor"/></svg><span>SWITCH TRACK<small>Tap, swipe or press Space</small></span></button></div>}
export default function App(){
 const {canvasRef,state,start,menu,switchTrack,pause,toggleSound,cinematic,rendererMode,toggleCamera}=useSwitchyard();
 const touch=useRef(null);
 function pointerDown(e){e.preventDefault();touch.current={x:e.clientX,id:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId)}
 function pointerUp(e){if(touch.current?.id!==e.pointerId)return;const dx=e.clientX-touch.current.x;touch.current=null;if(Math.abs(dx)>25){const want=dx>0?'RIGHT':'LEFT';if(!state.nextSide.startsWith(want))switchTrack()}else switchTrack()}
 return <main id="game" className={state.mode} data-renderer={rendererMode} aria-label="Switchyard endless railway arcade game">
  <canvas ref={canvasRef} id="track" aria-label="Railway gameplay surface. Tap or swipe to switch tracks." onPointerDown={pointerDown} onPointerUp={pointerUp} onPointerCancel={()=>{touch.current=null}}/>
  <Hud state={state} pause={pause} toggleSound={toggleSound} cinematic={cinematic} toggleCamera={toggleCamera} rendererMode={rendererMode}/>
  {state.mode==='ready'&&<StartMenu onPlay={start} rendererMode={rendererMode}/>}
  {state.tutorial&&<div className="tutorial"><span>TAP OR SWIPE TO DODGE</span><small>Move away from the approaching train.</small></div>}
  {state.riskHint&&<div className="risk-hint">AMBER CROSSING · +4 POINTS<br/><small>White needle = arrival; green arc = clear.</small></div>}
  <div className={'moment'+(state.feedback?' show':'')} aria-live="polite">{state.feedback}</div>
  {state.mode==='running'&&<SwitchControl onSwitch={switchTrack}/>}
  {state.mode==='paused'&&<PauseMenu resume={pause} menu={menu}/>}
  {state.mode==='over'&&<GameOver state={state} start={start} menu={menu}/>}
 </main>
}
