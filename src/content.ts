/**
 * Single source of truth for every word on the site.
 * Edit this file to update the portfolio; components only shape it into HTML.
 * Rule: nothing goes here that Ayoub cannot back up.
 */

export const site = {
  name: 'Ayoub Meziani',
  title: 'Software engineering student and developer',
  url: 'https://ayoub-meziani.github.io/ayoub-meziani-portfolio/',
  description:
    'Ayoub Meziani is a computer science engineering student at USTHB in Algiers who builds practical software: management platforms, database-backed products and secure backends.',
  location: 'Algiers, Algeria',
  email: 'ayoubmeziani0002@gmail.com',
  github: 'https://github.com/Ayoub-Meziani',
  githubHandle: 'Ayoub-Meziani',
  // Add a verified profile URL here to show LinkedIn in the hero and contact sections.
  linkedin: 'https://www.linkedin.com/in/ayoub-meziani-6783992a2' as string,
  availability: 'Open to internships and junior roles',
};

export const hero = {
  headline: 'Engineering ideas into real\u2011world software.',
  intro:
    "I'm Ayoub Meziani, a Computer Science Engineering student and developer focused on building practical software products, reliable systems, and meaningful digital experiences.",
};

export const about = {
  paragraphs: [
    "I'm in my third year of Computer Science Engineering at USTHB in Algiers, on the software engineering track. Most of what I know, I learned by building something a real person was waiting for.",
    'The biggest of those is QABAS, the management platform I designed and built alone for a Quranic academy: students, teachers, attendance, subscriptions and live classes, all running on a database I modelled myself. Work like that taught me that the interface is the easy part. The hard part is the data underneath: who can see which row, what happens when a payment is late, how a schema survives its tenth migration.',
    "That's why I lean towards backend engineering and database architecture, and why cybersecurity has become my next focus. Row-level security got me curious about everything else that can go wrong between a request and a table.",
    "I also teach: I run data-structures sessions in C for other students and tutor object-oriented programming in Java. Explaining a linked list to someone else is still the fastest way I know to find the gaps in my own understanding.",
  ],
};

export type ProjectKey = 'qabas' | 'pulse' | 'maher' | 'cs';

export interface Project {
  key: ProjectKey;
  name: string;
  nameAr?: string;
  kind: string;
  role: string;
  summary: string;
  built: string[];
  challenges: string[];
  stack: string[];
  links: { label: string; href: string }[];
  note?: string;
}

