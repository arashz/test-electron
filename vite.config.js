const { defineConfig } = require('vite');
const react = require('@vitejs/plugin-react');
const path = require('path');

module.exports = defineConfig({
  root: path.resolve(__dirname, 'renderer'),
  plugins: [react()],
  base: './',
  build: {
    outDir: '../renderer-dist',
    emptyOutDir: true
  },
  server: {
    port: 5173,
    strictPort: true
  }
});
