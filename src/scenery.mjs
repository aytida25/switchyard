import * as THREE from 'three';

// Four original, deliberately readable miniature railway districts.
// Scene decoration is kept beyond the route envelope; no collision geometry
// or simulation rules are created by this module.
export const DISTRICTS=[
 {sky:'#a8cddd',fog:'#b7d0c6',earth:'#709b63',edge:'#395b49',grass:['#82ab6b','#91b56e','#6e995f'],tree:['#244f43','#376d50','#57915b'],rock:'#83948a',water:'#4e91ab',sun:'#ffe4b0',ambient:'#d0edff',ground:'#78926a',key:2.35,fill:1.65,exposure:1.14},
 {sky:'#e2baa0',fog:'#d1b7a2',earth:'#ad9981',edge:'#756b64',grass:['#bda789','#c5b395','#9f8e79'],tree:['#9d6b4c','#ba8756','#7a7259'],rock:'#a19a89',water:'#76929c',sun:'#ffc17f',ambient:'#c8d9f7',ground:'#988071',key:2.25,fill:1.65,exposure:1.14},
 {sky:'#b9dcef',fog:'#d1e4ed',earth:'#e4eced',edge:'#869eae',grass:['#f4f8f5','#cbdde5','#dae8ed'],tree:['#345b6a','#4f7a87','#6b96a1'],rock:'#9aabb9',water:'#4b859e',sun:'#fff3df',ambient:'#d8eaff',ground:'#9bb5cc',key:2.05,fill:1.75,exposure:1.06},
 {sky:'#273657',fog:'#4f6384',earth:'#46536b',edge:'#293951',grass:['#526179','#3d4963','#59667c'],tree:['#3a5973','#52617c','#667c96'],rock:'#66718b',water:'#3c6687',sun:'#b2c6ff',ambient:'#a2c5f2',ground:'#645d86',key:1.45,fill:1.65,exposure:1.20}
];
const geo={
 box:new THREE.BoxGeometry(1,1,1),
 cone:new THREE.ConeGeometry(1,1,7),
 cylinder:new THREE.CylinderGeometry(1,1,1,12),
 rock:new THREE.DodecahedronGeometry(1,0),
 leaf:new THREE.IcosahedronGeometry(1,1),
 patch:new THREE.CircleGeometry(1,9)
};
const matte=new THREE.MeshStandardMaterial({color:'#fff',roughness:.94,metalness:0});
const glow=new THREE.MeshBasicMaterial({color:'#fff',toneMapped:false});
const temp=new THREE.Object3D();
export const SCENERY_CLEARANCE=12.3;

