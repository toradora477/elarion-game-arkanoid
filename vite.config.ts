// vite.config.ts
import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  base: './',
  resolve: {
    alias: {
      '@modules': path.resolve(__dirname, './src/modules'),
    },
  },
});
