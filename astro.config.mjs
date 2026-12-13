import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://hyuji.dev',
  integrations: [sitemap()],

  vite: {
    plugins: [tailwindcss()],
    // Project lives on an sshfs mount: inotify over FUSE is unreliable,
    // so poll for changes instead.
    server: {
      watch: { usePolling: true, interval: 300 },
    },
  },
});
