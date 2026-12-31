import { site } from "@/content/site";
import { formatMonth } from "@/lib/dates";
import { Duration } from "../ui/Live";
import { Reveal } from "../ui/Motion";
import { Rosette } from "../ui/Rosette";
import { Section } from "../ui/Section";
import { Tags } from "../ui/Tag";
import { MoreAchievements } from "./MoreAchievements";

const VISIBLE = 3;

export function Experience() {
  // Skills like "Hiring" are listed on a role for the skills section; only show technologies on the card.
  const notTech = new Set(site.skills.filter((g) => ["Soft skills", "Payments"].includes(g.category)).flatMap((g) => g.items.map((s) => (typeof s === "string" ? s : s.name))));
  const gateways = new Set(["Adyen", "Checkout.com", "Stripe", "Spreedly"]);

  return (
    <Section id="experience" title="From system engineer to payment lead">
      <ol className="relative space-y-6 md:space-y-8">
        {site.experience.map((r) => (
          <li key={r.title + r.start}>
            <Reveal className="grid gap-4 lg:grid-cols-[11rem_1fr] lg:gap-10">
              <div className="flex items-baseline gap-3 text-soft lg:flex-col lg:gap-0 lg:pt-7">
                <p className="font-medium text-ink">
                  {formatMonth(r.start)} to {r.end ? formatMonth(r.end) : "now"}
                </p>
                <p className="text-sm"><Duration start={r.start} end={r.end} /></p>
              </div>

              <article className="group rounded-3xl border border-line bg-raised p-6 transition-colors duration-300 hover:border-mint/60 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="relative grid size-14 shrink-0 place-items-center" aria-hidden>
                    {r.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={r.logo} alt="" width={56} height={56} loading="lazy" className="size-full rounded-xl object-contain" />
                    ) : (
                      <>
                        <Rosette seed={r.company} lines={7} inner={0.5} weight={0.8} className="absolute inset-0 w-full transition-transform duration-700 ease-out-soft group-hover:rotate-45" />
                        <span className="text-sm font-bold">{r.company[0]}</span>
                      </>
                    )}
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold">{r.title}</h3>
                    <p className="text-soft">{r.company}, {r.location}</p>
                  </div>
                </div>

                <p className="mt-5 max-w-2xl text-lg font-medium">{r.impact}</p>
                <p className="mt-1 max-w-2xl text-soft">{r.summary}</p>

                {r.metrics && (
                  <dl className="mt-6 grid grid-cols-2 gap-5 border-y border-line py-5 md:grid-cols-4">
                    {r.metrics.map((x) => (
                      <div key={x.label} className="flex flex-col-reverse justify-end">
                        <dt className="text-sm text-soft">{x.label}</dt>
                        <dd className="wide text-2xl font-semibold">{x.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <ul className="mt-6 max-w-3xl list-disc space-y-2.5 pl-5 marker:text-mint">
                  {r.achievements.slice(0, VISIBLE).map((a) => <li key={a}>{a}</li>)}
                </ul>
                {r.achievements.length > VISIBLE && <MoreAchievements items={r.achievements.slice(VISIBLE)} role={r.title} />}

                <div className="mt-6">
                  <Tags label={`Technologies used as ${r.title}`} items={r.tech.filter((t) => !notTech.has(t) || gateways.has(t))} />
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
