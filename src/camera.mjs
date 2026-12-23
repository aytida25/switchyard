import { LENGTH,section,trainX } from './simulation.mjs';
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
/** Camera changes only after the previous hazard and well before the next fork.
 * At high speed the cinematic window automatically vanishes. */
export function cameraPlan(run,aspect,cinematic=true){
 const index=Math.floor(run.d/LENGTH),part=section(run.seed,index);
 const next=section(run.seed,run.target);
 const ahead=run.target*LENGTH+next.fork-run.d;
 const local=run.d-index*LENGTH;
 const portrait=clamp((1-aspect)*1.1,0,.67);
 const safeWindow=part&&!part.traffic&&!next.traffic&&run.lastPass>=index&&ahead>Math.max(10,run.speed*.95)
   ?smooth((local-part.check)/3)*smooth((ahead-Math.max(10,run.speed*.95))/5)
   :0;
 const scenic=cinematic?safeWindow:0;
 const theme=part?.stage.theme??0,side=index%2===0?1:-1;
 const x=trainX(run);
 // The overview is centered on the upcoming junction, rather than following bends tightly.
 const base={x:x*.22,y:18+portrait*10,z:17+portrait*7,lookX:x*.12,lookY:0,lookZ:-11-portrait*3,fov:55+portrait*9};
 const bridge=theme===0||theme===2;
 return {x:base.x+scenic*side*(bridge?9:5),y:base.y-scenic*(bridge?4:6),z:base.z+scenic*1.5,lookX:base.lookX,lookY:scenic*.8,lookZ:base.lookZ+scenic*3,fov:base.fov-scenic*3,scenic,overview:ahead<Math.max(10,run.speed*.95)};
}
