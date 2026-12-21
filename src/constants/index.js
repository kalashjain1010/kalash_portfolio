import {
  mobile,
  backend,
  creator,
  web,
  reactjs,
  nodejs,
  tech4addiction,
  speedtype,
  threadly,
  threejs,
  express,
  vue,
  colab,
  create,
  wordcount,
  kanban,
  shoestore,
  pazy_logo,
  whoami,
  sargam,
  expenseTracker,
  expenseTrackerMobile,
} from "../assets";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

const services = [
  { title: "Full Stack Developer", icon: web },
  { title: "React Developer", icon: mobile },
  { title: "Nuxt Developer", icon: backend },
  { title: "Next.js Developer", icon: creator },
];

/* Journey: how I work — narrative steps, not tech list */
const journeySteps = [
  {
    step: "01",
    title: "Discover",
    description: "Understand the problem and who it's for.",
    icon: web,
  },
  {
    step: "02",
    title: "Design",
    description: "Shape architecture, flows, and interfaces.",
    icon: mobile,
  },
  {
    step: "03",
    title: "Develop",
    description: "Build frontend and backend with the right tools.",
    icon: backend,
  },
  {
    step: "04",
    title: "Deploy",
    description: "Ship, learn, and iterate.",
    icon: creator,
  },
];

const technologies = [
  {
    title: "React",
    icon: reactjs,
    link: "https://reactjs.org/",
  },
  {
    title: "Next.js",
    icon: express,
    link: "https://nextjs.org/",
  },
  {
    title: "Node",
    icon: nodejs,
    link: "https://nodejs.org/en",
  },
  {
    title: "Nuxt",
    icon: vue,
    link: "https://nuxt.com/",
  },
  {
    title: "Three.js",
    icon: threejs,
    link: "https://threejs.org/",
  },
  {
    title: "PostgreSQL",
    link: "https://www.postgresql.org/",
  },
  {
    title: "Redis",
    link: "https://redis.io/",
  },
  {
    title: "TypeScript",
    link: "https://www.typescriptlang.org/",
  },
];

