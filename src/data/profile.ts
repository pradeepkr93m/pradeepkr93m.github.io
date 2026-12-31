// Single source of truth for the site. Update this file when your CV changes;
// every number shown on the page is derived from the dates below at page load.

export type Role = {
  title: string;
  company: string;
  location: string;
  start: string; // YYYY-MM
  end?: string; // YYYY-MM, omit for current role
  summary?: string;
  highlights: string[];
  tech?: string[];
};

type Stat = { value: number; prefix?: string; suffix: string; label: string };

export const profile = {
  name: "Pradeep Kumar",
  headline: "Payment Lead · Full Stack Engineer · Fintech",
  location: "Bengaluru, India",
  email: "pradeepkr93m@gmail.com",
  linkedin: "https://www.linkedin.com/in/pradeepkr93m",
  github: "https://github.com/pradeepkr93m",
  rotatingTitles: [
    "Payment Lead",
    "Full Stack Engineering Lead",
    "Payments & Fintech Engineer",
    "Node.js & React Engineer",
    "Engineering Team Lead",
  ],
  // Anchors for the auto-increasing counters
  careerStart: "2018-05",
  paymentsStart: "2022-05",
  leadershipStart: "2022-05",
  about:
    "I design payment systems and lead the payments engineering team at Datman while still writing production code. I designed and built new integrations with Adyen, Checkout.com and Spreedly, migrated traffic from the existing Cardstream gateway, and scaled them from zero to £60M+ in transactions a month. The systems I build serve 6 countries. Before fintech I built enterprise platforms at Honeywell and at Infosys for clients such as Telstra.",
  staticStats: [
    { value: 60, prefix: "£", suffix: "M+", label: "Transactions a month on new integrations" },
    { value: 96, prefix: "~", suffix: "%", label: "Success rate on new integrations" },
    { value: 50, suffix: "K+", label: "Merchant accounts on split payments" },
    { value: 6, suffix: "", label: "Payment gateways worked with" },
    { value: 6, suffix: "", label: "Countries served" },
    { value: 100, suffix: "+", label: "Client incidents resolved" },
  ] as Stat[],
};

