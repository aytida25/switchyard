export const LENGTH=26,FORK=4,CHECK=14,OFFSET=5.5,START=-13;
export const START_SPEED=5.8,SOFT_SPEED=START_SPEED*3,STAGE_LENGTH=10;
export const STAGES=['Forest','Freight yard','Snow pass','Neon city'];
export function stageAt(index){const level=Math.floor(Math.max(0,index)/STAGE_LENGTH);return {level,theme:level%STAGES.length,name:STAGES[level%STAGES.length]}}
export function speedForProgress(distance,cleared){const raw=START_SPEED+Math.max(0,distance-START)*.017+cleared*.045;return raw<=SOFT_SPEED?raw:SOFT_SPEED+START_SPEED*Math.log1p((raw-SOFT_SPEED)/START_SPEED)}
export function pace(speed){const x=speed/START_SPEED;return {label:(Math.floor(x*10+1e-9)/10).toFixed(1)+'×',progress:100*(x-Math.floor(x))}}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
function random(seed,index,salt=0){let x=(seed^Math.imul(index+101,0x9e3779b1)^Math.imul(salt+1,0x85ebca6b))>>>0;x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);return ((x^(x>>>16))>>>0)/4294967296}
export function section(seed,index){
 if(index<0)return null;
 const stage=stageAt(index),slot=index%5,q=random(seed,index,4);
 if(slot<3){
  const traffic=['enter','straight','exit'][slot],hazard=index===0?-1:random(seed,index,1)<.5?-1:1;
  const cars=index===0?0:slot===2?0:Math.min(2,Math.floor(random(seed,index,2)*(stage.level===0?2:3)));
  return {index,stage,traffic,shape:0,mirror:1,fork:slot===0?3:0,check:slot===0?16:slot===1?13:8,peak:slot===0?9:0,merge:slot===2?18:26,end:slot===2?24.6:26,safe:-hazard,hazard,risk:0,cargo:0,cars,ratio:.6+random(seed,index,7)*.65};
 }
 const risk=index===3||q<.25,both=!risk&&q<.4,safe=random(seed,index,1)<.5?-1:1;
 const shape=Math.floor(random(seed,index,5)*4);
 return {index,stage,traffic:null,shape,mirror:random(seed,index,6)<.5?-1:1,fork:[4,3.1,5.6,4.7][shape],check:[14,13.2,15.6,14.9][shape],peak:[10,8.8,11.5,10.4][shape],merge:[17,18.4,19.1,18][shape],end:24.6,
 safe:both?0:safe,hazard:risk||both?0:-safe,risk:risk?-safe:0,cargo:both?(random(seed,index,3)<.5?1:-1):0,cars:0,ratio:.75+random(seed,index,7)*.3,
 cycle:4.2-stage.theme*.35+random(seed,index,7)*.7,offset:random(seed,index,8)};
}
export function railX(local,side,p=null){
 if(!p||!side)return 0;
 if(p.traffic){
  const width=3.65;
  const profile=p.traffic==='enter'?smooth((local-p.fork)/(p.peak-p.fork)):p.traffic==='exit'?1-smooth((local-p.merge)/(p.end-p.merge)):1;
  return side*width*profile;
 }
 if(local<=p.fork||local>=p.end)return 0;
 const profile=local<p.peak?smooth((local-p.fork)/(p.peak-p.fork)):local<p.merge?1:1-smooth((local-p.merge)/(p.end-p.merge));
 const width=p.shape===1?(side===p.mirror?3.9:6.7):p.shape===2?4.65:p.shape===3?6.1:OFFSET;
 const bend=p.shape===2?p.mirror*2.15*Math.sin(Math.PI*(local-p.fork)/(p.end-p.fork))*profile:0;
 return side*width*profile+bend;
}
export function crossing(part,time){const phase=((time/part.cycle+part.offset)%1+1)%1,position=3.75*Math.cos(phase*Math.PI*2);return {phase,position,blocked:Math.abs(position)<=1.9}}
export function createRun(seed=1){return {seed:seed>>>0,d:START,time:0,speed:START_SPEED,score:0,cleared:0,risky:0,cargo:0,nearMiss:0,stage:0,dead:false,reason:'',switches:0,selection:-1,lane:-1,target:0,locks:{},lastPass:-1,lastLock:-1,lastSwitchD:-1e9,events:[]}}
export function choose(s){if(s.dead)return false;s.selection*=-1;s.switches++;s.lastSwitchD=s.d;s.events.push({type:'switch',index:s.target,side:s.selection});return true}
export function trainX(s,z=s.d){const i=Math.floor(z/LENGTH);if(i<0)return 0;const p=section(s.seed,i),side=p.traffic?s.lane:s.locks[i]??s.selection;return railX(z-i*LENGTH,side,p)}
export function trainAngle(s){return Math.atan2(trainX(s,s.d+.14)-trainX(s,s.d-.14),.28)}
export function laneAt(s,z,side){const i=Math.floor(z/LENGTH);return i<0?0:railX(z-i*LENGTH,side,section(s.seed,i))}
/** Opponents travel towards the player at a positive fraction of their pace.
 * Distance-coupled waves keep the dodge windows fair even as speed climbs.
 * d refers to the engine center; cars follow 3.2 units apart behind it. */
