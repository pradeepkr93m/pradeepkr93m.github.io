import Link from "next/link";
import { site } from "@/content/site";
import { projects, shortName } from "@/lib/content";
import type { Project } from "@/lib/types";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Motion";
import { Rosette } from "../ui/Rosette";
import { Section } from "../ui/Section";
import { Tags } from "../ui/Tag";
import { TiltCard } from "../ui/TiltCard";

export function Cover({ p, eager = false }: { p: Project; eager?: boolean }) {
  if (p.image)
    return (
      <div className="aspect-[4/3] overflow-hidden bg-[#111217]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          {...p.image}
          alt={p.image.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="size-full object-cover object-top transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
        />
      </div>
    );
  return (
    <div className="relative aspect-[16/10] overflow-hidden border-b border-line p-6">
      <Rosette seed={p.slug} lines={16} inner={0.12} weight={0.8} className="absolute -right-[24%] -bottom-[48%] w-[84%] mask-l-from-55% mask-l-to-90% transition-transform duration-1000 ease-out-soft group-hover:rotate-[24deg]" />
      <p className="wide relative text-4xl leading-none font-semibold tracking-tight">{p.metric.value}</p>
      <p className="relative mt-2 max-w-[17ch] text-soft">{p.metric.label}</p>
    </div>
  );
}

function Card({ p }: { p: Project }) {
  return (
    <TiltCard className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-raised transition-colors duration-300 hover:border-mint/60">
      <Cover p={p} />
      <div className="flex flex-1 flex-col p-6">
        <h3 className={p.featured ? "text-2xl font-semibold" : "text-xl font-semibold"}>
          <Link href={`/projects/${p.slug}/`} prefetch={false} className="after:absolute after:inset-0 after:rounded-3xl">
            {p.featured ? p.name : shortName(p.name)}
          </Link>
        </h3>
        <p className="mt-2 text-soft">{p.tagline}</p>
        {p.featured && (
          <dl className="mt-5 space-y-3">
            <div>
              <dt className="font-semibold">Problem</dt>
              <dd className="text-soft">{p.problem}</dd>
            </div>
            <div>
              <dt className="font-semibold">Result</dt>
              <dd className="text-soft">{p.impact}</dd>
            </div>
          </dl>
        )}
        <div className="mt-5 mb-4"><Tags label={`Built with, ${shortName(p.name)}`} items={p.tech.slice(0, 5)} /></div>
        <div className="mt-auto flex flex-wrap items-center gap-x-5">
          <span className="font-semibold text-mint" aria-hidden>Read case study</span>
          <a href={p.github} className="relative z-10 inline-flex min-h-11 items-center gap-2 text-soft hover:text-ink" rel="noreferrer">
            <Icon name="github" className="size-4" /> Code<span className="sr-only"> for {shortName(p.name)} on GitHub</span>
          </a>
          {p.demo && (
            <a href={p.demo} className="relative z-10 inline-flex min-h-11 items-center gap-2 text-soft hover:text-ink" rel="noreferrer">
              <Icon name="external" className="size-4" /> Live demo<span className="sr-only"> of {shortName(p.name)}</span>
            </a>
          )}
        </div>
      </div>
    </TiltCard>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <Section id="projects" title="Projects that test the hard parts" intro={site.projectsIntro}>
      <div className="grid gap-6 lg:grid-cols-2">
        {featured.map((p, i) => <Reveal key={p.slug} delay={i * 0.08}><Card p={p} /></Reveal>)}
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 0.06}><Card p={p} /></Reveal>)}
      </div>
    </Section>
  );
}
