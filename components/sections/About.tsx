import { site } from "@/content/site";
import { Reveal } from "../ui/Motion";
import { Section } from "../ui/Section";

export function About() {
  const { paragraphs, strengths, interests } = site.about;
  return (
    <Section id="about" title="I work on the part of checkout where money can go wrong">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal>
          <div className="space-y-5 text-lg">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <h3 className="mt-10 mb-3 text-lg font-semibold">What I like working on</h3>
          <ul className="space-y-1.5 text-soft">
            {interests.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="divide-y divide-line border-y border-line">
            {strengths.map((s) => (
              <li key={s.title} className="py-6">
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-soft">{s.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
