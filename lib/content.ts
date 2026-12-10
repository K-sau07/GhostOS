/* Everything the site says, in one file. Components read from here and hold no copy.

   Sources: ~/Documents/SaurabhBrain/Me/about.md, the GitHub profile README
   (github.com/K-sau07) and each project's repo. No number appears here that isn't
   published somewhere I can point to. Experience follows the résumé
   (Saurabh_Kashyap_Resume_TA_Impact.pdf, Dec 2026). */

import { SITE_URL } from "./site";

export const profile = {
  name: "Saurabh Kashyap",
  role: "Software Engineer",
  city: "Boston",
  line: "I build software, and the tools that help people understand it.",
  facts: ["3+ years building software", "M.S. Northeastern University"],
  now: { label: "reposensei.com", href: "https://reposensei.com" },
  email: "kashyap.sau@northeastern.edu",
  github: "https://github.com/K-sau07",
  linkedin: "https://www.linkedin.com/in/saurabhkashyapswe",
  call: "https://cal.com/saurabhkashyap",
  resume: "/resume.pdf",
  stack: "Java · Spring · Python · TypeScript · Postgres · AWS",
  open: "Open to software engineering roles. Boston, happy to relocate.",
  degree: "M.S. Computer Software Engineering, Northeastern University, May 2026",
};

/* ── repo-sensei ─────────────────────────────────────────────────────────── */

export type Layer = "ui" | "state" | "client" | "handler" | "service" | "db";

export interface Hop {
  layer: Layer;
  symbol: string;
  path: string;
  line: number;
}

