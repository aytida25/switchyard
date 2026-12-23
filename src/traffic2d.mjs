import {LENGTH,section,railX,opponent,laneAt,trainX,upcoming,crossing} from './simulation.mjs';
export function createTraffic2D(canvas){
 const ctx=canvas.getContext('2d');let w=1,h=1,dpr=1;
 const resize=()=>{w=canvas.clientWidth;h=canvas.clientHeight;dpr=Math.min(devicePixelRatio||1,2);canvas.width=w*dpr;canvas.height=h*dpr};
 const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
 const themes=['#74916b','#aaa18c','#cedfe2','#53617d'];
 function draw(run,mode,time){
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle=themes[run.stage%4];ctx.fillRect(0,0,w,h);
  const scale=Math.min(w/22,h/55),cx=w/2,cy=h*.70;
  const pt=(x,d)=>[cx+x*scale,cy-(d-run.d)*scale];const base=Math.floor(run.d/LENGTH);
  function line(points,color,width){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke()}
  function rect(x,z,width,len,c){const [px,py]=pt(x,z);ctx.fillStyle=c;ctx.fillRect(px-width*scale/2,py-len*scale/2,width*scale,len*scale)}
  for(let i=base-1;i<=base+3;i++){
   const p=section(run.seed,i),paths=p?[[0,0,p.fork],[1,p.fork,p.end],[-1,p.fork,p.end],[0,p.end,LENGTH]].filter(([,a,b])=>b>a):[[0,0,LENGTH]];
   for(const [side,a,b] of paths){
    const points=[];for(let j=a;j<=b+.01;j+=.25)points.push(pt(railX(j,side,p),i*LENGTH+j));
    line(points,'#655f4e',scale*2.35);
    for(const off of [-.66,.66])line(points.map(([x,y])=>[x+off*scale,y]),'#dbe1d9',scale*.13);
    if(p?.traffic&&side===run.selection||p&&i===run.target&&side===run.selection)line(points,'#f9d477',scale*.20);
   }
   const t=opponent(run,p);if(t?.active){
    for(let j=0;j<=t.cars;j++){const d=t.d+j*3.2,x=laneAt(run,d,t.side);rect(x,d,1.6,2.8,j?'#a47555':'#c64d42');rect(x,d-.85,1.10,.48,'#7b9198');if(!j){rect(x-.48,d-1.1,.28,.24,'#fff4b8');rect(x+.48,d-1.1,.28,.24,'#fff4b8')}}
   }
   if(p?.risk){const d=i*LENGTH+p.check;rect(railX(p.check,p.risk,p)+crossing(p,run.time).position,d,2.8,1.45,'#dc8a4a')}
   if(p?.cargo&&run.lastPass<i)rect(railX(p.check,p.cargo,p),i*LENGTH+p.check,.9,.9,'#ffe179');
   if(p&&!p.traffic){for(const side of [-1,1]){const d=i*LENGTH+p.peak;const x=railX(p.peak,side,p)+side*1.4;rect(x,d,.55,.55,p.hazard===side?'#ff6654':p.risk===side?'#eac16c':'#91f4a5')}}
  }
  rect(trainX(run,run.d-3.3),run.d-3.3,1.5,2.55,'#b78a52');
  rect(trainX(run),run.d,1.65,2.8,'#e7ae47');rect(trainX(run),run.d-.40,1.1,.75,'#4d7885');
 }
 return {draw,reset(){},burst(){},dispose(){observer.disconnect()}};
}
