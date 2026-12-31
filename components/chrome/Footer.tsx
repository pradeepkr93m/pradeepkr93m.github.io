import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-2 pt-8 pb-24 text-sm text-soft">
        <p>{site.name}, {site.location.label}</p>
        <p>Built with Next.js, TypeScript, Tailwind CSS and Framer Motion</p>
      </div>
    </footer>
  );
}