const experiences = [
  {
    title: "Full Stack Developer",
    company_name: "Pazy",
    icon: pazy_logo,
    iconBg: "#DDEEFF",
    date: "May 2024 — Present",
    type: "Full-time",
    stack: ["Nuxt", "Node", "Postgres", "Redis"],
    points: [
      "Built the product end to end with Nuxt.js, Node.js, PostgreSQL, and Redis — frontend and backend.",
      "Worked with design and product on architecture, performance, and reliability as usage grew.",
      "Took part in technical and product decisions across the lifecycle.",
      "Helped the platform scale with the company — over 20x valuation growth since joining.",
    ],
  },
  {
    title: "Full Stack Developer Intern",
    company_name: "Pazy",
    icon: pazy_logo,
    iconBg: "#E6DEDD",
    date: "Dec 2023 — May 2024",
    type: "Internship",
    stack: ["Nuxt", "Node", "Postgres", "Redis"],
    points: [
      "Developed and maintained a fintech product with a small team.",
      "Built the frontend in Nuxt.js, with Node.js, PostgreSQL, and Redis on the backend.",
      "Kept the product working across browsers and on mobile.",
      "Took part in code reviews and gave feedback to other developers.",
    ],
  },
  {
    title: "Full Stack Developer Intern",
    company_name: "NGTS",
    icon: tech4addiction,
    iconBg: "#FFFF",
    date: "Sep 2023 — Dec 2023",
    type: "Internship",
    stack: ["React", "Node"],
    points: [
      "Built and maintained React apps, including the APIs they used.",
      "Worked on cross-browser compatibility and mobile responsiveness.",
      "Participated in code reviews and gave feedback to other developers.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "Colab",
    icon: colab,
    iconBg: "#E6DEDD",
    date: "May 2023 — July 2023",
    stack: ["Next.js", "JavaScript"],
    points: [
      "Built Cre8Team with an international team — companies post work, people apply.",
      "Owned the UI and the application flows in Next.js.",
      "Shipped the product to production. The app is still live.",
    ],
  },
];

const projects = [
  {
    name: "Expense Tracker",
    description:
      "A personal money tracker: sign in with Google, get a spreadsheet created in your Drive, and log spends, income, and card payments with a dashboard on top. Your sheet, your data. An Android companion imports spends from SMS.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "Express",
        color: "green-text-gradient",
      },
      {
        name: "Google Sheets",
        color: "pink-text-gradient",
      },
    ],
    image: expenseTracker,
    project_link: "https://trackexpense.vercel.app",
    source_code_link: "https://github.com/kalashjain1010/expense-tracker",
  },
  {
    name: "Expense Tracker SMS",
    description:
      "An Android app that reads bank and UPI debit SMS, suggests a category, and writes each confirmed spend to the same Google Sheet as the web app. Review imports one by one: confirm, skip, or clear all.",
    tags: [
      {
        name: "React Native",
        color: "blue-text-gradient",
      },
      {
        name: "Expo",
        color: "green-text-gradient",
      },
      {
        name: "Android SMS",
        color: "pink-text-gradient",
      },
    ],
    image: expenseTrackerMobile,
    project_link: "https://github.com/kalashjain1010/expense-tracker-mobile",
    source_code_link: "https://github.com/kalashjain1010/expense-tracker-mobile",
  },
  {
    name: "Sargam",
    description:
      "A free 30-day guitar theory course: tuner, metronome, movable scale boxes, Hindi film songs as ear tests, daily progress and streaks, and a mic coach. Built with React, TypeScript, and acoustic guitar samples.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "TypeScript",
        color: "green-text-gradient",
      },
      {
        name: "Web Audio",
        color: "pink-text-gradient",
      },
    ],
    image: sargam,
    imageFit: "object-top",
    project_link: "https://sargam-theta.vercel.app",
    source_code_link: "https://github.com/kalashjain1010/sargam",
  },
  {
    name: "Cre8Team",
    description:
      "Post a side project and find people to build it with. Browse by skill, apply in a minute, and review applicants in one place, with skills suggested from the project description. Built with an international team; security rules keep applicant emails private.",
    tags: [
      {
        name: "Next.js",
        color: "blue-text-gradient",
      },
      {
        name: "Firebase",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: create,
    imageFit: "object-top",
    project_link: "https://cre8-iota.vercel.app/",
    source_code_link: "https://github.com/kalashjain1010/Colab",
  },
  {
    name: "Speed Type",
    description:
      "A typing test with time and word modes, punctuation and numbers, a per-second WPM chart, personal bests, and a weak-key drill built from your own mistakes. Scoring is unit-tested.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "TypeScript",
        color: "green-text-gradient",
      },
      {
        name: "Vite",
        color: "pink-text-gradient",
      },
    ],
    image: speedtype,
    project_link: "https://speed-type-liart.vercel.app/",
    source_code_link: "https://github.com/kalashjain1010/Speed-type",
  },
  {
    name: "Shoe Store",
    description:
      "A storefront with search, filters, a wishlist, a size-aware bag that survives reloads, and a demo checkout that never charges. The catalog ships with the app, so the site never depends on a backend being up.",
    tags: [
      {
        name: "Next.js",
        color: "blue-text-gradient",
      },
      {
        name: "Redux Toolkit",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: shoestore,
    project_link: "https://shoe-store-tan.vercel.app/",
    source_code_link: "https://github.com/kalashjain1010/Shoe-store",
  },
  {
    name: "Threadly",
    description:
      "A community discussion app: create and join communities, post text and images, vote, comment, and search. Dark mode, plus a free on-device AI summary of any thread. Firestore and Storage security rules are covered by emulator tests.",
    tags: [
      {
        name: "Next.js",
        color: "blue-text-gradient",
      },
      {
        name: "Chakra UI",
        color: "green-text-gradient",
      },
      {
        name: "Firebase",
        color: "pink-text-gradient",
      },
    ],
    image: threadly,
    imageFit: "object-top",
    project_link: "https://github.com/kalashjain1010/Redit",
    source_code_link: "https://github.com/kalashjain1010/Redit",
  },
  {
    name: "Word Counter",
    description:
      "A private writing tool: live counts, reading and speaking time, platform limits, readability and keyword checks, undoable text tools, autosave, and an on-device AI summary. Nothing leaves the browser.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "Vite",
        color: "green-text-gradient",
      },
      {
        name: "Chrome built-in AI",
        color: "pink-text-gradient",
      },
    ],
    image: wordcount,
    imageFit: "object-top",
    project_link: "https://regal-profiterole-d32bda.netlify.app/",
    source_code_link: "https://github.com/kalashjain1010/WordCounterUsingReact",
  },
  {
    name: "Kanban Board",
    description:
      "A drag-and-drop board with task details (priority, due date, notes), search and priority filters, undo, dark mode, and JSON import and export. Everything is saved in the browser.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "TypeScript",
        color: "green-text-gradient",
      },
      {
        name: "dnd-kit",
        color: "pink-text-gradient",
      },
    ],
    image: kanban,
    imageFit: "object-top",
    project_link: "https://kanban-board-neon-ten.vercel.app/",
    source_code_link: "https://github.com/kalashjain1010/Kanban-board",
  },
  {
    name: "Nation Wants to Guess",
    description:
      "Two party games for one big screen, a host, and a loud room. Who Am I? reveals cryptic clues about famous people one at a time; Pick Me Behaviour mixes trivia with traps. Scoreboard, round timer, and full-screen mode.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "Vite",
        color: "green-text-gradient",
      },
      {
        name: "Party game",
        color: "pink-text-gradient",
      },
    ],
    image: whoami,
    imageFit: "object-top",
    project_link: "https://who-am-i-one-eta.vercel.app/",
    source_code_link: "https://github.com/kalashjain1010/who_am_i",
  },
];

export { services, journeySteps, technologies, experiences, projects };
