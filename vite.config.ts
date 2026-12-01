import { defineConfig } from 'vite';
import { cloudflare } from '@cloudflare/vite-plugin';

export default defineConfig({
  plugins: [
    cloudflare({
      viteEnvironment: {
        name: 'api'
      },
      config: {
        compatibility_date: '2026-11-11',
        main: 'api/index.ts'
      }
    })
  ]
});