export const projects: Project[] = [
  {
    key: 'qabas',
    name: 'QABAS Quranique Academy',
    nameAr: 'منصة قبس القرآنية',
    kind: 'Education management platform for a real academy',
    role: 'Sole developer: design, database, frontend, backend, deployment',
    summary:
      'The platform behind an online Quran and Arabic academy that teaches students worldwide in live one-to-one and small-group classes. Applicants sign up on the public site; behind the sign-in, it runs enrolment, teacher scheduling, attendance, billing and the live classes themselves. Built from scratch for an academy that uses it.',
    built: [
      'Student, teacher and class management with separate roles for administrators, teachers and students',
      'Attendance tracking tied to scheduled sessions',
      'Subscription and billing logic, automated with database functions',
      'Evaluations of student progress',
      'Live online classes through a BigBlueButton integration',
    ],
    challenges: [
      'Modelling the school in PostgreSQL so that the schema, not the UI, enforces the rules',
      'Row-level security policies so each role reads and writes only what it should',
      'Versioned migrations and Edge Functions for work that must not run in the browser',
      'Turning the academy’s real operational workflows into software without breaking them',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'TanStack', 'Cloudflare Workers', 'Supabase', 'PostgreSQL', 'Edge Functions'],
    links: [
      { label: 'Visit qabas.academy', href: 'https://qabas.academy/' },
      { label: 'Project overview on GitHub', href: 'https://github.com/Ayoub-Meziani/qabas-lms-showcase' },
    ],
    note: 'Live in production. The source code is private.',
  },
  {
    key: 'pulse',
    name: 'PULSE',
    kind: 'Hypertension monitoring prototype, built in a 36-hour hackathon',
    role: 'Backend, integration lead and API contract owner in a team of three',
    summary:
      'Between two doctor visits, PULSE keeps watch. Patients log blood-pressure readings; fixed, tested rules raise an alarm on dangerous values and lead to an emergency screen; doctors follow their patients sorted by urgency.',
    built: [
      'The FastAPI backend on Supabase PostgreSQL, behind a versioned OpenAPI contract',
      'Deterministic alert rules and the full emergency flow, from alarm to re-check to emergency screen',
      'Audible alerts that keep ringing until the patient confirms with their password',
      'A local development stack and demo seed, and the integration of all three workstreams into main',
    ],
    challenges: [
      'Keeping the emergency flow working even with the machine-learning layer switched off',
      'Security in the database: doctors see only their assigned patients, readings cannot be edited afterwards',
      'Holding a 29-table schema and three people’s work together under hackathon time pressure, as the only one merging to main',
    ],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Supabase', 'PostgreSQL', 'React', 'Vite', 'GitHub Actions', 'Docker'],
    links: [{ label: 'View the repository', href: 'https://github.com/Ayoub-Meziani/Pulse' }],
    note: '568 backend tests passing at submission. A prototype, not a medical device.',
  },
  {
    key: 'maher',
    name: 'El Maher',
    nameAr: 'نادي الماهر الصغير',
    kind: 'Online shop for a series of Arabic workbooks for children aged 3 to 6',
    role: 'Developer',
    summary:
      'An Arabic storefront for four early-learning workbooks, built for how people buy in Algeria: families preview the pages, order through a short form, get a confirmation call and pay cash on delivery. Interactive on the surface, a small order-management system underneath.',
    built: [
      'Product catalogue and book page previews backed by the database',
      'Order placement stored in PostgreSQL, with order and delivery management',
      'Delivery pricing by wilaya, for home or office delivery',
      'Interactive, animated pages built with GSAP, right-to-left throughout',
    ],
    challenges: [
      'Designing a schema that follows an order from checkout to delivery',
      'Keeping a lively, animated storefront fast on ordinary phones',
    ],
    stack: ['JavaScript', 'Vite', 'GSAP', 'Cloudflare Workers', 'Supabase', 'PostgreSQL'],
    links: [
      { label: 'Visit the shop', href: 'https://maher-shop.shopwithmaher1.workers.dev/' },
      { label: 'Project overview on GitHub', href: 'https://github.com/Ayoub-Meziani/el-maher-shop-showcase' },
    ],
    note: 'Live in production. The source code is private.',
  },
  {
    key: 'cs',
    name: 'Computer science foundations',
    kind: 'Coursework, teaching and practicals at USTHB',
    role: 'Student and session lead',
    summary:
      'The groundwork behind the projects: I don’t just study the core data structures, I teach them.',
    built: [
      'Data-structures sessions in C for fellow students: linked lists, stacks and queues',
      'Object-oriented programming tutoring in Java',
      'Oracle SQL practicals on a sports-gym database, written up as lab reports',
    ],
    challenges: [
      'Explaining pointer manipulation clearly enough that someone else can rebuild it',
      'Writing correct SQL against a schema you didn’t design',
    ],
    stack: ['C', 'Java', 'SQL', 'Oracle Database'],
    links: [],
  },
];

