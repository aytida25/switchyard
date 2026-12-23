import {useEffect,useRef,useState} from 'react';
import {createGameController,initialSnapshot} from './controller.mjs';
import {createPreferredRenderer} from './preferredRenderer.mjs';
function getCamera(){try{return localStorage.getItem('switchyard-camera')!=='steady'}catch{return true}}
export function useSwitchyard(){
 const canvasRef=useRef(null),controller=useRef(null),cameraRef=useRef(getCamera());
 const [state,setState]=useState(initialSnapshot);
 const [cinematic,setCinematic]=useState(cameraRef.current),[rendererMode,setRendererMode]=useState('3D');
 useEffect(()=>{
  if(!canvasRef.current)return;
  const instance=createGameController(canvasRef.current,setState,{rendererFactory:canvas=>createPreferredRenderer(canvas,{cinematic:()=>cameraRef.current,onMode:setRendererMode})});
  controller.current=instance;
  return ()=>{instance.dispose();controller.current=null};
 },[]);
 function toggleCamera(){const next=!cameraRef.current;cameraRef.current=next;setCinematic(next);try{localStorage.setItem('switchyard-camera',next?'cinematic':'steady')}catch{}}
 return {canvasRef,state,cinematic,rendererMode,toggleCamera,start:()=>controller.current?.start(),menu:()=>controller.current?.menu(),switchTrack:()=>controller.current?.action(),pause:()=>controller.current?.pause(),toggleSound:()=>controller.current?.toggleSound()};
}
