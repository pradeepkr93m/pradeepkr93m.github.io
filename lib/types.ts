/** Set `placeholder: true` on any item to see it in `npm run dev` but never in a production build. */
type Placeholder = { placeholder?: boolean };

export type Stat = Placeholder & {
  label: string;
  /** A fixed number, or a live one: years since a date, or a count taken from this file. */
  value: number | { yearsSince: string; decimals?: 0 | 1 } | "projects" | "technologies";
  prefix?: string;
  suffix?: string;
};

export type Role = {
  company: string;
  /** Path to a logo in /public. Leave out to show a generated mark. */
  logo?: string;
  title: string;
  location: string;
  /** YYYY-MM. Leave `end` out for your current role. */
  start: string;
  end?: string;
  summary: string;
  impact: string;
  metrics?: { value: string; label: string }[];
  /** The first three are always visible; the rest sit behind "Show more". */
  achievements: string[];
  tech: string[];
};

export type Project = Placeholder & {
  slug: string;
  name: string;
  tagline: string;
  featured?: boolean;
  /** Shown on the cover when there is no image. */
  metric: { value: string; label: string };
  image?: { src: string; alt: string; width: number; height: number };
  problem: string;
  solution: string[];
  impact: string;
  architecture: { name: string; detail: string }[];
  tech: string[];
  github: string;
  demo?: string;
  screenshots?: { src: string; alt: string; width: number; height: number }[];
  /** Honest limits, shown at the end of the case study. */
  note?: string;
};

export type Skill = string | { name: string; note?: string };

export type SiteConfig = {
  url: string;
  name: string;
  initials: string;
  role: string;
  company: string;
  location: { label: string; city: string; country: string };
  seo: { title: string; description: string; keywords: string[] };
  headline: string;
  valueProposition: string;
  headshot: { src: string | null; alt: string };
  careerStart: string;
  paymentsStart: string;
  links: { email: string; linkedin: string; github: string; resume: string };
  glance: { label: string; value: string }[];
  stats: Stat[];
  about: { paragraphs: string[]; strengths: { title: string; text: string }[]; interests: string[] };
  skills: { category: string; items: Skill[] }[];
  experience: Role[];
  projectsIntro: string;
  projects: Project[];
  education: { degree: string; school: string; location: string; period: string }[];
  languages: { name: string; level: string }[];
  certifications: (Placeholder & { name: string; issuer?: string; year?: string; url?: string })[];
  achievements: {
    kind: "Award" | "Hackathon" | "Speaking" | "Publication" | "Patent" | "Leadership" | "Volunteer";
    title: string;
    detail: string;
    year?: string;
    url?: string;
    placeholder?: boolean;
  }[];
  testimonials: (Placeholder & { quote: string; name: string; title: string; company: string; photo?: string })[];
  posts: (Placeholder & { title: string; summary: string; date: string; url: string })[];
  contact: { heading: string; text: string; formEndpoint: string | null };
};
