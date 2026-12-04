/** Assembles the page body. Runs at build time (see vite.config.ts), so the HTML ships fully rendered. */
import {
  aboutSection,
  contactSection,
  experienceSection,
  footer,
  header,
  heroSection,
  principlesSection,
  skillsSection,
  workSection,
} from './components/sections';

const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="mark" viewBox="0 0 32 32"><rect x="3" y="3" width="11" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="18" y="18" width="11" height="11" rx="3" fill="currentColor"/><path d="M14 8.5h4.5a4 4 0 0 1 4 4V18" fill="none" stroke="currentColor" stroke-width="2.4"/></symbol></svg>`;

export function renderPage() {
  return `${sprite}${header()}
  <main id="main">
    ${heroSection()}
    ${aboutSection()}
    ${workSection()}
    ${skillsSection()}
    ${principlesSection()}
    ${experienceSection()}
    ${contactSection()}
  </main>
  ${footer()}`;
}
