export function createSound(initial=true){
 let enabled=initial,audio=null;
 function unlock(){if(!enabled)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}}
function beep(notes,type='sine',volume=.065){if(!enabled||!audio||audio.state!=='running')return;for(const [freq,delay,duration] of notes){const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;o.type=type;o.frequency.setValueAtTime(freq,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+duration+.02)}}
function playCue(k){if(k==='horn')beep([[180,0,.16],[240,.04,.16],[180,.24,.18]],'triangle',.055);if(k==='switch')beep([[420,0,.055],[570,.035,.055]],'triangle',.042);if(k==='clear')beep([[630,0,.10],[820,.075,.11]],'sine',.052);if(k==='stage')beep([[392,0,.15],[523,.10,.13],[659,.20,.14],[784,.30,.25]],'triangle',.055);if(k==='risk')beep([[440,0,.07],[660,.055,.09],[880,.13,.17]],'triangle',.06);if(k==='record')beep([[523,0,.10],[659,.1,.12],[784,.20,.22]],'triangle');if(k==='crash')beep([[150,0,.22],[87,.07,.24]],'triangle',.1)}

 return {unlock,play:playCue,setEnabled(value){enabled=value},dispose(){if(audio&&audio.state!=='closed')audio.close().catch(()=>{})}};
}
