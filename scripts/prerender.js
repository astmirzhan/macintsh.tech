// Renders the app to static HTML, inlines the CSS and preloads the fonts used above the fold.
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const ssr = new URL('../dist-ssr/', import.meta.url).pathname;

const { render } = await import(join(ssr, 'entry-server.js'));
let html = readFileSync(join(dist, 'index.html'), 'utf8');

html = html.replace('<!--app-->', render());

// Inline the stylesheet: one request fewer before first paint (the CSS is a few KB).
html = html.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (_, href) => {
  const css = readFileSync(join(dist, href), 'utf8');
  rmSync(join(dist, href));
  // Every target browser supports woff2, so the woff fallbacks are dropped from the CSS and the output.
  return `<style>${css.replace(/,\s*url\([^)]+\.woff\)\s*format\(["']?woff["']?\)/g, '')}</style>`;
});

const assets = readdirSync(join(dist, 'assets'));
const critical = ['pixelify-sans-latin-500-normal', 'pixelify-sans-latin-700-normal', 'ibm-plex-sans-latin-400-normal'];
const preloads = critical
  .map((name) => assets.find((f) => f.startsWith(name) && f.endsWith('.woff2')))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('\n');
html = html.replace('<!--preload-->', preloads);

for (const f of assets) if (f.endsWith('.woff')) rmSync(join(dist, 'assets', f));

writeFileSync(join(dist, 'index.html'), html);
rmSync(ssr, { recursive: true, force: true });
console.log('prerendered dist/index.html');
