import { LENGTH,STAGES,stageAt,pace,railX,section,crossing,createRun,choose,trainX,step } from './sim.mjs?v=3';
const $=id=>document.getElementById(id), canvas=$('track'), ctx=canvas.getContext('2d');
const game=$('game'), buttons=['play','retry','resume','home','back','pause','switch','sound'];
const get=(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}};
const put=(k,v)=>{try{localStorage.setItem(k,String(v))}catch{}};
let best=Math.max(0,Number(get('switchyard-best',0))||0), sound=get('switchyard-sound','on')!=='off', learned=get('switchyard-learned','no')==='yes', riskLearned=get('switchyard-timing-learned','no')==='yes';
let partCache=new Map();
const partAt=i=>{if(!partCache.has(i))partCache.set(i,section(run.seed,i));return partCache.get(i)};
let run=createRun(1), mode='ready', W=1,H=1,sx=1,sy=1,cy=1,dpr=1,last=0,now=0,particles=[],audio=null,record=false,toastUntil=0,overAt=0,nextSeed=1;
const wind=(a,b,c=0)=>{let n=Math.sin(a*127.13+b*311.77+c*74.21)*43758.5453;return n-Math.floor(n)};
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
function resize(){const b=canvas.getBoundingClientRect();W=b.width;H=b.height;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);sx=Math.min(W/23,H/31,35);sy=H/57;cy=H*.735;ctx.setTransform(dpr,0,0,dpr,0,0)}
window.addEventListener('resize',resize);new ResizeObserver(resize).observe(game);resize();
function pt(x,z){return [W/2+x*sx,cy-(z-run.d)*sy]}
function circle(x,y,r,fill,stroke,width=1){ctx.beginPath();ctx.arc(x,y,Math.max(.01,r),0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}
function round(x,y,w,h,r,fill,stroke,lw=1){ctx.beginPath();ctx.roundRect(x,y,w,h,Math.max(0,Math.min(r,w/2,h/2)));ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.lineWidth=lw;ctx.strokeStyle=stroke;ctx.stroke()}}
function line(x1,y1,x2,y2,color,width=1){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.stroke()}
function label(str,x,y,size,color,weight=900){ctx.font=weight+' '+size+'px system-ui,sans-serif';ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(str,x,y)}
function path(i,side,offset=0,from=0,to=LENGTH){const part=partAt(i);let first=true;ctx.beginPath();for(let t=from;t<to+.001; t+=.4){const [x,y]=pt(railX(Math.min(t,to),side,part)+offset,i*LENGTH+Math.min(t,to));if(first){ctx.moveTo(x,y);first=false}else ctx.lineTo(x,y)}const [x,y]=pt(railX(to,side,part)+offset,i*LENGTH+to);ctx.lineTo(x,y)}
function strokePath(i,side,offset,from,to,color,w,dash=[]){path(i,side,offset,from,to);ctx.strokeStyle=color;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.setLineDash(dash);ctx.stroke();ctx.setLineDash([])}
const themes=[
 {base:'#365641',stripe:'#9bbf7d0c',deep:'#203c30',bed:'#6d644d',edge:'#303c32',rail:'#c3c6b0'},
 {base:'#50504b',stripe:'#c7b28c14',deep:'#313d3b',bed:'#827665',edge:'#363a37',rail:'#d5c7ac'},
 {base:'#8aa9b2',stripe:'#d9f1f723',deep:'#648390',bed:'#66727a',edge:'#364b58',rail:'#e6f3ef'},
 {base:'#202a42',stripe:'#6b74a21b',deep:'#141f34',bed:'#42485c',edge:'#111c31',rail:'#9ab9ce'}
];
function themeAt(z){return themes[stageAt(Math.floor(z/LENGTH)).theme]}
function landscapeObject(px,py,q,s,theme,ix,z){const rad=(10+wind(ix,z,4)*13)*s;
 if(theme===1){
  // Cargo-yard loading bays with ribbed metal roofs and asphalt markings.
  const colors=['#b96344','#5c8e88','#c6a255','#6f8091'];
  if(q>.49){const w=rad*1.7,h=rad*.95,c=colors[Math.floor(wind(ix,z,9)*colors.length)];
   round(px-w/2+2,py-h/2+3,w,h,2,'#252c2a90');round(px-w/2,py-h/2,w,h,2,c,'#333c39',Math.max(1,s));
   for(let k=-3;k<=3;k++)line(px+k*w/8,py-h*.40,px+k*w/8,py+h*.40,'#333e3760',Math.max(1,s));
   line(px-w*.43,py-h*.34,px+w*.43,py-h*.34,'#fff0b655',Math.max(1,s));
  }else {line(px-rad*.7,py,px+rad*.7,py,'#e1ce8660',Math.max(1,s*1.7));line(px-rad*.7,py+3*s,px-rad*.7,py-3*s,'#e1ce8660',Math.max(1,s*1.7))}
 }else if(theme===2){
  if(q>.57){circle(px+rad*.15,py+rad*.20,rad*.9,'#41657555');
   for(let k=0;k<3;k++){const r=rad*(.95-k*.21),yy=py-rad*.45*k;ctx.beginPath();ctx.moveTo(px,yy-r*1.0);ctx.lineTo(px-r,yy+r*.52);ctx.lineTo(px+r,yy+r*.52);ctx.closePath();ctx.fillStyle=k===0?'#315b66':'#426f7b';ctx.fill();ctx.beginPath();ctx.moveTo(px,yy-r);ctx.lineTo(px-r*.52,yy-.18*r);ctx.lineTo(px+r*.43,yy-.08*r);ctx.closePath();ctx.fillStyle='#e2f2ef';ctx.fill()}
  }else{round(px-rad*.65,py-rad*.35,rad*1.24,rad*.72,rad*.22,'#577d8e');round(px-rad*.73,py-rad*.48,rad*1.20,rad*.60,rad*.2,'#e1f0ed')}
 }else if(theme===3){
  const colors=['#304a69','#454568','#2e5663'];const glow=wind(ix,z,8)>.5?'#79e8de':'#f7a9c8';
  const w=rad*1.62,h=rad*1.4,c=colors[Math.floor(wind(ix,z,9)*3)];
  round(px-w/2+4,py-h/2+5,w,h,3,'#0c142761');round(px-w/2,py-h/2,w,h,3,c,'#536b91',1);
  round(px-w*.33,py-h*.29,w*.66,h*.58,2,'#17283e');
  for(let k=-1;k<=1;k++)line(px-w*.26,py+k*h*.19,px+w*.26,py+k*h*.19,glow,Math.max(1,s));
  circle(px-w*.36,py-h*.36,Math.max(1,s*1.2),glow);
 }else{
  if(wind(ix,z,8)>.37){circle(px+rad*.20,py+rad*.4,rad*1.04,'#183b2c72');circle(px,py,rad,'#254839');circle(px-rad*.18,py-rad*.18,rad*.83,q>.72?'#5b7e43':'#477049');circle(px-rad*.45,py-rad*.34,rad*.43,q>.72?'#77954e':'#5f8a50');circle(px+rad*.35,py+rad*.17,rad*.38,'#385a3c')}
  else{round(px-rad*.64,py-rad*.33,rad*1.2,rad*.7,rad*.25,'#223b3066');round(px-rad*.7,py-rad*.49,rad*1.15,rad*.65,rad*.25,'#82907b');line(px-rad*.47,py-rad*.34,px,py-rad*.41,'#a7b49b',1.3*s)}
 }
}
function ground(){
 const left=Math.floor(-W/(2*sx))-2,right=-left,z0=Math.floor(run.d-26),z1=Math.ceil(run.d+59);
 // Real world-space district boundaries scroll into view ahead of the train.
 ctx.fillStyle=themeAt(run.d).base;ctx.fillRect(0,0,W,H);
 for(let z=Math.floor(z0/2)*2;z<=z1;z+=2){const [,y]=pt(0,z),p=themeAt(z);
  ctx.fillStyle=p.base;ctx.fillRect(0,y-sy*2,W,sy*2+1);
  if(wind(z,1)>.5){ctx.fillStyle=p.stripe;ctx.fillRect(0,y-sy*2,W,sy*2)}
 }
 const [l]=pt(-9.4,0),[r]=pt(9.4,0);const strip=ctx.createLinearGradient(l,0,r,0);strip.addColorStop(0,'#968b5c00');strip.addColorStop(.18,'#7c795233');strip.addColorStop(.5,'#a797642d');strip.addColorStop(.82,'#7c795233');strip.addColorStop(1,'#968b5c00');ctx.fillStyle=strip;ctx.fillRect(l,0,r-l,H);
 for(let z=Math.floor(z0/3)*3;z<=z1;z+=3){
  for(let ix=Math.floor(left/3);ix<=Math.ceil(right/3);ix++){
   const x=ix*3+(wind(ix,z,1)-.5)*2.4,zz=z+(wind(ix,z,2)-.5)*2.4,[px,py]=pt(x,zz);if(px<-40||px>W+40||py<-45||py>H+45)continue;
   const q=wind(ix,z,3),s=clamp(sx/18,.55,1.6),theme=stageAt(Math.floor(zz/LENGTH)).theme;
   const sec=partAt(Math.floor(zz/LENGTH)),nearCrossing=sec?.risk&&Math.abs(zz-sec.index*LENGTH-sec.check)<3;
   if(Math.abs(x)>(nearCrossing?10.25:8.9)&&q>.41)landscapeObject(px,py,q,s,theme,ix,z);
   else if(q>.55||Math.abs(x)>9){const c=theme===2?'#e3f7f4a0':theme===3?'#7997c159':q>.82?'#a6af6470':'#20382e6e';line(px-2*s,py+2*s,px-3*s,py-1*s,c,1.25*s);line(px,py+2*s,px+1*s,py-3*s,c,1.25*s);line(px+2*s,py+2*s,px+4*s,py-1*s,c,1.25*s)}
  }
 }
}
function island(i,part){
 if(part.risk)return; // leave the entire moving crossing visibly open
 const z=part.check+1.0,x=(railX(z,-1,part)+railX(z,1,part))/2,[px,py]=pt(x,i*LENGTH+z),scale=clamp(sx/19,.48,1.6),theme=part.stage.theme;
 if(py<-45||py>H+45)return;
 if(theme===0){
  const r=sx*.98;ctx.beginPath();ctx.ellipse(px,py,r*1.5,r*.72,-.18,0,Math.PI*2);ctx.fillStyle='#263f34';ctx.fill();ctx.beginPath();ctx.ellipse(px,py-r*.07,r*1.36,r*.62,-.18,0,Math.PI*2);ctx.fillStyle='#71978b';ctx.fill();
  line(px-r*.78,py-r*.12,px-r*.18,py-r*.24,'#b0c7a27a',Math.max(1,sx*.07));circle(px+r*.66,py-r*.10,r*.28,'#b7bd88');
 }else if(theme===1){
  const w=sx*2.55,h=sy*2.35;round(px-w/2,py-h/2,w,h,3,'#343e3c','#9b8f74',1.2);round(px-w*.40,py-h*.36,w*.8,h*.72,2,'#bd9860');for(let k=-2;k<=2;k++)line(px+k*w*.15,py-h*.32,px+k*w*.15,py+h*.32,'#6f6650',Math.max(1,scale));line(px-w*.37,py-h*.33,px+w*.37,py-h*.33,'#f2dca366',1.2)
 }else if(theme===2){
  landscapeObject(px-sx*.60,py,.82,scale*.76,theme,i,4);landscapeObject(px+sx*.85,py+sy*.51,.45,scale*.74,theme,i+1,5)
 }else{
  landscapeObject(px,py,.76,scale*.90,theme,i,6);circle(px+sx*1.15,py-sy*.60,sx*.13,'#c8f4db')
 }
}
function sleeper(x,y,angle,scale){ctx.save();ctx.translate(x,y);ctx.rotate(angle);round(-scale*.95,-Math.max(1.3,sy*.21),scale*1.9,Math.max(2.5,sy*.42),1.15,'#342f29');round(-scale*.91,-Math.max(1.3,sy*.21),scale*1.82,Math.max(1.2,sy*.18),1,'#8a7960');ctx.restore()}
function track(){
 const first=Math.max(0,Math.floor((run.d-23)/LENGTH)),lastI=Math.ceil((run.d+58)/LENGTH);
 const scale=clamp(sx,.01,35);
 for(let i=first;i<=lastI;i++)island(i,partAt(i));
 if(run.d<23){const [x,y1]=pt(0,-60),[,y2]=pt(0,0);line(x,y1,x,y2,'#364137',scale*2.65)}
 for(let i=first;i<=lastI;i++)for(const side of [-1,1])strokePath(i,side,0,0,LENGTH,themes[partAt(i).stage.theme].edge,scale*2.7);
 if(run.d<23){const [x,y1]=pt(0,-60),[,y2]=pt(0,0);line(x,y1,x,y2,'#695f4b',scale*2.28)}
 for(let i=first;i<=lastI;i++)for(const side of [-1,1])strokePath(i,side,0,0,LENGTH,themes[partAt(i).stage.theme].bed,scale*2.25);
 if(run.d<23){const [,y1]=pt(0,-60),[,y2]=pt(0,0);for(let z=-59;z<0;z+=1.2){const [px,py]=pt(0,z);if(py>H+15)continue;sleeper(px,py,0,scale)}for(let k of [-.59,.59]){const [px]=pt(k,0);line(px,y1,px,y2,'#283a32',Math.max(2.4,scale*.21));line(px-0.55,y1,px-0.55,y2,'#c1c6ae',Math.max(1,scale*.105))}}
 for(let i=first;i<=lastI;i++){
  const part=partAt(i);
  for(let t=.35;t<LENGTH;t+=1.16){for(let side of [-1,1]){if(side===1&&(t<=part.fork||t>=24.6))continue;const [x,y]=pt(railX(t,side,part),i*LENGTH+t),dx=(railX(t+.16,side,part)-railX(t-.16,side,part))*sx; if(y<-20||y>H+20)continue;sleeper(x,y,Math.atan2(dx,.32*sy),scale)}}
  for(const side of [-1,1])for(let k of [-.59,.59]){strokePath(i,side,k,0,LENGTH,'#2d3a31',Math.max(2.4,scale*.22));strokePath(i,side,k-.035,0,LENGTH,themes[part.stage.theme].rail,Math.max(1.1,scale*.105))}
  const chosen=i===run.target?run.selection:run.locks[i];
  if(chosen&&i>=run.lastPass){const active=i===run.target;strokePath(i,chosen,0,part.fork+.3,part.check+2.6,active?'#f9cc64':'#e1b65d68',Math.max(1.5,scale*.15),[Math.max(3,sy*.65),Math.max(3,sy*.72)]);}
 }
 for(let i=first;i<=lastI;i++) decorations(i);
}
function signal(i,side,safe,x,z){
 const [px,py]=pt(x,z),size=clamp(sx*.62,5,18),pulse=0.6+.4*Math.sin(now*5+i);
 // Attach signal to the outside of each branch, with traffic-light shape and explicit check/cross.
 let xx=px+side*sx*1.18; line(xx,py,xx,py+size*1.5,'#203d30',Math.max(2,size*.22));line(px+side*sx*.72,py+size*1.12,xx,py+size*1.12,'#9d976e',Math.max(2,size*.15));
 round(xx-size*.73,py-size*1.15,size*1.46,size*1.75,size*.3,'#1a3029','#a9b294',Math.max(1,size*.09));
 circle(xx,py-size*.25,size*.55,safe?'#b0f4a2':'#ff7964',safe?'#76b57c':'#a74638',Math.max(1,size*.07));ctx.save();ctx.globalAlpha=pulse*.27;circle(xx,py-size*.25,size*.78,safe?'#b0f4a2':'#fa6d58');ctx.restore();
 const a=size*.24,yy=py-size*.25;if(safe){line(xx-a,yy,xx-a*.25,yy+a*.8,'#224632',Math.max(1.3,size*.13));line(xx-a*.25,yy+a*.8,xx+a,yy-a,'#224632',Math.max(1.3,size*.13))}
 else{line(xx-a,yy-a,xx+a,yy+a,'#772b25',Math.max(1.3,size*.13));line(xx+a,yy-a,xx-a,yy+a,'#772b25',Math.max(1.3,size*.13))}
}
function engine(px,py,w,h,angle,enemy=false,wagon=false){
 ctx.save();ctx.translate(px,py);ctx.rotate(angle);
 round(-w*.53+2,-h*.46+3,w*1.13,h,Math.min(w,h)*.18,'#10281e91');
 for(let k of [-1,1])for(let y of [-.31,.24])round(k*w*.50-w*.12,h*y,w*.24,h*.21,w*.08,'#172b24','#a0a58d',.7);
 if(wagon){round(-w*.45,-h*.47,w*.9,h*.94,w*.12,'#98703d','#f3c779',1.2);round(-w*.33,-h*.37,w*.66,h*.74,w*.08,'#634c32');for(let y of [-.21,0,.21])line(-w*.30,h*y,w*.30,h*y,'#b99157',Math.max(1,w*.06));}
 else{
 round(-w*.47,-h*.49,w*.94,h*.98,w*.16,enemy?'#a04f40':'#b87920','#2a3d2a',1.5);
 round(-w*.42,-h*.48,w*.84,h*.87,w*.15,enemy?'#ed7a56':'#f4c24f',enemy?'#f9b082':'#fff09d',Math.max(1,w*.065));
 round(-w*.31,h*.05,w*.62,h*.31,w*.07,enemy?'#874638':'#b46e32');
 round(-w*.31,-h*.27,w*.62,h*.20,w*.075,'#345b54','#ebefbd',Math.max(.9,w*.048));
 round(-w*.23,-h*.25,w*.34,h*.11,w*.05,'#a9d9bd');
 circle(0,h*.14,w*.19,enemy?'#6d372c':'#5b6340','#e3d4a4',Math.max(.8,w*.04));
 line(-w*.28,-h*.40,w*.28,-h*.40,enemy?'#eedba7':'#fff0b2',Math.max(1.4,w*.10));
 for(const k of [-1,1])circle(k*w*.26,-h*.39,w*.085,'#fffac5');
 line(-w*.33,h*.37,w*.33,h*.37,'#374a32',Math.max(1.2,w*.065))
 }ctx.restore();
}
function hazard(i,part){
 if(!part.hazard)return;const side=part.hazard,[x,y]=pt(railX(part.check,side,part),i*LENGTH+part.check),w=sx*1.88,h=sy*2.5;
 if(part.kind==='stalled'){engine(x,y,w*.78,Math.max(h,22),0,true);return}
 if(part.kind==='broken'){
  round(x-w*.66,y-h*.56,w*1.32,h*1.16,3,'#253b31','#273e31',1);
  for(const k of [-1,1]){line(x+k*w*.31,y-h*.60,x+k*w*.38,y-h*.20,'#bfc5a4',Math.max(1.5,sx*.105));line(x+k*w*.31,y+h*.60,x+k*w*.23,y+h*.20,'#a0a791',Math.max(1.5,sx*.105))}
 } else{
  for(const k of [-.32,.32]){const bw=w*.51,bh=Math.max(8,h*.75);round(x+k*w-bw/2,y-bh/2,bw,bh,2,'#97703f','#e0b76d',1.1);line(x+k*w-bw*.40,y-bh*.40,x+k*w+bw*.4,y+bh*.4,'#5c4834',Math.max(1,w*.07));}
 }
 const by=y-h*.78;round(x-w*.66,by-3,w*1.32,Math.max(5,sy*.42),2,'#d45d49','#f3b172',1);for(let k=-2;k<=2;k++){const xx=x+k*w*.24;line(xx-2,by+1,xx+2,by-2,'#ffe2a1',Math.max(1,sx*.08))}
}
function cargoBadge(x,y,text,r){circle(x,y,r*1.4,'#f5cf6933');ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);round(-r*.65,-r*.65,r*1.3,r*1.3,r*.22,'#f7ce66','#fff0b7',1.4);ctx.restore();label(text,x,y,Math.max(9,r*.88),'#523d25')}
function timedCrossing(i,part){
 const side=part.risk;if(!side)return;
 const center=railX(part.check,side,part),z=i*LENGTH+part.check,[x,y]=pt(center,z),scale=clamp(sx,5,35);
 const [a]=pt(center-4.9,z),[b]=pt(center+4.9,z),width=scale*.83;
 // The transverse shuttle line stops short of the guaranteed-safe branch.
 line(a,y,b,y,'#27353a',width*1.3);for(let xx=a+scale*.3;xx<b;xx+=scale*.63)line(xx,y-width*.46,xx,y+width*.46,'#897b6c',Math.max(1.3,scale*.1));
 for(let k of [-.29,.29])line(a,y+k*width,b,y+k*width,'#bec7b4',Math.max(1,scale*.08));
 round(x-scale*.98,y-width*.72,scale*1.96,width*1.44,1.5,'#5a5d50','#dcbd77',1);
 for(let k=-2;k<=2;k++)line(x+k*scale*.38-2,y-width*.48,x+k*scale*.38+2,y-width*.22,'#efcd83',Math.max(1,scale*.055));
 const gate=crossing(part,run.time),direction=Math.sin(gate.phase*Math.PI*2)>0?-Math.PI/2:Math.PI/2;
 engine(x+gate.position*sx,y,Math.max(11,sx*.93),Math.max(15,sx*2.40),direction,true);
}
function riskSignal(i,part){
 const side=part.risk,local=part.fork+(part.check-part.fork)*.61,[px,py]=pt(railX(local,side,part),i*LENGTH+local),r=clamp(sx*.90,10,24),xx=clamp(px+side*sx*1.42,r+3,W-r-3);
 const eta=Math.max(0,(i*LENGTH+part.check-run.d)/run.speed),forecast=crossing(part,run.time+eta),live=crossing(part,run.time);
 line(xx,py,xx,py+r*1.6,'#283c32',Math.max(2,r*.18));line(px+side*sx*.67,py+r*.9,xx,py+r*.9,'#c6a76b',Math.max(1.2,r*.13));
 circle(xx,py,r*1.07,'#202c2b','#f5cb71',Math.max(1.2,r*.12));
 // Color arcs indicate open/blocked windows; white needle forecasts arrival.
 for(let k=0;k<48;k++){
  const start=k/48*2*Math.PI-Math.PI/2,end=(k+1)/48*2*Math.PI-Math.PI/2;
  ctx.beginPath();ctx.arc(xx,py,r*.83,start,end+.015);ctx.strokeStyle=Math.abs(3.75*Math.cos((k+.5)/48*2*Math.PI))<=1.9?'#f27867':'#a5e6a1';ctx.lineWidth=Math.max(2,r*.23);ctx.stroke()
 }
 const theta=forecast.phase*Math.PI*2-Math.PI/2;
 line(xx,py,xx+Math.cos(theta)*r*.68,py+Math.sin(theta)*r*.68,'#fff4d4',Math.max(1.5,r*.15));circle(xx,py,r*.14,'#fff1c4');
 const by=py-r*1.6,bw=Math.max(27,r*2.1),bh=Math.max(14,r*.82);
 round(xx-bw/2,by-bh/2,bw,bh,4,'#eec262','#fff0bd',.8);label('+4',xx,by,Math.max(10,r*.65),'#333421');
 // The shuttle's live status is a separate cue from the forecast dial.
 circle(xx,py+r*1.37,Math.max(2.5,r*.2),live.blocked?'#ff7964':'#b0f4a2','#1e342c',.7)
}
function decorations(i){
 const part=partAt(i);if(!part)return;
 if(part.risk)timedCrossing(i,part);
 for(const side of [-1,1]){
  if(part.risk===side){riskSignal(i,part);continue}
  const local=part.fork+(part.check-part.fork)*.61;
  signal(i,side,part.hazard!==side,railX(local,side,part),i*LENGTH+local)
 }
 hazard(i,part);
 if(part.cargo&&run.lastPass<i){const [x,y]=pt(railX(part.check,part.cargo,part),i*LENGTH+part.check);cargoBadge(x,y,'+2',clamp(sx*.55,6,18))}
 if(i===run.target){const [x,y]=pt(0,i*LENGTH+part.fork),r=clamp(sx*.64,6,18);
  circle(x,y,r*1.35,'#eac05a33','#f5d678',Math.max(1.1,r*.12));
  circle(x,y,r*.75,'#f7cb65','#fff2c5',1.2);line(x-r*.26*run.selection,y+r*.30,x+r*.36*run.selection,y-r*.32,'#344331',Math.max(2,r*.22));circle(x-r*.26*run.selection,y+r*.3,r*.14,'#344331');
  let side=run.selection,local=part.fork+(part.peak-part.fork)*.55;const [bx,by]=pt(railX(local,side,part),i*LENGTH+local),sz=clamp(sx*.48,4,10);
  ctx.beginPath();ctx.moveTo(bx+side*sz,by-sz);ctx.lineTo(bx-side*sz,by-sz*.2);ctx.lineTo(bx+side*sz*.12,by+sz);ctx.closePath();ctx.fillStyle='#ffd36c';ctx.fill();
 }
}
function addParticles(x,z,count,type){for(let i=0;i<count;i++){const a=wind(i,now*100,type==='crash'?2:1)*Math.PI*2,v=15+wind(i,now,5)*55;particles.push({x,z,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dx:0,dy:0,age:0,lifetime:.35+wind(i,now,8)*.55,r:1.5+wind(i,now,9)*3.5,c:type==='crash'?['#ff7863','#f4c968','#394b36'][i%3]:['#fff8c6','#f6d36c','#b3f1a2'][i%3]})}}
function effects(dt){for(const p of particles){p.age+=dt;p.dx+=p.vx*dt;p.dy+=p.vy*dt;p.vy+=24*dt;const [x,y]=pt(p.x,p.z);ctx.globalAlpha=Math.max(0,1-p.age/p.lifetime);circle(x+p.dx,y+p.dy,p.r,p.c)}ctx.globalAlpha=1;particles=particles.filter(p=>p.age<p.lifetime)}
function train(){
 function angle(z){return Math.atan2((trainX(run,z+.1)-trainX(run,z-.1))*sx,.2*sy)}
 const w=Math.max(12,sx*1.5),h=Math.max(20,sy*3.30);
 const [wx,wy]=pt(trainX(run,run.d-3.65),run.d-3.65),[x,y]=pt(trainX(run),run.d);
 line(x,y,wx,wy,'#283d2c',Math.max(2,sx*.15));engine(wx,wy,w*.92,h*.79,angle(run.d-3.65),false,true);
 if(!run.dead&&mode!=='paused'){const t=now*2.3%1;circle(x+Math.sin(now*3)*2,y+h*.27+t*14,w*.12*(1+t),'rgba(225,232,194,'+((1-t)*.28)+')')}
 engine(x,y,w,h,angle(run.d),false);
}
function draw(dt){if(W<2||H<2)return;if(partCache.size>32){const current=Math.floor(run.d/LENGTH);for(const i of partCache.keys())if(i<current-4)partCache.delete(i)}ctx.setTransform(dpr,0,0,dpr,0,0);ground();track();train();effects(dt);
 const vignette=ctx.createRadialGradient(W/2,H*.50,H*.12,W/2,H*.5,Math.max(W,H)*.69);vignette.addColorStop(.30,'#0c261d00');vignette.addColorStop(1,'#0b241e63');ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H)}
