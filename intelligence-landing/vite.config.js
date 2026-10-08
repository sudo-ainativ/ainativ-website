import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Hairline imports React; keep it on the app's single React instance.
  resolve: { dedupe: ['react', 'react-dom'] },
  optimizeDeps: { include: ['react', 'react/jsx-runtime', 'react/jsx-dev-runtime', 'react-dom/client', '@lucasmarkes/hairline/react'] },
  server: { host: '0.0.0.0', port: 4105, strictPort: true },
  preview: { host: '0.0.0.0', port: 4106, strictPort: true },
});
