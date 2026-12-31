import { site } from "@/content/site";
import { skills } from "./content";

export const absolute = (path: string) => new URL(path, site.url).toString();

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: site.role,
    description: site.seo.description,
    email: `mailto:${site.links.email}`,
    ...(site.headshot.src && { image: absolute(site.headshot.src) }),
    worksFor: { "@type": "Organization", name: site.company },
    alumniOf: site.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
    address: { "@type": "PostalAddress", addressLocality: site.location.city, addressCountry: site.location.country },
    knowsLanguage: site.languages.map((l) => l.name),
    knowsAbout: skills.filter((g) => g.category !== "Soft skills").flatMap((g) => g.items.map((i) => i.name)),
    sameAs: [site.links.linkedin, site.links.github],
  },
};
