import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Rosette } from "@/components/ui/Rosette";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="shell relative isolate grid min-h-[80svh] content-center overflow-x-clip pt-24">
      <Rosette animated seed="404" lines={24} inner={0.2} className="absolute top-1/2 right-0 -z-10 w-[min(34rem,90vw)] -translate-y-1/2 opacity-60 max-md:opacity-25" />
      <h1 className="wide max-w-2xl text-display font-semibold">This page was declined</h1>
      <p className="mt-5 max-w-lg text-lg text-soft">Error 404: there is nothing at this address. The link may be old or mistyped, and retrying won't help.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/#projects" look="secondary">View projects</ButtonLink>
      </div>
    </main>
  );
}
