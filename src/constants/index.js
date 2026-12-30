import {
  colab,
  create,
  wordcount,
  kanban,
  shoestore,
  pazy_logo,
  whoami,
  sargam,
  speedtype,
  threadly,
  expenseTracker,
  expenseTrackerMobile,
  tech4addiction,
  bari,
  khoj,
  adda,
  khata,
  outbox,
  houseDesigner,
} from "../assets";

export const EMAIL = "kalashjain54@gmail.com";
export const RESUME_URL =
  "https://drive.google.com/file/d/10IJF_K7mT9JzIh-ph7znIZ7sP9lAqJWN/view?usp=sharing";

export const socials = [
  { label: "GitHub", href: "https://github.com/kalashjain1010" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kalash-jain-1b99731a0/" },
  { label: "X / Twitter", href: "https://twitter.com/kalash__jain_" },
  { label: "Instagram", href: "https://www.instagram.com/maikalashnahihu/" },
];

export const navLinks = [
  { id: "projects", title: "Projects" },
  { id: "work", title: "Experience" },
  { id: "about", title: "About" },
  { id: "contact", title: "Contact" },
];

export const stack = [
  "TypeScript",
  "Vue 3",
  "Nuxt 3",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "PostgreSQL",
  "Redis",
  "BullMQ",
  "Firebase",
  "Tailwind CSS",
  "Vite",
  "Git",
];

export const experience = [
  {
    company: "Pazy",
    logo: pazy_logo,
    title: "Full Stack Developer",
    date: "May 2024 – Present",
    current: true,
    summary:
      "Pazy is a B2B fintech that automates how Indian businesses pay vendors, approve spend and run procurement. I build features across the stack and have grown with the company through a 20x rise in valuation.",
    stack: ["Nuxt 3", "Vue 3", "TypeScript", "Node.js", "PostgreSQL", "Redis", "BullMQ"],
    highlights: [
    {
      title: "Bill Pay",
      body: "Rebuilt the Bill Pay table across the frontend and backend, so finance teams can work through large bill lists quickly.",
    },
    {
      title: "Approval workflows",
      body: "Moved expense approvals onto a staged workflow engine that supports parallel approvers.",
    },
    {
      title: "Purchase orders",
      body: "Owned the PO lifecycle: event-driven auto-close, reopening with a full audit trail, receipt tolerances and live e-signatures.",
    },
    {
      title: "Performance",
      body: "Sped up the purchase request, receipt and order lists, and fixed a line-item export that timed out on large orders.",
    },
    {
      title: "Column catalog",
      body: "Moved list-view columns into one backend-owned catalog, so new columns ship without a frontend release.",
    },
    {
      title: "Tally integration",
      body: "Fixed sync edge cases with Tally, the accounting software many Indian businesses run on.",
    },
    ],
  },
  {
    company: "Pazy",
    logo: pazy_logo,
    title: "Full Stack Developer Intern",
    date: "Dec 2023 – May 2024",
    summary:
      "Joined a small team shipping the core product. I built Nuxt screens and Node.js APIs, reviewed code, and learned to own a feature from spec to production.",
  },
  {
    company: "Next Gen Tech Services",
    logo: tech4addiction,
    title: "Full Stack Developer Intern",
    date: "Sep 2023 – Dec 2023",
    summary:
      "Built and maintained React apps and the APIs behind them, with a focus on mobile and cross-browser support.",
  },
  {
    company: "Colab 2.0",
    logo: colab,
    title: "Full Stack Developer",
    date: "May 2023 – Jul 2023",
    summary:
      "Built Cre8Team with an international team during a bootcamp. I owned the UI and the application flows, and the product is still live.",
  },
];

export const principles = [
  {
    title: "Own it end to end",
    body: "Schema, API, UI and the deploy. I'm comfortable in every layer, and I follow a feature into production.",
  },
  {
    title: "Ship small, often",
    body: "Small PRs with tests and screenshots. They're easy to review and easy to roll back.",
  },
  {
    title: "Measure first",
    body: "I profile before I optimise, and I make sure the change shows up in the numbers.",
  },
  {
    title: "Write it down",
    body: "Clear PR descriptions, READMEs and decision notes, so the next person moves faster.",
  },
];

/** Featured projects get a full case-study row. */
export const featured = [
  {
    name: "Bari",
    kicker: "Booking · Postgres",
    summary:
      "A public booking page for a studio. Guests pick a time or ask in a sentence. A hold lasts three minutes. Postgres rejects a second booking on the same blocked range.",
    points: [
      "Use demo login opens Meera Studio. No signup.",
      "The model, when a key is set, only returns filters. The slot engine returns the times.",
      "Hosts run the day, hours, services, waitlist, and activity from one desk.",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    image: bari,
    live: "https://kalash-bari.vercel.app",
    code: "https://github.com/kalashjain1010/bari",
  },
  {
    name: "Khoj",
    kicker: "Search · Private notes",
    summary:
      "Search only the notes you wrote. A match comes back as a passage. The model may summarize those passages. It cannot cite a note you do not have.",
    points: [
      "Use demo login opens Nia's library. No signup.",
      "Postgres full-text search stays scoped to the signed-in user.",
      "A text file can be opened into a new note.",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    image: khoj,
    live: "https://kalash-khoj.vercel.app",
    code: "https://github.com/kalashjain1010/khoj",
  },
  {
    name: "Expense Tracker",
    kicker: "Personal finance · Web + Android",
    summary:
      "Money tracking that lives in your own Google Sheet. Sign in with Google and the app creates a spreadsheet in your Drive. Every spend, income and card payment becomes a row you own.",
    points: [
      "Quick add turns “250 swiggy, 40 metro” into categorised entries. It runs on free rules, with Gemini as an optional extra.",
      "Saves offline and syncs when you're back online. A public demo needs no account.",
      "An Android companion app reads bank SMS and suggests spends to import.",
    ],
    stack: ["React", "Express", "Google Sheets API", "Turso", "PWA"],
    image: expenseTracker,
    live: "https://trackexpense.vercel.app",
    code: "https://github.com/kalashjain1010/expense-tracker",
  },
  {
    name: "Sargam",
    kicker: "Learning · Audio",
    summary:
      "A free 30-day guitar theory course for people who can already strum a few songs. It explains why the shapes work, using Hindi film songs and English pop.",
    points: [
      "A tuner, metronome and mic coach built on the Web Audio API, with no plugins.",
      "Ear tests, fretboard drills, and progress and streaks saved in the browser.",
    ],
    stack: ["React", "TypeScript", "Web Audio", "Vite"],
    image: sargam,
    live: "https://sargam-theta.vercel.app",
    code: "https://github.com/kalashjain1010/sargam",
  },
  {
    name: "Cre8Team",
    kicker: "Marketplace · Team project",
    summary:
      "Post a side project and find people to build it with. I built it with an international team during a bootcamp, and it's still live.",
    points: [
      "Applicants' contact details stay private until the owner marks interest. Firestore security rules enforce it.",
      "Skills are suggested from the project description as you type.",
    ],
    stack: ["Next.js", "Firebase", "Tailwind CSS"],
    image: create,
    live: "https://cre8-iota.vercel.app/",
    code: "https://github.com/kalashjain1010/Colab",
  },
];

export const projects = [
  {
    name: "House Designer",
    kind: "Apps",
    description:
      "Pick a plot, draw the walls, furnish the rooms, then walk the 3D house. Guidance only, not a permit drawing.",
    stack: ["React", "TypeScript", "Three.js", "Vite"],
    image: houseDesigner,
    live: "https://house-designer-rosy.vercel.app",
    code: "https://github.com/kalashjain1010/house-designer",
  },
  {
    name: "Adda",
    kind: "Games",
    description:
      "The TV is the game. Phones join with a 4-letter code and play Punchline. No accounts.",
    stack: ["React", "TypeScript", "WebSocket", "SQLite"],
    image: adda,
    live: "https://kalash-adda.vercel.app",
    code: "https://github.com/kalashjain1010/adda",
  },
  {
    name: "Khata",
    kind: "Apps",
    description:
      "A personal double-entry ledger. Amounts are integer paise. The journal is immutable, and a reversing entry is how a mistake is undone.",
    stack: ["React", "TypeScript", "Node.js", "SQLite"],
    image: khata,
    live: "https://kalash-khata.vercel.app",
    code: "https://github.com/kalashjain1010/khata",
  },
  {
    name: "Outbox",
    kind: "Tools",
    description:
      "A local webhook queue with HMAC signatures, retries, a dead-letter state, and replay.",
    stack: ["React", "TypeScript", "Node.js", "SQLite"],
    image: outbox,
    live: "https://kalash-outbox.vercel.app",
    code: "https://github.com/kalashjain1010/outbox",
  },
  {
    name: "Speed Type",
    kind: "Tools",
    description:
      "A typing test with a per-second WPM chart, personal bests, and a weak-key drill built from your own mistakes.",
    stack: ["React", "TypeScript", "Vite"],
    image: speedtype,
    live: "https://speed-type-liart.vercel.app/",
    code: "https://github.com/kalashjain1010/Speed-type",
  },
  {
    name: "Threadly",
    kind: "Apps",
    description:
      "Community discussions with voting, search and dark mode, plus a free on-device AI summary of any thread.",
    stack: ["Next.js", "Chakra UI", "Firebase"],
    image: threadly,
    live: "https://kalash-threadly.vercel.app",
    code: "https://github.com/kalashjain1010/Redit",
  },
  {
    name: "Shoe Store",
    kind: "Apps",
    description:
      "A storefront with search, filters, a wishlist, a bag that survives reloads, and a demo checkout.",
    stack: ["Next.js", "Redux Toolkit", "Tailwind CSS"],
    image: shoestore,
    live: "https://shoe-store-tan.vercel.app/",
    code: "https://github.com/kalashjain1010/Shoe-store",
  },
  {
    name: "Nation Wants to Guess",
    kind: "Games",
    description:
      "Two party games for one big screen, a host and a loud room, with a scoreboard and a round timer.",
    stack: ["React", "Vite"],
    image: whoami,
    live: "https://who-am-i-one-eta.vercel.app/",
    code: "https://github.com/kalashjain1010/who_am_i",
  },
  {
    name: "Word Counter",
    kind: "Tools",
    description:
      "A private writing tool: readability, keywords, platform limits, autosave and an on-device AI summary.",
    stack: ["React", "Vite"],
    image: wordcount,
    live: "https://regal-profiterole-d32bda.netlify.app/",
    code: "https://github.com/kalashjain1010/WordCounterUsingReact",
  },
  {
    name: "Kanban Board",
    kind: "Tools",
    description:
      "Drag and drop with task details, search, undo, dark mode, and import and export. Everything is saved in the browser.",
    stack: ["React", "TypeScript", "dnd-kit"],
    image: kanban,
    live: "https://kanban-board-neon-ten.vercel.app/",
    code: "https://github.com/kalashjain1010/Kanban-board",
  },
  {
    name: "Expense Tracker SMS",
    kind: "Apps",
    description:
      "An Android app that reads bank and UPI SMS, suggests a category and writes confirmed spends to your sheet.",
    stack: ["React Native", "Expo"],
    image: expenseTrackerMobile,
    live: "https://trackexpense.vercel.app/sms",
    code: "https://github.com/kalashjain1010/expense-tracker-mobile",
  },
];
