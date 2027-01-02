import { useCallback, useEffect, useRef, useState } from 'react';
import { createGameController, initialSnapshot } from './controller.mjs';
import { createPreferredRenderer } from './preferredRenderer.mjs';
import { readGraphics, saveGraphics } from './graphicsSettings.mjs';
function getCamera() {
  try {
    const v = localStorage.getItem('switchyard-rail-camera');
    return ['steady', 'dynamic', 'cinematic', 'overhead'].includes(v) ? v : 'dynamic';
  } catch {
    return 'dynamic';
  }
}
export function useSwitchyard(controllerOptions = {}) {
  const canvasRef = useRef(null),
    controller = useRef(null),
    cameraRef = useRef(getCamera());
  const options = useRef(controllerOptions);
  const [state, setState] = useState(initialSnapshot);
  const [graphics, setGraphicsState] = useState(readGraphics);
  const graphicsRef = useRef(graphics);
  function setGraphics(value) {
    const next = saveGraphics(value);
    graphicsRef.current = next;
    setGraphicsState(next);
  }
  const [cinematic, setCinematic] = useState(cameraRef.current),
    [rendererMode, setRendererMode] = useState('3D');
  useEffect(() => {
    if (!canvasRef.current) return;
    const instance = createGameController(canvasRef.current, setState, {
      ...options.current,
      rendererFactory: (canvas) =>
        createPreferredRenderer(canvas, {
          cinematic: () => cameraRef.current,
          graphics: () => graphicsRef.current,
          onMode: setRendererMode,
        }),
    });
    controller.current = instance;
    return () => {
      instance.dispose();
      controller.current = null;
    };
  }, []);
  function toggleCamera() {
    const modes = ['dynamic', 'cinematic', 'steady', 'overhead'],
      next = modes[(modes.indexOf(cameraRef.current) + 1) % modes.length];
    cameraRef.current = next;
    setCinematic(next);
    try {
      localStorage.setItem('switchyard-rail-camera', next);
    } catch {
      /* Camera controls remain usable when browser storage is unavailable. */
    }
  }
  const updateGarage = useCallback(
    (garage, best) => controller.current?.setGarage(garage, best),
    [],
  );
  return {
    canvasRef,
    state,
    cinematic,
    rendererMode,
    graphics,
    setGraphics,
    toggleCamera,
    start: () => controller.current?.start(),
    startTutorial: () => controller.current?.startTutorial(),
    startPaceTest: () => controller.current?.startPaceTest(),
    menu: () => controller.current?.menu(),
    switchTrack: () => controller.current?.action(),
    selectTrack: (side) => controller.current?.selectTrack(side),
    pause: () => controller.current?.pause(),
    toggleSound: () => controller.current?.toggleSound(),
    toggleMusic: () => controller.current?.toggleMusic(),
    enterCheat: (code) => controller.current?.enterCheat(code),
    purchaseTrain: (id) => controller.current?.purchaseTrain(id),
    updateGarage,
  };
}