function unlock(){if(!sound)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}}
function beep(notes,type='sine',volume=.065){if(!sound||!audio||audio.state!=='running')return;for(const [freq,delay,duration] of notes){const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;o.type=type;o.frequency.setValueAtTime(freq,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+duration+.02)}}
function playCue(k){if(k==='switch')beep([[420,0,.055],[570,.035,.055]],'triangle',.042);if(k==='clear')beep([[630,0,.10],[820,.075,.11]],'sine',.052);if(k==='stage')beep([[392,0,.15],[523,.10,.13],[659,.20,.14],[784,.30,.25]],'triangle',.055);if(k==='risk')beep([[440,0,.07],[660,.055,.09],[880,.13,.17]],'triangle',.06);if(k==='record')beep([[523,0,.10],[659,.1,.12],[784,.20,.22]],'triangle');if(k==='crash')beep([[150,0,.22],[87,.07,.24]],'triangle',.1)}
function hud(){
 $('score').textContent=run.score;$('best').textContent=best;
 const part=partAt(run.target),side=run.selection;
 const kind=part.risk===side?'timed':part.hazard===side?'blocked':'clear';
 $('nextSignal').dataset.kind=kind;
 $('nextSide').textContent=(side<0?'LEFT':'RIGHT')+(kind==='timed'?' · TIMED +4':kind==='blocked'?' · BLOCKED':part.cargo===side?' · CARGO +2':' · CLEAR');
 const currentPace=pace(run.speed);$('paceValue').textContent=currentPace.label;$('paceFill').style.width=currentPace.progress+'%';
 $('stageName').textContent=(run.stage+1)+' · '+STAGES[run.stage%STAGES.length].toUpperCase();
 $('riskHint').hidden=mode!=='running'||!part.risk||!learned||riskLearned;
 $('sound').textContent=sound?'♪':'×';$('sound').setAttribute('aria-label',sound?'Mute sound':'Enable sound');$('sound').title=sound?'Mute sound':'Enable sound';
}
function show(which){mode=which;game.className=which;$('intro').hidden=which!=='ready';$('over').hidden=which!=='over';$('paused').hidden=which!=='paused';$('control').hidden=which!=='running';$('nextSignal').hidden=which!=='running';$('pause').disabled=which!=='running'&&which!=='paused';$('pause').textContent=which==='paused'?'▶':'Ⅱ';$('tutorial').hidden=which!=='running'||learned;$('riskHint').hidden=which!=='running'||!partAt(run.target).risk||!learned||riskLearned}
function toast(str){$('feedback').textContent=str;$('feedback').classList.add('show');toastUntil=now+1.35}
function start(){unlock();run=createRun(nextSeed++);partCache.clear();particles=[];record=false;toastUntil=0;$('feedback').classList.remove('show');show('running');hud();last=performance.now();playCue('switch')}
function menu(){run=createRun(nextSeed);partCache.clear();particles=[];show('ready');toastUntil=0;$('feedback').classList.remove('show');hud()}
function action(){unlock();if(mode==='ready')start();else if(mode==='running'){choose(run);if(!learned){learned=true;put('switchyard-learned','yes');$('tutorial').hidden=true}hud()}else if(mode==='over'&&now-overAt>.28)start()}
function pause(){if(mode==='running'){show('paused');$('feedback').classList.remove('show')}else if(mode==='paused'){unlock();last=performance.now();show('running')}}
function crash(){playCue('crash');addParticles(trainX(run),run.d,26,'crash');show('crashing');overAt=now+.48}
function complete(){show('over');overAt=now;$('cause').textContent=run.reason;$('overTag').textContent=record?'NEW BEST!':'RUN COMPLETE';$('finalScore').textContent=run.score;$('finalBest').textContent=best;$('finalDetail').textContent='STAGE '+(run.stage+1)+' · '+run.risky+' TIMED '+(run.risky===1?'PASS':'PASSES')}
function events(){for(const e of run.events){
 if(e.type==='switch')playCue('switch');
 if(e.type==='lock'&&partAt(e.index).risk&&!riskLearned){riskLearned=true;put('switchyard-timing-learned','yes')}
 if(e.type==='clear'){
  addParticles(trainX(run),run.d,e.timed?20:10,e.bonus?'cargo':'clear');
  const newRecord=run.score>best;if(newRecord){best=run.score;put('switchyard-best',best)}
  if(e.timed){toast('+4 · TIMED CROSSING');playCue('risk')}
  else if(e.bonus){toast('+3 · BONUS CARGO');playCue('clear')}
  else if(newRecord&&!record){toast('NEW BEST!');playCue('record')}
  else playCue('clear');
  if(newRecord)record=true;
 }
 if(e.type==='stage'){toast('STAGE '+(e.level+1)+' · '+e.name.toUpperCase());addParticles(trainX(run),run.d,22,'cargo');playCue('stage')}
 if(e.type==='crash')crash();
 }run.events.length=0;hud()}