export function opponent(s,p){
 if(!p?.hazard)return null;
 const anchor=p.index*LENGTH+p.check,d=anchor+(anchor-s.d)*p.ratio,tail=d+3.2*p.cars+1.4;
 const start=p.traffic?(p.index-p.index%5)*LENGTH+8:p.index*LENGTH+p.fork+1.6;
 const end=p.traffic?(p.index-p.index%5+2)*LENGTH+19:p.index*LENGTH+p.merge+2.8;
 return {id:p.index,side:p.hazard,d,tail,cars:p.cars,ratio:p.ratio,active:d-1.4>=start&&tail<=end,anchor};
}
export function upcoming(s){
 const current=Math.floor(s.d/LENGTH),active=section(s.seed,current);
 if(active?.traffic){
  for(let i=current;i<=current+2;i++){const p=section(s.seed,i);if(!p.traffic)break;const t=opponent(s,p);if(t&&t.tail>=s.d-4.8&&i>s.lastPass)return {part:p,traffic:true,side:s.selection,kind:p.hazard===s.selection?'blocked':'clear'}}
  return {part:section(s.seed,current),traffic:true,side:s.selection,kind:'clear'};
 }
 const part=section(s.seed,s.target);return {part,traffic:!!part.traffic,side:s.selection,kind:part.risk===s.selection?'timed':part.hazard===s.selection?'blocked':'clear'};
}
function fail(s,index,reason){s.dead=true;s.reason=reason;s.events.push({type:'crash',index,reason})}
function clear(s,p,timed=false,near=false){if(s.lastPass>=p.index)return;s.lastPass=p.index;s.cleared++;const bonus=timed?3:near?2:p.cargo&&s.locks[p.index]===p.cargo?2:0;s.score+=1+bonus;if(timed)s.risky++;else if(near)s.nearMiss++;else if(bonus)s.cargo++;s.events.push({type:'clear',score:s.score,bonus,timed,near,index:p.index})}
function advance(s,dt){
 const prior=s.d,next=prior+s.speed*dt,prevTime=s.time;
 // Smooth real-time lane movement, including reversals mid-switch.
 const amount=Math.max(7,s.speed*.38)*dt;
 s.lane+=clamp(s.selection-s.lane,-amount,amount);
 for(let i=Math.max(0,Math.floor(prior/LENGTH));i<=Math.floor(next/LENGTH);i++){
  const p=section(s.seed,i),fork=i*LENGTH+p.fork;
  if(p.traffic){s.target=i;}
  else if(prior<=fork&&next>=fork&&s.lastLock<i){s.locks[i]=s.selection;s.lastLock=i;s.target=i+1;s.events.push({type:'lock',index:i,side:s.selection});delete s.locks[i-3]}
 }
 s.d=next;s.time=prevTime+dt;
 const index=Math.floor(s.d/LENGTH),p=section(s.seed,index);
 if(p&&!p.traffic&&s.lastLock<index)s.target=index;
 // Model each train's swept longitudinal occupancy, testing tiny distance steps
 // so that a fast engine cannot tunnel through the player or its wagon.
 for(let i=Math.max(0,index-1);i<=index+1;i++){
  const part=section(s.seed,i),t=opponent(s,part);
  if(!t)continue;
  // Parallel trains occupy the real track; junction collision uses its locked branch.
  if(t.active&&s.d+1.45>=t.d-1.45&&s.d-4.65<=t.tail){
   const x=trainX(s),wagon=trainX(s,s.d-3.3),enemyX=laneAt(s,t.d,t.side);
   if(part.traffic?(Math.abs(x-enemyX)<1.55||Math.abs(wagon-enemyX)<1.55):(s.locks[i]??s.selection)===t.side&&s.d>=i*LENGTH+part.peak-1&&s.d<=i*LENGTH+part.merge+1){fail(s,i,'Oncoming train');return}
  }
 }
 for(let i=Math.max(0,index-1);i<=index;i++){
  const part=section(s.seed,i);if(i<=s.lastPass)continue;
  const check=i*LENGTH+part.check,t=opponent(s,part);
  if(part.traffic){
   if(t&&s.d-4.65>t.tail){const near=s.lastSwitchD>=check-8&&s.lastSwitchD<=check;clear(s,part,false,near)}
  }else if(prior<check&&s.d>=check){
   const selected=s.locks[i]??s.selection,timed=part.risk===selected;
   if(timed&&crossing(part,prevTime+(check-prior)/s.speed).blocked){fail(s,i,'Crossing train');return}
   // A red junction always has a train occupying the meeting point.
   if(part.hazard===selected){fail(s,i,'Oncoming train');return}
   clear(s,part,timed);
  }
 }
 const nextStage=stageAt(index);if(nextStage.level!==s.stage){s.stage=nextStage.level;s.events.push({type:'stage',...nextStage})}
}
export function step(s,dt){if(s.dead||!Number.isFinite(dt)||dt<=0)return s;s.speed=speedForProgress(s.d,s.cleared);let remaining=Math.min(dt,.1);const limit=Math.min(.012,.45/(s.speed*2.3));while(remaining>1e-8&&!s.dead){const d=Math.min(remaining,limit);advance(s,d);remaining-=d}return s}