export const sensei = {
  name: "repo-sensei",
  href: "https://reposensei.com",
  pitch: "A search engine for your whole codebase. Every answer cites the lines it stands on.",
  question: "where does signing in read the user?",
  modes: ["Ask", "Search", "Trace", "Diagrams", "Impact", "MCP"],
  /** CrossLayerBench flow ft-login, fastapi/full-stack-fastapi-template */
  hops: [
    { layer: "ui",      symbol: "Login",                         path: "frontend/src/routes/login.tsx",   line: 53 },
    { layer: "state",   symbol: "useAuth",                       path: "frontend/src/hooks/useAuth.ts",   line: 18 },
    { layer: "client",  symbol: "LoginService.loginAccessToken", path: "frontend/src/client/sdk.gen.ts",  line: 27 },
    { layer: "handler", symbol: "login_access_token",            path: "backend/app/api/routes/login.py", line: 23 },
    { layer: "service", symbol: "authenticate",                  path: "backend/app/crud.py",             line: 45 },
    { layer: "service", symbol: "get_user_by_email",             path: "backend/app/crud.py",             line: 34 },
    { layer: "db",      symbol: "User",                          path: "backend/app/models.py",           line: 51 },
  ] satisfies Hop[],
  answer:
    "Signing in posts the form to login_access_token, which calls authenticate. " +
    "That looks the user up by email and reads the User row.",
  /** indexes into hops */
  cites: [4, 5, 6],
  checked: "each claim checked against its lines",
  source:
    "fastapi/full-stack-fastapi-template · flow ft-login, one of 101 hand-labelled flows in CrossLayerBench",
  /** why it exists, told plainly */
  story: [
    "Every engineer knows the first week in a new codebase. You grep, you guess, and you ask someone " +
      "who's busy. The answer is in the code, spread across the page, the API, the services and the database.",
    "I built OpenLens first, to get people to their first open-source pull request. It found the right " +
      "issue and the files to touch, but it never read the code. repo-sensei does.",
    "It reads every commit the way a careful engineer would: symbols, calls, routes and queries, across " +
      "TypeScript, Python and Java. Ask it something and the answer comes from the code, every claim cited " +
      "to its lines and checked against them before you see it. When the code doesn't say, neither does it.",
  ],
  bench:
    "I hold it to a benchmark I built and published. 0.95 hop recall on the repo I tuned it on, " +
    "0.23 to 0.33 on repos it has never seen. The second number is the one I'm working on.",
  /** what it does, in the product's own words (reposensei.com and the README) */
  features: [
    { id: "ask", name: "Ask", line: "Questions about the code, answered from the code. Each claim is checked against the lines it cites, and an answer it can't stand behind says so." },
    { id: "trace", name: "Trace", line: "Follow a feature from the button to the database: UI, API, services and storage, hop by hop, across languages." },
    { id: "diagrams", name: "Diagrams", line: "Drawn from the code's graph, each edge checked, and marked when it no longer matches." },
    { id: "impact", name: "Dependencies and impact", line: "Modules, packages and cycles, and what a change to a symbol reaches before you make it." },
    { id: "branches", name: "Branches and pull requests", line: "Read any tracked branch. Answers say when what they cited has changed since." },
    { id: "mcp", name: "MCP, CLI and API", line: "The same index from Claude Code, Cursor or VS Code, signed in once with OAuth or an API key." },
    { id: "fix", name: "Fix and change", line: "From a stack trace or an issue: reproduced by a failing test, planned for your approval, patched in a sandbox and verified by your tests." },
  ],
  promises: ["Cites file and line", "Says when it can't tell", "Fixes start from a failing test", "Fresh on every push"],
  safety: [
    "Each organization's data is kept apart in the database itself, with forced row-level security, and tests prove it.",
    "A repository's text is data, never instructions. Agent tools can't leave the checkout or reach the web.",
    "Untrusted code runs in gVisor on a separate host, with no network and hard time and memory limits.",
    "Nothing changes without a person approving the plan; risky plans need two. Fixes ship as pull requests.",
    "Spend is capped per person, per org and globally.",
  ],
  /** from the résumé */
  scale: [
    "Indexed 2.1M lines across 11.4K files in 3.5 minutes with cached embeddings",
    "4,600+ automated tests across the platform",
    "OAuth 2.1-secured MCP tools, and gVisor sandboxing for AI code execution",
  ],
  stack: ["FastAPI", "Postgres + pgvector + BM25", "Celery + Redis", "tree-sitter", "Next.js", "Docker + gVisor", "MCP"],
  /** CrossLayerBench v1, hop recall, from reposensei.com/benchmarks */
  results: [
    { repo: "fastapi-template", recall: 0.95, tuned: true },
    { repo: "langflow", recall: 0.70, tuned: true },
    { repo: "umami", recall: 0.33, tuned: false },
    { repo: "jhipster-react", recall: 0.28, tuned: false },
    { repo: "redash", recall: 0.23, tuned: false },
  ],
  links: [
    { label: "Try it", href: "https://reposensei.com" },
    { label: "Source", href: "https://github.com/K-sau07/repo-sensei" },
    { label: "CrossLayerBench", href: "https://github.com/K-sau07/crosslayerbench" },
    { label: "How it's measured", href: "https://reposensei.com/benchmarks" },
  ],
};

/* ── projects ────────────────────────────────────────────────────────────── */

export type Motif = "openlens" | "tassist" | "watchdog" | "ghostos" | "ecoplate" | "aura";

export interface Running {
  id: Motif;
  label: string;
  name: string;
  line: string;
  stack: string;
  live: string;
  repo: string;
}

