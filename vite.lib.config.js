import { defineConfig } from 'vite';
import { resolve } from 'path';

// This build produces ONE self-registering JS file.
// The Shell app loads it directly by URL, e.g.:
//   <script type="module" src="https://cart-checkout.example.com/checkout-mfe.js"></script>
//   <checkout-app base-url="/api"></checkout-app>
export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      formats: ['es'],
      fileName: () => 'checkout-mfe.js'
    },
    rollupOptions: {
      // Keep the bundle fully self-contained so the Shell
      // doesn't need to know about Lit at all.
      external: []
    }
  }
});
