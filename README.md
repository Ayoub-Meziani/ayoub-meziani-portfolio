# Ayoub Meziani · Portfolio

Personal portfolio of Ayoub Meziani, Computer Science Engineering student at USTHB (Algiers).

**Live:** https://ayoub-meziani.github.io/ayoub-meziani-portfolio/

![Preview](public/og.png)

## Stack

- [Vite](https://vite.dev) + TypeScript, no UI framework
- Pages are **pre-rendered at build time**: `src/render.ts` runs inside a small Vite plugin (`vite.config.ts`), so the shipped HTML is complete without JavaScript and fully indexable
- Self-hosted fonts via Fontsource (Bricolage Grotesque, IBM Plex Sans / Mono / Sans Arabic)
- About 1.7 kB of gzipped JavaScript for the theme switch, mobile menu, scroll-spy, reveal and the interactive schema

## Structure

```
src/content.ts            every word on the site (edit this to update content)
src/components/schema.ts  the interactive data-model visual in the hero
src/components/sections.ts one function per section
src/components/ui.ts      shared helpers and icons
src/render.ts             assembles the page
src/main.ts               client-side behaviour
src/styles/               tokens, layout, sections
public/                   favicon, Open Graph image, robots.txt, sitemap
```

## Develop

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages
(Settings → Pages → Source: **GitHub Actions**).

## Updating content

- Add a LinkedIn profile: set `site.linkedin` in `src/content.ts`. It then appears in the hero and contact sections.
- Add a project: append to `projects` and reference its key in `skillGroups`.

Accessibility: semantic landmarks, skip link, visible focus, keyboard-operable schema, `prefers-reduced-motion` respected, light and dark themes.

## License

Code: MIT. Written content and images © Ayoub Meziani.
