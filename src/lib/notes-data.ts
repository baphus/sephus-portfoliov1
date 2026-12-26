/**
 * Notes are the desktop's mini-blog: pinned pages plus dated writing.
 * Kept free of React so the desktop Notes app and Spotlight share one index.
 */

export type NoteAction =
  | { kind: 'app'; id: string }
  | { kind: 'project'; id: string }
  | { kind: 'note'; id: string };

export type NoteLink = { label: string; detail?: string } & (
  | { href: string; action?: never }
  | { action: NoteAction; href?: never }
);

export type NoteBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'heading'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'quote'; text: string }
  | { kind: 'image'; src: string; alt: string; caption?: string; portrait?: boolean; position?: string }
  | { kind: 'links'; items: NoteLink[] };

export type Note = {
  slug: string;
  emoji: string;
  title: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  summary: string;
  pinned?: boolean;
  blocks: NoteBlock[];
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatNoteDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}

export function noteDateGroup(date: string, now = new Date()): string {
  const [year, month, day] = date.split('-').map(Number);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const noteDay = new Date(year, month - 1, day);
  const days = Math.round((today.getTime() - noteDay.getTime()) / 86_400_000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days <= 7) return 'Previous 7 Days';
  if (days <= 30) return 'Previous 30 Days';
  return 'Older';
}

export function noteSearchText(note: Note): string {
  const blocks = note.blocks.flatMap((block) => {
    if (block.kind === 'list') return block.items;
    if (block.kind === 'links') return block.items.flatMap((link) => [link.label, link.detail ?? '']);
    if (block.kind === 'image') return [block.alt, block.caption ?? ''];
    return [block.text];
  });
  return [note.title, note.emoji, note.summary, ...blocks].join(' ').toLowerCase();
}

