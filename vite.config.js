import { defineConfig } from 'vite';

// Standard config used for local development (npm run dev)
// and for building the demo shell page (npm run build).
export default defineConfig({
  root: '.',
  server: {
    port: 5173,
    open: true
  },
  build: {
    outDir: 'dist-demo',
    emptyOutDir: true
  }
});
