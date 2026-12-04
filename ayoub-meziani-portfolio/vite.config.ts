import { defineConfig, type Plugin } from 'vite';
import { renderPage } from './src/render';

/** Pre-renders the whole page into index.html so the site works and indexes without JavaScript. */
function prerender(): Plugin {
  return {
    name: 'portfolio-prerender',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replace('<!--app-->', renderPage()),
    },
  };
}

export default defineConfig({
  // Relative base so the build works on GitHub Pages (/ayoub-meziani-portfolio/) and on any other static host.
  base: './',
  plugins: [prerender()],
  build: { target: 'es2020', cssCodeSplit: false },
});
