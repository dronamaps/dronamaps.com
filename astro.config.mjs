import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dronamaps.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
