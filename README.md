<div align="center">

<img src="docs/readme/desktop.png" alt="macintsh.tech: a retro Mac desktop with the About.txt window open and icons on the right" width="100%" />

# macintsh.tech: a portfolio you can click around

**My portfolio as a retro Mac desktop. Open folders, drag windows, read the terminal, download the CV.**

<p align="center">
  <a href="https://macintsh.tech"><img src="https://img.shields.io/badge/▶_Open_Live_Site-macintsh.tech-e4f27a?style=for-the-badge&labelColor=111111" alt="Open the live site" /></a>
  <a href="https://macintsh.tech/Mirzhan_Myssyrgaliyev_CV.pdf"><img src="https://img.shields.io/badge/Download-CV_(PDF)-b9a4f7?style=for-the-badge&labelColor=111111" alt="Download CV" /></a>
  <a href="https://github.com/astmirzhan/macintsh.tech/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/astmirzhan/macintsh.tech/ci.yml?branch=main&style=for-the-badge&label=CI&logo=githubactions&logoColor=white" alt="CI status" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Preact-11-673AB8?style=for-the-badge&logo=preact&logoColor=white" alt="Preact" />
  <img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/First_load-~60_KB-5b3fd6?style=for-the-badge" alt="About 60 KB on first load" />
</p>

</div>

---

## 🖥️ What it is

A personal site for internships and junior roles, made to feel like an old Mac instead of yet another landing page.
Every section is a window on the desktop: open it from an icon, drag it by the title bar, close it with `Esc`.
About.txt is open from the start, so the key facts are on screen before you click anything.

| Icon | What's inside |
| --- | --- |
| 📄 **About.txt** | Who I am, what I build, a small typing terminal, links to projects, CV and contact |
| 📁 **Projects** | Products and hackathon builds with stack and links |
| 📁 **Experience** | Work at Smart Bus PV and AI Residence Kazakhstan |
| ⌨️ **Stack** | Languages, frameworks and tools, as a Control Panel |
| 🏆 **Hackathons** | Business Cup 2.0, Decentrathon 6.0, Datasaur'26, Datathon'26 |
| 📚 **Background** | Education and training |
| ✉️ **Contact** | Email (one click copies it), LinkedIn, GitHub |
| 📄 **CV.pdf** | One-page CV, downloads straight away |

The menu bar has **Open all**, **Clean up** and **Restart**, and a live clock set to Astana time.

## ⚡ Fast on purpose

| | |
| --- | --- |
| **First load** | ~60 KB gzip: ~8 KB HTML with CSS inlined, ~12 KB JS, the rest fonts |
| **Prerendered** | The full HTML ships with the page, so it renders and gets indexed before any JavaScript runs |
| **No blocking requests** | Only the document itself; critical fonts are preloaded |
| **Works without JS** | Every window is shown one under another |
| **Accessible motion** | Respects `prefers-reduced-motion`; the boot screen runs only on the first visit |

## 🏗️ How it's built

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#f4f1e8", "primaryTextColor": "#111111", "primaryBorderColor": "#111111", "lineColor": "#111111", "secondaryColor": "#e4f27a", "tertiaryColor": "#e3dcc8", "fontFamily": "monospace"}}}%%
flowchart LR
  subgraph Build["🛠️ npm run build"]
    D["src/data.ts<br/>all content"] --> A["Preact app<br/>windows · boot · terminal"]
    A --> C["Client bundle<br/>Vite"]
    A --> S["SSR bundle<br/>entry-server.tsx"]
    S --> P["prerender.js<br/>HTML + inline CSS<br/>font preload"]
  end
  C --> V["▲ Vercel<br/>/assets cached 1 year"]
  P --> V
  V --> B["🖥️ Browser<br/>hydrates the same HTML"]
```

- **Preact instead of React** to keep the JS tiny; **Vite instead of Next.js** because the site needs no server.
- **Window positions are plain CSS** until you drag one, so the prerendered HTML matches hydration exactly.
- **All content lives in one file**, `src/data.ts`: edit it and rebuild, no other code to touch.
- **Self-hosted fonts** (IBM Plex Sans, IBM Plex Mono, Pixelify Sans) via Fontsource, trimmed to the subsets in use.

## 🛠️ Run it locally

```bash
npm install
npm run dev       # dev server
npm run build     # type-check, build, prerender to dist/
npm run preview   # serve dist/ locally
```

```
src/
  data.ts              content and window config
  App.tsx              desktop state: open, focus, drag, close
  Window.tsx           window chrome and dragging
  Boot.tsx             first-visit boot screen
  windows/content.tsx  window contents
  styles.css
scripts/prerender.js   renders the app into dist/index.html, inlines CSS, preloads fonts
public/                CV, favicon, robots.txt, sitemap.xml
```

Pushing to `main` deploys to Vercel.

<div align="center">

**macintsh.tech** · Mirzhan Myssyrgaliyev · Astana 🖱️

</div>
