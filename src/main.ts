import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/sections.css';

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* Theme --------------------------------------------------------------- */
function initTheme() {
  const btn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!btn) return;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const sync = () => {
    const dark = root.dataset.theme !== 'light';
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    meta?.setAttribute('content', dark ? '#0f1522' : '#f4f5f7');
  };
  sync();
  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch {
      /* storage unavailable: theme still switches for this visit */
    }
    sync();
  });
}

/* Mobile menu ---------------------------------------------------------- */
function initMenu() {
  const btn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const list = document.querySelector<HTMLElement>('[data-nav]');
  if (!btn || !list) return;
  const set = (open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  list.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) set(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      set(false);
      btn.focus();
    }
  });
  window.matchMedia('(min-width: 860px)').addEventListener('change', (m) => m.matches && set(false));
}

/* Header state + active section in the nav ------------------------------ */
function initScrollSpy() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const links = new Map<string, HTMLAnchorElement>();
  document.querySelectorAll<HTMLAnchorElement>('.nav-link').forEach((a) => links.set(a.hash.slice(1), a));
  const spy = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) => a.removeAttribute('aria-current'));
        links.get(e.target.id)?.setAttribute('aria-current', 'true');
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  links.forEach((_, id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });
}

/* Hero schema: highlight a table and its relations ---------------------- */
function initSchema() {
  const fig = document.querySelector<HTMLElement>('.schema');
  if (!fig) return;
  const note = fig.querySelector<HTMLElement>('.schema-note');
  const defaultNote = note?.textContent ?? '';
  const tables = fig.querySelectorAll<SVGGElement>('.tbl');
  const edges = fig.querySelectorAll<SVGPathElement>('.edge');

  const activate = (id: string | null) => {
    fig.classList.toggle('has-active', !!id);
    tables.forEach((t) => {
      const linked =
        id &&
        (t.dataset.table === id ||
          [...edges].some(
            (e) =>
              (e.dataset.from === id && e.dataset.to === t.dataset.table) ||
              (e.dataset.to === id && e.dataset.from === t.dataset.table),
          ));
      t.classList.toggle('is-active', t.dataset.table === id);
      t.classList.toggle('is-linked', !!linked && t.dataset.table !== id);
    });
    edges.forEach((e) => e.classList.toggle('is-active', !!id && (e.dataset.from === id || e.dataset.to === id)));
    if (note) note.textContent = id ? `${id}: ${fig.querySelector<SVGGElement>(`[data-table="${id}"]`)?.dataset.note}` : defaultNote;
  };

  tables.forEach((t) => {
    const id = t.dataset.table!;
    t.addEventListener('pointerenter', () => activate(id));
    t.addEventListener('focus', () => activate(id));
    t.addEventListener('click', () => activate(id));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate(id);
      }
    });
  });
  fig.addEventListener('pointerleave', () => activate(null));
  fig.addEventListener('focusout', (e) => {
    if (!fig.contains(e.relatedTarget as Node)) activate(null);
  });

  // Subtle pointer parallax on fine pointers only.
  const wrap = document.querySelector<HTMLElement>('[data-parallax]');
  if (wrap && !reduceMotion.matches && window.matchMedia('(pointer: fine)').matches) {
    let raf = 0;
    wrap.addEventListener('pointermove', (e) => {
      const r = wrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        wrap.style.setProperty('--px', `${(x * 10).toFixed(2)}px`);
        wrap.style.setProperty('--py', `${(y * 10).toFixed(2)}px`);
      });
    });
    wrap.addEventListener('pointerleave', () => {
      wrap.style.setProperty('--px', '0px');
      wrap.style.setProperty('--py', '0px');
    });
  }
}

/* One reveal for content blocks as they enter --------------------------- */
function initReveal() {
  const items = document.querySelectorAll<HTMLElement>('.project, .principle, .exp-group, .matrix-wrap');
  if (reduceMotion.matches || !('IntersectionObserver' in window)) return;
  root.classList.add('can-reveal');
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((el) => io.observe(el));
}

initTheme();
initMenu();
initScrollSpy();
initSchema();
initReveal();
requestAnimationFrame(() => root.classList.add('is-loaded'));
