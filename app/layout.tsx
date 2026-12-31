import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Extras } from "@/components/chrome/Extras";
import { Footer } from "@/components/chrome/Footer";
import { Header } from "@/components/chrome/Header";
import { ScrollTools } from "@/components/chrome/ScrollTools";
import { MotionProvider } from "@/components/ui/Motion";
import { site } from "@/content/site";
import { projects, sections, shortName } from "@/lib/content";
import "./globals.css";

// Downloaded at build time and served from this site, so no request goes to Google.
const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seo.title, template: `%s | ${site.name}` },
  description: site.seo.description,
  keywords: site.seo.keywords,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile", url: "/", siteName: site.name, title: site.seo.title, description: site.seo.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.seo.title }],
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description, images: ["/og.png"] },
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" }, apple: "/apple-icon.png" },
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = { themeColor: "#0a2029" };

// Runs before first paint: restores the saved theme, and shows the intro once per tab.
const boot = `(function(d){try{if(localStorage.getItem("theme")==="light")d.dataset.theme="light";if(!sessionStorage.getItem("intro")){d.dataset.intro="";sessionStorage.setItem("intro","1")}}catch(e){}})(document.documentElement)`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" className={mona.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}.loader{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#main" className="sr-only z-[70] rounded-full bg-ink px-5 py-3 font-semibold text-[var(--base)] focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <div className="loader" aria-hidden>
          <svg viewBox="0 0 64 64" width="72" height="72" fill="none" stroke="var(--mint)" strokeWidth="2">
            <circle cx="32" cy="32" r="29" pathLength="1" />
            <circle cx="32" cy="32" r="23" pathLength="1" stroke="var(--lilac)" />
          </svg>
        </div>
        <MotionProvider>
          <ScrollTools resume={site.links.resume} />
          <Header initials={site.initials} name={site.name} resume={site.links.resume} sections={sections} />
          {children}
          <Footer />
          <Extras links={site.links} sections={sections} projects={projects.map((p) => ({ slug: p.slug, name: shortName(p.name), tagline: p.tagline }))} />
        </MotionProvider>
      </body>
    </html>
  );
}
