import test from 'node:test';
import assert from 'node:assert/strict';
import {createRun,section,choose,step,trainX,railX,START_SPEED,pace,LENGTH,stageAt,opponent,upcoming} from '../src/simulation.mjs';

test('continuous twin rails and a survivable lane in 50,000 generated sections',()=>{
 for(let seed=0;seed<100;seed++)for(let i=0;i<500;i++){
  const p=section(seed,i),next=section(seed,i+1);assert(!(p.hazard&&p.risk));assert(p.hazard===0||p.hazard===-p.safe);
  for(const side of [-1,1])assert.ok(Math.abs(railX(LENGTH,side,p)-railX(0,side,next))<1e-8);
  assert(railX(p.check,1,p)-railX(p.check,-1,p)>7);
 }
});
test('approaching engines move toward the player, and an undodged train crashes',()=>{
 const run=createRun(1),p=section(1,0),first=opponent(run,p).d;
 for(let n=0;n<30;n++)step(run,.03);
 assert(opponent(run,p).d<first);
 for(let n=0;n<1000&&!run.dead;n++)step(run,.03);
 assert(run.dead);assert.equal(run.reason,'Oncoming train');assert.equal(run.score,0);
});
test('real-time lane change after entering parallel track works and scores after rear passes',()=>{
 const s=createRun(1);
 while(s.d<10&&!s.dead)step(s,.03);
 assert.equal(s.dead,false);const x=trainX(s);
 choose(s);
 step(s,.04);assert(trainX(s)>x&&trainX(s)<3.65);
 while(s.lastPass<0&&!s.dead)step(s,.03);
 assert(!s.dead);assert(s.score>=1);assert.equal(s.lastPass,0);
});
test('safe play through hundreds of approaching trains, junctions, and speed milestones',()=>{
 for(let seed=1;seed<9;seed++){
  const s=createRun(seed);let frames=0;
  while(s.cleared<200&&!s.dead&&frames++<100000){
   const {part,traffic}=upcoming(s);
   const wanted=part.safe||part.cargo||1;
   if(wanted!==s.selection&&(!traffic||part.index>s.lastPass)){
    // Wait for the previous train's tail before changing into its lane.
    const prev=section(seed,part.index-1),t=opponent(s,prev);
    if(!prev?.traffic||!t?.active||s.d-4.65>t.tail)choose(s)
   }
   step(s,.035);s.events.length=0;
  }
  assert.equal(s.dead,false,'seed '+seed+' d '+s.d+' score '+s.score);assert.equal(s.cleared,200);assert(s.speed>START_SPEED*3);
 }
 assert.equal(stageAt(10).name,'Freight yard');assert.equal(pace(START_SPEED*4.5).label,'4.5×');
});
