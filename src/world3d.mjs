import * as THREE from 'three';
import {LENGTH,section,railX,crossing,trainX,trainY,railY,opponent,incomingPose} from './simulation.mjs';
import {cameraPlan,clamp} from './camera.mjs';

const PALETTES=[
 {sky:'#a9c9b0',fog:'#a9c9b0',earth:'#70956b',edge:'#506f54',grass:'#87ad6a',tree:['#426c49','#548557','#6f9d5c'],rock:'#8b9b87',water:'#608f8a'},
 {sky:'#d5c3a4',fog:'#d5c3a4',earth:'#a99c82',edge:'#827e70',grass:'#c5ac77',tree:['#756a54','#9b7950','#b29262'],rock:'#8e8274',water:'#909589'},
 {sky:'#b8d7e5',fog:'#b8d7e5',earth:'#e5eff0',edge:'#a3c0cc',grass:'#f5f7ed',tree:['#527e87','#668b91','#94b6b5'],rock:'#9db5c3',water:'#7cabbb'},
 {sky:'#27354f',fog:'#27354f',earth:'#434c60',edge:'#33384c',grass:'#52627a',tree:['#59738a','#4f6179','#766481'],rock:'#54617c',water:'#344d68'}
];
const noise=(i,j=0,k=0)=>{const n=Math.sin(i*127.13+j*311.77+k*74.21)*43758.5453;return n-Math.floor(n)};
const color=(x)=>new THREE.Color(x);
const shared={box:new THREE.BoxGeometry(1,1,1),cone:new THREE.ConeGeometry(1,1,6),cylinder:new THREE.CylinderGeometry(1,1,1,10),rock:new THREE.DodecahedronGeometry(1,0),sphere:new THREE.SphereGeometry(1,10,8),wheel:new THREE.CylinderGeometry(1,1,1,12)};
const materials=new Map();
function mat(value,emissive=false){const key=value+':'+emissive;if(!materials.has(key))materials.set(key,emissive?new THREE.MeshBasicMaterial({color:value}):new THREE.MeshStandardMaterial({color:value,roughness:.86,metalness:0}));return materials.get(key)}
function object(group,geometry,material,x,y,z,sx=1,sy=1,sz=1,ry=0){const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.y=ry;group.add(m);return m}
const box=(g,c,x,y,z,w,h,d,a=0,glow=false)=>object(g,shared.box,mat(c,glow),x,y,z,w,h,d,a);
const cone=(g,c,x,y,z,w,h,d=w)=>object(g,shared.cone,mat(c),x,y,z,w,h,d);
const cyl=(g,c,x,y,z,w,h,d=w)=>object(g,shared.cylinder,mat(c),x,y,z,w,h,d);
const rock=(g,c,x,y,z,w,h,d=w)=>object(g,shared.rock,mat(c),x,y,z,w,h,d,noise(x,z)*6);
function makeLocomotive({body='#edac41',roof='#334a43',small=false}={}){
 const g=new THREE.Group();
 box(g,'#293638',0,.38,0,1.65,.34,2.88);
 box(g,body,0,.91,-.2,1.52,.88,2.18);
 box(g,roof,0,1.78,.53,1.64,.24,1.22);
 box(g,body,0,1.32,.53,1.49,.84,1.05);
 box(g,'#719eaa',0,1.43,-.02,1.16,.50,.06,0,true);
 for(const s of [-1,1]){
  box(g,'#719eaa',s*.753,1.44,.54,.04,.47,.60,0,true);
  box(g,'#f4d58d',s*.78,.92,-.2,.035,.12,2.16);
  for(const z of [-.93,.92]){
   const m=cyl(g,'#263037',s*.78,.36,z,.33,.24);m.rotation.z=Math.PI/2;
   const hub=cyl(g,'#a49777',s*.92,.36,z,.16,.07);hub.rotation.z=Math.PI/2;
  }
  box(g,'#fdf2bd',s*.49,.83,-1.32,.28,.27,.075,0,true);
  box(g,'#542b28',s*.5,.66,1.28,.22,.21,.05);
 }
 box(g,'#a25b2a',0,.47,-1.39,1.68,.26,.27);
 box(g,'#33413d',0,.91,-1.31,.68,.32,.08);
 for(let j=0;j<4;j++)box(g,'#7c998e',0,.81+j*.06,-1.36,.59,.023,.03);
 cyl(g,roof,0,1.55,-.79,.19,.48);cyl(g,roof,0,1.82,-.79,.27,.11);
 if(small)g.scale.setScalar(.88);
 return g;
}
function carriage(){const g=new THREE.Group();box(g,'#29433e',0,.47,0,1.48,.36,2.42);box(g,'#a77942',0,.91,0,1.46,.76,2.26);box(g,'#dcb16a',0,1.34,0,1.55,.14,2.36);for(const s of [-1,1]){for(let j=0;j<5;j++)box(g,'#795832',s*.74,1.01,-.88+j*.44,.075,.65,.09);for(const z of [-.8,.8]){let wheel=cyl(g,'#283438',s*.77,.33,z,.28,.22);wheel.rotation.z=Math.PI/2}}return g}
function ribbon(g,points,width,y,material,owned){
 const vertices=[],idx=[];
 for(let j=0;j<points.length;j++){
  const p=points[j],prev=points[Math.max(0,j-1)],next=points[Math.min(points.length-1,j+1)];
  const dx=next.x-prev.x,dz=next.z-prev.z,mag=Math.hypot(dx,dz)||1;
  const nx=-dz/mag,nz=dx/mag;
  vertices.push(p.x+nx*width*.5,y+(p.y||0),p.z+nz*width*.5,p.x-nx*width*.5,y+(p.y||0),p.z-nz*width*.5);
  if(j){const n=j*2;idx.push(n-2,n,n-1,n-1,n,n+1)}
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.setIndex(idx);geo.computeVertexNormals();owned.push(geo);
 const mesh=new THREE.Mesh(geo,material);g.add(mesh);return mesh;
}
function sample(part,side,from,to,offset=0){
 const n=Math.max(2,Math.ceil((to-from)*4));
 return Array.from({length:n+1},(_,j)=>{
  const d=from+(to-from)*j/n,dx=part?(railX(d+.02,side,part)-railX(d-.02,side,part))/.04:0,norm=Math.hypot(1,dx);
  return {x:(part?railX(d,side,part):0)+offset/norm,y:railY(d,side,part),z:-d+offset*dx/norm};
 });
}
function tracks(g,p,owned){
 const paths=p?[[0,0,p.fork],[1,p.fork,24.6],[-1,p.fork,24.6],[0,24.6,LENGTH]]:[[0,0,LENGTH]];
 const marks=[];
 for(const [side,from,to] of paths){
  const pts=sample(p,side,from,to);
  ribbon(g,pts,2.48,.055,mat('#676957'),owned);
  for(const offset of [-.68,.68]){
   ribbon(g,sample(p,side,from,to,offset),.13,.255,mat('#c9d1cd'),owned);
   ribbon(g,sample(p,side,from,to,offset),.19,.17,mat('#444e4c'),owned);
  }
  for(let j=from+.35;j<to;j+=.72){
   const x=p?railX(j,side,p):0,dx=p?(railX(j+.05,side,p)-railX(j-.05,side,p))/.1:0;
   marks.push({x,y:railY(j,side,p),z:-j,angle:-Math.atan(dx)});
  }
 }
 const sleepers=new THREE.InstancedMesh(shared.box,mat('#8c6846'),marks.length);
 const temp=new THREE.Object3D();
 marks.forEach((m,i)=>{temp.position.set(m.x,.115+m.y,m.z);temp.rotation.y=m.angle;temp.scale.set(1.92,.14,.23);temp.updateMatrix();sleepers.setMatrixAt(i,temp.matrix)});
 g.add(sleepers);
 if(p?.high){
  for(let d=p.fork+1.4;d<24;d+=1.45){
   const y=railY(d,p.high,p),x=railX(d,p.high,p);
   if(y<.22)continue;
   const angle=-Math.atan2(railX(d+.1,p.high,p)-railX(d-.1,p.high,p),.2);
   box(g,'#777c76',x,y-.19,-d,2.6,.35,1.7,angle);
   if(y>.8)box(g,'#919d94',x,(y-.35)/2,-d,1.25,y-.35,1.05,angle);
  }
 }
 const highlights={};
 if(p){for(const side of [-1,1]){let m=ribbon(g,sample(p,side,p.fork+.12,24.3),.49,.286,mat('#ffe17a',true),owned);m.visible=false;highlights[side]=m}}
 return highlights;
}
function signal(g,status,x,z,y=0){
 const c=status==='blocked'?'#ff6654':status==='timed'?'#ffcd64':'#7cf2a0';
 const s=new THREE.Group();s.position.set(x,y,z);g.add(s);
 box(s,'#2e3e39',0,.16,0,.74,.32,.74);
 cyl(s,'#3e5050',0,1.05,0,.105,1.88);
 box(s,'#253637',0,2.04,0,.78,.96,.48);
 const light=object(s,shared.sphere,mat(c,true),0,2.13,.25,.28,.28,.145);
 box(s,c,0,1.75,.25,.48,.10,.065,0,true);
 // Both the light and the ground panel remain legible in the elevated camera.
 box(s,c,0,2.53,0,.69,.09,.44,0,true);
 return light;
}
function terrain(g,index,p){
 const theme=p?.stage.theme??0,pal=PALETTES[theme],bridge=theme===2||(theme===0&&index>=4&&index%5===4);
 box(g,pal.earth,0,-.54,-13,bridge?20:72,1,LENGTH+.1);
 if(bridge){
  box(g,pal.water,0,-5.1,-13,72,.3,LENGTH+.1);
  for(const z of [-3,-13,-23]){box(g,pal.rock,-6,-2.6,z,2.2,4,2.8);box(g,pal.rock,6,-2.6,z,2.2,4,2.8)}
  for(const s of [-1,1]){box(g,'#9fafa6',s*9.55,.1,-13,.25,.75,LENGTH);for(let j=0;j<8;j++)box(g,'#c2c9bb',s*9.55,.65,-1.5-j*3.3,.25,.45,.25)}
 }
 for(const s of [-1,1])for(let k=0;k<8;k++){
  const z=-1-k*3.25+noise(index,s,k)*1.2,x=s*(12+noise(index,k,s)*17),h=2.3+noise(index,k,8)*4;
  if(theme===1){
   const c=['#a36047','#497c76','#b69b61','#7e8583'][Math.floor(noise(index,k,s+9)*4)];
   box(g,c,x,.68,z,3.9,1.4,2.3);
   for(let j=0;j<4;j++)box(g,'#43534e',x-1.55+j*.97,.68,z+1.17,.065,1.2,.07);
   if(k%3===0)box(g,'#c9b189',x,1.55,z,3.5,.65,2.1);
   if(k===3){box(g,'#516064',s*28,3,z,6,6,9);box(g,'#b9a970',s*28,6.1,z,6.8,.3,9.6)}
  }else if(theme===3){
   const c=pal.tree[Math.floor(noise(index,k,s+2)*3)];
   box(g,c,x,h/2,z,3.8,h,3.0);
   box(g,'#293a50',x,h+.08,z,4.1,.18,3.3);
   const neon=k%2?'#f1a0ce':'#79e1d9';
   for(let j=1;j<h;j+=1.1)box(g,neon,x,j,z+1.52,2.5,.15,.045,0,true);
   if(k%3===0)box(g,neon,x,h+.35,z,2.2,.52,.10,0,true);
  }else if(bridge){
   rock(g,pal.rock,x,-1.8,z,4.8,h*1.1,4.4);
   if(k%2===0){cone(g,pal.tree[1],x,h*.8-1.4,z,1.55,3.6);cone(g,pal.tree[0],x,h*.8+.1,z,1.1,2.4)}
  }else{
   cyl(g,'#82694e',x,.45,z,.19,.9);
   for(let j=0;j<3;j++){const r=h*(.38-j*.08);cone(g,pal.tree[j],x,.85+h*(.26+j*.23),z,r,h*.68)}
   if(k%3===0)rock(g,pal.rock,s*(10+noise(index,k,3)*2),.08,z,.85,.6,1.2);
  }
 }
 // Open-sided tunnel portals and gantries between decision zones.
 if(index>=0&&index%4===2&&(theme===1||theme===3)){
  for(const side of [-1,1]){box(g,pal.edge,side*9.1,2.25,-23.8,1.1,4.5,1.3);box(g,pal.rock,side*9.1,4.52,-23.8,1.4,.3,1.5)}
  box(g,pal.edge,0,4.68,-23.8,19.3,.42,.65);
  for(let i=0;i<10;i++)box(g,theme===3?'#96e6d7':'#ecd19b',-8.6+i*1.9,4.72,-23.42,.65,.14,.08,0,true);
 }
 // Distant hill silhouettes and railway-side posts.
 for(const s of [-1,1]){
  rock(g,pal.edge,s*35,1,-14,12,7+noise(index,s,17)*9,10);
  for(const z of [-3,-21]){box(g,'#c9b99b',s*9.5,.49,z,.16,.98,.16);box(g,'#394e46',s*9.5,.97,z,.32,.14,.32)}
 }
}
function tunnelPortal(g,p){
 if(!p.tunnel)return;
 // Short open-ended tunnel on the incoming branch; red signal remains outside.
 const d=p.merge+.2,x=railX(d,p.hazard,p),angle=-Math.atan2(railX(d+.1,p.hazard,p)-railX(d-.1,p.hazard,p),.2);
 const arch=new THREE.Group();arch.position.set(x,0,-d);arch.rotation.y=angle;g.add(arch);
 for(const side of [-1,1]){
  box(arch,'#83908a',side*1.48,1.3,0,.54,2.6,3.25);
  box(arch,'#aab1a2',side*1.48,1.4,.0,.72,2.9,.25);
 }
 box(arch,'#6a786f',0,2.77,0,3.7,.56,3.35);
 box(arch,'#aab1a2',0,2.79,1.6,3.85,.42,.28);
}
function makeIncoming(p){
 const colors={passenger:'#b64d3d',freight:'#9e5340',express:'#c7684d',maintenance:'#bf873e'};
 const g=new THREE.Group(),engine=makeLocomotive({body:colors[p.kind]});g.add(engine);
 const parts=[engine];for(let i=0;i<p.cars;i++){const car=carriage();g.add(car);parts.push(car)}
 return {group:g,parts};
}
function forecastIcon(){
 const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
 const material=new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false});
 const sprite=new THREE.Sprite(material);sprite.scale.set(2.65,2.65,1);sprite.renderOrder=10;
 let last=-1;
 function update(phase){const frame=Math.round(phase*90);if(frame===last)return;last=frame;
  const ctx=canvas.getContext('2d');ctx.clearRect(0,0,128,128);
  ctx.fillStyle='#273a39';ctx.beginPath();ctx.arc(64,64,58,0,Math.PI*2);ctx.fill();
  ctx.lineWidth=12;
  for(let i=0;i<60;i++){let a=i*Math.PI*2/60-Math.PI/2;ctx.strokeStyle=Math.abs(3.75*Math.cos((i+.5)*Math.PI*2/60))<=1.9?'#f77261':'#8cf09c';ctx.beginPath();ctx.arc(64,64,45,a,a+Math.PI*2/60+.015);ctx.stroke()}
  const a=phase*Math.PI*2-Math.PI/2;ctx.strokeStyle='#fff4cf';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(64,64);ctx.lineTo(64+Math.cos(a)*34,64+Math.sin(a)*34);ctx.stroke();
  ctx.fillStyle='#ffd16a';ctx.font='bold 19px Arial';ctx.textAlign='center';ctx.fillText('+4',64,90);texture.needsUpdate=true;
 }
 return {sprite,update,dispose(){material.dispose();texture.dispose()}};
}
function batchStatic(group){
 const batches=new Map();
 for(const item of group.children){
  if(!item.isMesh||item.isInstancedMesh||!Object.values(shared).includes(item.geometry))continue;
  const key=item.geometry.uuid+item.material.uuid;
  if(!batches.has(key))batches.set(key,[]);
  batches.get(key).push(item);
 }
 for(const items of batches.values()){
  if(items.length<2)continue;
  const inst=new THREE.InstancedMesh(items[0].geometry,items[0].material,items.length);
  items.forEach((item,i)=>{item.updateMatrix();inst.setMatrixAt(i,item.matrix);group.remove(item)});
  group.add(inst);
 }
}
function makeSection(index,seed){
 const p=section(seed,index),group=new THREE.Group(),owned=[],extra=[];
 terrain(group,index,p);
 const highlights=tracks(group,p,owned);
 let crossingTrain=null,forecast=null,cargo=null;
 if(p){
  for(const s of [-1,1]){
   const d=p.fork+(p.check-p.fork)*.55,x=railX(d,s,p);
   signal(group,p.risk===s?'timed':p.hazard===s?'blocked':'clear',x+s*1.48,-d,railY(d,s,p));
  }
  tunnelPortal(group,p);
  if(p.risk){
   const x=railX(p.check,p.risk,p),z=-p.check;
   for(const offset of [-.65,.65])box(group,'#a3b4af',x,.22,z+offset,8.8,.14,.13);
   for(let j=0;j<10;j++)box(group,'#866b4e',x-4+j*.89,.12,z,.2,.11,1.9);
   crossingTrain=makeLocomotive({body:'#d99350',small:true});crossingTrain.rotation.y=Math.PI/2;crossingTrain.position.set(x,0,z);group.add(crossingTrain);
   forecast=forecastIcon();forecast.sprite.position.set(x+p.risk*1.9,3.7,z+.3);group.add(forecast.sprite);extra.push(forecast);
  }
  if(p.cargo){cargo=new THREE.Group();cargo.position.set(railX(p.check,p.cargo,p),1.35+railY(p.check,p.cargo,p),-p.check);group.add(cargo);const gem=object(cargo,shared.rock,mat('#f9d06f',true),0,0,0,.60,.65,.60);gem.rotation.z=.5}
 }
 batchStatic(group);
 return {group,p,highlights,crossingTrain,forecast,cargo,dispose(){group.traverse(o=>{if(o.isInstancedMesh)o.dispose()});for(const geo of owned)geo.dispose();for(const item of extra)item.dispose()}};
}

