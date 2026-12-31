import type { ReactNode } from "react";
import { site } from "@/content/site";
import { ButtonLink } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { Years } from "../ui/Live";
import { Rosette } from "../ui/Rosette";

/** Swaps {years} and {paymentYears} for live figures. */
function fill(text: string): ReactNode[] {
  return text.split(/(\{\w+\})/).map((part, i) => {
    if (part === "{years}") return <Years key={i} since={site.careerStart} />;
    if (part === "{paymentYears}") return <Years key={i} since={site.paymentsStart} decimals={0} />;
    return part;
  });
}

function Medallion() {
  const { src, alt } = site.headshot;
  return (
    <div className="relative mx-auto grid aspect-square w-[min(11rem,46vw)] md:w-64 place-items-center lg:w-full">
      <Rosette animated seed="medallion" lines={26} inner={0.4} outer={1} weight={0.9} className="absolute inset-[-9%] w-[118%] lg:inset-[-14%] lg:w-[128%]" />
      <div className="relative grid aspect-[4/5] w-[46%] place-items-center overflow-hidden rounded-[50%] border-2 border-ink/80 bg-raised">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} width={640} height={800} fetchPriority="high" className="size-full object-cover" />
        ) : (
          <span className="wide text-[2rem] md:text-5xl lg:text-7xl font-semibold tracking-tight" role="img" aria-label={site.name}>
            {site.initials}
          </span>
        )}
      </div>
    </div>
  );
}

export function Hero() {
  const { links } = site;
  return (
    <header id="top" className="overflow-x-clip">
      <div className="shell grid items-center gap-9 pt-24 pb-14 md:pt-36 lg:min-h-[min(100svh,56rem)] lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:pt-28">
        <div className="relative z-10">
          <h1 className="wide text-display font-semibold">{site.headline}</h1>
          <p className="mt-6 max-w-xl text-lg text-soft md:text-xl">{site.valueProposition}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={links.resume} download icon="download">Download resume</ButtonLink>
            <ButtonLink href="#projects" look="secondary">View projects</ButtonLink>
            <ul className="flex items-center sm:ml-2">
              {(
                [
                  ["LinkedIn", links.linkedin, "linkedin"],
                  ["GitHub", links.github, "github"],
                  ["Email", `mailto:${links.email}`, "mail"],
                ] as const
              ).map(([label, href, icon]) => (
                <li key={label}>
                  <a href={href} aria-label={label} title={label} rel="me noreferrer" className="grid size-12 place-items-center rounded-full text-soft transition-colors hover:text-mint">
                    <Icon name={icon} className="size-[1.4rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-10 grid max-w-2xl gap-x-10 gap-y-4 border-t border-line pt-6 sm:grid-cols-2">
            {site.glance.map((g) => (
              <div key={g.label}>
                <dt className="text-sm text-soft">{g.label}</dt>
                <dd className="font-medium">{fill(g.value)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="max-lg:order-first">
          <Medallion />
        </div>
      </div>
    </header>
  );
}
