const {chromium}=require('@playwright/test');
const path=require('path'); const assert=require('assert');
(async()=>{
 const browser=await chromium.launch({channel:process.env.SWITCHYARD_BROWSER||undefined,headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 let page=await browser.newPage({viewport:{width:1100,height:700},deviceScaleFactor:1});let errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.goto('file://'+path.resolve('fleet-preview/Switchyard_3D_Fleet_Preview.html'));await page.waitForFunction(()=>Number(document.querySelector('canvas').dataset.renderedFrames)>0,{},{timeout:30000});
 await page.screenshot({path:'fleet-preview/renders/desktop-full.png'});
 for(let i=0;i<3;i++){await page.locator('[data-train="'+i+'"]').click();await page.waitForFunction(name=>document.querySelector('canvas').dataset.model===name,['diesel-express','electric-intercity','heavy-freight'][i],{timeout:30000});if(i===0)await page.locator('#focus').click();await page.waitForTimeout(400);await page.screenshot({path:'fleet-preview/renders/train-'+i+'.png'});}
 await page.setViewportSize({width:430,height:850});await page.locator('[data-train="0"]').click();await page.waitForTimeout(400);await page.screenshot({path:'fleet-preview/renders/mobile-close.png'});
 await page.locator('#focus').click();await page.waitForTimeout(400);
 const fits=await page.evaluate(()=>{const c=camera(),vp=matrixProduct(perspective(c.fov,aspect(),.12,180),view(c.eye,c.look));let limit=0;for(const x of [-.9,.9])for(const y of [.28,2.81])for(const z of [-2.65,23.93]){const v=[x,y,z,1],clip=[0,1,2,3].map(row=>v.reduce((sum,n,col)=>sum+n*vp[col*4+row],0));limit=Math.max(limit,Math.abs(clip[0]/clip[3]),Math.abs(clip[1]/clip[3]))}return limit<.90});
 assert(fits,'Full train needs to fit the mobile garage viewport');
 await page.screenshot({path:'fleet-preview/renders/mobile-full.png'});
 await page.locator('#drive').click();await page.waitForTimeout(2600);await page.locator('#right').click();await page.waitForTimeout(2300);await page.screenshot({path:'fleet-preview/renders/mobile-drive.png'});
 await page.waitForFunction(()=>document.getElementById('meter').textContent!=='0.00 km',{},{timeout:30000});const distance=await page.locator('#meter').innerText();assert.notStrictEqual(distance,'0.00 km');
 await page.locator('#pause').click();assert.equal(await page.locator('#pause').innerText(),'Resume');
 await page.locator('#cam').click();assert.equal(await page.locator('#cam').innerText(),'DYN');
 await page.locator('#garage').click();await page.waitForTimeout(200);
 console.log({distance,errors,webgl:await page.evaluate(()=>!!document.getElementById('canvas').getContext('webgl2'))});
 assert.deepEqual(errors,[]);await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
