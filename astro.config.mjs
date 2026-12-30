import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 以后绑自定义域名时，把 site 改成新域名，RSS 与 sitemap 的绝对地址会自动跟着变。
export default defineConfig({
  site: 'https://jingjingye256.github.io',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-dark', wrap: true }
  }
});
