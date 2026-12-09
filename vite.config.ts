import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    server: {
      port: 3000,
      host: '0.0.0.0',
      proxy: {
        '/.netlify/functions': {
          target: 'http://localhost:8888',
          changeOrigin: true,
        }
      }
    },
    plugins: [react()],
    // Only this public flag belongs in the browser; API credentials stay server-side.
    envPrefix: ['VITE_AI_ENABLED'],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    }
});
