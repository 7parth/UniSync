import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({mode}) => ({
  plugins: [react(), tailwindcss()],
  server: {
    // In development, proxy /api requests to the backend server
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  // Define the base API URL based on the mode
  // In dev: empty string (use proxy), in production: use the env var
  define: {
    __API_BASE__: mode === 'production'
      ? 'import.meta.env.VITE_API_URL'
      : '""',
  },
}));
