import type { ReactNode } from "react";
import { Reveal } from "./Motion";

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="shell py-16 md:py-24">
      <Reveal className="mb-10 md:mb-14">
        <h2 id={`${id}-title`} className="wide max-w-3xl text-title font-semibold">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-2xl text-lg text-soft">{intro}</p>}
      </Reveal>
      {children}
    </section>
  );
}
