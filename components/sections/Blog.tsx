import { posts } from "@/lib/content";
import { Reveal } from "../ui/Motion";
import { Rosette } from "../ui/Rosette";
import { Section } from "../ui/Section";

export function Blog() {
  if (!posts.length) return null;
  return (
    <Section id="blog" title="Notes on building payments">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-raised transition-colors hover:border-mint/60">
              <div className="relative h-32 overflow-hidden border-b border-line">
                <Rosette seed={p.title} lines={16} inner={0.1} weight={0.8} className="absolute -top-24 right-0 w-80 transition-transform duration-1000 ease-out-soft group-hover:rotate-[24deg]" />
              </div>
              <div className="p-6">
                <time dateTime={p.date} className="text-sm text-soft">
                  {new Date(`${p.date}T12:00:00Z`).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
                </time>
                <h3 className="mt-1 text-xl font-semibold">
                  <a href={p.url} rel="noreferrer" className="after:absolute after:inset-0 after:rounded-3xl">{p.title}</a>
                </h3>
                <p className="mt-2 text-soft">{p.summary}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
