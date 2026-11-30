import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { staticDocuments } from './src/lib/staticRoutes.ts';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
let origin = '';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-deployment-origin',
      configResolved(config) {
        const vercelHost = process.env.VERCEL_ENV === 'production'
          ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
          : process.env.VERCEL_URL;
        const siteUrl = config.env.VITE_SITE_URL || (vercelHost && 'https://' + vercelHost);
        origin = siteUrl ? new URL(siteUrl).origin : '';
      },
      transformIndexHtml(html) {
        return html.replaceAll('__PORTFOLIO_ORIGIN__', origin);
      },
    },
    {
      name: 'portfolio-route-documents',
      apply: 'build',
      async closeBundle() {
        const root = resolve('dist');
        const template = await readFile(resolve(root, 'index.html'), 'utf8');
        const pages = staticDocuments(template, origin);
        for (const page of pages) {
          const directory = resolve(root, '.' + page.path);
          await mkdir(directory, { recursive: true });
          await writeFile(resolve(directory, 'index.html'), page.html);
          if (page.path !== '/')
            await writeFile(
              resolve(root, '.' + page.path + '.html'),
              page.html,
            );
        }
        if (!origin) return;
        await writeFile(resolve(root, 'robots.txt'),
          'User-agent: *\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n');
        const urls = pages.map(
          (p) =>
            '<url><loc>' + origin +
            p.path +
            '</loc></url>',
        );
        await writeFile(
          resolve(root, 'sitemap.xml'),
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
            urls.join('') +
            '</urlset>',
        );
      },
    },
  ],
  build: {
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      output: {
        codeSplitting: {
          includeDependenciesRecursively: false,
          groups: [
            {
              name: 'vendor-react',
              test: /node_modules\/(?:react|react-dom|scheduler)\//,
            },
            { name: 'vendor-three', test: /node_modules\/three\// },
            { name: 'vendor-gsap', test: /node_modules\/gsap\// },
            {
              name: 'vendor-motion',
              test: /node_modules\/(?:framer-motion|motion-dom|motion-utils)\//,
            },
            {
              name: 'vendor-router',
              test: /node_modules\/react-router(?:-dom)?\//,
            },
            { name: 'vendor-icons', test: /node_modules\/lucide-react\// },
          ],
        },
      },
    },
  },
});
