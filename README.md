# Pradeep Kumar: portfolio

Personal site built with Next.js, React, TypeScript, Tailwind CSS and Framer Motion. It builds to plain files, so it is free to host anywhere.

**Live:** https://pradeepkr93m.github.io

## Update your content

Edit one file: [`content/site.ts`](content/site.ts). Every section, case study page, meta tag, sitemap entry and the social preview image come from it.

- Search for `REPLACE` to find what still needs your information.
- Items with `placeholder: true` show in `npm run dev` and are left out of production builds, so sample text can't go live by accident.
- An empty list hides its section and its menu entry.
- Years and durations are worked out from dates. They grow on their own.

| To change | Do this |
| --- | --- |
| Photo | Add a square image to `public/images`, then set `headshot.src` |
| Company logo | Add it to `public/images`, then set `logo` on the role |
| Project screenshots | Add files to `public/images`, then set `image` (cover) or `screenshots` |
| Skill evidence | Use the same name in `skills` and in a role's or project's `tech` list |
| Contact form delivery | Set `contact.formEndpoint` to a form service URL. Without one, the form opens the visitor's email app |
| Resume | Edit `resume/Pradeep-Kumar-Resume.tex`, then run the command below |

```bash
lualatex -output-directory=public resume/Pradeep-Kumar-Resume.tex && rm -f public/*.aux public/*.log public/*.out
```

The web resume leaves out the phone number and notice period on purpose, because anyone can download it.

## Run it

Needs Node.js 22.18 or later.

```bash
npm install
```

```bash
npm run dev
```

To check the production build at http://localhost:4173:

```bash
npm run build && npm run preview
```

## Deploy

**GitHub Pages (current setup).** Push to `master`. The workflow in `.github/workflows/deploy.yml` checks types, builds and publishes. In the repository's Settings, Pages, the source must be "GitHub Actions".

**Vercel, Netlify or Cloudflare Pages.** Import the repository, use `npm run build` as the build command and `out` as the output folder. Then set `url` in `content/site.ts` to the new address.

**Custom domain.** Add a `CNAME` file containing the domain to `public/`, point the domain's DNS at the host, and update `url`.

## Structure

```
content/site.ts        All content
lib/                   Types, dates, SEO data, pattern drawing
app/                   Pages, metadata, sitemap, robots, 404, social image
  globals.css          Tailwind configuration: colors, type scale, themes
  projects/[slug]/     Case study page
components/ui/         Reusable pieces: Button, Section, Reveal, Rosette, Tags
components/sections/   One file per section
components/chrome/     Header, command palette, shortcuts, floating buttons
scripts/csp.mjs        Adds a strict Content-Security-Policy after each build
resume/                Source of the downloadable resume
```

Tailwind CSS 4 is configured in CSS, so there is no `tailwind.config` file: the `@theme` block in `app/globals.css` replaces it.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| Cmd or Ctrl + K, or / | Open menu and search |
| T | Switch theme |
| R | Download resume |
| P, C | Go to projects, contact |

Single-key shortcuts can be turned off from the menu.
