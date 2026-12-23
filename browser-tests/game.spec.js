import {test,expect} from '@playwright/test';
test('3D game runs in desktop Chromium and controls respond',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');
 await expect(page.locator('#game')).toHaveAttribute('data-renderer','3D');
 await expect(page.locator('.world-canvas')).toBeVisible();
 await page.screenshot({path:'test-results/desktop-menu.png'});
 await page.getByRole('button',{name:'Play',exact:true}).click();
 await page.keyboard.press('ArrowRight');
 await expect(page.locator('.next-signal')).toContainText('RIGHT');
 await page.getByRole('button',{name:'Use steady camera'}).click();
 await expect(page.getByRole('button',{name:'Use cinematic camera'})).toBeVisible();
 await page.screenshot({path:'test-results/desktop-play.png'});
 await page.getByRole('button',{name:'Pause game'}).click();
 await expect(page.getByRole('heading',{name:'Paused'})).toBeVisible();
 await page.getByRole('button',{name:'Resume',exact:true}).click();
 await expect(page.locator('#game')).toHaveClass('running');
 // The first junction is always right-safe. Let the train clear it.
 await expect(page.locator('.stat').first().locator('strong')).not.toHaveText('0',{timeout:20000});
 expect(errors).toEqual([]);
});
test('mobile touch controls and layout',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/');
 await expect(page.locator('#game')).toHaveAttribute('data-renderer','3D');
 await page.getByRole('button',{name:'Play',exact:true}).click();
 const surface=await page.locator('#track').boundingBox();
 await page.mouse.move(surface.x+surface.width*.3,surface.y+surface.height*.5);
 await page.mouse.down();
 await page.mouse.move(surface.x+surface.width*.68,surface.y+surface.height*.5,{steps:5});
 await page.mouse.up();
 await expect(page.locator('.next-signal')).toContainText('RIGHT');
 await page.screenshot({path:'test-results/mobile-play.png'});
 const bounds=await page.locator('.switch-button').boundingBox();
 expect(bounds.y+bounds.height).toBeLessThanOrEqual(844);
 expect(await page.evaluate(()=>document.documentElement.scrollHeight)).toBeLessThanOrEqual(844);
});
test('2D fallback when WebGL is unavailable',async({page})=>{
 await page.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){if(type.startsWith('webgl'))return null;return original.call(this,type,...args)}});
 await page.goto('/');
 await expect(page.locator('#game')).toHaveAttribute('data-renderer','2D');
 await page.getByRole('button',{name:'Play',exact:true}).click();
 await expect(page.locator('#game')).toHaveClass('running');
});
