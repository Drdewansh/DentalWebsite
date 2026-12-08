import 'dotenv/config';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { dentalSeo } from './dental-seo-build.js';

const apiPort = process.env.PORT || 5050;

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), dentalSeo()],
  server: {
    proxy: {
      '/api': {
        target: `http://localhost:${apiPort}`,
        changeOrigin: true
      },
      '/uploads': {
        target: `http://localhost:${apiPort}`,
        changeOrigin: true
      }
    }
  }
});
