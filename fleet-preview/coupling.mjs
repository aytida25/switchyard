// A train's wheelbase and coupler lengths are mechanical constraints, not
// cosmetic factors. Body poses are solved from the two bogies on the rails.
export const BOGIE_SPAN = 3.14;
export const PIVOT_OFFSET = 2.49;
export const PIVOT_HEIGHT = .42;
export const LINK_SPAN = .72;
export const TRACK_SCALE = 2;
export const STRAIGHT_SPACING = 2 * PIVOT_OFFSET + LINK_SPAN;
const plus=(a,b)=>a.map((v,i)=>v+b[i]);
const minus=(a,b)=>a.map((v,i)=>v-b[i]);
const scale=(a,k)=>a.map(v=>v*k);
const mag=a=>Math.hypot(...a);
const dot=(a,b)=>a.reduce((r,v,i)=>r+v*b[i],0);
const unit=a=>scale(a,1/Math.max(1e-9,mag(a)));
export function mechanicalPose(track, frontD) {
  const front=track(frontD);
  let lo=0,hi=BOGIE_SPAN;
  for(let k=0;k<17;k++){
    const mid=(lo+hi)/2;
    if(mag(minus(front,track(frontD-mid)))<BOGIE_SPAN)lo=mid;else hi=mid;
  }
  const rearD=frontD-(lo+hi)/2,rear=track(rearD),dir=minus(front,rear),mid=scale(plus(front,rear),.5);
  return {x:mid[0],y:mid[1]+.301,z:mid[2],angle:Math.atan2(-dir[0],-dir[2]),pitch:Math.atan2(dir[1],Math.hypot(dir[0],dir[2])),frontD,rearD};
}
export function pivot(c,z) {
  const longitudinal=Math.sin(c.pitch)*PIVOT_HEIGHT+Math.cos(c.pitch)*z;
  return [c.x+Math.sin(c.angle)*longitudinal,c.y+Math.cos(c.pitch)*PIVOT_HEIGHT-Math.sin(c.pitch)*z,c.z+Math.cos(c.angle)*longitudinal];
}
function backward(c){return [Math.sin(c.angle)*Math.cos(c.pitch),-Math.sin(c.pitch),Math.cos(c.angle)*Math.cos(c.pitch)]}
export function followingCar(track, previous) {
  const p=pivot(previous,PIVOT_OFFSET);
  function at(off){
    const car=mechanicalPose(track,previous.rearD-off),delta=minus(pivot(car,-PIVOT_OFFSET),p),dir=unit(plus(backward(previous),backward(car)));
    return {car,d:mag(delta),signed:dot(delta,dir)};
  }
  // Start with the behind-the-previous-bogie interval. The signed separation
  // distinguishes approaching the rear pivot from moving away behind it.
  let lo=0,hi=STRAIGHT_SPACING+1;
  for(let k=0;k<19;k++){
    const mid=(lo+hi)/2,a=at(mid);
    if((a.signed>=0?a.d:-a.d)<LINK_SPAN)lo=mid;else hi=mid;
  }
  const a=at((lo+hi)/2);
  return {car:a.car,error:a.d-LINK_SPAN};
}
export function solveConsist(track,headD,count=5,trackScale=TRACK_SCALE){
  const cars=[mechanicalPose(track,headD+BOGIE_SPAN/(2*trackScale))];let maxError=0;
  for(let j=1;j<count;j++){
    const {car,error}=followingCar(track,cars[j-1]);cars.push(car);maxError=Math.max(maxError,Math.abs(error));
  }
  return {cars,maxError};
}
