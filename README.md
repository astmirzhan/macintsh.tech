# macintsh.tech

Personal portfolio of Mirzhan Myssyrgaliyev, built as a retro Mac desktop: icons, draggable windows, a boot screen and a typing terminal.

**Live:** [macintsh.tech](https://macintsh.tech)

## Stack

- [Preact](https://preactjs.com) + TypeScript, bundled with [Vite](https://vite.dev)
- Prerendered at build time: the full HTML ships with the page, so it renders and indexes before any JavaScript runs
- Self-hosted fonts (IBM Plex Sans, IBM Plex Mono, Pixelify Sans) via Fontsource, latin subsets only
- Deployed on Vercel

## Performance

- About 60 KB on first load: about 8 KB of HTML with the CSS inlined, 12 KB of JS, the rest fonts (gzip)
- No render-blocking requests besides the document itself; critical fonts are preloaded
- Works without JavaScript: every window is shown one under another
- Respects `prefers-reduced-motion`

## Development

```bash
npm install
npm run dev       # dev server
npm run build     # type-check, build, prerender to dist/
npm run preview   # serve dist/ locally
```

## Structure

```
src/
  data.ts              content and window config
  App.tsx              desktop state: open, focus, drag, close
  Window.tsx           window chrome and dragging
  Boot.tsx             first-visit boot screen
  windows/content.tsx  window contents
  styles.css
scripts/prerender.js   renders the app into dist/index.html, inlines CSS, preloads fonts
```
