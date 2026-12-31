import { site } from "@/content/site";
import type { Skill, Stat } from "./types";

/* Server-side helpers that turn content/site.ts into what the page shows.
   Client components receive the results as props, so drafts never reach the browser. */

const showPlaceholders = process.env.NODE_ENV !== "production" || process.env.SHOW_PLACEHOLDERS === "1";
const live = <T extends { placeholder?: boolean }>(items: T[]) => items.filter((i) => showPlaceholders || !i.placeholder);

export const projects = live(site.projects);
export const certifications = live(site.certifications);
export const achievements = live(site.achievements);
export const testimonials = live(site.testimonials);
export const posts = live(site.posts);

const skillName = (s: Skill) => (typeof s === "string" ? s : s.name);

export type SkillView = { name: string; note?: string; roles: string[]; projects: { name: string; slug: string }[] };

export const shortName = (name: string) => name.split(":")[0];

export const skills = site.skills.map(({ category, items }) => ({
  category,
  items: items.map((s): SkillView => {
    const name = skillName(s);
    return {
      name,
      note: typeof s === "string" ? undefined : s.note,
      roles: site.experience.filter((r) => r.tech.includes(name)).map((r) => `${r.title}, ${r.company}`),
      projects: projects.filter((p) => p.tech.includes(name)).map((p) => ({ name: shortName(p.name), slug: p.slug })),
    };
  }),
}));

const TECH = ["Languages", "Frontend", "Backend", "Cloud", "AI", "Data", "DevOps", "Tools"];
const NOT_TECH = ["REST APIs", "Microservices", "Event-driven architecture", "Webhooks and idempotency", "Caching and rate limiting", "CI/CD", "Message queues"];
const technologyCount = new Set(
  skills.filter((g) => TECH.includes(g.category)).flatMap((g) => g.items.map((i) => i.name)).filter((n) => !NOT_TECH.includes(n)),
).size;

export type StatView = Omit<Stat, "value"> & { value: number | { yearsSince: string; decimals?: 0 | 1 } };

export const stats: StatView[] = live(site.stats).map((s) => ({
  ...s,
  value: s.value === "projects" ? projects.length : s.value === "technologies" ? technologyCount : s.value,
}));

/** Navigation follows the sections that actually have content. */
export const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements", show: achievements.length > 0 },
  { id: "testimonials", label: "Recommendations", show: testimonials.length > 0 },
  { id: "blog", label: "Writing", show: posts.length > 0 },
  { id: "contact", label: "Contact" },
]
  .filter((s) => s.show !== false)
  .map(({ id, label }) => ({ id, label }));
