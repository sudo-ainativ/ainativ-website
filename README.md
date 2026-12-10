# AInatiV website

The marketing website for AInatiV, which helps enterprises decide where AI is worth investing in and turn the chosen opportunities into governed implementation. It is written for enterprise decision makers who are assessing AI opportunities, delivery and governance. It is a single-page React app built with Vite and served as a static site.

The app lives in [`intelligence-landing/`](intelligence-landing/). [`PRODUCT.md`](PRODUCT.md) records the product purpose, brand commitments and content constraints.

## Pages

| Route | Content |
|---|---|
| `/` | Homepage: the path from AI opportunity assessment to governed implementation |
| `/ascent` | Ascent, the opportunity assessment: how it works, FUND / PROVE / Non-fund decisions, VERTEX readiness and cost |
| `/implementation` | How a funded workflow is taken from current state to governed delivery |
| `/governance` | Governance and trust: approach, compliance and standards, information handling |
| `/learn`, `/learn/blog`, `/learn/case-studies` | Learn overview, blog and case-study listings with search, filters and detail pages |
| `/contact` | Contact page; `?intent=governance` and `?intent=procurement` change the copy |

`/about` redirects to `/`.

## Features

- Client-side routing on `window.location.pathname`; `vercel.json` rewrites every path to `index.html`
- Animated sections built with GSAP, `@lucasmarkes/hairline` and custom canvas/SVG effects (isometric and layered diagrams, dot spotlight, video dissolve)
- Learn section driven by `learn-content.json`, with four detail layouts per item (`text-editorial`, `text-chapters`, `images-inline`, `images-split`); `?layout=` previews another layout
- Shared header with a navigation overlay, and a shared footer for inner pages
- Reduced-motion support
- The contact form does not send anything: it only lets the visitor review and copy their email address

## Tech stack

- React 19, JavaScript (JSX)
- Vite 7 with `@vitejs/plugin-react`
- GSAP and `@lucasmarkes/hairline` for animation
- Plain CSS, one file per page
- Google Fonts (DM Sans, Instrument Serif, IBM Plex Mono)
- Vercel for hosting

## Project structure

```
PRODUCT.md                     Product purpose, audience, brand and content constraints
intelligence-landing/          The website (run all commands from here)
  index.html, main.jsx         HTML shell and React entry point
  App.jsx                      Routing, shared header and navigation, homepage
  Ascent.jsx, Implementation.jsx, Governance.jsx, Contact.jsx   Inner pages
  Learn.jsx, LearnOverview.jsx, learnRenderer.js   Learn section (listings and detail layouts)
  learn-content.json           Learn articles, case studies, media and default layouts
  Footer.jsx                   Footer for inner pages
  *.js (ascentIso, fourALayers, hairlineKernel, videoDissolve, ...)   Animation and effect modules
  *.css                        Global and per-page styles
  assets/                      Images, logos and videos bundled by Vite (image sources in assets/learn/SOURCES.md)
  fonts/                       Font file (not currently referenced by the site)
  public/                      Files served as-is
  learn-docs/, LEARN_IMPLEMENTATION.md   Learn design and implementation notes
  verification/learn/          Playwright browser checks and JSON results for the Learn pages
  vercel.json, vite.config.js  Hosting and build config
```

## Getting started

Prerequisites: Node.js 20.19+ or 22.12+ (required by Vite 7) and npm.

```bash
cd intelligence-landing
npm install
npm run dev       # dev server on port 4206
npm run build     # production build into dist/
npm run preview   # serve the production build on port 4208
```

Both servers bind to `0.0.0.0` with a fixed port (`strictPort`), so they fail instead of picking another port if one is taken.

## Environment variables

The site uses no environment variables at build or run time. The optional Learn checks in `verification/learn/` read `LEARN_VERIFY_URL` (the base URL of the site to test) and need Playwright installed separately.

## Deployment

Deployed on Vercel as a static Vite site. `intelligence-landing/vercel.json` sets the build command (`npm run build`), the output directory (`dist`) and the rewrite of all routes to `index.html`, so the Vercel project's root directory must be `intelligence-landing`.

## Contributing

See the [contributing guide](https://github.com/sudo-ainativ/.github/blob/main/CONTRIBUTING.md).
