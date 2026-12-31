import { stats } from "@/lib/content";
import { Figure } from "../ui/Live";
import { Reveal } from "../ui/Motion";

export function Stats() {
  return (
    <section aria-label="Key figures" className="border-y border-line bg-raised/50">
      <Reveal className="shell">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-10 py-12 md:grid-cols-3 md:py-16">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 max-w-[24ch] text-soft">{s.label}</dt>
              <dd className="wide text-[clamp(2.25rem,1.4rem+3vw,4rem)] leading-none font-semibold tracking-tight">
                <Figure value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
