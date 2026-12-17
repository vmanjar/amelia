import { defineConfig } from 'vite';

export default defineConfig({
  base: '/amelia/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});
