import {useEffect,useRef,useState} from 'react';
import {createGameController,initialSnapshot} from './controller.mjs';
export function useSwitchyard(){
 const canvasRef=useRef(null),controller=useRef(null);
 const [state,setState]=useState(initialSnapshot);
 useEffect(()=>{
  if(!canvasRef.current)return;
  const instance=createGameController(canvasRef.current,setState);
  controller.current=instance;
  return ()=>{instance.dispose();controller.current=null};
 },[]);
 return {canvasRef,state,start:()=>controller.current?.start(),menu:()=>controller.current?.menu(),switchTrack:()=>controller.current?.action(),pause:()=>controller.current?.pause(),toggleSound:()=>controller.current?.toggleSound()};
}