export const running: Running[] = [
  {
    id: "openlens", label: "Open source", name: "OpenLens",
    line: "Your first open-source PR, mapped out. Five questions, then a guide for that repo.",
    stack: "Java 21 · Spring Boot · Kafka · Claude",
    live: "https://openlens-ten.vercel.app", repo: "https://github.com/K-sau07/openlens",
  },
  {
    id: "tassist", label: "Retrieval", name: "TAssist",
    line: "Answers over your lecture slides, each one pointing back to the slide it came from.",
    stack: "Spring AI · pgvector · Claude · React",
    live: "https://t-assist.vercel.app", repo: "https://github.com/K-sau07/TAssist",
  },
  {
    id: "watchdog", label: "Agents", name: "Watchdog",
    line: "New job postings from Greenhouse, Lever and Ashby, freshest first.",
    stack: "Spring Boot · TypeScript · React",
    live: "https://watchdog-sand.vercel.app", repo: "https://github.com/K-sau07/Watchdog",
  },
  {
    id: "ghostos", label: "Interfaces", name: "SaurabhOS",
    line: "My portfolio, as an operating system. Windows, dock, Spotlight, a real shell. No UI kit.",
    stack: "Next.js · TypeScript · Framer Motion",
    live: SITE_URL, repo: "https://github.com/K-sau07/GhostOS",
  },
  {
    id: "ecoplate", label: "Marketplace", name: "Ecoplate",
    line: "Surplus groceries, discounted before they expire. What's left goes to NGOs.",
    stack: "Spring Boot · React · JaCoCo",
    live: "https://ecoplate-gamma.vercel.app", repo: "https://github.com/K-sau07/ecoplate",
  },
  {
    id: "aura", label: "Creative", name: "Sentiment Aura",
    line: "Live speech, read for sentiment, drawn as generative art.",
    stack: "p5.js · Deepgram · Groq",
    live: "https://livesentimentaura.vercel.app", repo: "https://github.com/K-sau07/sentiment-aura",
  },
];

export const napNote =
  "The demos run on free tiers and nap when idle. Give the first request about 50 seconds.";

export interface Earlier {
  id: string;
  label: string;
  name: string;
  line: string;
  stack: string;
  repo: string;
}

export const earlier: Earlier[] = [
  {
    id: "infra", label: "Infrastructure", name: "Cloud-native AWS",
    line: "Multi-AZ Terraform, Packer-built AMIs, CI to deploy.",
    stack: "Terraform · AWS · Packer", repo: "https://github.com/K-sau07/tf-aws-infrastructure",
  },
  {
    id: "ev", label: "Full stack", name: "EV Charging",
    line: "Reserve a charger before you drive there.",
    stack: "React · Node.js · SQL Server", repo: "https://github.com/K-sau07/EV_CHARGING_SYSTEM",
  },
  {
    id: "livermore", label: "Machine learning", name: "Livermore",
    line: "A Transformer written by hand in PyTorch, plus RAG.",
    stack: "Python · PyTorch · RAG", repo: "https://github.com/K-sau07/livermore-trading-bot",
  },
  {
    id: "syncpoll", label: "Real time", name: "SyncPoll",
    line: "Live polling over WebSockets, where attendance comes from answering.",
    stack: "Java · WebSocket", repo: "https://github.com/K-sau07/Syncpoll",
  },
];

/* ── the rest of the settings window ─────────────────────────────────────── */

export interface Role {
  title: string;
  org: string;
  where: string;
  when: string;
  bullets: string[];
  stack: string;
}

