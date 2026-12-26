/**
 * Single source for the skills list.
 *
 * This array was previously duplicated verbatim in skills.tsx and
 * tech-marquee.tsx, so the two could drift apart. Entries are grounded in the résumé
 * and implementation evidence from the projects shown here.
 */

export type SkillCategory = 'practice' | 'language' | 'frontend' | 'backend' | 'data' | 'tools' | 'ai';

export interface Skill {
  title: string;
  category: SkillCategory;
  /** simpleicons.org slug. Omit when there is no brand mark. */
  slug?: string;
  description: string;
  featured?: boolean;
}

export const skills: Skill[] = [
  // Practice
  {
    title: 'System Analysis & Design',
    category: 'practice',
    description:
      'Client interviews and business-rule mapping for ETHN Courts, alongside systems analysis on OWBAP.',
    featured: true,
  },
  {
    title: 'MVC Architecture',
    category: 'practice',
    slug: 'laravel',
    description: 'Structuring Laravel applications so routing, data and presentation stay separate.',
    featured: true,
  },
  {
    title: 'SDLC',
    category: 'practice',
    description:
      'Requirements through deployment and maintenance at Edufied; client delivery, launch, and ongoing support for ETHN Courts.',
    featured: true,
  },
  {
    title: 'RESTful APIs',
    category: 'practice',
    description: 'Designing and consuming HTTP APIs with Laravel, Express, and Next.js route handlers, including booking and staff workflows.',
    featured: true,
  },
  {
    title: 'Authentication & Access Control',
    category: 'practice',
    description:
      'Email OTP, TOTP multi-factor, role-based access control, row-level security, audit logging and rate limiting.',
    featured: true,
  },

  {
    title: 'Database Transactions & Concurrency',
    category: 'practice',
    description: 'SQL transactions, row locks, and idempotency keys for booking holds and retry-safe operations on ETHN Courts.',
    featured: true,
  },
  {
    title: 'Automated Testing',
    category: 'practice',
    description: 'Node.js tests and disposable PostgreSQL integration-test infrastructure for ETHN booking and staff workflows.',
    featured: true,
  },
  {
    title: 'Reporting & Data Interfaces',
    category: 'practice',
    description: 'Booking tables, calendar views, finance charts, and XLSX exports using TanStack Table, Recharts, and spreadsheet generation on ETHN Courts.',
  },

  // Languages
  {
    title: 'PHP',
    category: 'language',
    slug: 'php',
    description: 'My first backend language: Laravel, the WordPress plugin and theme behind WorksPhase, and the older coursework.',
    featured: true,
  },
  {
    title: 'TypeScript',
    category: 'language',
    slug: 'typescript',
    description: 'The default for anything I build on Next.js or Express.',
    featured: true,
  },
  {
    title: 'JavaScript',
    category: 'language',
    slug: 'javascript',
    description: 'Browser scripting, and the runtime underneath the Node work.',
  },
  {
    title: 'Python',
    category: 'language',
    slug: 'python',
    description: 'Scripting and small data tasks.',
  },
  {
    title: 'HTML & CSS',
    category: 'language',
    description: 'Semantic markup and responsive styling for the web interfaces across these projects.',
  },

  // Frontend
  {
    title: 'React',
    category: 'frontend',
    slug: 'react',
    description: 'Components and hooks for customer booking, staff dashboards, and the interfaces of ETHN Courts, OWBAP, Normalite EDGE, and LETReview.',
    featured: true,
  },
  {
    title: 'Next.js',
    category: 'frontend',
    slug: 'nextdotjs',
    description: 'App Router, server components, and route handlers for full-stack client systems, including ETHN Courts.',
    featured: true,
  },
  {
    title: 'Inertia.js',
    category: 'frontend',
    slug: 'inertia',
    description: 'Wiring a React front end straight onto Laravel routes without a separate API.',
    featured: true,
  },
  {
    title: 'Livewire',
    category: 'frontend',
    slug: 'livewire',
    description: 'Interactive Laravel views without leaving PHP. Used on the BNHS system.',
  },
  {
    title: 'Tailwind CSS',
    category: 'frontend',
    slug: 'tailwindcss',
    description: 'Utility-first styling on every project since 2024.',
    featured: true,
  },
  {
    title: 'UI Component Libraries',
    category: 'frontend',
    slug: 'radixui',
    description: 'Interfaces built with shadcn/ui and Radix across projects, and Base UI primitives on ETHN Courts.',
  },

  // Backend
  {
    title: 'Laravel',
    category: 'backend',
    slug: 'laravel',
    description: 'Eloquent, queues, middleware and policies. Version 13 on OWBAP.',
    featured: true,
  },
  {
    title: 'WordPress',
    category: 'backend',
    slug: 'wordpress',
    description: 'Custom plugins and themes, custom post types and post meta, capabilities, nonces, the Customizer and a staff dashboard inside wp-admin on WorksPhase.',
    featured: true,
  },
  {
    title: 'Node.js',
    category: 'backend',
    slug: 'nodedotjs',
    description: 'Server-side JavaScript for the Express and Next.js work.',
    featured: true,
  },
  {
    title: 'Express',
    category: 'backend',
    slug: 'express',
    description: 'The API layer behind Normalite EDGE.',
    featured: true,
  },
  {
    title: 'JWTs',
    category: 'backend',
    slug: 'jsonwebtokens',
    description: 'Stateless session tokens for API authentication.',
  },
  {
    title: 'Redis',
    category: 'backend',
    slug: 'redis',
    description: 'Caching and queue backing on OWBAP.',
  },

  // Data
  {
    title: 'SQL',
    category: 'data',
    description: 'Parameterized PostgreSQL queries, transactional workflows, reporting queries, and SQL-first migrations on ETHN Courts.',
    featured: true,
  },
  {
    title: 'Drizzle Kit',
    category: 'data',
    description: 'Migration tooling for the SQL-first ETHN schema history; active booking services use node-postgres rather than a Drizzle ORM data layer.',
  },
  {
    title: 'PostgreSQL',
    category: 'data',
    slug: 'postgresql',
    description: 'Relational schema design, constraints, row-level security, and direct SQL booking transactions on ETHN Courts.',
    featured: true,
  },
  {
    title: 'MySQL',
    category: 'data',
    slug: 'mysql',
    description: 'Where I started with relational databases, and the database behind the WordPress site on WorksPhase.',
  },
  {
    title: 'Prisma ORM',
    category: 'data',
    slug: 'prisma',
    description: 'Typed schema and migrations for the Node projects.',
    featured: true,
  },
  {
    title: 'Supabase',
    category: 'data',
    slug: 'supabase',
    description: 'Managed PostgreSQL and row-level security on OEC Verify; authentication and private file storage on ETHN Courts.',
    featured: true,
  },
  {
    title: 'Firebase',
    category: 'data',
    slug: 'firebase',
    description: 'Authentication and realtime NoSQL. What LETReview runs on.',
  },
  {
    title: 'MongoDB',
    category: 'data',
    slug: 'mongodb',
    description: 'Document database work on the Edufied product’s backend RESTful APIs.',
  },
  {
    title: 'AWS Aurora',
    category: 'data',
    slug: 'amazonwebservices',
    description: 'Managed relational database on AWS.',
  },

  // Tools
  {
    title: 'Zod',
    category: 'tools',
    slug: 'zod',
    description: 'Runtime input validation for forms and API boundaries, including ETHN booking requests.',
  },
  {
    title: 'Nodemailer',
    category: 'tools',
    description: 'Email transport and opt-in notification delivery workflows on ETHN Courts.',
  },
  {
    title: 'Git',
    category: 'tools',
    slug: 'git',
    description: 'Branching and history on every project here.',
    featured: true,
  },
  {
    title: 'Docker',
    category: 'tools',
    slug: 'docker',
    description: 'Containers so an environment behaves the same everywhere.',
    featured: true,
  },
  {
    title: 'AWS',
    category: 'tools',
    slug: 'amazonwebservices',
    description: 'Cloud deployments including OWBAP on AWS Lightsail, plus AWS Aurora and S3-compatible storage.',
    featured: true,
  },
  {
    title: 'S3 Storage',
    category: 'tools',
    slug: 'amazons3',
    description: 'S3-compatible object storage for case file attachments on OWBAP.',
  },
  {
    title: 'Cloudinary',
    category: 'tools',
    slug: 'cloudinary',
    description: 'Image and file hosting for the Laravel projects.',
  },
  {
    title: 'Vercel & Render',
    category: 'tools',
    slug: 'vercel',
    description: 'Where most of these projects are deployed.',
  },
  {
    title: 'Heroku',
    category: 'tools',
    slug: 'heroku',
    description: 'Hosting for the MediCare coursework build.',
  },
  {
    title: 'NPM',
    category: 'tools',
    slug: 'npm',
    description: 'Dependency management for the JavaScript side.',
  },
  {
    title: 'XAMPP & Laragon',
    category: 'tools',
    slug: 'xampp',
    description: 'Local PHP and MySQL environments.',
  },
  {
    title: 'GCP',
    category: 'tools',
    slug: 'googlecloud',
    description: 'Google Cloud Platform, part of my cloud toolkit alongside AWS.',
  },
  {
    title: 'CI/CD',
    category: 'tools',
    description: 'Automated test, security-check and deploy pipelines: CI/security checks on OWBAP and lint-then-deploy on WorksPhase.',
  },
  {
    title: 'GitHub Actions',
    category: 'tools',
    slug: 'githubactions',
    description: 'Workflows for linting, tests and deployment, including the PHP-syntax-check then FTP deploy of the WorksPhase theme and plugin on every push.',
  },
  {
    title: 'WP-CLI',
    category: 'tools',
    description: 'Scripted WordPress setup, demo seeding and business-logic tests for WorksPhase.',
  },
  {
    title: 'Playwright',
    category: 'tools',
    slug: 'playwright',
    description: 'Browser-level end-to-end testing.',
  },

  // AI
  {
    title: 'Agentic AI',
    category: 'ai',
    description: 'Building with AI coding agents using specs and focused prompts, the subject of my AWS Student Builder Group session on Kiro.',
    featured: true,
  },
  {
    title: 'Claude Code',
    category: 'ai',
    description: 'AI coding agent I build with.',
  },
  {
    title: 'Codex',
    category: 'ai',
    description: 'AI coding agent I build with.',
  },
  {
    title: 'Kiro',
    category: 'ai',
    description: 'Spec-driven AI IDE, and the topic of “Better Specs, More Focused Prompts with Kiro”, which I hosted on November 28, 2026.',
  },
  {
    title: 'OpenCode',
    category: 'ai',
    description: 'AI coding agent I build with.',
  },
  {
    title: 'T3 Code',
    category: 'ai',
    description: 'AI coding agent I build with.',
  },
  {
    title: 'DeepSeek',
    category: 'ai',
    description: 'AI model I use for coding and reasoning tasks.',
  },
];

