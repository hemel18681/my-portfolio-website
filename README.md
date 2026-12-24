# Asif Uddin Ahmed Hemel, portfolio

Personal portfolio of **Asif Uddin Ahmed Hemel**, senior full-stack engineer in Dhaka.

**Live:** [hemel18681.netlify.app](https://hemel18681.netlify.app/) · **GitHub:** [hemel18681](https://github.com/hemel18681)

## Stack

- [Astro](https://astro.build) static site: every page is plain HTML with its CSS inlined
- One small TypeScript file for the motion, the Dhaka clock, the active nav link, copy email and back to top
- Hand-written CSS animations and inline SVG drawings, no animation libraries
- Self-hosted Bricolage Grotesque and Geist fonts (Latin only), WebP pictures in several sizes
- Hosted on Netlify, built from `main`

The home page weighs about 26 KB gzipped before pictures and fonts, and scores 100 in Lighthouse for
performance, accessibility, best practices and SEO on mobile and desktop.

## Pages

| Address | What it is |
| --- | --- |
| `/` | The portfolio: opening, story, case studies, own apps, how I can help, reviews, tools, contact |
| `/hire`, `/hire/<stack>` | One page per stack (full-stack, Node.js, NestJS, AWS, Next.js, React, Angular, .NET) |
| `/llms.txt`, `/llms-full.txt` | Plain-text profile for AI assistants |
| `/sitemap.xml`, `/robots.txt` | For search engines (the sitemap is written by Netlify's sitemap plugin) |
| `/resume.pdf` | Resume |

## Project layout

```
src/content/home.html   # home page markup (from the approved design)
src/styles/site.css     # design styles and animations
src/scripts/home.ts     # home page behaviour
src/pages/              # pages and text endpoints
src/lib/                # profile data used by the hire pages and llms.txt
public/img/             # app screenshots and portrait (WebP)
```

## Getting started

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run preview  # serves dist/
```

## Earlier version

The previous Next.js site is kept on the `legacy-nextjs-site` branch.

## License

Private personal portfolio. All rights reserved. Fonts are under the SIL Open Font License (see `src/assets/fonts`).
