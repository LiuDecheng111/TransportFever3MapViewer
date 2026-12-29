// Build the static-only copy of the viewer for GitHub Pages (no /api server).
// Usage: BASE_PATH=/TransportFever3MapViewer/ node tools/build-pages.js
// BASE_PATH must match the Pages URL path, e.g. /<repo>/ for a project site or / for <user>.github.io.
import { cp, copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { build } from 'vite';

const raw = process.env.BASE_PATH || '/';
const base = ('/' + raw.replace(/^\/+|\/+$/g, '') + '/').replace('//', '/');
process.env.BASE_PATH = base;
process.env.STATIC_HOST = '1';

await rm('dist/pages', { recursive: true, force: true });
await build({ configFile: 'vite.config.ts' });

await mkdir('dist/pages', { recursive: true });
await cp('dist/client', 'dist/pages', { recursive: true });
await cp('public', 'dist/pages', { recursive: true });
// GitHub Pages serves 404.html for unknown paths; the app routes on the client, so reuse the shell.
await copyFile('dist/pages/index.html', 'dist/pages/404.html');
await writeFile('dist/pages/.nojekyll', '');
console.log(`GitHub Pages site written to dist/pages (base ${base}, static host)`);