/** Technologies, with the projects that prove them. Keys match `projects`. */
export const skillGroups: { name: string; items: { label: string; used: ProjectKey[] }[] }[] = [
  {
    name: 'Languages',
    items: [
      { label: 'TypeScript / JavaScript', used: ['qabas', 'maher'] },
      { label: 'Python', used: ['pulse'] },
      { label: 'SQL', used: ['qabas', 'pulse', 'maher', 'cs'] },
      { label: 'Java', used: ['cs'] },
      { label: 'C', used: ['cs'] },
    ],
  },
  {
    name: 'Frontend',
    items: [
      { label: 'React', used: ['qabas', 'pulse'] },
      { label: 'Vite', used: ['qabas', 'pulse', 'maher'] },
      { label: 'TanStack', used: ['qabas'] },
      { label: 'GSAP', used: ['maher'] },
      { label: 'HTML and CSS', used: ['qabas', 'maher'] },
    ],
  },
  {
    name: 'Backend and data',
    items: [
      { label: 'PostgreSQL', used: ['qabas', 'pulse', 'maher'] },
      { label: 'Supabase', used: ['qabas', 'pulse', 'maher'] },
      { label: 'Row-level security', used: ['qabas', 'pulse'] },
      { label: 'Migrations and database functions', used: ['qabas', 'pulse'] },
      { label: 'Edge Functions', used: ['qabas'] },
      { label: 'Cloudflare Workers', used: ['qabas', 'maher'] },
      { label: 'FastAPI and REST APIs', used: ['pulse'] },
      { label: 'Oracle Database', used: ['cs'] },
    ],
  },
  {
    name: 'Engineering tools',
    items: [
      { label: 'Git and GitHub', used: ['qabas', 'pulse', 'maher'] },
      { label: 'GitHub Actions', used: ['pulse'] },
      { label: 'Docker', used: ['pulse'] },
    ],
  },
];

export const everydayTools = ['Linux', 'VS Code', 'Git'];
export const learning = ['Cybersecurity', 'C++', 'System design', 'Software architecture'];

export const principles = [
  { title: 'Understand the problem before writing code.', body: 'Most bugs I’ve fixed were misunderstandings first. I ask how the work is actually done before I model it.' },
  { title: 'Build systems, not just interfaces.', body: 'A screen is a view onto data. I start from the schema and the rules, then design what sits on top.' },
  { title: 'Prioritise maintainability and security.', body: 'Migrations over manual edits, policies in the database, code the next person can read.' },
  { title: 'Learn by implementing real solutions.', body: 'I pick up a technology when a real project needs it, and I keep it once it has shipped.' },
  { title: 'Focus on practical results.', body: 'Software is finished when someone is using it to do their job, not when the demo works.' },
];

export const experience: { group: string; items: { title: string; detail: string; when?: string }[] }[] = [
  {
    group: 'Education',
    items: [
      {
        title: 'Computer Science Engineering, USTHB',
        detail: 'University of Science and Technology Houari Boumediene, Algiers. Third year, software engineering track.',
        when: '2026–27, third year',
      },
    ],
  },
  {
    group: 'Building',
    items: [
      { title: 'QABAS platform, sole developer', detail: 'Designed, built and shipped a management platform for a Quranic academy.' },
      { title: 'PULSE, 36-hour hackathon', detail: 'Backend and integration lead in a team of three.', when: 'October 2026' },
      { title: 'Founder, Red Tech', detail: 'An early-stage, technology-focused venture.' },
      { title: 'Humanitarian and commercial projects', detail: 'Hands-on work on projects serving both community and business goals.' },
    ],
  },
  {
    group: 'Leadership and community',
    items: [
      { title: 'AYLP alumnus', detail: 'Youth leadership programme.', when: '2021' },
      { title: 'Experimente Digital', detail: 'Participant.' },
      { title: 'Education project team lead', detail: 'Led the team behind an education project.' },
      { title: 'Administration and operations', detail: 'Administrative and operational work for a Quranic education academy.' },
    ],
  },
  {
    group: 'Teaching',
    items: [
      { title: 'Data-structures sessions in C', detail: 'Linked lists, stacks and queues, for fellow students.' },
      { title: 'Java OOP tutoring', detail: 'One-to-one lessons for a second-year student.' },
    ],
  },
];

export const contact = {
  headline: 'Have an idea worth building?',
  body: "I'm interested in software engineering opportunities, meaningful collaborations, and projects where technology solves real problems.",
};
