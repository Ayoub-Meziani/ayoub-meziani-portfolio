import {
  about,
  contact,
  everydayTools,
  experience,
  hero,
  learning,
  principles,
  projects,
  site,
  skillGroups,
  type Project,
  type ProjectKey,
} from '../content';
import { schema } from './schema';
import { esc, externalLink, icons, sectionHead } from './ui';

const navItems = [
  ['about', 'About'],
  ['work', 'Work'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
] as const;

export function header() {
  const links = navItems
    .map(([id, label]) => `<li><a class="nav-link" href="#${id}">${label}</a></li>`)
    .join('');
  return `<a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header" data-header>
    <div class="wrap header-inner">
      <a class="brand" href="#top" aria-label="Ayoub Meziani, back to top">
        <svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true"><use href="#mark"/></svg>
        <span class="brand-name">Ayoub Meziani</span>
      </a>
      <nav class="nav" aria-label="Main">
        <ul class="nav-list" id="nav-list" data-nav>${links}</ul>
      </nav>
      <div class="header-actions">
        <button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="Switch to light theme">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor"/></svg>
        </button>
        <button class="icon-btn menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="nav-list" aria-label="Open menu">
          <span class="menu-bars" aria-hidden="true"></span>
        </button>
      </div>
    </div>
  </header>`;
}

export function heroSection() {
  const linkedin = site.linkedin
    ? `<li>${externalLink(site.linkedin, 'LinkedIn', 'social')}</li>`
    : '';
  return `<section class="hero" id="top" aria-labelledby="hero-title">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="status"><span class="status-dot" aria-hidden="true"></span>${esc(site.availability)}</p>
        <h1 id="hero-title" class="hero-title">${esc(hero.headline)}</h1>
        <p class="hero-intro">${esc(hero.intro)}</p>
        <p class="hero-meta">
          <span>${esc(site.title)}</span>
          <span class="hero-loc">${icons.pin}${esc(site.location)}</span>
        </p>
        <div class="hero-actions">
          <a class="btn btn--primary" href="#work">View projects</a>
          <a class="btn btn--ghost" href="#contact">Contact me</a>
        </div>
        <ul class="socials" aria-label="Profiles">
          <li><a class="social" href="${site.github}" target="_blank" rel="noopener noreferrer">${icons.github}<span>GitHub</span><span class="visually-hidden"> (opens in a new tab)</span></a></li>
          ${linkedin}
        </ul>
      </div>
      <div class="hero-visual" data-parallax>${schema()}</div>
    </div>
  </section>`;
}

export function aboutSection() {
  return `<section class="section about" id="about" aria-labelledby="about-title">
    <div class="wrap about-grid">
      ${sectionHead('about', 'About me')}
      <div class="about-body prose">${about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    </div>
  </section>`;
}

function project(p: Project, i: number) {
  const ar = p.nameAr ? `<span class="project-ar" lang="ar" dir="rtl">${esc(p.nameAr)}</span>` : '';
  const links = p.links.map((l) => externalLink(l.href, l.label, 'btn btn--small')).join('');
  return `<article class="project project--${p.key}${i === 0 ? ' project--lead' : ''}" aria-labelledby="p-${p.key}">
    <div class="project-side">
      <h3 class="project-name" id="p-${p.key}">${esc(p.name)}</h3>
      ${ar}
      <p class="project-kind">${esc(p.kind)}</p>
      <dl class="project-facts">
        <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
        <div><dt>Stack</dt><dd><ul class="chips">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></dd></div>
      </dl>
    </div>
    <div class="project-main">
      <p class="project-summary">${esc(p.summary)}</p>
      <div class="project-cols">
        <div>
          <h4 class="mini-title">What I built</h4>
          <ul class="ticks">${p.built.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        </div>
        <div>
          <h4 class="mini-title">The hard parts</h4>
          <ul class="ticks ticks--alt">${p.challenges.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        </div>
      </div>
      ${
        links || p.note
          ? `<div class="project-foot">${links}${p.note ? `<p class="project-note">${esc(p.note)}</p>` : ''}</div>`
          : ''
      }
    </div>
  </article>`;
}

export function workSection() {
  return `<section class="section work" id="work" aria-labelledby="work-title">
    <div class="wrap">
      ${sectionHead('work', 'Selected work', 'Systems with real users, real data and real constraints. Each one is described by what I did on it.')}
      <div class="projects">${projects.map(project).join('')}</div>
    </div>
  </section>`;
}

export function skillsSection() {
  const short: Record<ProjectKey, string> = { qabas: 'QABAS', pulse: 'PULSE', maher: 'El Maher', cs: 'Coursework' };
  const cols = projects.map((p) => ({ key: p.key, short: short[p.key] }));
  const head = `<tr><th scope="col" class="m-tech">Technology</th>${cols
    .map((c) => `<th scope="col" class="m-proj"><span>${esc(c.short)}</span></th>`)
    .join('')}</tr>`;
  const body = skillGroups
    .map(
      (g) =>
        `<tbody><tr class="m-group"><th scope="rowgroup" colspan="${cols.length + 1}">${esc(g.name)}</th></tr>${g.items
          .map(
            (s) =>
              `<tr><th scope="row" class="m-tech">${esc(s.label)}</th>${cols
                .map((c) =>
                  s.used.includes(c.key as ProjectKey)
                    ? `<td class="m-cell is-used"><span class="m-dot" aria-hidden="true"></span><span class="visually-hidden">Used</span></td>`
                    : `<td class="m-cell"><span class="visually-hidden">Not used</span></td>`,
                )
                .join('')}</tr>`,
          )
          .join('')}</tbody>`,
    )
    .join('');
  return `<section class="section skills" id="skills" aria-labelledby="skills-title">
    <div class="wrap skills-grid">
      <div class="skills-intro">
        ${sectionHead('skills', 'Skills, with receipts', 'No percentages. Every technology below is mapped to the project where I used it.')}
        <div class="skill-aside">
          <h3 class="mini-title">Every day</h3>
          <ul class="chips">${everydayTools.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          <h3 class="mini-title">Learning now</h3>
          <ul class="chips chips--learning">${learning.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          <p class="skill-foot">These are areas I’m actively studying, not ones I claim experience in yet.</p>
        </div>
      </div>
      <div class="matrix-wrap" tabindex="0" role="region" aria-label="Technologies by project">
        <table class="matrix"><caption class="visually-hidden">Technologies and the projects they were used in</caption><thead>${head}</thead>${body}</table>
      </div>
    </div>
  </section>`;
}

export function principlesSection() {
  return `<section class="section principles" id="principles" aria-labelledby="principles-title">
    <div class="wrap">
      ${sectionHead('principles', 'How I work')}
      <ol class="principle-list">${principles
        .map(
          (p, i) =>
            `<li class="principle"><span class="principle-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><div><h3 class="principle-title">${esc(p.title)}</h3><p>${esc(p.body)}</p></div></li>`,
        )
        .join('')}</ol>
    </div>
  </section>`;
}

export function experienceSection() {
  return `<section class="section experience" id="experience" aria-labelledby="experience-title">
    <div class="wrap">
      ${sectionHead('experience', 'Education and experience')}
      <div class="exp-grid">${experience
        .map(
          (g) => `<section class="exp-group" aria-label="${esc(g.group)}">
          <h3 class="exp-group-title">${esc(g.group)}</h3>
          <ul class="exp-list">${g.items
            .map(
              (it) =>
                `<li class="exp-item"><p class="exp-title">${esc(it.title)}</p><p class="exp-detail">${esc(it.detail)}</p>${
                  it.when ? `<p class="exp-when">${esc(it.when)}</p>` : ''
                }</li>`,
            )
            .join('')}</ul>
        </section>`,
        )
        .join('')}</div>
    </div>
  </section>`;
}

export function contactSection() {
  const linkedin = site.linkedin
    ? `<li><a class="contact-row" href="${site.linkedin}" target="_blank" rel="noopener noreferrer">${icons.linkedin}<span class="contact-label">LinkedIn</span><span class="contact-value">Profile</span></a></li>`
    : '';
  return `<section class="section contact" id="contact" aria-labelledby="contact-title">
    <div class="wrap contact-grid">
      <div>
        <h2 id="contact-title" class="contact-title">${esc(contact.headline)}</h2>
        <p class="contact-body">${esc(contact.body)}</p>
        <a class="btn btn--primary btn--large" href="mailto:${site.email}">Email me</a>
      </div>
      <ul class="contact-list">
        <li><a class="contact-row" href="mailto:${site.email}">${icons.mail}<span class="contact-label">Email</span><span class="contact-value">${esc(site.email)}</span></a></li>
        <li><a class="contact-row" href="${site.github}" target="_blank" rel="noopener noreferrer">${icons.github}<span class="contact-label">GitHub</span><span class="contact-value">${esc(site.githubHandle)}</span><span class="visually-hidden"> (opens in a new tab)</span></a></li>
        ${linkedin}
        <li><p class="contact-row">${icons.pin}<span class="contact-label">Based in</span><span class="contact-value">${esc(site.location)}</span></p></li>
      </ul>
    </div>
  </section>`;
}

export function footer() {
  return `<footer class="site-footer">
    <div class="wrap footer-inner">
      <p>© ${new Date().getFullYear()} Ayoub Meziani</p>
      <p>Built by hand with Vite and TypeScript. <a class="link" href="https://github.com/Ayoub-Meziani/ayoub-meziani-portfolio" target="_blank" rel="noopener noreferrer">Source on GitHub</a></p>
    </div>
  </footer>`;
}
