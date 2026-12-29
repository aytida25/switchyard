import {defineConfig} from '@playwright/test';
const port=Number(process.env.SWITCHYARD_TEST_PORT||4173);
const url=`http://127.0.0.1:${port}`;
export default defineConfig({
 testDir:'./browser-tests',timeout:30000,workers:1,
 use:{baseURL:url,headless:true,channel:process.env.SWITCHYARD_BROWSER||undefined,launchOptions:{args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}},
 webServer:{command:`npm run preview -- --host 127.0.0.1 --port ${port} --strictPort`,url,timeout:30000}
});
