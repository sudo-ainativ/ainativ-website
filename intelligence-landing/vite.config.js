import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Hairline imports React; keep it on the app's single React instance.
  resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) }, dedupe: ['react', 'react-dom'] },
  optimizeDeps: { include: ['react', 'react/jsx-runtime', 'react/jsx-dev-runtime', 'react-dom/client', '@lucasmarkes/hairline/react'] },
  build: { rollupOptions: { output: { manualChunks: { motion: ['framer-motion'] } } } },
  server: { host: '0.0.0.0', port: 4523, strictPort: true },
  preview: { host: '0.0.0.0', port: 4523, strictPort: true },
});