export const experience: Role[] = [
  {
    title: "AI Software Engineer",
    org: "Humanitarians AI",
    where: "Project OPTIMUS",
    when: "Sep 2026 to now",
    bullets: [
      "Built a Python dependency analyzer with ASTs and Jedi type inference, raising evidence coverage from 33% to between 79% and 92% across 4,815 definitions in five open-source repositories.",
      "Engineered an LLM evaluation harness and an evidence-matching verifier for missing-evidence recognition: 679 benchmark tasks and 1,149 graded items.",
      "Redesigned the benchmark tasks to remove a static-analysis shortcut, taking baseline F1 from 1.000 to 0.000 so the score measures the model, not the shortcut.",
    ],
    stack: "Python · ASTs · Jedi · LLM evaluation",
  },
  {
    title: "Graduate Teaching Assistant",
    org: "Northeastern University",
    where: "Boston, MA",
    when: "Jan 2026 to Apr 2026",
    bullets: [
      "Mentored 25+ graduate students on system design, OOP, SOLID principles and Redis caching, working through architectural bottlenecks with them.",
      "Sped up 20+ student projects with Claude Code, MCP integrations and AI-assisted debugging, cutting implementation time by about 25%.",
    ],
    stack: "System design · OOP · SOLID · Redis · Claude Code · MCP",
  },
  {
    title: "Software Development Engineer",
    org: "Bhardwaj Tech IT Solutions",
    where: "Gurugram, India",
    when: "Mar 2023 to Jul 2024",
    bullets: [
      "Delivered 10+ Java and Spring Boot REST APIs for SMC's mutual fund platform: fund discovery, order placement and transaction tracking.",
      "Automated BSE StAR MF payment-status checks with cron jobs every 30 minutes, moving pending orders forward from exchange responses.",
      "Cut fund-search API latency from 650 ms to 480 ms (26%) with Redis caching, SQL tuning and connection pooling.",
      "Spring Batch reconciliation with S3 and OpenSearch that flags unmatched order IDs and handles transient failures.",
      "React fund-discovery dashboards with search filters and performance charts, and order flows for 5 investment types.",
    ],
    stack: "Java · Spring Boot · Spring Batch · React · Redis · S3 · OpenSearch · SQL",
  },
  {
    title: "Software Development Engineer",
    org: "Neon IT Systems",
    where: "Gurugram, India",
    when: "Mar 2022 to Mar 2023",
    bullets: [
      "Built REST CRUD endpoints and React form components for an internal inventory and order-management app in Java, Spring Boot and React.",
      "Tuned PostgreSQL queries and ran schema migrations while fixing data-validation and pagination bugs in core reports, cutting report load time by 40%.",
      "Wrote JUnit and Mockito unit and integration tests, raising service-layer coverage from 40% to 80% and catching regressions before QA.",
      "Triaged production and staging bugs, standardized API error responses, and documented request and response payloads for frontend and QA.",
    ],
    stack: "Java · Spring Boot · React · PostgreSQL · JUnit · Mockito",
  },
];

export const skills: [string, string[]][] = [
  ["Languages & frontend", ["Java", "Python", "SQL", "JavaScript", "TypeScript", "React", "Next.js", "HTML/CSS"]],
  ["Backend & AI", ["Spring Boot", "Spring Batch", "Spring Cloud Gateway", "Spring Data JPA", "REST APIs", "FastAPI", "Spring AI", "RAG", "MCP"]],
  ["Design & architecture", ["System design", "Low-level design", "OOP", "SOLID", "Design patterns"]],
  ["Cloud & data", ["AWS (EC2, S3, RDS, Lambda, CloudWatch)", "Terraform", "Docker", "MySQL", "PostgreSQL", "Redis", "pgvector", "OpenSearch", "Kafka"]],
  ["Developer tools", ["Git", "GitHub Actions", "Jenkins", "CI/CD", "JUnit", "Mockito", "ELK Stack", "Kibana", "OAuth 2.1"]],
];

export const education = [
  { school: "Northeastern University", degree: "M.S. Computer Software Engineering", where: "Boston", when: "May 2026", note: "GPA 3.75" },
  { school: "Guru Gobind Singh Indraprastha University", degree: "B.Tech Computer Science", where: "Delhi", when: "Jul 2023", note: "GPA 3.5" },
];

export const certifications = [
  "AWS Certified Solutions Architect",
  "Spring Professional Certification",
  "Claude Certified Architect",
];

/** every deployed site, repo-sensei first; live.app and the browser window read this */
export const liveSites = [
  {
    id: "sensei", label: "Now", name: "repo-sensei", line: sensei.pitch,
    stack: sensei.stack.slice(0, 4).join(" · "), live: sensei.href,
    repo: "https://github.com/K-sau07/repo-sensei", frameable: false,
  },
  ...running.map((p) => ({ ...p, frameable: true })),
];