// Deterministic seed, independent of gameplay RNG.
function rng(index,seed){
 let x=(Math.imul(index+1281,374761393)^seed)>>>0;
 return ()=>{x=(Math.imul(x^x>>>16,2246822519)+3266489917)>>>0;return x/4294967296};
}
function batch(){
 const parts=new Map();
 function add(shape,c,x,y,z,w,h,d,rx=0,ry=0,rz=0,lit=false){
  const key=shape+(lit?':lit':'');
  if(!parts.has(key))parts.set(key,{shape,lit,items:[]});
  const entries=parts.get(key).items;
  temp.position.set(x,y,z);temp.rotation.set(rx,ry,rz);temp.scale.set(w,h,d);temp.updateMatrix();
  entries.push([temp.matrix.clone(),new THREE.Color(c)]);
 }
 const box=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0,lit=false)=>add('box',c,x,y,z,w,h,d,rx,ry,rz,lit);
 const rock=(c,x,y,z,w,h,d,ry=0)=>add('rock',c,x,y,z,w,h,d,0,ry);
 const cyl=(c,x,y,z,w,h,d=w)=>add('cylinder',c,x,y,z,w,h,d);
 const cone=(c,x,y,z,w,h,d=w,ry=0)=>add('cone',c,x,y,z,w,h,d,0,ry);
 const patch=(c,x,y,z,w,d,ry=0)=>add('patch',c,x,y,z,w,d,1,-Math.PI/2,0,ry);
 function finish(group){
  for(const {shape,lit,items} of parts.values()){
   const mesh=new THREE.InstancedMesh(geo[shape],lit?glow:matte,items.length);
   for(let i=0;i<items.length;i++){mesh.setMatrixAt(i,items[i][0]);mesh.setColorAt(i,items[i][1])}
   mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
   mesh.receiveShadow=!lit;mesh.name='district-'+shape;group.add(mesh);
  }
 }
 return {add,box,rock,cyl,cone,patch,finish};
}
function pine(b,p,x,z,h,r,snow=false,y=0){
 b.cyl(snow?'#786459':'#70513d',x,y+h*.17,z,h*.045,h*.34);
 for(let j=0;j<4;j++){
  const radius=h*(.30-j*.047),height=h*(.48-j*.045),cy=y+h*(.35+j*.168);
  b.cone(p.tree[j%3],x,cy,z,radius,height,radius,r()*6.28);
  if(snow)b.cone('#e6f1f3',x,cy+height*.16,z,radius*.78,height*.76,radius*.78,r()*2);
 }
}
function broadleaf(b,p,x,z,h,r,y=0){
 b.cyl('#745840',x,y+h*.28,z,h*.048,h*.56);
 for(let j=0;j<5;j++){
  const a=j*2.4,radius=h*.29;
  b.add('leaf',p.tree[j%3],x+Math.cos(a)*radius*.48,y+h*(.62+(j%3)*.11),z+Math.sin(a)*radius*.48,radius*(.86+r()*.3),radius*.96,radius,0,r()*6.28);
 }
}
function lamp(b,x,z,theme,y=0){
 const dark=theme===3?'#344155':'#60726a',bulb=theme===3?'#c9dfff':'#ffe6b9';
 b.cyl(dark,x,y+1.6,z,.063,3.2);
 b.box(dark,x,y+3.13,z,.5,.14,.22);
 b.box(bulb,x,y+3.06,z,.34,.07,.16,0,0,0,true);
 b.box(dark,x,y+.18,z,.34,.36,.34);
}
function warehouse(b,x,z,r){
 const w=5.2,d=6.2,h=2.85;
 b.box('#b07d5a',x,h*.5,z,w,h,d);
 for(const s of [-1,1]){
  b.box('#5a6866',x+s*w*.255,h+.45,z,w*.56,.18,d+.5,0,0,-s*.32);
  b.box('#d0bb98',x+s*w*.49,h-.4,z,.13,.20,d);
 }
 for(let j=0;j<3;j++){
  b.box('#4e5c59',x-1.63+j*1.63,1.17,z+d*.506,1.24,2.28,.09);
  for(let k=0;k<4;k++)b.box('#8a9991',x-1.63+j*1.63,.4+k*.42,z+d*.516,1.11,.047,.06);
 }
 b.box('#b5c9c6',x,2.24,z-d*.505,2.5,.50,.07);
 b.cyl('#76685a',x-1.85,h+.73,z-1.4,.21,1.25);
}
function container(b,x,y,z,c){
 b.box(c,x,y+.66,z,3.6,1.32,2.02);
 for(let j=0;j<8;j++)for(const s of [-1,1])b.box('#665e57',x-1.58+j*.45,y+.66,z+s*1.02,.045,1.14,.035);
 for(const s of [-1,1])b.box('#c3b29e',x+s*1.78,y+1.27,z,.085,.065,2.02);
}
function tower(b,x,z,h,r,k){
 const w=3.7+r()*1.35,d=3.2+r()*1.7;
 b.box(k%2?'#4c5977':'#41546a',x,h/2,z,w,h,d);
 b.box('#303d54',x,h+.16,z,w+.18,.32,d+.18);
 b.box('#596d87',x,h+.42,z,w*.40,.25,d*.48);
 for(let row=0;row<Math.floor(h/.83)-1;row++)for(let col=0;col<3;col++){
  const on=r()>.38,c=on?(r()>.65?'#ffdca4':'#91d1f4'):'#303a50';
  b.box(c,x+(col-1)*w*.255,.7+row*.83,z+d*.505,w*.15,.32,.045,0,0,0,on);
  b.box(c,x-Math.sign(x)*w*.505,.7+row*.83,z+(col-1)*d*.26,.045,.32,d*.16,0,0,0,on);
 }
 const neon=k%2?'#9c9cf0':'#79cde9';
 b.box(neon,x,h-.18,z+d*.51,w*.88,.065,.06,0,0,0,true);
}
export function buildScenery(group,index,p,seed=1){
 const theme=p?.stage.theme??0,pal=DISTRICTS[theme],r=rng(index,seed);
 const bridge=theme===2||(theme===0&&index>=4&&index%5===4),b=batch();
 // Wide base under both branches. Canyon sections retain the original 20-unit deck.
 b.box(pal.earth,0,-.51,-13,bridge?20:78,1,26.02);
 if(bridge){
  b.box(pal.water,0,-4.86,-13,78,.3,26.02);
  for(const side of [-1,1]){
   b.box(pal.edge,side*25,-2.1,-13,21,3.7,26.02);
   b.box(pal.earth,side*25,-.26,-13,21,.53,26.02);
   for(let j=0;j<6;j++){
    const z=-2-j*4.35,xx=side*(15.1+r()*2);
    b.rock(pal.rock,xx,-1.5,z,1.8+r(),3+r(),2.7+r(),r()*6.28);
   }
   for(const z of [-3,-13,-23]){b.box('#899c9f',side*5.8,-2.36,z,1.7,4.65,1.9);b.box(pal.rock,side*5.8,-.35,z,2.3,.38,2.3)}
   for(let j=0;j<9;j++){const z=-1.35-j*2.9;b.box('#a6b3ad',side*9.6,.32,z,.18,.78,.18)}
   b.box('#c2cdc7',side*9.6,.66,-13,.15,.11,26);
  }
  for(let j=0;j<14;j++){const s=j%2?1:-1;b.patch('#72aabe',s*(10.8+r()*3.1),-4.695,-r()*26,.9+r()*1.4,.14+r()*.16,r()*.4)}
 }else{
  // Irregular surface colour breaks up the flat ground without introducing hills over rails.
  for(let j=0;j<48;j++){
   const s=j%2?1:-1,x=s*(9.4+r()*25),z=-r()*26;
   b.patch(pal.grass[j%3],x,.005,z,1.1+r()*4,.6+r()*2.3,r()*6.28);
  }
 }
 for(const s of [-1,1]){
  // Low trackside greenery and stone details outside the crossing swept area.
  if(!bridge)for(let j=0;j<15;j++){
   const z=-r()*26,x=s*(11.95+r()*3.4);
   if(theme===0){
    b.rock(pal.grass[j%3],x,.08,z,.27+r()*.38,.12+r()*.24,.3+r()*.35,r()*6.28);
    if(j%4===0)b.rock(pal.rock,x+s*.55,.14,z,.28,.18,.3,r()*6.28);
   }else if(theme===1)b.box('#a89b88',x,.027,z,.4+r(),.05,.27+r()*.5,0,r()*6.28);
  }
  if(theme===0||theme===2){
   for(let k=0;k<9;k++){
    const z=-1.3-k*2.78+(r()-.5)*1.2;
    const h=2.5+r()*3.2,x=s*((bridge?20:15)+r()*14);
    b.patch(theme===2?'#c4d6df':'#628859',x,.008,z,h*.42,h*.34,r()*6.28);
    if(theme===0&&k%3===0)broadleaf(b,pal,x,z,h,r);
    else pine(b,pal,x,z,h,r,theme===2);
    if(k%3===0)b.rock(pal.rock,s*((bridge?20:14.3)+r()*3),.18,z,.65+r()*.55,.53,.78,r()*6.28);
   }
   // Layered mountain backdrop, kept to the outer banks.
   for(let k=0;k<3;k++){
    const z=-4.3-k*9,x=s*(33.5+r()*5),h=4.5+r()*6;
    b.rock(theme===2?'#a4bac8':pal.edge,x,1.1,z,5.5,h,5.5,r()*6.28);
    if(theme===2)b.rock('#f0f7f6',x,1.1+h*.66,z,3.2,h*.42,3.6,r()*6.28);
   }
  }else if(theme===1){
   b.box('#8d8b7c',s*20,.035,-13,14,.07,26);
   b.box('#bdaf95',s*13.4,.055,-13,.23,.10,26);
   for(let k=0;k<6;k++){
    const z=-2.6-k*4.3,x=s*(16.7+r()*5),c=['#aa604c','#527c81','#b69154','#83918d'][k%4];
    container(b,x,0,z,c);if(k%3===1)container(b,x,1.32,z,'#b9a17c');
   }
   warehouse(b,s*28,-8,r);warehouse(b,s*29,-20,r);
   for(let k=0;k<7;k++)b.box('#5d6966',s*13.7,.47,-2-k*3.75,.10,.94,.10);
   b.box('#797e73',s*13.7,.86,-13,.08,.08,26);
   lamp(b,s*13,-5,theme);lamp(b,s*13,-18,theme);
  }else{
   b.box('#657086',s*15.1,.055,-13,4.2,.11,26);
   b.box('#8796a7',s*12.95,.105,-13,.25,.12,26);
   for(let k=0;k<4;k++)tower(b,s*(18.7+r()*3.3),-3-k*6.1,3.7+r()*3.8,r,k);
   for(let k=0;k<3;k++)tower(b,s*(28+r()*4),-4.1-k*8.7,6+r()*7,r,k+1);
   lamp(b,s*13.35,-5,theme);lamp(b,s*13.35,-18,theme);
  }
 }
 b.finish(group);
 return {theme,bridge};
}
