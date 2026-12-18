import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const repository = process.env.GITHUB_REPOSITORY ?? '';
const [owner] = repository.split('/');
const defaultSite = owner ? `https://${owner}.github.io` : 'https://example.github.io';

export default defineConfig({
  site: process.env.SITE_URL ?? defaultSite,
  base: process.env.BASE_PATH ?? '/',
  output: 'static',
  integrations: [mdx(), sitemap()]
});
