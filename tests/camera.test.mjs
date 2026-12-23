import test from 'node:test';import assert from 'node:assert/strict';
import {cameraPlan} from '../src/camera.mjs';import {createRun,section,LENGTH} from '../src/simulation.mjs';
test('camera holds the overview throughout moving train stretches',()=>{const s=createRun(1);for(let i=0;i<50;i++){const p=section(1,i);if(!p.traffic)continue;s.d=i*LENGTH+p.check;s.target=i;s.lastPass=i;assert.equal(cameraPlan(s,.45,true).scenic,0)}});
test('steadiest camera option and portrait framing',()=>{const s=createRun();const p=cameraPlan(s,.45,false),l=cameraPlan(s,1.7,false);assert.equal(p.scenic,0);assert(p.y>l.y&&p.z>l.z)});
