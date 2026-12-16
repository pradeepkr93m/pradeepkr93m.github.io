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
    "Full Stack Engineer",
    "MERN Stack Developer",
    "React Native Developer",
    "Engineering Team Lead",
  ],
  // Anchors for the auto-increasing counters
  careerStart: "2018-05",
  paymentsStart: "2022-05",
  leadershipStart: "2022-05",
  about:
    "I lead the payments engineering team at Datman, building payment gateway and checkout products on the MERN stack and AWS. I own integrations across major PSPs, ship card, wallet and Pay by Bank flows end to end, and run payments operations for merchant clients. Before fintech I built enterprise platforms at Honeywell and Infosys for clients such as Telstra.",
  staticStats: [
    { value: 5, suffix: "", label: "PSPs integrated" },
    { value: 100, suffix: "+", label: "Incidents resolved (P1/P2 incl.)" },
    { value: 60, suffix: "%+", label: "Cut in failed payment rate (~10% → <4%)" },
  ],
};

export const experience: Role[] = [
  {
    title: "Payment Lead",
    company: "Datman",
    location: "Bengaluru",
    start: "2024-05",
    summary: "Leading a team of 5 engineers delivering payment gateway products on MERN + AWS.",
    highlights: [
      "Own PSP integrations across Adyen, Checkout.com, Stripe, Authorize.net and Cardstream, with Spreedly for payment orchestration.",
      "Deliver card, Apple Pay, Google Pay and gift card payment flows from API design through release.",
      "Built the Pay by Bank (PBBA) React Native component for the V2 checkout with a live, searchable bank selector.",
      "Built T+1 payment reconciliation for Adyen, Cardstream and Checkout.com against internal records.",
      "Streamed and batch-parsed large Adyen transaction CSV reports in Node.js with low memory usage.",
      "Reduced the failed payment rate from close to 10% to under 4%.",
      "Lead production incident response: 100+ client-raised incidents resolved, including P1 and P2.",
      "Line manager for 5 engineers: hiring, performance reviews, mentoring and coding standards.",
    ],
    tech: ["Node.js", "React", "React Native", "MongoDB", "AWS", "Adyen", "Stripe", "Claude Code"],
  },
  {
    title: "Lead Full Stack Developer",
    company: "Datman",
    location: "Bengaluru",
    start: "2022-05",
    end: "2024-04",
    highlights: [
      "Built React / React Native front ends and Node.js APIs for payment gateway and checkout products.",
      "Led the team day to day: task allocation, technical guidance, code reviews and delivery tracking.",
      "Contributed to the first payment provider integrations and backend data processing.",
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
      "Built backend services and UI for Notify, the notification platform used across Honeywell Forge services.",
      "REST APIs and microservices with NestJS, Express.js and PostgreSQL on Azure (ACS, Storage, Service Bus).",
      "Quality via Jest, SonarQube and Black Duck, with Bamboo/Octopus CI/CD on OpenShift.",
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
      "Smart Video (Telstra): React/Redux/TypeScript dashboards on Azure Functions and Cosmos DB for smart-camera video analytics.",
      "Return 2 Workplace: full stack workplace-safety solution covering screening, contact tracing and occupancy analytics.",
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
      "CSBOSS (Telstra): Node.js APIs aggregating Azure and AWS usage and billing data for a cloud reseller portal.",
      "Smart Edge Orchestrator: Docker-based service orchestration UI, 1st award at Open Networking Conference Asia 2019.",
      "VNF Onboarding Automation (Telstra): UI modules and REST APIs; recognised with the INSTA Award.",
    ],
    tech: ["React", "Node.js", "Express.js", "PostgreSQL", "Docker", "Jenkins"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages & Frameworks",
    items: ["JavaScript (ES6+)", "TypeScript", "Node.js", "Express.js", "NestJS", "React", "React Native", "Redux", "Styled-Components", "HTML5", "CSS3"],
  },
  {
    group: "Payments & Fintech",
    items: ["Adyen", "Checkout.com", "Stripe", "Authorize.net", "Cardstream", "Spreedly", "Apple Pay", "Google Pay", "Pay by Bank", "Webhooks", "T+1 Reconciliation"],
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
    items: ["Jest", "Cypress", "Postman", "Git", "JIRA", "Power BI", "Claude Code"],
  },
  {
    group: "Leadership",
    items: ["Team of 5", "Hiring", "Performance reviews", "Mentoring", "Agile / Scrum", "Incident response", "Stakeholder management"],
  },
];

export const awards = [
  { title: "1st Award, Smart Edge Orchestrator", org: "Open Networking Conference Asia", year: "2019" },
  { title: "INSTA Award", org: "Infosys", year: "" },
  { title: "High Performer (HPF) Trainee", org: "Infosys", year: "" },
  { title: "Outstanding Leadership Award", org: "Datman", year: "" },
  { title: "Coding Ninja Award", org: "Datman", year: "" },
];

export const education = {
  degree: "B.Tech, Electronics and Communication Engineering",
  school: "Sharda University, Greater Noida",
  period: "2012 – 2016",
};
