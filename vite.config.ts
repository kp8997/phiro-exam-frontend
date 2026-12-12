import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

const API_URL = process.env.API_URL ?? 'http://localhost:8000';

// Same origin as the app, so image URLs from the API can be used as they are.
const proxy = {
  '/api': API_URL,
  '/img': API_URL,
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy,
    watch: { ignored: ['**/phiro-mock-backend/**'] },
  },
  preview: { proxy },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['src/**/__tests__/**/*.spec.{ts,tsx}'],
    setupFiles: './src/setupTests.ts',
  },
});
