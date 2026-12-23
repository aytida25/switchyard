import test from 'node:test';
import assert from 'node:assert/strict';
import {createRun,section,choose,step,trainX,railX,START_SPEED,speedForProgress,pace,LENGTH,stageAt,crossing} from '../src/simulation.mjs';

test('50,000 sections preserve a safe branch, valid geometry, and distinct shapes',()=>{
 const shapes=new Set();
 for(let seed=0;seed<100;seed++)for(let i=0;i<500;i++){
  const s=section(seed,i);shapes.add(s.shape);
  assert(!(s.hazard&&s.risk));assert(s.hazard===0||s.hazard===-s.safe);assert(s.risk===0||s.risk===-s.safe);
  assert(s.fork<s.peak&&s.peak<s.check&&s.check<s.merge);
  for(const side of [-1,1]){assert.equal(railX(s.fork,side,s),0);assert.equal(railX(LENGTH,side,s),0)}
  assert(railX(s.check,1,s)-railX(s.check,-1,s)>7);
 }
 assert.equal(shapes.size,4);
});
test('switches lock at the fork; the next switch does not move a locked train',()=>{
 const s=createRun(1);choose(s);while(s.lastLock<0)step(s,.03);
 assert.equal(s.locks[0],1);choose(s);while(s.lastPass<0)step(s,.03);
 assert.equal(s.score,1);assert.equal(s.dead,false);assert.equal(trainX(s),5.5);
});
test('failure, safe and successful timed routes, and bonuses',()=>{
 const missed=createRun(1);while(!missed.dead)step(missed,.035);assert.equal(missed.score,0);
 const gate=section(1,3);assert(gate.risk);
 for(const phase of [0,.25,.5,.75]){
  const arrival=gate.cycle*(1+phase-gate.offset),blocked=phase===.25||phase===.75;
  assert.equal(crossing(gate,arrival).blocked,blocked);
  for(const timed of [false,true]){
   const s=createRun(1);s.d=3*LENGTH+gate.check-.05;s.cleared=3;s.lastPass=2;s.lastLock=3;s.target=4;s.locks[3]=timed?gate.risk:gate.safe;
   s.time=arrival-.05/speedForProgress(s.d,s.cleared);step(s,.04);
   assert.equal(s.dead,timed&&blocked);
   if(!s.dead){assert.equal(s.score,timed?4:1);assert.equal(s.risky,timed?1:0)}
  }
 }
});
test('endless route, rotating districts and speed beyond 3x',()=>{
 for(let seed=0;seed<12;seed++){
  const s=createRun(seed);let frames=0;
  while(s.cleared<230&&!s.dead&&frames++<100000){
   const p=section(seed,s.target),wanted=p.cargo||p.safe||1;if(wanted!==s.selection)choose(s);step(s,.05);s.events.length=0;
  }
  assert.equal(s.cleared,230);assert.equal(s.dead,false);assert(s.speed>START_SPEED*5);
 }
 assert.equal(stageAt(10).name,'Freight yard');assert.equal(stageAt(20).name,'Snow pass');assert.equal(stageAt(30).name,'Neon city');
 assert.equal(pace(START_SPEED*4.5).label,'4.5×');
});