/**
 * The Emphasis bars.
 *
 * These are deliberately NOT proficiency scores. A self-assigned "UI/UX: 74%
 * skilled" is unfalsifiable and a reader discounts it; how much of your
 * attention an area gets is a claim you can actually make. The section copy
 * says so explicitly, so the numbers can't be misread as a self-assessment —
 * and it keeps curiosity at 100% honest rather than a punchline undercutting
 * the five bars above it.
 *
 * They are not shares of a whole and do not sum to 100.
 */
export interface EmphasisArea {
  label: string;
  /** 0–100. Intensity of attention, not proficiency and not share-of-time. */
  value: number;
}

export const emphasisAreas: EmphasisArea[] = [
  { label: 'Backend development & integration', value: 95 },
  { label: 'Database design', value: 92 },
  { label: 'UI/UX design', value: 88 },
  { label: 'Project management', value: 84 },
  { label: 'User research', value: 78 },
  { label: 'Curiosity', value: 100 },
];

export interface SkillGroup {
  id: string;
  label: string;
  /** What this group actually covers. Plain description, not a testimonial. */
  note: string;
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'featured',
    label: 'Featured',
    note: 'What I reach for first, and what the projects on this site are actually built with.',
  },
  {
    id: 'all',
    label: 'All',
    note: 'Tools and practices supported by my résumé and project work, grouped by where they fit.',
  },
  {
    id: 'practice',
    label: 'Practice',
    note: 'How I work rather than what I type: analysis, architecture, and the security controls I put on systems that hold personal data.',
  },
  {
    id: 'language',
    label: 'Languages',
    note: 'PHP and TypeScript carry most of the work. Python is for scripting; HTML and CSS cover the interface layer.',
  },
  {
    id: 'frontend',
    label: 'Frontend',
    note: 'React on its own, React through Inertia onto Laravel, Livewire when staying in PHP is simpler, or WordPress templates and a custom wp-admin dashboard.',
  },
  {
    id: 'backend',
    label: 'Backend',
    note: 'Laravel, WordPress plugins, Express, and Next.js route handlers for application logic, APIs, and access control.',
  },
  {
    id: 'data',
    label: 'Data',
    note: 'PostgreSQL with direct SQL transactions on ETHN Courts; Prisma and Eloquent on other projects; MySQL behind WordPress; MongoDB on the Edufied product. Supabase for auth and storage, Firebase for realtime applications.',
  },
  {
    id: 'tools',
    label: 'Tools',
    note: 'Version control, containers, storage, WordPress tooling and the platforms and pipelines these projects are deployed on.',
  },
  {
    id: 'ai',
    label: 'AI',
    note: 'The AI coding agents and models I build with, and the spec-first habits that keep them useful.',
  },
];

export function filterSkills(groupId: string): Skill[] {
  if (groupId === 'all') return skills;
  if (groupId === 'featured') return skills.filter((skill) => skill.featured);
  return skills.filter((skill) => skill.category === groupId);
}

/** Featured slugs, used to seed the icon cloud. */
export const featuredSlugs = skills
  .filter((skill) => skill.featured && skill.slug)
  .map((skill) => skill.slug as string);
