export const LENGTH=26, FORK=4, CHECK=14, OFFSET=5.5, START=-13;
export const START_SPEED=5.8, SOFT_SPEED=START_SPEED*3, STAGE_LENGTH=10;
export const STAGES=['Forest','Freight yard','Snow pass','Neon city'];
export function stageAt(index){const level=Math.floor(Math.max(0,index)/STAGE_LENGTH);return {level,theme:level%STAGES.length,name:STAGES[level%STAGES.length]}}
export function speedForProgress(distance, cleared){
 const raw=START_SPEED+Math.max(0,distance-START)*.017+cleared*.045;
 return raw<=SOFT_SPEED?raw:SOFT_SPEED+START_SPEED*Math.log1p((raw-SOFT_SPEED)/START_SPEED);
}
export function pace(speed){
 const multiplier=speed/START_SPEED;
 return {label:(Math.floor(multiplier*10+1e-9)/10).toFixed(1)+'×',progress:100*(multiplier-Math.floor(multiplier))};
}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
export function railX(local,side,part=null){
 const fork=part?.fork??FORK, check=part?.check??CHECK, end=24.6;
 if(local<=fork||local>=end)return 0;
 const peak=part?.peak??10, merge=part?.merge??17;
 const profile=local<peak?smooth((local-fork)/(peak-fork)):local<merge?1:1-smooth((local-merge)/(end-merge));
 const shape=part?.shape??0, mirror=part?.mirror??1;
 const width=shape===1?(side===mirror?3.9:6.7):shape===2?4.65:shape===3?6.1:OFFSET;
 const bend=shape===2?mirror*2.15*Math.sin(Math.PI*(local-fork)/(end-fork))*profile:0;
 return side*width*profile+bend;
}
function random(seed,index,salt=0){
 let x=(seed^Math.imul(index+101,0x9e3779b1)^Math.imul(salt+1,0x85ebca6b))>>>0;
 x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);return ((x^(x>>>16))>>>0)/4294967296;
}
export function section(seed,index){
 if(index<0)return null;
 const stage=stageAt(index);
 const q=random(seed,index,4);
 const risk=index===3||index>=4&&q<.27+stage.theme*.035;
 const both=index===2||index>=4&&!risk&&q<.45+stage.theme*.035;
 const safe=index===0?1:random(seed,index,1)<.5?-1:1;
 const kind=index===0?'broken':['broken','crate','stalled'][Math.floor(random(seed,index,2)*3)];
 const shape=index===0?0:index===1?1:Math.floor(random(seed,index,5)*4);
 const fork=[4,3.1,5.6,4.7][shape],check=[14,13.2,15.6,14.9][shape];
 const peak=[10,8.8,11.5,10.4][shape],merge=[17,18.4,19.1,18][shape];
 return {index,stage,shape,mirror:random(seed,index,6)<.5?-1:1,fork,check,peak,merge,
  safe:both?0:safe,hazard:risk||both?0:-safe,risk:risk?-safe:0,kind,
  cargo:both?(random(seed,index,3)<.5?1:-1):0,
  cycle:4.2-stage.theme*.35+random(seed,index,7)*.7,offset:random(seed,index,8),
 };
}
// A crossing train shuttles across the amber branch. The same exact
// position drives the drawing, safety indicator and collision result.
export function crossing(part,time){
 const phase=((time/part.cycle+part.offset)%1+1)%1;
 const position=3.75*Math.cos(phase*Math.PI*2);
 return {phase,position,blocked:Math.abs(position)<=1.9};
}
export function createRun(seed=1){return {seed:seed>>>0,d:START,time:0,speed:START_SPEED,score:0,cleared:0,risky:0,cargo:0,stage:0,dead:false,reason:'',switches:0,selection:-1,target:0,locks:{},lastPass:-1,lastLock:-1,events:[]}}
export function choose(s){if(s.dead)return false;s.selection*=-1;s.switches++;s.events.push({type:'switch',index:s.target,side:s.selection});return true}
export function trainX(s,z=s.d){const i=Math.floor(z/LENGTH);if(i<0)return 0;return railX(z-i*LENGTH,s.locks[i]??s.selection,section(s.seed,i))}
export function trainAngle(s){return Math.atan2(trainX(s,s.d+.14)-trainX(s,s.d-.14),.28)}
export function step(s,dt){
 if(s.dead||!Number.isFinite(dt)||dt<=0)return s;
 const prior=s.d,oldTime=s.time,delta=Math.min(dt,.1);s.speed=speedForProgress(s.d,s.cleared);
 const next=prior+s.speed*delta;
 for(let i=Math.max(0,Math.floor(prior/LENGTH));i<=Math.floor(next/LENGTH);i++){
  const part=section(s.seed,i),fork=i*LENGTH+part.fork,check=i*LENGTH+part.check;
  if(prior<fork&&next>=fork&&s.lastLock<i){
   s.locks[i]=s.selection;s.lastLock=i;s.target=i+1;
   s.selection=s.locks[i];s.events.push({type:'lock',index:i,side:s.locks[i]});
   delete s.locks[i-3];
  }
  if(prior<check&&next>=check&&s.lastPass<i){
   const chosen=s.locks[i]??s.selection,arrival=oldTime+(check-prior)/s.speed;s.lastPass=i;
   const timed=part.risk===chosen;
   if(part.hazard===chosen||(timed&&crossing(part,arrival).blocked)){
    s.d=check-.02;s.time=arrival;s.dead=true;
    s.reason=timed?'Crossing train':({broken:'Broken rail',crate:'Track blocked',stalled:'Stopped train'})[part.kind];
    s.events.push({type:'crash',reason:s.reason,index:i});return s
   }
   const bonus=timed?3:part.cargo===chosen?2:0;
   s.score+=1+bonus;s.cleared++;if(timed)s.risky++;else if(bonus)s.cargo++;
   s.events.push({type:'clear',score:s.score,bonus,timed,index:i});
  }
 }
 s.d=next;s.time=oldTime+delta;
 const nextStage=stageAt(Math.floor(next/LENGTH));
 if(nextStage.level!==s.stage){s.stage=nextStage.level;s.events.push({type:'stage',...nextStage})}
 return s;
}
