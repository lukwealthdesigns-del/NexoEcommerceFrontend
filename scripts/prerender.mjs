import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

await build({ logLevel: 'warn', build: { ssr: 'src/prerender.jsx', outDir: '.prerender', emptyOutDir: true } });
const { render, routes } = await import(pathToFileURL(`${process.cwd()}/.prerender/prerender.js`).href);
const shell = await readFile('dist/index.html', 'utf8');

for (const route of routes) {
  const html = render(route);
  const title = html.match(/<h1[^>]*>([^<]*)<\/h1>/)?.[1] || 'NexoLeolite';
  await mkdir(`dist${route}`, { recursive: true });
  await writeFile(`dist${route}/index.html`, shell
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title} - NexoLeolite</title>`)
    .replace(/<div id="root">[\s\S]*?<\/div><!--\/root-->/, `<div id="root">${html}</div><!--/root-->`));
}
await rm('.prerender', { recursive: true, force: true });
console.log(`prerendered ${routes.length} pages`);
