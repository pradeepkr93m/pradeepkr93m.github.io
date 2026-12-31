/** A left-to-right flow on wide screens, top-to-bottom on phones. */
export function Architecture({ steps }: { steps: { name: string; detail: string }[] }) {
  return (
    <ol className="grid gap-x-4 gap-y-0 sm:grid-cols-2 sm:gap-y-8 lg:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.name} className="relative border-l-2 border-line pb-6 pl-6 last:pb-0 sm:border-t-2 sm:border-l-0 sm:pt-6 sm:pb-0 sm:pl-0">
          <span className="absolute top-1.5 -left-[7px] size-3 rounded-full bg-mint sm:-top-[7px] sm:left-0" aria-hidden />
          <p className="font-semibold">
            <span className="mr-2 text-soft tnum">{i + 1}</span>
            {s.name}
          </p>
          <p className="text-soft">{s.detail}</p>
        </li>
      ))}
    </ol>
  );
}