export function createWorldRenderer(input,{cinematic=()=>true,onFallback}={}){
 const canvas=document.createElement('canvas');canvas.className='world-canvas';canvas.setAttribute('aria-hidden','true');
 let renderer;
 try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false})}catch(error){canvas.remove();throw error}
 input.before(canvas);
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.17;
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(58,1,.2,166);
 scene.background=color(PALETTES[0].sky);scene.fog=new THREE.Fog(PALETTES[0].fog,40,114);
 const hemi=new THREE.HemisphereLight('#fff2dc','#4d6e75',2.1),sun=new THREE.DirectionalLight('#fff0cc',2.45);sun.position.set(-15,28,16);scene.add(hemi,sun);
 const train=makeLocomotive(),wagon=carriage();scene.add(train,wagon);
 const shadowMaterial=new THREE.MeshBasicMaterial({color:'#20352b',transparent:true,opacity:.20,depthWrite:false});
 const shadowGeo=new THREE.CircleGeometry(1,24);const shadows=[new THREE.Mesh(shadowGeo,shadowMaterial),new THREE.Mesh(shadowGeo,shadowMaterial)];
 for(const s of shadows){s.rotation.x=-Math.PI/2;s.scale.set(1.25,1.9,1);scene.add(s)}
 const chunks=new Map(),incoming=new Map();let seed=null,aspect=1,first=true,disposed=false;
 const look=new THREE.Vector3(),targetColor=new THREE.Color(),camPos=new THREE.Vector3();
 const fx=new THREE.Group();scene.add(fx);const particles=[];
 const particleGeo=new THREE.BoxGeometry(.15,.15,.15),particleMats=[new THREE.MeshBasicMaterial({color:'#ffd66e'}),new THREE.MeshBasicMaterial({color:'#f8f4c1'}),new THREE.MeshBasicMaterial({color:'#ff7257'})];
 const motionQuery=window.matchMedia('(prefers-reduced-motion: reduce)');
 function resize(){const w=input.clientWidth,h=input.clientHeight;if(w<1||h<1)return;aspect=w/h;camera.aspect=aspect;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}
 const observer=new ResizeObserver(resize);observer.observe(input);resize();
 function clearChunks(){for(const c of chunks.values()){scene.remove(c.group);c.dispose()}chunks.clear();for(const train of incoming.values())scene.remove(train.group);incoming.clear()}
 function reset(){clearChunks();seed=null;first=true;for(const p of particles)fx.remove(p.mesh);particles.length=0}
 function draw(run,mode,time,dt){
  if(disposed)return;
  if(seed!==run.seed){clearChunks();seed=run.seed;first=true}
  const base=Math.floor(run.d/LENGTH);
  for(let i=base-1;i<=base+4;i++){if(!chunks.has(i)){const c=makeSection(i,seed);chunks.set(i,c);scene.add(c.group)}}
  for(const [i,c] of chunks){if(i<base-1||i>base+4){scene.remove(c.group);c.dispose();chunks.delete(i);continue}
   c.group.position.z=run.d-i*LENGTH;
   if(c.p){
    const chosen=i===run.target?run.selection:i===base?run.locks[i]:0;
    for(const s of [-1,1])c.highlights[s].visible=chosen===s;
    if(c.crossingTrain){
     const {position}=crossing(c.p,run.time);c.crossingTrain.position.x=railX(c.p.check,c.p.risk,c.p)+position;
     const delta=Math.max(0,i*LENGTH+c.p.check-run.d)/run.speed;
     c.forecast.update(crossing(c.p,run.time+delta).phase);
     c.forecast.sprite.visible=i===run.target||i===base&&run.lastPass<i;
    }
    if(c.cargo){c.cargo.visible=run.lastPass<i;c.cargo.rotation.y=time*1.5;c.cargo.position.y=1.4+railY(c.p.check,c.p.cargo,c.p)+Math.sin(time*3)*.13}
   }
  }
  // Build consists only within the distant scene, and remove them behind the camera.
  // Opponents follow the same globally connected route geometry as the player.
  const active=new Set();
  for(let i=Math.max(0,base-2);i<=base+5;i++){
   const p=section(run.seed,i),t=opponent(run,p);if(!t)continue;
   if(t.d-run.d>126||t.d+3.2*t.cars-run.d<-35)continue;
   active.add(i);
   if(!incoming.has(i)){const model=makeIncoming(p);incoming.set(i,model);scene.add(model.group)}
   const model=incoming.get(i);
   model.parts.forEach((obj,j)=>{
    const d=t.d+3.2*j,here=incomingPose(run,p,d),before=incomingPose(run,p,d-.12),after=incomingPose(run,p,d+.12);
    obj.visible=chunks.has(Math.floor(d/LENGTH));
    const yaw=-Math.atan2(after.x-before.x,.24),pitch=Math.atan2(after.y-before.y,Math.hypot(.24,after.x-before.x));
    obj.position.set(here.x,here.y+.22,run.d-d);obj.rotation.set(-pitch,Math.PI+yaw,0,'YXZ');
   });
  }
  for(const [id,model] of incoming){if(!active.has(id)){scene.remove(model.group);incoming.delete(id)}}
  function pose(obj,z,shadow){
   const x=trainX(run,z),y=trainY(run,z),dx=trainX(run,z+.12)-trainX(run,z-.12),dy=trainY(run,z+.12)-trainY(run,z-.12),angle=Math.atan2(dx,.24),pitch=Math.atan2(dy,Math.hypot(dx,.24));
   obj.position.set(x,y+.22,run.d-z);obj.rotation.set(pitch,-angle,0,'YXZ');shadow.position.set(x,y+.08,run.d-z);shadow.rotation.z=angle;
  }
  pose(train,run.d,shadows[0]);pose(wagon,run.d-3.3,shadows[1]);
  const plan=cameraPlan(run,aspect,motionQuery.matches?'steady':cinematic()),alpha=first?1:1-Math.exp(-Math.max(0,dt)*(plan.overview?8:4.5));
  camPos.set(plan.x,plan.y,plan.z);camera.position.lerp(camPos,alpha);
  camPos.set(plan.lookX,plan.lookY,plan.lookZ);look.lerp(camPos,alpha);camera.lookAt(look);
  camera.fov=first?plan.fov:THREE.MathUtils.lerp(camera.fov,plan.fov,alpha);camera.updateProjectionMatrix();
  const pal=PALETTES[run.stage%4];targetColor.set(pal.sky);scene.background.lerp(targetColor,first?1:Math.min(1,dt*.85));scene.fog.color.copy(scene.background);
  if(dt>0){for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy-=6*dt;p.z+=p.vz*dt;p.mesh.position.set(p.x,p.y,run.d-p.z);p.mesh.rotation.x+=dt*4;p.mesh.scale.setScalar(Math.max(.02,1-p.age/p.life));if(p.age>=p.life){fx.remove(p.mesh);particles.splice(i,1)}}}
  first=false;renderer.render(scene,camera)
 }
 function burst(x,z,count,type,time){for(let i=0;i<count;i++){const m=new THREE.Mesh(particleGeo,particleMats[type==='crash'?2:i%2]);fx.add(m);particles.push({mesh:m,x,z,y:1.2,vx:(noise(i,time)-.5)*6,vz:(noise(i,time,7)-.5)*5,vy:2+noise(i,time,8)*5,age:0,life:.5+noise(i,time,3)*.6})}}
 const lost=e=>{e.preventDefault();onFallback?.()};canvas.addEventListener('webglcontextlost',lost);
 return {draw,reset,burst,dispose(){if(disposed)return;disposed=true;observer.disconnect();canvas.removeEventListener('webglcontextlost',lost);reset();shadowGeo.dispose();shadowMaterial.dispose();particleGeo.dispose();for(const m of particleMats)m.dispose();renderer.dispose();canvas.remove()}};
}
