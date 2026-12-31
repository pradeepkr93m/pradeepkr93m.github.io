import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Architecture } from "@/components/ui/Architecture";
import { ButtonLink } from "@/components/ui/Button";
import { Rosette } from "@/components/ui/Rosette";
import { Tags } from "@/components/ui/Tag";
import { site } from "@/content/site";
import { projects, shortName } from "@/lib/content";
import { absolute } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = shortName(p.name);
  const images = [{ url: "/og.png", width: 1200, height: 630, alt: site.seo.title }];
  return {
    title,
    description: p.tagline,
    alternates: { canonical: `/projects/${slug}/` },
    openGraph: { type: "article", url: `/projects/${slug}/`, title, description: p.tagline, images },
    twitter: { card: "summary_large_image", title, description: p.tagline, images: ["/og.png"] },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const shots = [...(p.image ? [p.image] : []), ...(p.screenshots ?? [])];
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: p.name,
    description: p.tagline,
    codeRepository: p.github,
    programmingLanguage: "TypeScript",
    url: absolute(`/projects/${p.slug}/`),
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <main id="main" className="isolate overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <header className="shell relative pt-28 pb-12 md:pt-36">
        <Rosette seed={p.slug} lines={20} inner={0.15} weight={0.9} className="absolute top-16 -right-48 -z-10 w-[30rem] opacity-50 max-md:opacity-25" />
        <Link href="/#projects" className="inline-flex min-h-11 items-center text-soft underline decoration-line underline-offset-4 hover:text-ink">All projects</Link>
        <h1 className="wide mt-4 max-w-4xl text-title font-semibold">{p.name}</h1>
        <p className="mt-4 max-w-2xl text-xl text-soft">{p.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={p.github} icon="github" rel="noreferrer">View code</ButtonLink>
          {p.demo && <ButtonLink href={p.demo} look="secondary" icon="external" rel="noreferrer">Open live demo</ButtonLink>}
        </div>
      </header>

      <div className="shell grid gap-12 border-t border-line py-14 lg:grid-cols-[1fr_18rem] lg:gap-20">
        <div className="space-y-12">
          <section>
            <h2 className="mb-3 text-2xl font-semibold">The problem</h2>
            <p className="max-w-2xl text-lg">{p.problem}</p>
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-semibold">What I built</h2>
            <ul className="max-w-2xl list-disc space-y-3 pl-5 text-lg marker:text-mint">
              {p.solution.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-semibold">The result</h2>
            <p className="max-w-2xl text-lg">{p.impact}</p>
          </section>
        </div>
        <aside className="space-y-8 lg:pt-1">
          <div>
            <p className="wide text-4xl font-semibold tracking-tight">{p.metric.value}</p>
            <p className="mt-1 text-soft">{p.metric.label}</p>
          </div>
          <div>
            <h2 className="mb-2.5 font-semibold tracking-normal">Built with</h2>
            <Tags label="Technologies" items={p.tech} />
          </div>
          {p.note && (
            <div>
              <h2 className="mb-1.5 font-semibold tracking-normal">Limits</h2>
              <p className="text-soft">{p.note}</p>
            </div>
          )}
        </aside>
      </div>

      <section className="shell border-t border-line py-14">
        <h2 className="mb-8 text-2xl font-semibold">Architecture</h2>
        <Architecture steps={p.architecture} />
      </section>

      {shots.length > 0 && (
        <section className="shell border-t border-line py-14">
          <h2 className="mb-6 text-2xl font-semibold">{shots.length > 1 ? "Screenshots" : "Screenshot"}</h2>
          <div className="space-y-8">
            {shots.map((s) => (
              <figure key={s.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...s} alt={s.alt} loading="lazy" className="h-auto max-w-full rounded-2xl border border-line" />
                <figcaption className="mt-3 text-soft">{s.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav aria-label="Next project" className="border-t border-line">
        <Link href={`/projects/${next.slug}/`} className="group shell block py-14">
          <span className="text-soft">Next project</span>
          <span className="wide mt-1 block text-title font-semibold transition-colors group-hover:text-mint">{shortName(next.name)}</span>
        </Link>
      </nav>
    </main>
  );
}
