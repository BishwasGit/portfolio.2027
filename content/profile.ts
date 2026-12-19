// Source: https://bishwas-shrestha.com.np (indexed text), updated with owner brief.
export const profile = {
  name: "Bishwas Shrestha",
  role: "Full-stack Web Developer",
  email: "workmail.bishwas@gmail.com",
  intro:
    "I build websites and web applications, from the interface to the database.",
  bio: "I have 3+ years of experience in web design, frontend and backend development. At Anoop Innovations Pvt Ltd in Kathmandu, Nepal, I build Laravel and MySQL applications, containerise services with Docker and manage team workflows with Git.",
  study:
    "I’m pursuing a Master of Applied Technologies (Computing) at Unitec Institute of Technology in Auckland, specialising in Cybersecurity & Networking.",
  availability:
    "Open to freelance work, collaborations and full-time opportunities.",
  socials: "TODO_REPLACE",
  cv: "TODO_REPLACE",
  jobs: [
    ["Nov 2023 — Present", "Anoop Innovations Pvt Ltd"],
    ["Nov 2022 — Sep 2023", "Bibhuti Solutions"],
  ],
  skills:
    "React TypeScript JavaScript Next.js Vite Node.js Python TailwindCSS PostgreSQL MongoDB Git Docker VS-Code Linux PHP Laravel AJAX Bootstrap MySQL".split(
      " ",
    ),
  projects: [
    ["DevBoard", "Full Stack", "React · Node.js · PostgreSQL"],
    ["ShopFlow", "Web App", "Next.js · TypeScript · MongoDB"],
    ["RestForge", "API / Backend", "Node.js · Express · OpenAPI"],
    ["NoteSync", "Mobile App", "React Native · SQLite · Node.js"],
    ["UIKit OS", "Open Source", "React · TailwindCSS · TypeScript"],
    ["AuthLayer", "API / Backend", "Python · FastAPI · PostgreSQL"],
    ["PulseUI", "Web App", "React · WebSocket · Node.js"],
    ["OpenMetrics", "Open Source", "Go · Prometheus · React"],
  ].map(([name, type, stack]) => ({
    name,
    type,
    stack,
    slug: name.toLowerCase().replace(" ", "-"),
    description: "TODO_REPLACE",
    url: "TODO_REPLACE",
  })),
} as const;
export const sections = [
  "Home",
  "About",
  "Experience",
  "Skills",
  "Projects",
  "Blog",
  "Contact",
];
