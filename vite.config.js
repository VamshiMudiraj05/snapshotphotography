import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    host: true,
    port: 5273,
    strictPort: false,
  },
  preview: {
    host: true,
    port: 4273,
    strictPort: false,
  },
});
