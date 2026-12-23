// Original miniature railway fleet. Geometry is generated once and reused by
// every consist. All bodies fit the original track gauge, spacing and tunnels.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const boxGeo=new THREE.BoxGeometry(1,1,1);
const cylGeo=new THREE.CylinderGeometry(1,1,1,16);
const sphereGeo=new THREE.IcosahedronGeometry(1,1);
const paint=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.61,metalness:.12});
const light=new THREE.MeshBasicMaterial({vertexColors:true});
const cache=new Map();
const smokeMaterials=[.34,.25,.16].map(opacity=>new THREE.MeshStandardMaterial({color:'#c4c7bc',transparent:true,opacity,depthWrite:false,roughness:1}));
const pi=Math.PI;
const colors={gold:'#efb83e',green:'#24483e',brass:'#cba167',dark:'#263336',steel:'#78858a',glass:'#326271',pale:'#9cd1d0',white:'#e6e8dc',red:'#8e363e',teal:'#277c80',copper:'#bb784c',coal:'#2e3538'};

function builder(){
 const groups=[[],[]];
 function part(geo,c,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,glow=false){
  const g=geo.index?geo.toNonIndexed():geo.clone();
  const m=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(sx,sy,sz));
  g.applyMatrix4(m);g.deleteAttribute('uv');
  const color=new THREE.Color(c),data=new Float32Array(g.attributes.position.count*3);
  for(let i=0;i<data.length;i+=3){data[i]=color.r;data[i+1]=color.g;data[i+2]=color.b}
  g.setAttribute('color',new THREE.BufferAttribute(data,3));groups[glow?1:0].push(g);
 }
 const box=(c,x,y,z,w,h,d,glow=false)=>part(boxGeo,c,x,y,z,w,h,d,0,0,0,glow);
 const cyl=(c,x,y,z,r,h,axis='y',glow=false)=>part(cylGeo,c,x,y,z,r,h,r,axis==='z'?pi/2:0,0,axis==='x'?pi/2:0,glow);
 // Extruded polygon along the longitudinal axis: bevelled roofs and hoods.
 function profile(c,points,z,length){
  const shape=new THREE.Shape();points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
  const geo=new THREE.ExtrudeGeometry(shape,{depth:length,bevelEnabled:false,curveSegments:1});
  part(geo,c,0,0,z-length/2,1,1,1);geo.dispose();
 }
 function shell(c,width,bottom,top,z,length,bevel=.12){
  const w=width/2;
  profile(c,[[-w,bottom],[-w,top-bevel],[-w+bevel,top],[w-bevel,top],[w,top-bevel],[w,bottom]],z,length);
 }
 function group(){
  const g=new THREE.Group();
  groups.forEach((parts,i)=>{if(parts.length){const geo=mergeGeometries(parts);parts.forEach(p=>p.dispose());g.add(new THREE.Mesh(geo,i?light:paint))}});
  return g;
 }
 return {box,cyl,part,shell,group};
}
function chassis(b,{length=2.85,body=colors.dark}={}){
 b.box(body,0,.47,0,1.56,.24,length);
 b.box(colors.dark,0,.29,0,1.04,.17,length-.43);
 for(const s of [-1,1]){
  b.box(colors.steel,s*.73,.41,0,.11,.08,length-.19);
  for(const z of [-1.04,1.04])b.box(colors.dark,s*.56,.32,z,.49,.26,.42);
 }
 for(const s of [-1,1]){
  b.box(colors.dark,0,.37,s*(length/2+.075),.22,.15,.22);
  b.box(colors.steel,0,.37,s*(length/2+.18),.32,.12,.11);
 }
}
function lamps(b,z,main='#fff2bf',y=.85){
 for(const s of [-1,1]){
  b.box(colors.dark,s*.49,y,z,.24,.21,.10);
  b.box(main,s*.49,y,z-.055,.15,.13,.035,true);
  b.box('#d46247',s*.53,.77,1.38,.13,.12,.04,true);
 }
}
function windows(b,{side=.73,y=1.57,z=.58,front=.09,width=.51}={}){
 b.box(colors.dark,0,y,front,1.29,.49,.045);
 for(const s of [-1,1]){
  b.box(colors.glass,s*.326,y,front-.028,.56,.38,.025);
  b.box(colors.pale,s*.326,y+.15,front-.044,.51,.045,.017);
  b.box(colors.dark,s*side,y,z,.055,.49,width+.09);
  b.box(colors.glass,s*(side+.027),y,z,.026,.38,width);
  b.box(colors.pale,s*(side+.045),y+.153,z,.018,.039,width-.08);
 }
}
function golden(b){
 chassis(b,{body:colors.green});
 b.shell(colors.gold,1.35,.57,1.33,-.42,1.72,.11);
 b.shell(colors.gold,1.48,.6,1.85,.73,1.03,.09);
 b.shell(colors.green,1.65,1.82,2.05,.73,1.16,.12);
 windows(b,{side:.741,y:1.57,z:.75,front:.208,width:.57});
 b.box(colors.dark,0,1.56,1.26,1.25,.47,.05);
 b.box(colors.glass,0,1.56,1.295,1.05,.35,.024);
 for(const s of [-1,1]){
  b.box(colors.green,s*.69,.85,-.46,.045,.12,1.62);
  b.box(colors.brass,s*.757,1.02,.77,.04,.13,.36);
  b.box(colors.dark,s*.68,1.15,-.72,.045,.24,.48);
  for(let i=0;i<5;i++)b.box(colors.steel,s*.711,1.15,-.91+i*.095,.02,.19,.024);
  b.box(colors.brass,s*.79,.76,.34,.055,.39,.055);
  b.box(colors.dark,s*.79,.57,.34,.16,.08,.33);
 }
 b.box(colors.green,0,.99,-1.3,1.07,.47,.07);
 for(let j=0;j<5;j++)b.box(colors.steel,0,.83+j*.075,-1.35,.91,.025,.035);
 b.box('#99512c',0,.52,-1.39,1.65,.28,.15);
 for(const s of [-1,1])for(let j=0;j<2;j++)b.box('#f8d47d',s*(.35+j*.29),.52,-1.48,.17,.11,.03);
 b.cyl(colors.dark,0,1.46,-.86,.145,.31);
 b.cyl(colors.steel,0,1.62,-.86,.19,.07);
 b.box(colors.green,0,1.38,-.21,.51,.12,.39);
 lamps(b,-1.36);
}
function ironhaul(b){
 chassis(b);
 b.shell(colors.red,1.48,.60,1.68,-.32,1.88,.16);
 b.shell(colors.red,1.48,.60,1.9,.78,1.01,.13);
 b.shell('#403943',1.62,1.83,2.06,.78,1.10,.14);
 windows(b,{y:1.62,z:.78,front:.272,width:.57});
 b.box(colors.dark,0,1.24,-1.28,1.1,.62,.09);
 for(let i=0;i<7;i++)b.box(colors.steel,0,.98+i*.075,-1.34,.93,.028,.035);
 for(const s of [-1,1]){
  b.box('#e1b57c',s*.752,.83,0,.045,.11,2.54);
  b.box(colors.dark,s*.752,1.32,-.48,.045,.39,1.04);
  for(let i=0;i<9;i++)b.box('#716b69',s*.782,1.32,-.9+i*.105,.04,.3,.04);
  b.box(colors.dark,s*.79,.66,.31,.13,.12,.44);
  b.box(colors.brass,s*.79,1.08,.31,.045,.53,.045);
 }
 b.box(colors.dark,0,1.73,-.57,.66,.15,.73);
 b.cyl(colors.steel,-.22,1.84,-.65,.115,.17);
 b.cyl(colors.steel,.22,1.84,-.65,.115,.17);
 b.box(colors.dark,0,.53,-1.37,1.61,.25,.21);
 lamps(b,-1.34,'#fff0bc');
}
function silverline(b,express){
 chassis(b,{body:'#40505b',length:2.77});
 const accent=express?'#237e9c':colors.teal;
 b.shell(colors.white,1.49,.53,1.82,.24,2.12,.22);
 // Rounded, tapered nose using polygon cross sections and sloping upper hood.
 b.shell(colors.white,1.37,.53,1.46,-.99,.58,.24);
 b.shell(colors.white,1.05,.53,1.04,-1.36,.19,.16);
 b.part(boxGeo,colors.white,0,1.47,-.92,1.19,.25,.69,-.50);
 b.part(boxGeo,colors.dark,0,1.62,-.90,1.12,.34,.055,-.50);
 b.part(boxGeo,colors.glass,0,1.63,-.94,.97,.24,.029,-.50);
 b.part(boxGeo,colors.pale,0,1.71,-.974,.84,.055,.017,-.50);
 for(const s of [-1,1]){
  b.box(accent,s*.752,.87,.29,.035,.22,2.02);
  b.box(accent,s*.69,.87,-.99,.035,.22,.55);
  b.box(colors.glass,s*.756,1.45,.38,.04,.41,1.63);
  for(let i=0;i<4;i++)b.box(colors.white,s*.781,1.45,-.28+i*.43,.025,.44,.08);
  b.box(colors.pale,s*.781,1.59,.37,.016,.06,1.53);
 }
 b.shell('#849b9e',1.25,1.79,1.94,.30,1.86,.13);
 b.box(accent,0,.88,-1.465,.94,.18,.04);
 for(const s of [-1,1])b.box('#e6fcff',s*.35,.99,-1.47,.23,.11,.035,true);
}
function ember(b){
 chassis(b,{body:'#413c36'});
 b.cyl(colors.coal,0,1.13,-.36,.57,1.91,'z');
 for(const z of [-1.10,-.63,-.12,.39])b.cyl(colors.copper,0,1.13,z,.586,.07,'z');
 b.cyl('#1b262b',0,1.13,-1.34,.50,.10,'z');
 b.cyl(colors.brass,0,1.13,-1.408,.15,.09,'z');
 b.cyl('#fff0b4',0,1.13,-1.47,.105,.035,'z',true);
 b.shell('#354442',1.47,.63,1.89,.8,1.0,.14);
 b.shell('#1b292a',1.65,1.85,2.09,.8,1.11,.14);
 windows(b,{side:.739,y:1.57,z:.76,front:.29,width:.55});
 b.cyl(colors.coal,0,1.83,-.99,.19,.37);
 b.cyl(colors.copper,0,2.04,-.99,.25,.13);
 b.cyl(colors.brass,0,1.75,-.34,.23,.23);
 b.cyl(colors.copper,0,1.72,.09,.13,.22);
 for(const s of [-1,1]){
  b.box(colors.copper,s*.62,.80,-.28,.06,.07,1.91);
  b.box(colors.dark,s*.67,.66,-.64,.31,.27,.48);
  b.box(colors.brass,s*.75,1.08,.78,.035,.16,.39);
 }
 b.box(colors.copper,0,.54,-1.39,1.62,.21,.20);
 for(let i=0;i<7;i++)b.box(colors.dark,-.63+i*.21,.44,-1.49,.055,.16,.055);
}
function wagon(b,type){
 chassis(b,{length:2.60,body:type==='golden'?colors.green:colors.dark});
 if(type==='silverline'){
  b.shell(colors.white,1.46,.56,1.82,0,2.57,.19);
  b.shell('#839a9d',1.24,1.79,1.92,0,2.49,.13);
  for(const s of [-1,1]){
   b.box(colors.teal,s*.742,.86,0,.035,.20,2.55);
   b.box(colors.glass,s*.743,1.43,0,.03,.43,2.34);
   for(let j=0;j<6;j++)b.box(colors.white,s*.766,1.43,-1.10+j*.44,.04,.48,.09);
   b.box(colors.pale,s*.765,1.58,0,.02,.047,2.29);
  }
 }else{
  const wood=type==='golden',c=wood?'#b58750':type==='ember'?'#424947':'#77524c';
  b.box(c,0,.65,0,1.46,.23,2.52);
  for(const s of [-1,1]){
   b.box(c,s*.67,1.03,0,.13,.66,2.48);
   b.box(wood?'#dbb47b':colors.steel,s*.67,1.38,0,.17,.10,2.52);
   b.box(c,0,1.03,s*1.18,1.35,.66,.13);
   for(let j=0;j<5;j++)b.box(wood?'#6b5237':'#433b3c',s*.75,1.025,-1.00+j*.50,.06,.64,.076);
   if(wood)for(let j=0;j<2;j++)b.box('#8e663e',s*.75,.86+j*.23,0,.035,.036,2.5);
  }
  if(wood){
   // Stacked timber crates, not a solid cube occupying the whole wagon.
   for(let j=0;j<3;j++){
    const z=-.77+j*.79;
    b.box('#ce9e59',0,1.05,z,1.02,.66,.69);
    for(const s of [-1,1]){b.box('#896039',s*.51,1.06,z,.04,.62,.08);b.box('#e3bc78',0,1.395,z+s*.22,1.05,.035,.08)}
   }
  }else{
   for(let i=0;i<12;i++)b.part(sphereGeo,i%3===0?'#485154':'#303739',(i%3-1)*.34,1.33+(i%2)*.10,-.91+Math.floor(i/3)*.58,.30,.22,.38,0,i*.7);
  }
 }
}
function wheelset(radius,steam){
 const b=builder();
 b.cyl(colors.dark,0,0,0,.075,1.39,'x');
 for(const s of [-1,1]){
  b.cyl(colors.dark,s*.66,0,0,radius,.19,'x');
  b.cyl(colors.steel,s*.764,0,0,radius*.90,.039,'x');
  b.cyl(steam?colors.copper:'#3e4e50',s*.792,0,0,radius*.66,.023,'x');
  b.cyl(colors.brass,s*.812,0,0,radius*.24,.042,'x');
  for(let i=0;i<(steam?6:3);i++)b.part(boxGeo,steam?'#b46c4a':colors.steel,s*.81,0,0,.025,radius*1.15,.045,i*pi/(steam?6:3));
 }
 return b.group();
}
const builds={golden,ironhaul,silverline,express:b=>silverline(b,true),ember};
function template(kind,car){
 const key=kind+':'+car;
 if(cache.has(key))return cache.get(key);
 const b=builder(),steam=kind==='ember'&&!car;
 if(car)wagon(b,kind==='express'?'silverline':kind);else builds[kind](b);
 const root=b.group(),radius=steam?.35:car?.275:.31;
 const axles=steam?[-.92,-.19,.57]:[-.94,.94],w=wheelset(radius,steam);
 for(const z of axles){
  const wheel=w.clone();wheel.position.set(0,radius+.035,z);wheel.name='axle';root.add(wheel);
 }
 if(!car&&(kind==='golden'||steam)){
  for(let i=0;i<3;i++){const puff=new THREE.Mesh(sphereGeo,smokeMaterials[i]);puff.name='smoke';puff.userData.index=i;puff.visible=false;root.add(puff)}
 }
 root.userData={kind,car,radius};cache.set(key,root);return root;
}
export function createTrainModel(kind='golden',{car=false,small=false}={}){
 if(!builds[kind])kind='golden';
 const model=template(kind,car).clone(true);
 if(small)model.scale.setScalar(.88);
 return model;
}
export function animateTrainModel(model,distance,time=0,smoke=true){
 const angle=-distance/(model.userData.radius*model.scale.x);
 for(const part of model.children){
  if(part.name==='axle')part.rotation.x=angle;
  if(part.name==='smoke'){
   const age=((time*1.45+part.userData.index/3)%1+1)%1,steam=model.userData.kind==='ember';
   part.visible=smoke;part.position.set(Math.sin(age*4)*.09,(steam?2.13:1.67)+.62*age,-.9+age*1.12);
   part.scale.setScalar((steam?.11:.075)+age*(steam?.16:.10));
  }
 }
}
export const TRAFFIC_MODELS={passenger:'silverline',freight:'ironhaul',express:'express',maintenance:'ember'};