export const experience: Role[] = [
  {
    title: "Payment Lead",
    company: "Datman",
    location: "Bengaluru",
    start: "2024-05",
    summary: "Designing Datman's payment systems and leading the team that builds them, on a MERN stack hosted on AWS.",
    highlights: [
      "Lead and line-manage 5 engineers, including senior engineers, across hiring, performance reviews and delivery.",
      "Designed and built new payment integrations with Adyen, Checkout.com and Spreedly, migrated traffic from the existing Cardstream gateway, and scaled them from zero to £60M+ in transactions a month.",
      "Raised the success rate of new integrations to close to 96%.",
      "Built and optimized systems across 6 countries (UK, US, Canada, Australia, New Zealand and Ireland), improving reliability, performance and uptime, with observability through CloudWatch and Grafana.",
      "Designed the multi-gateway payment system end to end, including Stripe and Authorize.net, with fraud checks (3D Secure, Adyen and Checkout.com risk rules), Redis caching and rate limiting, and idempotent webhooks with retries.",
      "Designed the pre-auth lifecycle on Adyen (adjust, capture, void, refund) and the gift card solution, together handling 20K+ transactions a month.",
      "Designed split payments on Adyen across 50K+ merchant accounts, and delivered card payments, Apple Pay, Google Pay and Pay by Bank app (PBBA) at checkout.",
      "Automated daily T+1 reconciliation for Adyen, Cardstream and Checkout.com, matching webhooks, PSP reports and API data against internal records.",
      "Lead payment incident response, working proactively with customers: 100+ client-raised incidents resolved, including P1 and P2.",
      "Mentor engineers, set coding standards, write API, design and architecture documentation, and maintain the team's Claude Code setup (CLAUDE.md, agents, commands, skills), with AI-generated code reviewed manually and by AI review agents.",
    ],
    tech: ["Node.js", "JavaScript", "React", "React Native", "PostgreSQL", "MongoDB", "Redis", "AWS", "Grafana", "Adyen", "Checkout.com", "Stripe", "Spreedly", "Claude Code"],
  },
  {
    title: "Lead Full Stack Developer",
    company: "Datman",
    location: "Bengaluru",
    start: "2022-05",
    end: "2024-04",
    highlights: [
      "Built React and React Native front ends and Node.js APIs for payment gateway and checkout products.",
      "Led the team day to day: task allocation, technical guidance, code reviews and delivery tracking.",
      "Contributed to the first payment provider integrations and backend data processing, leading to the Payment Lead role.",
    ],
    tech: ["React", "React Native", "Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "Software Engineer II",
    company: "Honeywell Technologies",
    location: "Bengaluru",
    start: "2021-06",
    end: "2022-05",
    summary: "Notify: centralized communication broker for Honeywell Forge EPM.",
    highlights: [
      "Developed backend services and UI for Notify, the centralized notification platform for Honeywell Forge EPM application and component services.",
      "Built REST APIs and microservices with NestJS, Express.js and PostgreSQL, integrated with Azure (ACS, Storage Account, and Service Bus for asynchronous messaging).",
      "Maintained quality through Jest unit tests, SonarQube and Black Duck scans, with Bamboo/Octopus CI/CD pipelines on OpenShift.",
    ],
    tech: ["NestJS", "TypeScript", "PostgreSQL", "Azure", "React", "Redux", "Jest"],
  },
  {
    title: "Senior System Engineer",
    company: "Infosys",
    location: "Bengaluru",
    start: "2020-07",
    end: "2021-06",
    highlights: [
      "Smart Video (Telstra): built React/Redux/TypeScript dashboards on Azure Functions and Cosmos DB for smart-camera analytics (parking, road traffic, utilization) with Power BI.",
      "Return 2 Workplace: full stack development (React, Node.js, Express.js, Oracle) of a workplace safety platform covering temperature screening, contact tracing and occupancy analytics, with Jest and Cypress tests.",
    ],
    tech: ["React", "Redux", "TypeScript", "Node.js", "Azure", "Cypress"],
  },
  {
    title: "System Engineer",
    company: "Infosys",
    location: "Bengaluru",
    start: "2018-05",
    end: "2020-06",
    highlights: [
      "CSBOSS (Telstra): built APIs with Node.js, Express.js and Java (Spring Boot), aggregating Azure and AWS usage and billing data for a cloud reseller portal.",
      "Smart Edge Orchestrator POC: built the major functionality of a Docker-based service orchestration UI; won 1st award at Open Networking Conference Asia 2019.",
      "VNF onboarding automation (Telstra, INFA): developed UI modules and JSON REST APIs with Java for communication service providers; recognised with the INSTA Award.",
    ],
    tech: ["React", "Node.js", "Express.js", "Java", "PostgreSQL", "Docker"],
  },
];

export type Project = {
  name: string;
  repo: string;
  blurb: string;
  proof: string;
  tech: string[];
  wide?: boolean;
};

// Public repos only. Every figure in `proof` comes from the repo's own README or CI.
export const projects: Project[] = [
  {
    name: "PayRoute",
    repo: "payroute",
    wide: true,
    blurb: "Smart payment orchestration and routing engine: one API over Stripe, Adyen and Checkout.com, with rule-based routing, idempotency keys, and failover designed never to charge a customer twice.",
    proof: "Runs end to end on a simulated PSP, no keys needed",
    tech: ["TypeScript", "Fastify", "PostgreSQL", "Redis", "React"],
  },
  {
    name: "ledger-recon",
    repo: "ledger-recon",
    blurb: "Double-entry ledger with rules enforced by the database, plus T+1 reconciliation that streams Stripe and Adyen settlement files.",
    proof: "Reconciles 100,000 synthetic orders",
    tech: ["TypeScript", "PostgreSQL", "Streaming CSV"],
  },
  {
    name: "HookRelay",
    repo: "hookrelay",
    blurb: "Self-hosted webhook delivery: signed requests, retries with backoff, circuit breaker, dead-letter queue and replay.",
    proof: "0 of 10,000 deliveries lost in chaos tests",
    tech: ["TypeScript", "BullMQ", "Redis", "PostgreSQL"],
  },
  {
    name: "event-modernization",
    repo: "event-modernization",
    blurb: "A synchronous order-to-notification chain rebuilt with a transactional outbox, Kafka and idempotent consumers, measured before and after.",
    proof: "60 s outage: 40% of requests failed before, 0% after",
    tech: ["TypeScript", "Kafka (Redpanda)", "OpenTelemetry", "Grafana"],
  },
  {
    name: "tenant-gateway",
    repo: "tenant-gateway",
    blurb: "Multi-tenant API gateway: API keys and OAuth2, atomic rate limits and quotas, usage metering, and a shadow mode for safe rollout.",
    proof: "About 0.5 ms p95 overhead at 2,000 req/s",
    tech: ["TypeScript", "Fastify", "Redis (Lua)", "PostgreSQL RLS"],
  },
  {
    name: "guarded-reviewer",
    repo: "guarded-reviewer",
    blurb: "AI pull-request reviewer and incident triage for payments code, built on the Claude API.",
    proof: "Redacts card data and secrets, caps cost, never approves or merges",
    tech: ["TypeScript", "Claude API", "GitHub Actions"],
  },
  {
    name: "devplatform",
    repo: "devplatform",
    blurb: "Small internal developer platform: one command creates a tested service with shared CI/CD workflows, a preview environment per pull request and a catalog entry.",
    proof: "CI builds, scans and deploys a generated service on every push",
    tech: ["TypeScript", "GitHub Actions", "Kubernetes", "Helm"],
  },
  {
    name: "Razorpay integration",
    repo: "razorpay-payment-integration",
    blurb: "Cards, Google Pay, Apple Pay, UPI and subscriptions through Razorpay, with server-side orders, signature verification and idempotent webhooks.",
    proof: "Test mode only: refuses to start with live keys",
    tech: ["TypeScript", "Express", "React"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Payment Systems",
    items: ["Payment gateway design", "Adyen", "Checkout.com", "Stripe", "Authorize.net", "Cardstream", "Spreedly", "Pre-auth (adjust, capture, void, refund)", "Split payments", "Fraud checks & 3D Secure", "Gift cards", "Card payments", "Apple Pay", "Google Pay", "Pay by Bank app (PBBA)", "Card-on-file & MIT", "Direct Debit", "Refunds, chargebacks & settlement", "T+1 reconciliation"],
  },
  {
    group: "Architecture",
    items: ["System design", "Distributed systems", "Microservices", "Event-driven architecture", "REST APIs", "Scalability", "High availability", "High-volume transaction processing", "Caching & rate limiting", "Webhooks, idempotency & retries"],
  },
  {
    group: "Backend & Data",
    items: ["Node.js", "TypeScript", "NestJS", "Express.js", "Python", "Java (Spring Boot)", "PostgreSQL", "MongoDB", "MySQL", "Oracle", "Redis"],
  },
  {
    group: "Cloud, Monitoring & Quality",
    items: ["AWS", "Azure", "Docker", "Kubernetes (OpenShift)", "Message queues", "CI/CD", "GitHub", "CloudWatch", "Grafana", "SonarQube", "Jest", "Cypress", "Postman"],
  },
  {
    group: "Frontend",
    items: ["React (Hooks, Context API)", "React Native", "Redux", "JavaScript (ES6+)", "Next.js (side projects)", "HTML5", "CSS3"],
  },
  {
    group: "Leadership & AI",
    items: ["Technical leadership", "Line management (team of 5)", "Hiring", "Performance reviews", "Mentoring", "Code reviews", "Architecture documentation", "Stakeholder management", "Agile / Scrum", "Claude Code", "GitHub Copilot", "ChatGPT"],
  },
];

export const awards = [
  { title: "1st Award, Smart Edge Orchestrator", org: "Open Networking Conference Asia", year: "2019" },
  { title: "INSTA Award", org: "Infosys · INFA and VOA projects", year: "" },
  { title: "High Performer (HPF) Trainee", org: "Infosys", year: "" },
  { title: "Outstanding Leadership Award", org: "Datman", year: "" },
  { title: "Coding Ninja Award", org: "Datman", year: "" },
];

export const education = {
  degree: "B.Tech, Electronics and Communication Engineering",
  school: "Sharda University, Greater Noida",
  period: "2012-2016",
};

export const languages = "English (full professional proficiency), Hindi (native)";
