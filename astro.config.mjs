import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://martinmanu.github.io', base: '/portfolio',
  build: { format: 'file', inlineStylesheets: 'always' },
});
