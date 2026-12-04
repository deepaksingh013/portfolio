# Deepak Singh — Developer Portfolio

Portfolio of Deepak Singh, a full-stack developer building SaaS platforms, business web apps and Shopify stores.
Built with Next.js (App Router), React and Framer Motion, exported as a fully static site.

## Run it

```bash
npm install      # first time only
npm run dev      # http://localhost:3100
```

## Build

```bash
npm run build    # static site in /out
npm run preview  # preview the built site locally
```

Deployed on Vercel. Every push to `main` triggers a new production deploy.

## Updating content

Everything lives in one file: [`src/data/portfolio.js`](src/data/portfolio.js).

| What | Where in `portfolio.js` |
| --- | --- |
| Name, role, bio, email, phone, WhatsApp, socials | `profile` |
| Résumé download button | `profile.resumeUrl`: put `resume.pdf` in `/public` and set `"/resume.pdf"` |
| Client projects and case studies | `projects` (screenshots live in `/public/projects/`) |
| Services, skills, team, guarantees, FAQs | their own arrays |
| Education, certifications, testimonials, languages | their own arrays. Sections stay hidden while a list is empty |

Stats (project counts, Shopify stores, technologies) are calculated from `projects`, so they stay accurate as projects are added.

## Pages

`/` Home · `/about` · `/skills` · `/projects` · `/projects/[slug]` (one case study per project) · `/experience` (project timeline) · `/contact` · custom 404

## Structure

```
src/
  app/                routes (page.jsx per page), layout, global CSS
  components/         Avatar, ProjectMockup, motion helpers, shared sections
  components/layout/  navbar, footer, contact dock, cursor, loader
  components/pages/   sections for each page
  data/portfolio.js   all site content
  lib/                contact links (WhatsApp, email, phone) and effects
```
