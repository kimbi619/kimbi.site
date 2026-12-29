// All site text lives here. Edit this file to update the portfolio.
// The components only handle layout.

export const site = {
  name: 'Kimbi Darlington',
  handle: 'kimbi',
  initials: 'KD',
  /** The live address. Set NEXT_PUBLIC_SITE_URL in Vercel if the domain is different. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://kimbi.site').replace(/\/$/, ''),
  title: 'Kimbi Darlington | Software Engineer and Founder',
  description:
    'Kimbi Darlington is a software engineer and founder in Cameroon, building mobile apps, backend systems, AI features like RAG and agents, and cloud infrastructure on Kubernetes.',
  keywords: [
    'Kimbi Darlington',
    'software engineer',
    'full stack developer',
    'backend engineer',
    'founder',
    'Cameroon',
    'Python',
    'Django',
    'React Native',
    'TypeScript',
    'Kubernetes',
    'DevOps',
    'RAG',
    'AI agents',
    'system design',
  ],
  email: 'kimbidarl@gmail.com',
  github: 'https://github.com/kimbi619',
  githubHandle: 'kimbi619',
  linkedin: 'https://linkedin.com/in/kimbi-darlington-a867691b1',
  linkedinHandle: 'kimbi-darlington',
  location: 'Cameroon',
  timeZone: 'Africa/Douala',
  experience: '6+ years',
  availability: 'Open to opportunities',
};

export const hero = {
  roles: ['Software engineer', 'Founder', 'Builder'],
  intro:
    "I'm Kimbi Darlington, a software engineer who builds useful products, solid backend systems and the infrastructure that keeps them running.",
};

export const tickerItems = [
  'git push origin main',
  'kubectl rollout status',
  'docker compose up -d',
  'python manage.py migrate',
  'npx expo start',
  'terraform plan',
];

/** Drives the coloured status dot: ongoing = green, building = amber, todo = grey. */
export type Stage = 'ongoing' | 'building' | 'todo';

export type Project = {
  name: string;
  type: string;
  description: string;
  tags: string[];
  status: string;
  stage: Stage;
  /** Optional link to a live site, repo or case study. Shown as a link / used by `open` in the terminal. */
  url?: string;
  /** Projects with a showcase get a large panel with device mockups; the rest go in the list below. */
  showcase?: Showcase;
};

export type Showcase =
  /** Laptop with a long page screenshot that scrolls, plus an optional phone screenshot beside it. */
  | { kind: 'devices'; desktop: Img; mobile?: Img; tint: string }
  /** An image that already contains its own device frames (transparent PNG/WebP). */
  | { kind: 'image'; image: Img; tint: string };

export type Img = { src: string; width: number; height: number; alt: string };

// Order matters: projects with a `showcase` are shown as big panels (in this order),
// the rest are listed underneath.
export const projects: Project[] = [
  {
    name: 'Clippy',
    type: 'Mobile / Productivity',
    description:
      'A mobile-first tool built around bringing conversations and useful information together. WhatsApp integration is the current focus, with other integrations planned.',
    tags: ['React Native', 'Expo', 'Integrations', 'Next.js'],
    status: 'In development',
    stage: 'building',
    // TODO: add the public URL once the site is live
    showcase: {
      kind: 'devices',
      tint: '#1f8a4c',
      desktop: { src: '/work/clippy-desktop.webp', width: 1440, height: 5850, alt: 'The Clippy website on a laptop' },
      mobile: { src: '/work/clippy-mobile.webp', width: 600, height: 1298, alt: 'The Clippy website on a phone' },
    },
  },
  {
    name: 'Uniresa',
    type: 'Hospitality / Platform',
    description:
      'Worked on a booking and hospitality platform, including product development, backend services and platform infrastructure.',
    tags: ['Django', 'React Native', 'Kubernetes'],
    status: 'Engineering work',
    stage: 'ongoing',
    url: 'https://www.uniresa.com',
    showcase: {
      kind: 'image',
      tint: '#1f9b9b',
      image: { src: '/work/uniresa.webp', width: 1600, height: 1448, alt: 'Uniresa booking app on two phones, light and dark mode' },
    },
  },
  {
    name: 'Rank SMS',
    type: 'Product / Software',
    // TODO: add the real product description, audience and launch status
    description:
      'A messaging-focused product. Add the precise product description, audience and launch status here before publishing.',
    tags: ['Messaging', 'Product engineering'],
    status: 'Details to complete',
    stage: 'todo',
  },
  {
    name: 'Tiidel',
    type: 'Company / Product ecosystem',
    description:
      'Building digital products with a focus on practical problems, dependable experiences and long-term utility.',
    tags: ['Product strategy', 'Full-stack'],
    status: 'Ongoing',
    stage: 'ongoing',
  },
  {
    name: 'Tiidel Invest',
    type: 'Fintech / Mobile',
    description:
      'A mobile investment platform connecting users with local and international investment opportunities, with market information and guided discovery.',
    tags: ['React Native', 'Expo', 'API integration'],
    status: 'In development',
    stage: 'building',
  },
  {
    name: 'Tiidel Insure',
    type: 'Insurtech / Mobile',
    description:
      'A digital insurance experience focused on helping users understand and compare vehicle insurance options and related costs.',
    tags: ['React Native', 'Recommendation API', 'Insurance'],
    status: 'In development',
    stage: 'building',
  },
  {
    name: 'Infrastructure & Cloud',
    type: 'Platform engineering',
    description:
      'Designing and operating self-hosted infrastructure, containerized workloads, data services and deployment workflows.',
    tags: ['Kubernetes', 'Docker', 'PostgreSQL', 'Redis', 'OpenSearch', 'GitOps'],
    status: 'Selected engineering work',
    stage: 'ongoing',
  },
];

/** "Tiidel Invest" -> "tiidel-invest". Used as the folder name in the terminal. */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const about = [
  'I enjoy working on every layer of a product, from the first architecture decisions to the small details people use every day.',
  'My work spans application development, backend engineering and infrastructure. I care about understanding the problem, choosing sensible tools and shipping systems that can evolve.',
];

/** Rendered as a code card next to the About text. Values can be strings, string arrays or booleans. */
export const aboutCard: Record<string, string | string[] | boolean> = {
  role: ['engineer', 'founder'],
  basedIn: 'Cameroon',
  focus: ['products', 'backends', 'infra'],
  approach: 'pragmatic',
  openToWork: true,
};

export const capabilities = [
  {
    glyph: '{ }',
    title: 'Application engineering',
    description: 'Backend systems, APIs, web applications and mobile products.',
  },
  {
    glyph: '>_',
    title: 'Systems & infrastructure',
    description: 'Container platforms, deployment automation, data stores and service operations.',
  },
  {
    glyph: '</>',
    title: 'Product development',
    description: 'Turning an idea into a usable product, from architecture through implementation.',
  },
  {
    glyph: '∑',
    title: 'Technical problem solving',
    description: 'Breaking down complex requirements and making pragmatic engineering decisions.',
  },
];

export const tools = [
  'Python',
  'Go',
  'Java',
  'Django',
  'TypeScript',
  'React',
  'React Native',
  'FastAPI',
  'PostgreSQL',
  'MongoDB',
  'Docker',
  'Kubernetes',
  'GitOps',
];

// Shown by `skills` in the terminal. Levels are 0–100.
export const skills: { group: string; items: { name: string; level: number }[] }[] = [
  {
    group: 'languages',
    items: [
      { name: 'Python', level: 95 },
      { name: 'TypeScript', level: 92 },
      { name: 'SQL', level: 90 },
      { name: 'Go', level: 65 },
      { name: 'Java', level: 65 },
      { name: 'Bash', level: 90 },
    ],
  },
  {
    group: 'frameworks',
    items: [
      { name: 'Django', level: 95 },
      { name: 'React Native', level: 92 },
      { name: 'React', level: 90 },
      { name: 'FastAPI', level: 92 },
    ],
  },
  {
    group: 'infrastructure',
    items: [
      { name: 'Docker', level: 93 },
      { name: 'Kubernetes', level: 91 },
      { name: 'PostgreSQL', level: 92 },
      { name: 'GitOps', level: 90 },
      { name: 'Redis', level: 90 },
      { name: 'OpenSearch', level: 90 },
    ],
  },
];

// ---------------------------------------------------------------------
// System design section. Each system is drawn as one or more "lanes":
// a row of steps with data flowing left to right.
// TODO: adjust the tech named in each system to match what you've actually used.
// ---------------------------------------------------------------------

export type SystemLane = {
  label: string;
  nodes: { title: string; detail: string }[];
  /** Draws a "repeat" return arrow under the lane (for loops like an agent). */
  loop?: string;
  /** A set of options rather than a sequence: drawn without arrows. */
  parallel?: boolean;
};

export type SystemDesign = {
  id: string;
  file: string;
  name: string;
  summary: string;
  lanes: SystemLane[];
  decisions: string[];
  stack: string[];
};

export const systems: SystemDesign[] = [
  {
    id: 'rag',
    file: 'rag-pipeline.yaml',
    name: 'Retrieval-augmented generation',
    summary:
      'Grounding LLM answers in your own documents, so answers are accurate, current and come with sources a person can check.',
    lanes: [
      {
        label: 'ingest',
        nodes: [
          { title: 'Sources', detail: 'PDFs, docs, web pages, databases' },
          { title: 'Parse & chunk', detail: 'structure-aware splits' },
          { title: 'Embed', detail: 'embedding model' },
          { title: 'Index', detail: 'pgvector + OpenSearch' },
        ],
      },
      {
        label: 'query',
        nodes: [
          { title: 'Question', detail: 'user or app' },
          { title: 'Hybrid retrieve', detail: 'keyword + vector' },
          { title: 'Rerank', detail: 'keeps the best 5' },
          { title: 'LLM', detail: 'answer from context' },
          { title: 'Answer', detail: 'with citations' },
        ],
      },
    ],
    decisions: [
      'Hybrid search, because vector search misses exact names, codes and numbers that keyword search catches',
      'Split documents by their sections and headings, not by a fixed size',
      'A fixed evaluation set, so every change to retrieval is measured, not guessed',
      "Answer only from what was found and show the source. If the answer isn't there, say so",
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL + pgvector', 'OpenSearch', 'LLM APIs'],
  },
  {
    id: 'automation',
    file: 'automation.yaml',
    name: 'Event-driven automation',
    summary:
      'Workflows that start when something happens, like a new message, a webhook or a set time. They do the repetitive work reliably and bring in a person when it matters.',
    lanes: [
      {
        label: 'run',
        nodes: [
          { title: 'Trigger', detail: 'webhook, schedule or message' },
          { title: 'Queue', detail: 'Redis' },
          { title: 'Workers', detail: 'Python and Celery' },
          { title: 'Steps', detail: 'APIs, LLM calls, database' },
          { title: 'Notify', detail: 'WhatsApp, email, Slack' },
        ],
      },
      {
        label: 'recover',
        nodes: [
          { title: 'Retry', detail: 'exponential backoff' },
          { title: 'Dead-letter', detail: 'failed jobs parked' },
          { title: 'Alert & replay', detail: 'fix it and run again' },
        ],
      },
    ],
    decisions: [
      'Idempotency keys, so a retried job never sends twice or charges twice',
      'Retries with backoff, and a dead-letter queue instead of silent failure',
      'A human approval step before anything risky or irreversible',
      'Every run logged with its inputs, so it can be inspected and replayed',
    ],
    stack: ['Python', 'Celery', 'Redis', 'PostgreSQL', 'Webhooks', 'LLM APIs'],
  },
  {
    id: 'agents',
    file: 'agent.yaml',
    name: 'AI agents & tool use',
    summary:
      'An LLM that can take actions. It plans, uses tools, reads the results and keeps going until the job is done, within clear limits.',
    lanes: [
      {
        label: 'loop',
        loop: 'repeat until done or step limit',
        nodes: [
          { title: 'Request', detail: 'task from user' },
          { title: 'Plan', detail: 'LLM picks next step' },
          { title: 'Act', detail: 'call a tool' },
          { title: 'Observe', detail: 'read the result' },
          { title: 'Respond', detail: 'answer or hand off' },
        ],
      },
      {
        label: 'tools',
        parallel: true,
        nodes: [
          { title: 'Search', detail: 'documents and web' },
          { title: 'Database', detail: 'read-only by default' },
          { title: 'Internal APIs', detail: 'typed schemas' },
          { title: 'MCP servers', detail: 'shared tool layer' },
        ],
      },
    ],
    decisions: [
      'Small, well-described tools with strict input schemas',
      'Step and cost limits, so a confused agent stops instead of looping',
      'Reading data is automatic. Changing data asks a person first',
      'Every step traced, so failures can be debugged and turned into evals',
    ],
    stack: ['Python', 'TypeScript', 'Tool calling', 'MCP', 'FastAPI'],
  },
  {
    id: 'platform',
    file: 'gitops.yaml',
    name: 'GitOps delivery on Kubernetes',
    summary:
      'Getting code from a commit to production safely and repeatably, on self-hosted infrastructure, with git as the single source of truth.',
    lanes: [
      {
        label: 'deliver',
        nodes: [
          { title: 'git push', detail: 'main branch' },
          { title: 'CI', detail: 'test, lint, build' },
          { title: 'Registry', detail: 'image per commit' },
          { title: 'GitOps sync', detail: 'cluster follows git' },
          { title: 'Kubernetes', detail: 'rolling deploy' },
        ],
      },
      {
        label: 'observe',
        nodes: [
          { title: 'Metrics & logs', detail: 'every service' },
          { title: 'Alerts', detail: 'on symptoms' },
          { title: 'Rollback', detail: 'just a git revert' },
        ],
      },
    ],
    decisions: [
      'Everything running in the cluster is described in git, so every change is reviewed and can be undone',
      'Images are tagged by commit, so what was tested is exactly what runs',
      'Health checks guard every rollout, so a bad release stops on its own',
      'Self-hosted data services (PostgreSQL, Redis, OpenSearch) with backups that are actually restored and tested',
    ],
    stack: ['Docker', 'Kubernetes', 'GitOps', 'PostgreSQL', 'Redis', 'OpenSearch'],
  },
];
