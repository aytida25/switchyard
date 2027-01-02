import assert from 'node:assert/strict';
import { solveConsist,pivot,LINK_SPAN,PIVOT_OFFSET,STRAIGHT_SPACING,TRACK_SCALE,BOGIE_SPAN } from './coupling.mjs';
const {railX,railY,section,LENGTH}=await import('../src/simulation.mjs').catch(()=>import('../switchyard/src/simulation.mjs'));
let worst=0,worstBogie=0,n=0,overlaps=0;
const delta=(a,b)=>a.map((v,i)=>v-b[i]);
function overlap(a,b){
 const axis=(c)=>[[Math.cos(c.angle),-Math.sin(c.angle)],[Math.sin(c.angle),Math.cos(c.angle)]],dot=(x,y)=>x[0]*y[0]+x[1]*y[1],A=axis(a),B=axis(b),d=[a.x-b.x,a.z-b.z];
 return [...A,...B].every(axis=>Math.abs(dot(d,axis))<.84*Math.abs(dot(A[0],axis))+2.49*Math.abs(dot(A[1],axis))+.84*Math.abs(dot(B[0],axis))+2.49*Math.abs(dot(B[1],axis))-.02);
}
for(const seed of [1,714,25,2027,255]){
 const parts=Array.from({length:55},(_,i)=>section(seed,i));
 for(const mode of [-1,1,0]){
  const path=z=>{const i=Math.floor(z/LENGTH),p=parts[i],t=z-i*LENGTH,side=mode||((i%2===0)?1:-1);return [i<0?0:railX(t,side,p),i<0?0:railY(t,side,p),-z*TRACK_SCALE]};
  for(let d=-12;d<54*LENGTH;d+=1.0){
   const sol=solveConsist(path,d);n++;
   worst=Math.max(worst,sol.maxError);
   for(let i=0;i<sol.cars.length;i++){
     const c=sol.cars[i];worstBogie=Math.max(worstBogie,Math.abs(Math.hypot(...delta(path(c.frontD),path(c.rearD)))-BOGIE_SPAN));
     if(i){
      const gap=Math.hypot(...delta(pivot(sol.cars[i-1],PIVOT_OFFSET),pivot(c,-PIVOT_OFFSET)));
      assert(Math.abs(gap-LINK_SPAN)<.001,'Rigid coupler length error '+gap);
      if(overlap(c,sol.cars[i-1]))overlaps++;
     }
   }
  }
 }
}
console.log({n,worst,worstBogie,overlaps,link:LINK_SPAN,spacing:STRAIGHT_SPACING,trackScale:TRACK_SCALE});
assert(worst<.001); assert(worstBogie<.001); assert.equal(overlaps,0);
