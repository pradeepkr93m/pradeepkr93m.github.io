import type { SiteConfig } from "../lib/types";

/* ============================================================================
   THE ONLY FILE YOU NEED TO EDIT.

   - Every section, page, meta tag, sitemap entry and the social image come from here.
   - Years and durations are worked out from dates, so they grow on their own.
   - An empty list hides its section.
   - `placeholder: true` items show in `npm run dev` and never in a production build.
   - Search for "REPLACE" to find what still needs your own information.
   ============================================================================ */

const GITHUB = "https://github.com/pradeepkr93m";

export const site: SiteConfig = {
  url: "https://pradeepkr93m.github.io",
  name: "Pradeep Kumar",
  initials: "PK",
  role: "Payment Lead",
  company: "Datman",
  location: { label: "Bengaluru, India", city: "Bengaluru", country: "IN" },

  seo: {
    title: "Pradeep Kumar, Payment Lead and Full Stack Engineer",
    description:
      "Payment Lead at Datman. Designs payment systems in Node.js, React and AWS, scaled new gateway integrations from zero to 60M+ transactions a month, and leads 5 engineers.",
    keywords: ["Payments engineer", "Payment Lead", "Staff engineer", "Node.js", "TypeScript", "React", "Adyen", "Checkout.com", "Stripe", "Fintech", "Bengaluru"],
  },

  /* ---------- Hero ---------- */
  headline: "Pradeep Kumar designs payment systems and leads the engineers who build them.",
  valueProposition:
    "As Payment Lead at Datman, I took new integrations with Adyen, Checkout.com and Spreedly from zero to 60M+ transactions a month, at close to 96% success.",
  // REPLACE: put a square photo (800x800 or larger) in /public/images and set src to "/images/your-photo.webp".
  headshot: { src: null, alt: "Portrait of Pradeep Kumar" },

  // Anchors for the live year counters (YYYY-MM).
  careerStart: "2018-05",
  paymentsStart: "2022-05",

  links: {
    email: "pradeepkr93m@gmail.com",
    linkedin: "https://www.linkedin.com/in/pradeepkr93m",
    github: GITHUB,
    resume: "/Pradeep-Kumar-Resume.pdf",
  },

  // The ten-second summary. {years} and {paymentYears} are filled in from the dates above.
  glance: [
    { label: "Level", value: "Lead engineer and line manager of 5" },
    { label: "Experience", value: "{years} years, {paymentYears}+ in payments" },
    { label: "Core stack", value: "Node.js, TypeScript, React, PostgreSQL, AWS" },
    { label: "Before Datman", value: "Honeywell and Infosys" },
  ],

  stats: [
    { label: "transactions a month on new integrations", value: 60, suffix: "M+" },
    { label: "success rate on new integrations", value: 96, prefix: "~", suffix: "%" },
    { label: "merchant accounts on split payments", value: 50, suffix: "K+" },
    { label: "years building software", value: { yearsSince: "2018-05", decimals: 1 } },
    { label: "public projects, each with tests and CI", value: "projects" },
    { label: "technologies used", value: "technologies" },
    // REPLACE: add a real figure and remove `placeholder` to publish it.
    { label: "revenue influenced", value: 0, prefix: "$", placeholder: true },
  ],

  /* ---------- About ---------- */
  about: {
    paragraphs: [
      "I lead the payments engineering team at Datman and still write production code. I designed the multi-gateway payment system end to end, moved traffic onto new integrations from the existing Cardstream gateway, and build for 6 countries.",
      "Before payments I built a notification platform at Honeywell, and dashboards, billing APIs and orchestration tools at Infosys for clients such as Telstra.",
    ],
    strengths: [
      { title: "Payment system design", text: "Gateways, pre-auth, split payments, gift cards and daily T+1 reconciliation." },
      { title: "Reliability under failure", text: "Idempotent webhooks, retries, fraud checks and incident response, with 100+ client incidents resolved." },
      { title: "Leading engineers", text: "Hiring, performance reviews, coding standards and mentoring for a team of 5, including senior engineers." },
      { title: "AI-assisted delivery", text: "I maintain the team's Claude Code setup. Engineers and AI review agents check what it writes." },
    ],
    interests: ["Timeouts, retries and duplicate charges", "Ledgers and reconciliation", "Developer platforms", "Guardrails for AI in engineering"],
  },

  /* ---------- Skills ----------
     Selecting a skill shows every role and project below whose `tech` list contains the same name. */
  skills: [
    {
      category: "Payments",
      items: [
        "Payment gateway design", "Adyen", "Checkout.com", "Stripe", "Authorize.net", "Cardstream", "Spreedly",
        "Pre-auth lifecycle", "Split payments", "3D Secure and fraud rules", "Apple Pay", "Google Pay",
        "Pay by Bank app (PBBA)", "Gift cards", "Card-on-file and MIT", "Direct Debit",
        "Refunds, chargebacks and settlement", "T+1 reconciliation",
      ],
    },
    { category: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "PHP", "HTML5", "CSS3"] },
    { category: "Frontend", items: ["React", "React Native", "Redux", { name: "Next.js", note: "Side projects, including this site" }] },
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "NestJS", "Spring Boot", { name: "Fastify", note: "Side projects" }, "REST APIs", "Microservices", "Event-driven architecture", "Webhooks and idempotency", "Caching and rate limiting"],
    },
    { category: "Cloud", items: ["AWS", "S3", "Lambda", "API Gateway", "DynamoDB", "Azure"] },
    { category: "AI", items: ["Claude Code", "GitHub Copilot", "ChatGPT", { name: "Claude API", note: "Side projects" }] },
    { category: "Data", items: ["PostgreSQL", "MongoDB", "MySQL", "Oracle", "Redis"] },
    { category: "DevOps", items: ["Docker", "Kubernetes", "OpenShift", "CI/CD", "Message queues", "CloudWatch", "Grafana"] },
    { category: "Tools", items: ["GitHub", "SonarQube", "Jest", "Cypress", "Postman"] },
    {
      category: "Soft skills",
      items: ["Technical leadership", "Line management", "Hiring", "Performance reviews", "Mentoring", "Code reviews", "Architecture documentation", "Stakeholder management", "Agile and Scrum"],
    },
  ],

  /* ---------- Experience ---------- */
  experience: [
    {
      company: "Datman",
      title: "Payment Lead",
      location: "Bengaluru",
      start: "2024-05",
      summary: "Designs Datman's payment systems and leads the team that builds them.",
      impact: "New gateway integrations grew from zero to 60M+ transactions a month.",
      metrics: [
        { value: "60M+", label: "transactions a month" },
        { value: "~96%", label: "success on new integrations" },
        { value: "50K+", label: "merchant accounts on split payments" },
        { value: "100+", label: "client incidents resolved" },
      ],
      achievements: [
        "Lead and line-manage 5 engineers, including senior engineers, across hiring, performance reviews and delivery.",
        "Designed and built new payment integrations with Adyen, Checkout.com and Spreedly, migrated traffic from the existing Cardstream gateway, and scaled them from zero to 60M+ transactions a month.",
        "Raised the success rate of new integrations to close to 96%.",
        "Designed the multi-gateway payment system end to end, including Stripe and Authorize.net, with fraud checks (3D Secure, Adyen and Checkout.com risk rules), Redis caching and rate limiting, and idempotent webhooks with retries.",
        "Designed split payments on Adyen across 50K+ merchant accounts, and delivered card payments, Apple Pay, Google Pay and Pay by Bank app (PBBA) at checkout.",
        "Designed the pre-auth lifecycle on Adyen (adjust, capture, void, refund) and the gift card solution, together handling 20K+ transactions a month.",
        "Automated daily T+1 reconciliation for Adyen, Cardstream and Checkout.com, matching webhooks, PSP reports and API data against internal records.",
        "Built and optimized systems across 6 countries (UK, US, Canada, Australia, New Zealand and Ireland), with observability through CloudWatch and Grafana.",
        "Lead payment incident response with customers: 100+ client-raised incidents resolved, including P1 and P2.",
        "Set coding standards, write API and architecture documentation, and maintain the team's Claude Code setup (CLAUDE.md, agents, commands, skills), with AI-generated code reviewed manually and by AI review agents.",
      ],
      tech: [
        "Node.js", "JavaScript", "React", "React Native", "PostgreSQL", "MongoDB", "Redis", "AWS", "CloudWatch", "Grafana", "Claude Code",
        "Payment gateway design", "Adyen", "Checkout.com", "Stripe", "Authorize.net", "Cardstream", "Spreedly", "Pre-auth lifecycle",
        "Split payments", "3D Secure and fraud rules", "Apple Pay", "Google Pay", "Pay by Bank app (PBBA)", "Gift cards", "T+1 reconciliation",
        "Webhooks and idempotency", "Caching and rate limiting", "Technical leadership", "Line management", "Hiring", "Performance reviews",
        "Mentoring", "Code reviews", "Architecture documentation",
      ],
    },
    {
      company: "Datman",
      title: "Lead Full Stack Developer",
      location: "Bengaluru",
      start: "2022-05",
      end: "2024-04",
      summary: "Built payment gateway and checkout products, and ran the team day to day.",
      impact: "Helped deliver Datman's first payment provider integrations, then moved up to Payment Lead.",
      achievements: [
        "Built React and React Native front ends and Node.js APIs for payment gateway and checkout products.",
        "Led the team day to day: task allocation, technical guidance, code reviews and delivery tracking.",
        "Contributed to the first payment provider integrations and backend data processing.",
      ],
      tech: ["React", "React Native", "Node.js", "Express.js", "MongoDB", "Technical leadership", "Code reviews"],
    },
    {
      company: "Honeywell",
      title: "Software Engineer II",
      location: "Bengaluru",
      start: "2021-06",
      end: "2022-05",
      summary: "Worked on Notify, the central notification platform for Honeywell Forge EPM.",
      impact: "Gave Honeywell Forge applications one shared service for sending notifications.",
      achievements: [
        "Developed backend services and UI for Notify, used by Honeywell Forge EPM application and component services.",
        "Built REST APIs and microservices with NestJS, Express.js and PostgreSQL, integrated with Azure (ACS, Storage Account, and Service Bus for asynchronous messaging).",
        "Maintained quality through Jest unit tests, SonarQube and Black Duck scans, with Bamboo and Octopus CI/CD pipelines on OpenShift.",
      ],
      tech: ["NestJS", "TypeScript", "Express.js", "PostgreSQL", "Azure", "React", "Redux", "Jest", "SonarQube", "OpenShift", "CI/CD", "Message queues", "REST APIs", "Microservices"],
    },
    {
      company: "Infosys",
      title: "Senior System Engineer",
      location: "Bengaluru",
      start: "2020-07",
      end: "2021-06",
      summary: "Built analytics dashboards for Telstra and a workplace safety platform.",
      impact: "Turned smart-camera data into parking, road traffic and utilization views for Telstra.",
      achievements: [
        "Smart Video (Telstra): built React, Redux and TypeScript dashboards on Azure Functions and Cosmos DB for smart-camera analytics, with Power BI.",
        "Return 2 Workplace: developed a workplace safety platform in React, Node.js, Express.js and Oracle, covering temperature screening, contact tracing and occupancy analytics.",
        "Built reusable components and automated tests with Jest and Cypress.",
      ],
      tech: ["React", "Redux", "TypeScript", "Node.js", "Express.js", "Oracle", "Azure", "Jest", "Cypress"],
    },
    {
      company: "Infosys",
      title: "System Engineer",
      location: "Bengaluru",
      start: "2018-05",
      end: "2020-06",
      summary: "Built cloud billing APIs, network onboarding tools and an award-winning proof of concept.",
      impact: "Won 1st award at Open Networking Conference Asia 2019 with the Smart Edge Orchestrator.",
      achievements: [
        "Smart Edge Orchestrator: built the major functionality of a Docker-based service orchestration UI, which won 1st award at Open Networking Conference Asia 2019.",
        "CSBOSS (Telstra): built APIs with Node.js, Express.js and Java (Spring Boot), aggregating Azure and AWS usage and billing data for a cloud reseller portal.",
        "VNF onboarding automation (Telstra, INFA): developed UI modules and JSON REST APIs with Java for communication service providers, recognised with the INSTA Award.",
      ],
      tech: ["React", "Node.js", "Express.js", "Java", "Spring Boot", "PostgreSQL", "Docker", "REST APIs"],
    },
  ],

  /* ---------- Projects ----------
     Each one gets its own case study page at /projects/<slug>/. */
  projectsIntro:
    "Personal projects on the problems I know from work, built with Claude Code using test modes and synthetic data. Every figure comes from the project's own tests or benchmarks.",
  projects: [
    {
      slug: "payroute",
      name: "PayRoute: Smart Payment Orchestration & Routing Engine",
      tagline: "One API over Stripe, Adyen and Checkout.com, with failover designed never to charge a customer twice.",
      featured: true,
      metric: { value: "3 gateways", label: "behind one payments API" },
      image: { src: "/images/payroute.webp", alt: "PayRoute dashboard: Adyen's circuit is open, so a euro payment is routed to Checkout.com", width: 1180, height: 885 },
      problem: "When a payment provider times out, nobody knows if the card was charged. Retrying with another provider can charge the customer twice; not retrying can lose the sale.",
      solution: [
        "Rules route each payment by currency, amount, card country and brand, and skip any provider whose circuit breaker is open.",
        "Failover happens only when the first provider certainly did not process the payment. After a timeout, PayRoute checks the payment's status first.",
        "Idempotency keys in PostgreSQL return the first response to a repeated request instead of charging again.",
        "Webhooks are signature-checked and deduplicated, and a status machine ignores late or out-of-order events.",
      ],
      impact: "Payments keep flowing when a provider goes down, and every routing decision is stored with the reason each provider was skipped.",
      architecture: [
        { name: "API", detail: "Fastify, validation, auth" },
        { name: "Idempotency check", detail: "Keys claimed atomically in PostgreSQL" },
        { name: "Orchestrator", detail: "Failover policy and status machine" },
        { name: "Router", detail: "Rules, capabilities, health in Redis" },
        { name: "Provider adapters", detail: "Stripe, Adyen, Checkout.com, simulated" },
        { name: "Webhook ingestion", detail: "Signature check, then dedupe" },
      ],
      tech: ["TypeScript", "Fastify", "PostgreSQL", "Redis", "React", "Docker", "Stripe", "Adyen", "Checkout.com", "Webhooks and idempotency"],
      github: `${GITHUB}/payroute`,
      note: "Runs end to end on a simulated provider, with no keys needed. It has not been run against the real provider sandboxes yet.",
    },
    {
      slug: "event-modernization",
      name: "event-modernization",
      tagline: "A fragile chain of HTTP calls rebuilt on Kafka, with the same outage measured before and after.",
      featured: true,
      metric: { value: "40% to 0%", label: "failed requests in a 60-second outage" },
      image: { src: "/images/event-modernization.webp", alt: "Grafana dashboard showing order latency, consumer lag and message outcomes during a load test", width: 710, height: 532 },
      problem: "Order, payment, fulfilment and notification services called each other in a line. When one went down, every order failed, and some customers were left charged for an order marked as failed.",
      solution: [
        "Each state change and its event are saved in one database transaction, so an event is never lost or sent for work that was rolled back.",
        "Consumers record each event id in the same transaction as their work, so duplicates do nothing.",
        "Failures retry with backoff, then move to a dead-letter topic that can be replayed from the command line.",
        "The order API sheds load when the backlog grows too large, instead of collapsing.",
      ],
      impact: "In the same 60-second outage, 40% of requests failed before the change and 0% after. Queued work drained once the service came back.",
      architecture: [
        { name: "Order service", detail: "Order and outbox row in one transaction" },
        { name: "Outbox relay", detail: "Publishes with an idempotent producer" },
        { name: "Redpanda (Kafka)", detail: "Topics keyed by order id" },
        { name: "Consumers", detail: "Inbox dedupe, payment to notification" },
        { name: "Retry and dead letters", detail: "Backoff, then replay by CLI" },
        { name: "Observability", detail: "OpenTelemetry, Prometheus, Grafana" },
      ],
      tech: ["TypeScript", "Kafka", "PostgreSQL", "OpenTelemetry", "Grafana", "Docker", "Node.js", "Event-driven architecture", "Message queues"],
      github: `${GITHUB}/event-modernization`,
    },
    {
      slug: "ledger-recon",
      name: "ledger-recon",
      tagline: "A double-entry ledger and T+1 reconciliation for Stripe and Adyen settlement files.",
      metric: { value: "100,000", label: "synthetic orders reconciled per run" },
      problem: "What a provider pays out rarely matches your orders line for line. Finding missing payments, wrong fees and duplicates by hand does not scale.",
      solution: [
        "Settlement files are read as a stream, with at most one batch of 5,000 rows in memory.",
        "Matching runs inside PostgreSQL and flags missing, unknown, duplicate, amount, fee and currency breaks.",
        "The database itself rejects unbalanced entries, edits and deletions. Corrections are reversals.",
        "A review page shows each break, and resolving one needs a note.",
      ],
      impact: "Tests seed a known number of each kind of break and check that the engine finds exactly those.",
      architecture: [
        { name: "Settlement files", detail: "Stripe and Adyen CSV formats" },
        { name: "Stream and adapt", detail: "Decimal strings to minor units" },
        { name: "Match", detail: "Set-based SQL in one transaction" },
        { name: "Ledger", detail: "Balanced entries, enforced at commit" },
        { name: "Reports and review", detail: "JSON, CSV and a React page" },
      ],
      tech: ["TypeScript", "Node.js", "PostgreSQL", "Fastify", "React", "T+1 reconciliation"],
      github: `${GITHUB}/ledger-recon`,
      note: "All data is synthetic, generated in the providers' public file formats.",
    },
    {
      slug: "hookrelay",
      name: "HookRelay",
      tagline: "Self-hosted webhook delivery that survives crashed workers and a wiped queue.",
      metric: { value: "0 lost", label: "of 10,000 deliveries in chaos tests" },
      problem: "Webhooks go missing when a receiver is down, a worker crashes or a queue is lost, and nobody notices until a customer complains.",
      solution: [
        "PostgreSQL is the source of truth. Redis holds only the schedule, and a reconciler can rebuild it.",
        "Every request is signed with HMAC-SHA256 and a timestamp.",
        "Failures retry with exponential backoff and jitter. Struggling receivers are rate-limited and circuit-broken.",
        "Exhausted deliveries wait in a dead-letter queue for single or bulk replay.",
      ],
      impact: "10,000 of 10,000 deliveries arrived through 19 forced worker kills and a Redis wipe that removed 4,070 queued jobs.",
      architecture: [
        { name: "API", detail: "Event and deliveries in one transaction" },
        { name: "PostgreSQL", detail: "Source of truth, attempt log" },
        { name: "Redis and BullMQ", detail: "Schedule, rate limits, breakers" },
        { name: "Workers", detail: "Lease, sign, send, record" },
        { name: "Reconciler", detail: "Finds overdue work and requeues it" },
      ],
      tech: ["TypeScript", "Node.js", "Fastify", "BullMQ", "Redis", "PostgreSQL", "React", "Docker", "Webhooks and idempotency", "Message queues"],
      github: `${GITHUB}/hookrelay`,
    },
    {
      slug: "tenant-gateway",
      name: "tenant-gateway",
      tagline: "A multi-tenant API gateway with limits, usage metering and a safe way to roll it out.",
      metric: { value: "0.5 ms", label: "approx. p95 overhead at 2,000 requests a second" },
      problem: "Adding tenant limits to a live API is risky. A wrong limit blocks paying customers, and a slow check taxes every request.",
      solution: [
        "One atomic Redis script checks burst, sustained rate and monthly quota together.",
        "The gateway strips tenant headers sent by clients, then adds its own signed identity. PostgreSQL row-level security enforces it again downstream.",
        "Usage is counted in memory and flushed in batches, so metering adds no request latency.",
        "Shadow mode reports who would have been blocked before any limit is enforced.",
      ],
      impact: "Adds about 0.5 ms at the 95th percentile at 2,000 requests a second, and existing clients can move over without code changes.",
      architecture: [
        { name: "Authenticate", detail: "API key or OAuth2 token" },
        { name: "Route", detail: "Tenant routes before global ones" },
        { name: "Limit", detail: "One Redis round trip" },
        { name: "Proxy", detail: "Signed tenant identity" },
        { name: "Meter", detail: "In memory, flushed every second" },
      ],
      tech: ["TypeScript", "Node.js", "Fastify", "Redis", "PostgreSQL", "React", "Caching and rate limiting"],
      github: `${GITHUB}/tenant-gateway`,
    },
    {
      slug: "guarded-reviewer",
      name: "guarded-reviewer",
      tagline: "An AI pull-request reviewer for payments code, with limits on what it sees, spends and does.",
      metric: { value: "14 bugs", label: "seeded across a 16-case evaluation set" },
      problem: "Connecting a model to pull requests is easy. Knowing what it costs, what it leaks and how often it is wrong is the hard part.",
      solution: [
        "Card numbers, secrets and personal data are redacted before anything reaches the model.",
        "Each run reserves its worst-case cost first, under per-run and monthly caps.",
        "It can only comment. There is no code path to approve or merge.",
        "An evaluation set scores precision, recall, cost and speed, and gates changes.",
      ],
      impact: "Shows the governance a payments team needs before it lets AI into code review.",
      architecture: [
        { name: "Redact", detail: "Cards, keys, personal data" },
        { name: "Chunk", detail: "Split by token budget" },
        { name: "Budget check", detail: "Cost cap and deadline" },
        { name: "Claude API", detail: "Cached prompt, structured output" },
        { name: "Filter and comment", detail: "Confidence, valid line, dedupe" },
      ],
      tech: ["TypeScript", "Node.js", "Claude API", "GitHub Actions", "CI/CD"],
      github: `${GITHUB}/guarded-reviewer`,
      note: "Tests and evaluations currently run offline on hand-written fixtures. No live model scores are published yet.",
    },
    {
      slug: "devplatform",
      name: "devplatform",
      tagline: "One command creates a tested service with pipelines, preview environments and a catalog entry.",
      metric: { value: "1 command", label: "from nothing to a tested service" },
      problem: "Teams copy pipelines and deployment files between services, then fix the same problem in every copy.",
      solution: [
        "A command-line tool generates a TypeScript service with tests, health checks, logging and a Dockerfile.",
        "Generated services call shared pipelines, so one fix reaches all of them.",
        "Each pull request deploys to its own Kubernetes namespace and is smoke-tested.",
        "A contract test catches a renamed pipeline input before it breaks any service.",
      ],
      impact: "The repository builds, scans and deploys a generated service on every push, so the template cannot drift.",
      architecture: [
        { name: "create-service", detail: "CLI and service template" },
        { name: "Shared pipelines", detail: "Test, image scan, deploy" },
        { name: "Helm chart", detail: "One chart for every service" },
        { name: "Preview", detail: "A namespace per pull request" },
        { name: "Catalog", detail: "Owners and services in one page" },
      ],
      tech: ["TypeScript", "Node.js", "Fastify", "GitHub Actions", "Kubernetes", "Helm", "Docker", "CI/CD"],
      github: `${GITHUB}/devplatform`,
      note: "Previews are tested on a temporary cluster in CI. Deploying to a cloud cluster has not been tested.",
    },
    {
      slug: "razorpay",
      name: "Razorpay integration",
      tagline: "Cards, Google Pay, Apple Pay, UPI and subscriptions, with the server in charge of price and status.",
      metric: { value: "4 ways", label: "to pay, plus monthly subscriptions" },
      problem: "Many sample checkouts trust the browser for the price or the result, which lets anyone mark an order as paid.",
      solution: [
        "The browser sends only a product id. The server sets the price and creates the order.",
        "Payment signatures are verified against the order id the server stored.",
        "Webhooks are checked, deduplicated and safe when they arrive out of order.",
        "Subscription access follows the subscription's real status.",
      ],
      impact: "An order is marked paid only after the signature and amount checks pass.",
      architecture: [
        { name: "Checkout page", detail: "React, method-first" },
        { name: "Orders API", detail: "Express, server-side price" },
        { name: "Razorpay Checkout", detail: "Card, UPI, wallets" },
        { name: "Verification", detail: "Signature and amount" },
        { name: "Webhooks", detail: "Idempotent, order-safe" },
      ],
      tech: ["TypeScript", "Node.js", "Express.js", "React", "MongoDB", "Webhooks and idempotency", "Google Pay", "Apple Pay"],
      github: `${GITHUB}/razorpay-payment-integration`,
      note: "Test mode only: the server refuses to start with live keys. Razorpay does not support Apple Pay in test mode.",
    },
  ],

  /* ---------- Education, certifications, achievements ---------- */
  education: [
    { degree: "B.Tech, Electronics and Communication Engineering", school: "Sharda University", location: "Greater Noida, India", period: "2012 to 2016" },
  ],
  languages: [
    { name: "English", level: "Full professional proficiency" },
    { name: "Hindi", level: "Native" },
  ],
  // From LinkedIn. REPLACE: add `issuer`, `year` and `url` where you have them.
  certifications: [
    { name: "Web Development Technologies", issuer: "Infocampus Software Training Institute", year: "2016" },
    { name: "AMCAT Certified Collections Specialist", issuer: "Aspiring Minds", year: "2016" },
    { name: "Embedded System & Robotics" },
    { name: "Verilog HDL of VLSI Technology" },
  ],
  // Kinds: Award, Hackathon, Speaking, Publication, Patent, Leadership, Volunteer. Only kinds in use are shown.
  achievements: [
    { kind: "Award", title: "1st Award, Smart Edge Orchestrator", detail: "Open Networking Conference Asia", year: "2019" },
    { kind: "Award", title: "INSTA Award", detail: "Infosys, for the INFA and VOA projects" },
    { kind: "Award", title: "Coding Ninja Award", detail: "Datman", year: "2023" },
    { kind: "Award", title: "High Performer trainee", detail: "Infosys" },
    { kind: "Award", title: "2nd prize, Seat Innovator Contest", detail: "Tech Mahindra, Noida, while at university" },
    { kind: "Leadership", title: "Outstanding Leadership Award", detail: "Datman", year: "2024" },
    { kind: "Speaking", title: "REPLACE: talk title", detail: "Event name", year: "2027", placeholder: true },
  ],

  /* ---------- Testimonials ----------
     REPLACE the samples with real quotes, used with permission, and remove `placeholder`.
     `company` can also say how you know each other. */
  testimonials: [
    {
      // From your LinkedIn recommendations. The screenshot cut off the ending: REPLACE with the full text.
      quote: "Pradeep is a great software developer & I have had the great pleasure of working with him over the last few months. Pradeep was instrumental in the Smart Video mission in building two Web Applications for two trial customers…",
      name: "Navin Mohanan",
      title: "Program Manager, Delivery Orchestration",
      company: "Worked with Pradeep on the same team, 2021",
    },
    { quote: "REPLACE: two or three sentences from a manager about what you delivered and how you led.", name: "Manager's name", title: "Job title", company: "Company", placeholder: true },
    { quote: "REPLACE: a quote from an engineer you mentored.", name: "Engineer's name", title: "Job title", company: "Company", placeholder: true },
    { quote: "REPLACE: a quote from a product or business partner.", name: "Partner's name", title: "Job title", company: "Company", placeholder: true },
  ],

  /* ---------- Blog ----------
     Link to posts anywhere: Medium, dev.to, LinkedIn. */
  posts: [
    { title: "REPLACE: what a payment timeout really means", summary: "One or two sentences on what the reader will learn.", date: "2027-01-15", url: "https://example.com", placeholder: true },
    { title: "REPLACE: T+1 reconciliation in plain SQL", summary: "One or two sentences on what the reader will learn.", date: "2027-02-15", url: "https://example.com", placeholder: true },
  ],

  contact: {
    heading: "Let's talk about payments, platforms and engineering leadership",
    text: "Email or LinkedIn is the fastest way to reach me.",
    // Without an endpoint the form opens the visitor's email app, so no third party sees the message.
    // To receive messages directly, create a form at a service such as Formspree and paste its URL here.
    formEndpoint: null,
  },
};
