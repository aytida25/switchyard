import { createWorldRenderer } from './world3d.mjs';
import { createCanvasRenderer } from './renderer.mjs';
export function createPreferredRenderer(
  canvas,
  { cinematic = () => true, graphics, onMode = () => {} } = {},
) {
  let renderer,
    disposed = false;
  function fallback() {
    if (disposed) return;
    renderer?.dispose();
    renderer = createCanvasRenderer(canvas, { graphics });
    onMode('2D');
  }
  try {
    renderer = createWorldRenderer(canvas, { cinematic, graphics, onFallback: fallback });
    onMode('3D');
  } catch {
    fallback();
  }
  return {
    draw(...args) {
      renderer.draw(...args);
    },
    reset() {
      renderer.reset();
    },
    burst(...args) {
      renderer.burst(...args);
    },
    dispose() {
      disposed = true;
      renderer?.dispose();
    },
  };
}
