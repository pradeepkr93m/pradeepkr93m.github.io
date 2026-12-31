import { site } from "@/content/site";
import { achievements, certifications } from "@/lib/content";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Motion";
import { Section } from "../ui/Section";

export function Education() {
  return (
    <Section id="education" title="Education and certifications">
      <Reveal className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          {site.education.map((e) => (
            <div key={e.degree}>
              <h3 className="text-2xl font-semibold">{e.degree}</h3>
              <p className="mt-2 text-lg text-soft">{e.school}, {e.location}</p>
              <p className="text-soft">{e.period}</p>
            </div>
          ))}
          <h3 className="mt-10 mb-2 font-semibold tracking-normal">Languages</h3>
          <ul>
            {site.languages.map((l) => (
              <li key={l.name}>{l.name} <span className="text-soft">({l.level.toLowerCase()})</span></li>
            ))}
          </ul>
        </div>
        {certifications.length > 0 && (
          <div id="certifications">
            <h3 className="mb-3 text-2xl font-semibold">Certifications</h3>
            <ul className="divide-y divide-line border-y border-line">
              {certifications.map((c) => (
                <li key={c.name} className="py-3.5">
                  {c.url ? <a href={c.url} rel="noreferrer" className="font-medium underline decoration-line underline-offset-4 hover:decoration-mint">{c.name}</a> : <span className="font-medium">{c.name}</span>}
                  {(c.issuer || c.year) && <p className="text-sm text-soft">{[c.issuer, c.year].filter(Boolean).join(", ")}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Reveal>
    </Section>
  );
}

const PLURAL: Record<string, string> = {
  Award: "Awards", Hackathon: "Hackathons", Speaking: "Speaking", Publication: "Publications",
  Patent: "Patents", Leadership: "Leadership", Volunteer: "Volunteer work",
};

export function Achievements() {
  if (!achievements.length) return null;
  const kinds = [...new Set(achievements.map((a) => a.kind))];
  return (
    <Section id="achievements" title="Recognition along the way">
      <div className="space-y-10">
        {kinds.map((kind) => (
          <Reveal key={kind} className="grid gap-4 lg:grid-cols-[11rem_1fr] lg:gap-10">
            <h3 className="text-xl font-semibold">{PLURAL[kind]}</h3>
            <ul className="divide-y divide-line border-y border-line">
              {achievements.filter((a) => a.kind === kind).map((a) => (
                <li key={a.title} className="grid gap-x-6 py-4 transition-[padding] duration-300 hover:pl-3 sm:grid-cols-[1fr_1fr_4rem]">
                  <span className="font-semibold">
                    {a.url ? <a href={a.url} rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-mint">{a.title}<Icon name="external" className="size-3.5" /></a> : a.title}
                  </span>
                  <span className="text-soft">{a.detail}</span>
                  <span className="text-soft tnum sm:text-right">{a.year}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
