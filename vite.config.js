import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: { erp: resolve(process.cwd(), 'index.html'), customer: resolve(process.cwd(), 'customer-order.html') } } },
});
