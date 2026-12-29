import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  base: '/',
  server: { port: 5173, host: true },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: isSsrBuild ? {} : { manualChunks: { vendor: ['react', 'react-dom', 'react-router-dom'] } },
    },
  },
}));
