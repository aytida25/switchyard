import assert from 'node:assert/strict';
import test from 'node:test';
import {cameraPlan} from '../src/camera.mjs';
import {createRun,section,LENGTH} from '../src/simulation.mjs';
test('cinematic camera is stable before a junction and while the player is approaching a hazard',()=>{
 const run=createRun(1);
 for(let i=0;i<40;i++){
  const part=section(1,i);run.target=i;run.d=i*LENGTH+part.fork-2;run.lastPass=i-1;
  assert.equal(cameraPlan(run,.45).scenic,0);
  run.target=i+1;run.d=i*LENGTH+part.check-1;
  assert.equal(cameraPlan(run,1.7).scenic,0);
 }
});
test('cinematic movement is permitted after a clearance and disabled in steady mode or at high speed',()=>{
 const run=createRun(1),part=section(1,0);
 run.d=part.check+4;run.lastPass=0;run.target=1;
 assert.ok(cameraPlan(run,1.6).scenic>0);
 assert.equal(cameraPlan(run,1.6,false).scenic,0);
 run.speed=20;assert.equal(cameraPlan(run,1.6).scenic,0);
});
test('portrait adapts overview distance and field of view',()=>{
 const run=createRun(1),p=cameraPlan(run,.45),l=cameraPlan(run,1.7);
 assert.ok(p.y>l.y&&p.z>l.z&&p.fov>l.fov);
});