let nextUpdate=0;
function loop(ms){now=ms/1000;const dt=last?clamp((ms-last)/1000,0,.07):0;last=ms;if(mode==='running'){step(run,dt);if(run.events.length)events();if(now>=nextUpdate){hud();nextUpdate=now+.16}}if(mode==='crashing'&&now>=overAt)complete();if(toastUntil&&now>toastUntil){$('feedback').classList.remove('show');toastUntil=0}draw(mode==='paused'?0:dt);requestAnimationFrame(loop)}
$('play').onclick=start;$('retry').onclick=start;$('resume').onclick=pause;$('home').onclick=menu;$('back').onclick=menu;$('pause').onclick=pause;$('switch').addEventListener('pointerdown',e=>{e.preventDefault();action()});$('switch').addEventListener('click',e=>{if(e.detail===0)action()});canvas.addEventListener('pointerdown',e=>{e.preventDefault();action()});$('sound').onclick=()=>{sound=!sound;put('switchyard-sound',sound?'on':'off');if(sound){unlock();playCue('switch')}hud()};
document.addEventListener('keydown',e=>{if(e.repeat)return;if(e.code==='Space'||e.code==='ArrowLeft'||e.code==='ArrowRight'){if(e.target?.id==='sound')return;e.preventDefault();if(mode==='paused'){pause();return}if(mode==='running'&&e.code!=='Space'){const wanted=e.code==='ArrowLeft'?-1:1;if(run.selection!==wanted)action()}else action()}else if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();pause()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='running')pause()});
show('ready');hud();requestAnimationFrame(loop);
