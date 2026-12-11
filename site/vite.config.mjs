import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// Build output stays in build/ with static/{js,css,media} so the
// deploy workflow, the .htaccess cache rules and cPanel paths are unchanged.
const assetName = ({ names = [] }) => {
  const name = names[0] || '';
  if (name.endsWith('.css')) return 'static/css/[name].[hash][extname]';
  return 'static/media/[name].[hash][extname]';
};

export default defineConfig({
  plugins: [react()],
  // Keep the REACT_APP_ prefix so existing GitHub vars and .env files keep working.
  envPrefix: ['VITE_', 'REACT_APP_'],
  base: '/',
  server: { port: 3000, strictPort: true, open: false },
  preview: { port: 5000 },
  build: {
    outDir: 'build',
    sourcemap: false,
    chunkSizeWarningLimit: 500,
    rollupOptions: {
      // Named "main" so files stay main.[hash].js / main.[hash].css like CRA.
      input: { main: fileURLToPath(new URL('./index.html', import.meta.url)) },
      output: {
        entryFileNames: 'static/js/[name].[hash].js',
        chunkFileNames: 'static/js/[name].[hash].js',
        assetFileNames: assetName,
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    css: false,
    server: { deps: { inline: ['gsap', 'lenis'] } },
  },
});
