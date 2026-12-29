// A bounded cinematic timeline. It never advances the game simulation.
export const CRASH_DURATION=1.3;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const hash=(i,seed)=>{const n=Math.sin(i*112.63+seed*49.13)*43758.5453;return n-Math.floor(n)};
export function crashPose(age,speed=5.8,hitWagon=false,direction=1,reduced=false){
 const t=clamp(age,0,CRASH_DURATION),power=clamp(.83+speed/30,.95,1.55),s=direction<0?-1:1;
 const engine=smooth((t-(hitWagon?.13:0))/.65),wagon=smooth((t-(hitWagon?0:.09))/.82);
 const recoil=Math.sin(Math.PI*smooth(t/.32))*power;
 const jolt=reduced?0:Math.exp(-t*8.6)*Math.sin(t*64)*power*.22;
 const resolve=reduced?.48:1;
 return {
  cameraMix:reduced?0:smooth(t/.65),shakeX:jolt,shakeY:reduced?0:Math.exp(-t*10.5)*Math.sin(t*83)*power*.14,shakeZ:reduced?0:Math.exp(-t*9)*Math.cos(t*58)*power*.11,
  engine:{x:s*engine*.68*power*resolve,z:engine*.35+recoil*.07,y:engine*.12,yaw:s*engine*.24*resolve,roll:s*engine*.18*resolve,pitch:-engine*.075},
  wagon:{x:-s*wagon*.44*power*resolve,z:-wagon*.16,y:wagon*.11,yaw:-s*wagon*.25*resolve,roll:-s*wagon*.13*resolve,pitch:wagon*.065},
  opponent:{x:-s*engine*.23,z:-engine*.32,y:engine*.07,yaw:-s*engine*.09,roll:-s*engine*.07,pitch:engine*.035}
 };
}
// Stable particles, independent of frame rate and screen refresh.
export function crashParticles(seed=1,reduced=false){
 const particles=[],counts=reduced?[12,6,5]:[32,14,10];
 for(let kind=0;kind<3;kind++)for(let i=0;i<counts[kind];i++){
  const k=kind*100+i,a=hash(k,seed)*Math.PI*2,v=kind===0?3.6+hash(k,seed+1)*5:kind===1?1.5+hash(k,seed+1)*3.2:.3+hash(k,seed+1)*.8;
  particles.push({kind,delay:kind===2?i*.042:hash(k,seed+4)*.095,
   life:kind===0?.40+hash(k,seed+5)*.56:kind===1?.81+hash(k,seed+5)*.43:1.14,
   vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:kind===2?.7+hash(k,seed+2)*.9:1.6+hash(k,seed+2)*3.3,
   angle:a,spin:(hash(k,seed+3)-.5)*12,size:kind===0?.055+hash(k,seed+6)*.06:kind===1?.10+hash(k,seed+6)*.13:.26+hash(k,seed+6)*.17});
 }
 return particles;
}
export function particlePose(p,age){
 // Slow-motion look without altering the game's time or distance.
 const t=(age-p.delay)*.82,life=p.life;
 if(t<0||t>=life)return null;
 const u=t/life,smoke=p.kind===2;
 return {x:p.vx*t,z:p.vz*t,y:smoke?.28+p.vy*t:Math.max(-.36,p.vy*t-4.6*t*t),
  size:p.size*(smoke?1+u*2.2:Math.max(.02,1-u*.58)),alpha:(1-u)*(smoke?.39:1),
  angle:p.angle+t*p.spin,stretch:p.kind===0?2.2+2*(1-u):1};
}
export function crashSoundPlan(speed=5.8,reason='Oncoming train'){
 const p=clamp(.86+speed/36,1,1.30),cross=reason==='Crossing train';
 const events=[
  {kind:'tone',at:0,duration:.36,freq:108,endFreq:39,volume:.20*p,type:'triangle',cutoff:480,attack:.005},
  {kind:'noise',at:0,duration:.29,freq:270,endFreq:105,volume:.32*p,type:'lowpass'},
  {kind:'noise',at:.018,duration:.23,freq:1450,endFreq:520,volume:.22*p,type:'bandpass'},
  {kind:'noise',at:.075,duration:.42,freq:770,endFreq:360,volume:.17*p,type:'bandpass'},
  // Two falling, inharmonic wheel squeals through filtered resonators.
  {kind:'tone',at:.09,duration:.52,freq:cross?1330:1550,endFreq:710,volume:.039*p,type:'triangle',cutoff:2400,attack:.028},
  {kind:'tone',at:.14,duration:.40,freq:1060,endFreq:415,volume:.028*p,type:'sawtooth',cutoff:1500,attack:.026},
  {kind:'noise',at:.13,duration:.56,freq:2100,endFreq:690,volume:.12*p,type:'bandpass'},
  {kind:'tone',at:.055,duration:.48,freq:421,endFreq:382,volume:.047*p,type:'sine',attack:.006},
  {kind:'tone',at:.08,duration:.38,freq:673,endFreq:603,volume:.028*p,type:'sine',attack:.008},
  {kind:'tone',at:.09,duration:.31,freq:1048,endFreq:931,volume:.019*p,type:'sine',attack:.010}
 ];
 // Irregular debris clinks settle before the menu appears.
 for(let i=0;i<7;i++){
  const at=.19+i*.101+hash(i,2)*.040,vol=(1-i/8)*.094*p;
  events.push({kind:'noise',at,duration:.08+hash(i,5)*.055,freq:850+hash(i,8)*900,endFreq:500+hash(i,9)*550,volume:vol,type:'bandpass'});
  events.push({kind:'tone',at:at+.013,duration:.11,freq:275+hash(i,12)*470,endFreq:180+hash(i,13)*360,volume:vol*.34,type:'triangle',cutoff:1600,attack:.004});
 }
 return events;
}
