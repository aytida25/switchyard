import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      output: {
        // Cache the graphics engine separately from changes to the game and UI.
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
});
