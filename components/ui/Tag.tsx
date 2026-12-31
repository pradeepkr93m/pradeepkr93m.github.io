export function Tags({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-md border border-line px-2 py-0.5 text-sm text-soft">
          {t}
        </li>
      ))}
    </ul>
  );
}
