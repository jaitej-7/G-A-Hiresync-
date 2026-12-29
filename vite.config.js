import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "motion-vendor": ["framer-motion"],
          "three-vendor": ["three", "@react-three/fiber", "@react-three/drei"]
        }
      }
    }
  },
  server: {
    host: '127.0.0.1',
    port: 5176,
    proxy: {
      '/app': {
        target: 'http://127.0.0.1:5175',
        changeOrigin: true
      }
    }
  }
});