export const notes: Note[] = [
  {
    slug: 'about-me',
    emoji: '👋',
    title: 'about me',
    date: '2026-12-26',
    summary: 'Full-stack engineer in Cebu, BS Information Systems student, and pickleball beginner.',
    pinned: true,
    blocks: [
      {
        kind: 'image',
        src: '/about/600x750.png',
        alt: 'Portrait of Josephus Kim L. Sarsonas',
        caption: 'That’s me — Josephus.',
        portrait: true,
        position: 'center 30%',
      },
      {
        kind: 'paragraph',
        text: 'Hey — I’m Josephus Kim L. Sarsonas, a full-stack software engineer and BS Information Systems student based in Cebu, Philippines.',
      },
      {
        kind: 'paragraph',
        text: 'I like turning unclear, repetitive work into something people can actually use. Most of what I build sits where operations meet software: bookings, records, dashboards, and the rules behind them.',
      },
      {
        kind: 'paragraph',
        text: 'Right now I’m a Core Technical Officer for the AWS Student Builder Group at CTU and Chief Technical Officer for Google Developer Groups — CTU Main. I also freelance for clients like ETHN Courts and CKGrounds.',
      },
      { kind: 'heading', text: 'A few fun facts' },
      {
        kind: 'list',
        items: [
          'I play guitar, drums and bass — and I listen to music constantly.',
          'I’m currently getting into pickleball. Still learning the rules, already hooked on the rallies.',
          'I’m on track to graduate in 2027 with a 1.45 GWA.',
          'I was on my high school robotics team — 1st place at the Division Science Fair 2019 and 2nd, 4th, and 6th in Regional Sumo Bot and Line Tracing.',
          'I’m a huge film junkie — my top five are Interstellar, Se7en, 12 Angry Men, The Incredibles and The Shawshank Redemption, with Dune: Part Two as an honorable mention.',
          'My favorite game of all time is probably Terraria. I also play Tekken 8, Valorant and Dota 2; for story-driven games I’m into God of War, Ghost of Tsushima, The Last of Us and GTA.',
          'I’m a big OPM fan — Rivermaya, Eraserheads, Orange and Lemons, Callalily, Sitti, Yeng Constantino, and OPM bossa nova.',
          'I like scrolling Pinterest for inspiration.',
        ],
      },
      { kind: 'heading', text: 'Where to look next' },
      {
        kind: 'links',
        items: [
          { label: 'Quick links', action: { kind: 'note', id: 'quick-links' } },
          { label: 'What I’m doing now', action: { kind: 'note', id: 'now' } },
          { label: 'How I work', action: { kind: 'note', id: 'principles' } },
          { label: 'Projects', action: { kind: 'app', id: 'projects' } },
          { label: 'Experience', action: { kind: 'app', id: 'experience' } },
          { label: 'Say hello', action: { kind: 'app', id: 'contact' } },
        ],
      },
    ],
  },
  {
    slug: 'quick-links',
    emoji: '📎',
    title: 'quick links',
    date: '2026-12-26',
    summary: 'Email, GitHub, LinkedIn, Letterboxd, and the fastest ways to see what I’m building.',
    pinned: true,
    blocks: [
      { kind: 'paragraph', text: 'The fastest ways to reach me or see what I’m up to.' },
      {
        kind: 'links',
        items: [
          {
            label: 'Email',
            href: 'mailto:sarsonasjosephuskim@gmail.com',
            detail: 'Best for work, collaborations, and anything that needs a real reply.',
          },
          {
            label: 'GitHub',
            href: 'https://github.com/baphus',
            detail: 'Projects, experiments, and the occasional streak of green squares.',
          },
          {
            label: 'LinkedIn',
            href: 'https://www.linkedin.com/in/josephus-kim-sarsonas-1b5191260/',
            detail: 'Roles, experience, and the professional version of me.',
          },
          {
            label: 'Letterboxd',
            href: 'https://letterboxd.com/rosecoloredseph/',
            detail: 'Film diary, ratings, and whatever I’m watching next.',
          },
          {
            label: 'Projects',
            action: { kind: 'app', id: 'projects' },
            detail: 'Case studies for WorksPhase, ETHN Courts, and this portfolio.',
          },
          {
            label: 'Say hello',
            action: { kind: 'app', id: 'contact' },
            detail: 'Send a message from the desktop Mail app.',
          },
        ],
      },
    ],
  },
  {
    slug: 'bookmarks',
    emoji: '🔖',
    title: 'bookmarks',
    date: '2026-12-26',
    summary: 'Quotes and reminders I keep coming back to.',
    pinned: true,
    blocks: [
      { kind: 'paragraph', text: 'A small collection of lines worth keeping around.' },
      {
        kind: 'list',
        items: [
          '“Talk is cheap. Show me the code.” — Linus Torvalds',
          '“Make it work, make it right, make it fast.” — Kent Beck',
          '“Simplicity is prerequisite for reliability.” — Edsger W. Dijkstra',
          '“The details are not the details. They make the design.” — Charles Eames',
          '“The best way to predict the future is to invent it.” — Alan Kay',
          '“Done is better than perfect.” — Sheryl Sandberg',
          '“The only way to do great work is to love what you do.” — Steve Jobs',
          '“It always seems impossible until it’s done.” — Nelson Mandela',
          '“Whether you think you can or you think you can’t, you’re right.” — Henry Ford',
          '“The impediment to action advances action. What stands in the way becomes the way.” — Marcus Aurelius',
        ],
      },
      {
        kind: 'links',
        items: [
          { label: 'principles', action: { kind: 'note', id: 'principles' } },
          { label: 'about me', action: { kind: 'note', id: 'about-me' } },
        ],
      },
    ],
  },
  {
    slug: 'principles',
    emoji: '📖',
    title: 'principles',
    date: '2026-12-26',
    summary: 'Short rules I keep coming back to — for work, building, and showing up.',
    pinned: true,
    blocks: [
      {
        kind: 'paragraph',
        text: 'A few rules I keep coming back to, whether I’m scoping a client booking system or organizing a student community event.',
      },
      {
        kind: 'list',
        items: [
          'Listen before building. Start with the people doing the work; the real problem rarely fits neatly into the first brief.',
          'Keep everyone in the loop. Share progress early, invite feedback, and make decisions understandable to the whole team.',
          'Make it useful and finished. Care about the details people feel: clear steps, dependable behavior, and work someone else can continue.',
          'Ask before architecting. Understand the rules and exception cases before picking the tools.',
          'Keep it simple enough to explain. If the architecture needs a long story, it probably needs another pass.',
          'Ship, then improve. A working version in people’s hands beats a perfect plan on paper.',
          'Stay curious. Pickleball, OPM, a new framework — keep learning things outside work and coursework.',
        ],
      },
      {
        kind: 'links',
        items: [
          { label: 'How I work (Profile)', action: { kind: 'app', id: 'profile' } },
          { label: 'What I’m doing now', action: { kind: 'note', id: 'now' } },
          { label: 'Projects', action: { kind: 'app', id: 'projects' } },
        ],
      },
    ],
  },
  {
    slug: 'now',
    emoji: '📌',
    title: 'now',
    date: '2026-12-26',
    summary: 'Shipping WorksPhase, studying Information Systems, getting into pickleball, and helping run two campus tech communities.',
    blocks: [
      { kind: 'paragraph', text: 'A snapshot of what has my attention in December 2026.' },
      {
        kind: 'image',
        src: '/about/aws-sbg-ctu.jpg',
        alt: 'AWS Student Builder Group at Cebu Technological University artwork',
        caption: 'AWS Student Builder Group at CTU — Nimbus upgrade!',
      },
      {
        kind: 'list',
        items: [
          'Building WorksPhase — a WordPress site and custom plugin for renting private offices and dedicated desks, including a staff dashboard.',
          'Studying BS Information Systems at Cebu Technological University.',
          'Serving as Core Technical Officer for AWS Student Builder Group — CTU and Chief Technical Officer for Google Developer Groups — CTU Main.',
          'Getting into pickleball — still learning the rules, definitely hooked on the rallies.',
          'Listening to a lot of OPM, R&B, indie and Tame Impala.',
          'Hosted “Better Specs, More Focused Prompts with Kiro” on November 28, guiding participants through AI-agent workflows and web-app development.',
        ],
      },
      {
        kind: 'image',
        src: '/about/gdg-ctu.jpg',
        alt: 'Google Developer Groups CTU Main artwork',
        caption: 'Google Developer Groups — CTU Main.',
      },
      {
        kind: 'links',
        items: [
          { label: 'WorksPhase case study', action: { kind: 'project', id: 'worksphase' } },
          { label: 'on repeat', action: { kind: 'note', id: 'on-repeat' } },
          { label: 'Skills', action: { kind: 'app', id: 'skills' } },
          { label: 'Experience', action: { kind: 'app', id: 'experience' } },
        ],
      },
    ],
  },
  {
    slug: 'favorite-films',
    emoji: '🎬',
    title: 'favorite films',
    date: '2026-12-26',
    summary: 'Huge film junkie. Top 5: Interstellar, Se7en, 12 Angry Men, The Incredibles, The Shawshank Redemption — plus Dune: Part Two.',
    blocks: [
      {
        kind: 'image',
        src: '/notes/favorite-films.png',
        alt: 'Cinematic still life with a film projector, reels, popcorn and empty theater seats',
        caption: 'A film junkie’s top five.',
      },
      { kind: 'paragraph', text: 'I’m a huge film junkie. My top five, in no particular order:' },
      {
        kind: 'list',
        items: ['Interstellar', 'Se7en', '12 Angry Men', 'The Incredibles', 'The Shawshank Redemption'],
      },
      { kind: 'heading', text: 'Honorable mention' },
      { kind: 'list', items: ['Dune: Part Two'] },
      {
        kind: 'links',
        items: [
          {
            label: 'Letterboxd',
            href: 'https://letterboxd.com/rosecoloredseph/',
            detail: 'My film diary, ratings, and watchlist.',
          },
          { label: 'off the clock', action: { kind: 'note', id: 'off-the-clock' } },
        ],
      },
    ],
  },
  {
    slug: 'on-repeat',
    emoji: '🎧',
    title: 'on repeat',
    date: '2026-12-25',
    summary: 'OPM, R&B, indie and Tame Impala — what’s playing while I work, commute, or play pickleball.',
    blocks: [
      {
        kind: 'image',
        src: '/notes/on-repeat.png',
        alt: 'Headphones, a vinyl record and a cassette tape under warm lamp light',
        caption: 'What’s been playing on repeat lately.',
      },
      { kind: 'paragraph', text: 'The artists I keep coming back to.' },
      { kind: 'heading', text: 'OPM' },
      {
        kind: 'list',
        items: ['Rivermaya', 'Orange and Lemons', 'Eraserheads', 'Callalily', 'Sitti', 'Yeng Constantino', 'OPM bossa nova'],
      },
      { kind: 'heading', text: 'R&B' },
      { kind: 'list', items: ['The Weeknd', 'Daniel Caesar', 'Giveon'] },
      { kind: 'heading', text: 'Indie' },
      { kind: 'list', items: ['Her’s', 'Men I Trust', 'Clairo', 'Alex G', 'Summer Salt'] },
      { kind: 'heading', text: 'Electronic' },
      { kind: 'list', items: ['Tame Impala'] },
      {
        kind: 'links',
        items: [
          { label: 'off the clock', action: { kind: 'note', id: 'off-the-clock' } },
          { label: 'about me', action: { kind: 'note', id: 'about-me' } },
        ],
      },
    ],
  },
  {
    slug: 'reading-list',
    emoji: '📚',
    title: 'reading list',
    date: '2026-12-25',
    summary: 'Not a book log yet — just a place for recommendations I want to remember.',
    blocks: [
      {
        kind: 'paragraph',
        text: 'I’m not keeping a proper book log right now. This is where recommendations go when someone gives me a good one.',
      },
      { kind: 'paragraph', text: 'Have a book I should read? Send it my way — I’ll add it here.' },
      {
        kind: 'links',
        items: [
          { label: 'Say hello', action: { kind: 'app', id: 'contact' } },
          { label: 'bookmarks', action: { kind: 'note', id: 'bookmarks' } },
        ],
      },
    ],
  },
  {
    slug: 'favorite-blogs',
    emoji: '💻',
    title: 'favorite blogs',
    date: '2026-12-23',
    summary: 'A small selection of blogs and sites I keep coming back to for code, design, and inspiration.',
    blocks: [
      { kind: 'paragraph', text: 'A small selection of blogs and sites I keep coming back to.' },
      {
        kind: 'links',
        items: [
          {
            label: 'Pinterest',
            href: 'https://www.pinterest.com/',
            detail: 'Not a blog, but my favorite place to fall into a visual rabbit hole.',
          },
          {
            label: 'GitHub',
            href: 'https://github.com/baphus',
            detail: 'Where the green squares live.',
          },
          {
            label: 'MDN Web Docs',
            href: 'https://developer.mozilla.org/',
            detail: 'The reference I check first for the web platform.',
          },
          {
            label: 'web.dev',
            href: 'https://web.dev/',
            detail: 'Practical writing on performance, accessibility and modern CSS.',
          },
          {
            label: 'Paul Graham',
            href: 'https://paulgraham.com/',
            detail: 'Essays on startups, work and thinking clearly.',
          },
        ],
      },
    ],
  },
  {
    slug: 'favorite-products',
    emoji: '🫶',
    title: 'favorite products',
    date: '2026-12-20',
    summary: 'Soundcore R60i NC earphones, Pinterest, and a few everyday things I actually reach for.',
    blocks: [
      {
        kind: 'image',
        src: '/notes/favorite-products.png',
        alt: 'Flat lay of earbuds, a notebook, a pickleball paddle and coffee',
        caption: 'A few things I actually reach for.',
      },
      { kind: 'paragraph', text: 'A small, evolving list of things I actually use and like.' },
      {
        kind: 'list',
        items: [
          'Soundcore R60i NC earphones — my current daily carry for music and focus.',
          'Pinterest — not a product exactly, but the app I open when I need visual inspo.',
          'Pickleball paddle — still finding my go-to, but any paddle that survives a few rallies works for now.',
          'A good notebook — for ideas that don’t fit in a commit message.',
        ],
      },
      {
        kind: 'links',
        items: [
          { label: 'favorite spots', action: { kind: 'note', id: 'favorite-spots' } },
          { label: 'on repeat', action: { kind: 'note', id: 'on-repeat' } },
        ],
      },
    ],
  },
  {
    slug: 'favorite-spots',
    emoji: '🍽️',
    title: 'favorite spots',
    date: '2026-12-19',
    summary: 'IT Park in Cebu is the default — plus anywhere with a pickleball court and good coffee.',
    blocks: [
      { kind: 'paragraph', text: 'When I’m not at my desk, I’m probably here.' },
      {
        kind: 'list',
        items: [
          'IT Park, Cebu — my favorite spot in the city. Good for a walk, a coffee, or just getting out of the house.',
          'Pickleball courts around Cebu — currently my favorite way to spend an evening.',
        ],
      },
      {
        kind: 'links',
        items: [
          { label: 'favorite products', action: { kind: 'note', id: 'favorite-products' } },
          { label: 'now', action: { kind: 'note', id: 'now' } },
        ],
      },
    ],
  },
  {
    slug: 'groceries',
    emoji: '🍎',
    title: 'groceries',
    date: '2026-12-12',
    summary: 'Not a chef — just keeping the basics stocked for quick meals and late-night snacks.',
    blocks: [
      { kind: 'paragraph', text: 'I’m not a very good cook, so my grocery list is mostly “things I can turn into a quick meal.”' },
      {
        kind: 'list',
        items: [
          'Coffee, eggs, rice, chicken, fruit, yogurt, sparkling water.',
          'Something green for when I’m pretending to be healthy.',
          'A snack that goes well with a long playlist.',
        ],
      },
    ],
  },
  {
    slug: 'cool-websites',
    emoji: '🌐',
    title: 'cool websites',
    date: '2026-12-03',
    summary: 'Pinterest, GitHub, MDN and a few corners of the web worth a click.',
    blocks: [
      { kind: 'paragraph', text: 'A semi-regularly updated list of websites I think are worth a click.' },
      {
        kind: 'links',
        items: [
          {
            label: 'Pinterest',
            href: 'https://www.pinterest.com/',
            detail: 'Visual inspo, moodboards, and a lot of “I could make that” energy.',
          },
          {
            label: 'GitHub',
            href: 'https://github.com/baphus',
            detail: 'Code, projects, and the green squares.',
          },
          {
            label: 'MDN Web Docs',
            href: 'https://developer.mozilla.org/',
            detail: 'The web platform reference.',
          },
          {
            label: 'web.dev',
            href: 'https://web.dev/',
            detail: 'Performance, accessibility and modern CSS.',
          },
          {
            label: 'Awwwards',
            href: 'https://www.awwwards.com/',
            detail: 'For when I want to see what the web can look like.',
          },
        ],
      },
    ],
  },
  {
    slug: 'inspo',
    emoji: '✨',
    title: 'inspo',
    date: '2026-12-03',
    summary: 'Music, design, and people that make me want to build better things.',
    blocks: [
      { kind: 'paragraph', text: 'A collection of people and things that inspire me right now.' },
      {
        kind: 'list',
        items: [
          'Tame Impala — for the sound and the world-building.',
          'Rivermaya, Eraserheads and Orange and Lemons — OPM that never gets old.',
          'Steve Jobs — taste, focus, and saying no.',
          'Dieter Rams — less, but better.',
          'Pinterest — visual fuel for whatever I’m making next.',
          'Pickleball — a reminder that progress can be fun.',
        ],
      },
      {
        kind: 'links',
        items: [
          { label: 'favorite blogs', action: { kind: 'note', id: 'favorite-blogs' } },
          { label: 'on repeat', action: { kind: 'note', id: 'on-repeat' } },
        ],
      },
    ],
  },
  {
    slug: 'how-this-works',
    emoji: '⚙️',
    title: 'how this works',
    date: '2026-03-26',
    summary: 'Notes is a mini-blog living inside the Tiger desktop — here’s how it’s put together.',
    blocks: [
      {
        kind: 'paragraph',
        text: 'Notes is a mini-blog built into the Mac OS X Tiger desktop. The sidebar lists pinned pages and dated writing; the right pane is the reading view.',
      },
      {
        kind: 'paragraph',
        text: 'All notes live in one React-free data module, so the desktop app and Spotlight search share the same index. Spotlight can find a note by title, summary, or any line inside it — try searching for “pickleball” or “Tame Impala”.',
      },
      {
        kind: 'paragraph',
        text: 'Links inside notes can open another note, jump to an app like Projects or Contact, open a project case study, or point to an external site.',
      },
      {
        kind: 'links',
        items: [
          { label: 'why this portfolio is a Tiger desktop', action: { kind: 'note', id: 'why-tiger-desktop' } },
          { label: 'Projects', action: { kind: 'app', id: 'projects' } },
        ],
      },
    ],
  },
  {
    slug: 'why-tiger-desktop',
    emoji: '✍️',
    title: 'why this portfolio is a Tiger desktop',
    date: '2026-12-24',
    summary: 'Why the site boots into Mac OS X Tiger instead of another one-page landing site.',
    blocks: [
      {
        kind: 'image',
        src: '/notes/tiger-desktop.png',
        alt: 'The portfolio Mac OS X Tiger desktop with the menu bar, Dock, widgets and open windows',
        caption: 'The Tiger desktop — menu bar, Dock, widgets and windows.',
      },
      {
        kind: 'paragraph',
        text: 'Most portfolios are one long page. I wanted mine to behave like a place: a menu bar, a Dock, windows you can drag, and a Spotlight box that helps you find your way around.',
      },
      {
        kind: 'paragraph',
        text: 'The visual language is Mac OS X 10.4 Tiger — Aqua pinstripes, glossy traffic lights, brushed controls and real scrollbars. It’s built with Next.js and Tailwind, not screenshots of an old Mac. Everything in the desktop is live: the windows, the widgets, the dark Graphite appearance and the wallpaper picker.',
      },
      {
        kind: 'paragraph',
        text: 'It’s also how I like to work: recognizable objects, clear ownership, and details that answer when you click them. Open Projects from the Dock, drag a window by its title bar, or hit ⌘/Ctrl + Space and type a name.',
      },
      {
        kind: 'links',
        items: [
          { label: 'This Portfolio case study', action: { kind: 'project', id: 'portfolio' } },
          { label: 'about me', action: { kind: 'note', id: 'about-me' } },
          { label: 'Projects', action: { kind: 'app', id: 'projects' } },
        ],
      },
    ],
  },
  {
    slug: 'systems-analysis',
    emoji: '🧩',
    title: 'what systems analysis taught me about building software',
    date: '2026-12-18',
    summary: 'Interviewing people, mapping rules, then building the thing that removes the busywork.',
    blocks: [
      {
        kind: 'paragraph',
        text: 'Systems analysis gets treated as paperwork before the “real” coding. In practice it’s where most of the value of a project is decided.',
      },
      {
        kind: 'paragraph',
        text: 'On ETHN Courts I sat with the client, mapped how booking rules actually worked, and turned a spreadsheet process into customer reservations, staff scheduling and finance tracking. The hard part wasn’t a framework; it was understanding which rules mattered and where a workflow could go wrong.',
      },
      {
        kind: 'image',
        src: '/portfolio/ethn-courts/dashboard.webp',
        alt: 'ETHN Courts staff dashboard with booking review and reporting',
        caption: 'ETHN Courts staff dashboard — booking review and reporting.',
      },
      {
        kind: 'paragraph',
        text: 'That shapes how I build now: ask before architecting, model the exception cases, and keep the interface close to how people already describe the job. A clean data model helps, but a clear process is what makes software dependable.',
      },
      {
        kind: 'links',
        items: [
          { label: 'ETHN Courts case study', action: { kind: 'project', id: 'ethn-courts' } },
          { label: 'principles', action: { kind: 'note', id: 'principles' } },
          { label: 'Experience', action: { kind: 'app', id: 'experience' } },
        ],
      },
    ],
  },
  {
    slug: 'worksphase-notes',
    emoji: '🛠️',
    title: 'notes from shipping WorksPhase',
    date: '2026-12-02',
    summary: 'A rental business on WordPress without custom database tables — shipped without SSH.',
    blocks: [
      {
        kind: 'image',
        src: '/portfolio/worksphase/dashboard-dark.png',
        alt: 'WorksPhase staff dashboard in dark theme with booking stats and recent reservations',
        caption: 'WorksPhase staff dashboard — dark theme.',
      },
      {
        kind: 'paragraph',
        text: 'WorksPhase is a live WordPress site for renting private offices and dedicated desks. The public side is a custom theme; the business side is a custom plugin with a staff dashboard inside wp-admin.',
      },
      {
        kind: 'list',
        items: [
          'The data model stays on WordPress primitives: custom post types and post meta for workspaces, customers, reservations and messages, so a normal WordPress export carries the business.',
          'The dashboard is its own shell inside wp-admin — sidebar, light and dark themes, a command-palette search, and list tables with filters, sorting and pagination.',
          'One reusable list-table component powers every screen, and a rental_staff role with a dedicated capability keeps staff out of site settings.',
          'InfinityFree has no SSH, so GitHub Actions lints the PHP and uploads only the theme and plugin over FTP.',
        ],
      },
      {
        kind: 'paragraph',
        text: 'I like constraints like that. They force the architecture to be simple enough to explain — and small enough to ship.',
      },
      {
        kind: 'links',
        items: [
          { label: 'WorksPhase case study', action: { kind: 'project', id: 'worksphase' } },
          { label: 'reading list', action: { kind: 'note', id: 'reading-list' } },
        ],
      },
    ],
  },
  {
    slug: 'off-the-clock',
    emoji: '🎮',
    title: 'off the clock',
    date: '2026-12-12',
    summary: 'Pickleball, films, music, Terraria, and the games I play when I’m away from the keyboard.',
    blocks: [
      { kind: 'paragraph', text: 'Away from the keyboard:' },
      {
        kind: 'list',
        items: [
          'Pickleball — currently getting into it; still learning the rules and loving the rallies.',
          'Music — I play guitar, drums and bass, and I listen to music constantly. Lately it’s a lot of OPM, R&B, indie and Tame Impala.',
          'Films — I’m a huge film junkie. My top five are Interstellar, Se7en, 12 Angry Men, The Incredibles and The Shawshank Redemption; Dune: Part Two is an honorable mention.',
          'Games — my favorite game of all time is probably Terraria. I also play competitive titles like Tekken 8, Valorant and Dota 2, plus story-driven games like God of War, Ghost of Tsushima, The Last of Us and GTA.',
        ],
      },
      {
        kind: 'links',
        items: [
          { label: 'favorite films', action: { kind: 'note', id: 'favorite-films' } },
          { label: 'on repeat', action: { kind: 'note', id: 'on-repeat' } },
          { label: 'More about me', action: { kind: 'app', id: 'profile' } },
          { label: 'about me', action: { kind: 'note', id: 'about-me' } },
        ],
      },
    ],
  },
];
