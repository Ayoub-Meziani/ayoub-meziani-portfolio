/**
 * Hero visual: a small, simplified data model of a school-management system,
 * the kind of system Ayoub builds. Rendered to static SVG at build time;
 * src/main.ts adds the hover/focus interaction.
 */

interface Table {
  id: string;
  x: number;
  y: number;
  cols: string[];
  locked?: boolean;
  note: string;
}

const W = 196; // table width
const ROW = 22;
const HEAD = 34;

const tables: Table[] = [
  { id: 'profiles', x: 20, y: 24, cols: ['id', 'role', 'full_name'], note: 'One account per person. The role decides what every policy allows.' },
  { id: 'students', x: 344, y: 10, cols: ['id', 'profile_id', 'level'], note: 'A student is a profile plus their place in the programme.' },
  { id: 'teachers', x: 20, y: 196, cols: ['id', 'profile_id'], note: 'Teachers share the same profiles table, with a different role.' },
  { id: 'classes', x: 344, y: 168, cols: ['id', 'teacher_id', 'starts_at'], note: 'Each scheduled session belongs to exactly one teacher.' },
  { id: 'subscriptions', x: 20, y: 334, cols: ['id', 'student_id', 'plan', 'paid_until'], note: 'Billing lives in the database, so a late payment is a query, not a spreadsheet.' },
  { id: 'attendance', x: 344, y: 326, cols: ['student_id', 'class_id', 'status'], locked: true, note: 'Row-level security: a teacher can mark attendance only for their own classes.' },
];

const edges: [string, string, string][] = [
  // from table.column -> to table
  ['students', 'profile_id', 'profiles'],
  ['teachers', 'profile_id', 'profiles'],
  ['classes', 'teacher_id', 'teachers'],
  ['attendance', 'student_id', 'students'],
  ['attendance', 'class_id', 'classes'],
  ['subscriptions', 'student_id', 'students'],
];

const byId = (id: string) => tables.find((t) => t.id === id)!;
const height = (t: Table) => HEAD + t.cols.length * ROW + 8;

function colY(t: Table, col: string) {
  return t.y + HEAD + t.cols.indexOf(col) * ROW + ROW / 2 + 2;
}

function edgePath([from, col, to]: [string, string, string]) {
  const a = byId(from);
  const b = byId(to);
  const y1 = colY(a, col);
  const y2 = b.y + HEAD / 2 + 1;
  const aRight = a.x + W;
  if (a.x === b.x) {
    // same column: loop out of the outer side
    const left = a.x < 200;
    const sx = left ? a.x : aRight;
    const out = left ? sx - 30 : sx + 30;
    return `M ${sx} ${y1} C ${out} ${y1}, ${out} ${y2}, ${sx} ${y2}`;
  }
  // different columns: leave from the side facing the target
  const fromLeft = a.x > b.x;
  const x1 = fromLeft ? a.x : aRight;
  const x2 = fromLeft ? b.x + W : b.x;
  const mid = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`;
}

function tableSvg(t: Table, i: number) {
  const h = height(t);
  const rows = t.cols
    .map((c, j) => {
      const fk = edges.some(([f, col]) => f === t.id && col === c);
      const y = t.y + HEAD + j * ROW + 15;
      return `<text class="col${fk ? ' col--fk' : ''}" x="${t.x + 14}" y="${y}">${c}</text>${
        fk ? `<circle class="fk-dot" cx="${t.x + W - 14}" cy="${y - 4}" r="2.5"/>` : ''
      }`;
    })
    .join('');
  const lock = t.locked
    ? `<g class="lock" transform="translate(${t.x + W - 30} ${t.y + 11})"><rect x="0" y="5" width="11" height="8" rx="1.5"/><path d="M2.5 5V3.5a3 3 0 0 1 6 0V5" fill="none"/></g>`
    : '';
  return `<g class="tbl" tabindex="0" role="button" data-table="${t.id}" data-note="${t.note}" style="--i:${i}" aria-label="${t.id} table: ${t.note}">
    <rect class="tbl-box" x="${t.x}" y="${t.y}" width="${W}" height="${h}" rx="10"/>
    <line class="tbl-rule" x1="${t.x}" x2="${t.x + W}" y1="${t.y + HEAD - 6}" y2="${t.y + HEAD - 6}"/>
    <text class="tbl-name" x="${t.x + 14}" y="${t.y + 20}">${t.id}</text>${lock}${rows}
  </g>`;
}

export function schema() {
  const paths = edges
    .map(
      (e, i) =>
        `<path class="edge" data-from="${e[0]}" data-to="${e[2]}" d="${edgePath(e)}" pathLength="1" style="--i:${i}"/>`,
    )
    .join('');
  return `<figure class="schema" aria-labelledby="schema-caption">
    <svg class="schema-svg" viewBox="-16 0 592 472" role="group" aria-label="Simplified data model of a school-management system">
      <g class="edges">${paths}</g>
      ${tables.map(tableSvg).join('')}
    </svg>
    <figcaption id="schema-caption" class="schema-caption">
      <span class="schema-note" aria-live="polite">A simplified model of the kind of system I build. Hover or tab through a table.</span>
    </figcaption>
  </figure>`;
}
