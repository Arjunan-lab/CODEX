import { createServer } from 'vite';
import { readFile, writeFile } from 'node:fs/promises';
// Render the same homepage tree that the client hydrates, preserving its first paint.
const server = await createServer({
  cacheDir: 'node_modules/.vite-prerender',
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
});
try {
  const { renderHome } = await server.ssrLoadModule('/src/entry-server.tsx');
  const file = 'dist/index.html';
  const template = await readFile(file, 'utf8');
  const html = template.replace(
    /<div id="root">[\s\S]*?<\/main><\/div>/,
    () => '<div id="root" data-rendered="home">' + renderHome() + '</div>',
  );
  if (!html.includes('data-rendered="home"'))
    throw new Error('Homepage template missing its render target');
  await writeFile(file, html);
} finally {
  await server.close();
}
