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
    "I lead the payments engineering team at Datman, building payment gateway and checkout products on the MERN stack and AWS while still writing production code. I own integrations with Adyen, Checkout.com, Stripe, Authorize.net and Cardstream, with Spreedly for orchestration. I deliver card, Apple Pay, Google Pay and Pay by Bank app flows end to end, and run payment operations for merchant clients at a payment success rate of more than 96%. Before fintech I built enterprise platforms at Honeywell and at Infosys for clients such as Telstra.",
  staticStats: [
    { value: 5, suffix: "", label: "PSPs integrated" },
    { value: 96, suffix: "%+", label: "Payment success rate" },
    { value: 100, suffix: "+", label: "Client incidents resolved" },
  ],
};

export const experience: Role[] = [
  {
    title: "Payment Lead",
    company: "Datman",
    location: "Bengaluru",
    start: "2024-05",
    summary: "Leading a team of 5 engineers delivering payment gateway products on a MERN stack hosted on AWS, owning technical design, code reviews, sprint planning and releases.",
    highlights: [
      "Own PSP integrations across Adyen, Checkout.com, Stripe, Authorize.net and Cardstream, with Spreedly for payment orchestration.",
      "Handle Adyen and Checkout.com webhooks for payment events, with idempotency and retries.",
      "Deliver card payments, Apple Pay, Google Pay and gift card payment flows from API design through release.",
      "For the Datman V2 checkout, built the Pay by Bank app (PBBA) React Native component with a searchable bank selector powered by live issuer data.",
      "Work on recurring payments (card-on-file with provider tokens, merchant-initiated transactions and Direct Debit) and on refunds, chargebacks and settlement.",
      "Built automated T+1 reconciliation for Adyen, Cardstream and Checkout.com: a scheduled daily job that matches the previous day's PSP transactions against Datman's own records.",
      "Own payment operations for merchant clients, with a payment success rate of more than 96%, and lead incident response: 100+ client-raised incidents resolved, including P1 and P2.",
      "Built Node.js streaming and batch processing for large Adyen transaction CSV reports, keeping memory usage low.",
      "Line-manage the team, including senior engineers: hiring, performance reviews, mentoring and coding standards.",
      "Write API, design and architecture documentation, and maintain the team's Claude Code setup (CLAUDE.md, agents, commands, skills), with AI-generated code reviewed manually and by AI review agents.",
    ],
    tech: ["Node.js", "TypeScript", "React", "React Native", "MongoDB", "PostgreSQL", "AWS", "Adyen", "Checkout.com", "Stripe", "Spreedly", "Claude Code"],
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
      "CSBOSS (Telstra): built Node.js and Express.js APIs aggregating Azure and AWS usage and billing data for a cloud reseller portal.",
      "Smart Edge Orchestrator POC: built the major functionality of a Docker-based service orchestration UI; won 1st award at Open Networking Conference Asia 2019.",
      "VNF onboarding automation (Telstra, INFA): developed UI modules and JSON REST APIs for communication service providers; recognised with the INSTA Award.",
    ],
    tech: ["React", "Node.js", "Express.js", "PostgreSQL", "Docker", "Jenkins"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages & Frameworks",
    items: ["JavaScript (ES6+)", "TypeScript", "Node.js", "Express.js", "NestJS", "React (Hooks, Context API)", "React Native", "Redux", "Styled-Components", "REST APIs", "Microservices", "HTML5", "CSS3"],
  },
  {
    group: "Payments & Fintech",
    items: ["Adyen", "Checkout.com", "Stripe", "Authorize.net", "Cardstream", "Spreedly orchestration", "Card payments", "Apple Pay", "Google Pay", "Pay by Bank app (PBBA)", "Card-on-file & MIT", "Direct Debit", "Provider tokenization", "Webhooks, idempotency & retries", "Refunds, chargebacks & settlement", "T+1 reconciliation"],
  },
  {
    group: "Data",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Oracle", "Cosmos DB", "Streaming & batch processing"],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS", "Azure", "Docker", "OpenShift", "Jenkins", "Bamboo", "Octopus", "SonarQube"],
  },
  {
    group: "Testing & Tools",
    items: ["Jest", "Cypress", "Postman", "Git", "JIRA", "Power BI", "Claude Code (agents, commands, skills, hooks)"],
  },
  {
    group: "Leadership",
    items: ["Line management (team of 5)", "Hiring", "Performance reviews", "Mentoring", "Technical design", "Architecture documentation", "Code reviews", "Agile / Scrum", "Incident response (P1/P2)", "Stakeholder management"],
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
