import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { svelteTesting } from '@testing-library/svelte/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    sveltekit({
      // SPA: one index.html for all routes.
      adapter: adapter({ fallback: 'index.html' }),
      // The path under which Roedy Hub forwards requests to this app.
      paths: { base: '/webmail' },
    }),
    svelteTesting(),
  ],
  // 5173 belongs to Roedy Hub; both run side by side in development.
  server: { port: 5174, strictPort: true },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.ts'],
  },
});
