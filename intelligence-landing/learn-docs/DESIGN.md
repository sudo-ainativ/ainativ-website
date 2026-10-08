---
name: AInatiV Learn — approved implementation
description: Scoped record of approved Learn libraries and four detail templates integrated into the website.
colors:
  blue: "#1257ff"
  green: "#075b4c"
  navy: "#07111f"
  ink: "#182233"
  white: "#f2f6fa"
  line: "#dce3eb"
  muted: "#536174"
  dark-muted: "#a7b7ce"
typography:
  display:
    fontFamily: '"Instrument Serif", Georgia, serif'
    fontWeight: 400
  body:
    fontFamily: '"DM Sans", Arial, sans-serif'
    fontSize: "16px"
    lineHeight: 1.6
rounded:
  button: "8px"
  panel: "12px"
  card: "16px"
  cover: "32px"
components:
  control:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "8px 14px"
---

# Design System: AInatiV Learn

## Overview

The user approved the four article/case templates and explicitly authorized website integration after receiving the implementation report. This records the resulting actual Learn implementation, not a pending mockup. Independent final review disposition: **ship**; the case disclosure correction was resolved across all eight case captures.

Authority is limited to Learn. The global native Header, original shared Footer and broader site identity remain governed by `../App.jsx`, `../Footer.jsx`, `../styles.css` and `../index.html`. This document does not establish a new global brandbook or claim deployment.

Sources: `../Learn.jsx`, `../learnRenderer.js`, `../learn.css`, `../learn-content.json`, `../LearnOverview.jsx`, `../learn-overview.css` and `../LEARN_IMPLEMENTATION.md`. The user-pinned Claude articles and Accenture Song story structures informed the approved library/detail compositions; AInatiV fonts, colours, content and shared site shell supply the identity.

## Colors

Blue marks active library navigation, controls, focus, illustrations and film playback. Green supplies a featured-carousel spine and the retained overview's emphasis/decision diagrams. Ink and cool white supply the new library/detail canvas; navy belongs to the shared original footer. Line and muted provide borders and supporting copy. The dark-muted token remains from earlier source styles; it does not prescribe a dark case-page theme.

The retained `/learn` overview has its own observed paper (`#f5f6f3`), muted (`#536172`) and line (`#ced5d6`) values in `learn-overview.css`. Preserve that existing surface instead of silently normalizing it to the new library canvas.

## Typography

Instrument Serif carries library titles, article headings and case display/card headings. DM Sans carries narrative, metadata, controls and case decks. IBM Plex Mono carries the shared footer labels and retained overview labels. The actual page inherits the website's existing font loading.

| Role | Desktop size / line height | Mobile size / line height |
| --- | --- | --- |
| Library title | 72 / 79.2px | 44 / 48.4px |
| Featured article title | 32 / 35.2px | 23.5625 / 25.9188px |
| Standard article card | 19 / 22.8px | 16.1875 / 19.425px |
| Article detail title | 52 / 62.4px | 36 / 43.2px |
| Article narrative | 20 / 32px | 18 / 30px |
| Case card title | 24 / 28.8px | 23 / 28.75px |
| Base case detail title | 60 / 69px | 32 / 40px |
| Case section title | 48 / 57.6px | 28 / 36.4px |
| Case narrative | 20 / 32px | 16 / 25.6px |

Split case titles override the base: 52px/1.15, 44px at 1100px, 36px/1.2 at 800px. Chapter-layout case section titles use 36px/1.3, then 29px on mobile. The article deck is italic DM Sans. The retained overview uses fluid serif display type (52–88px for its main title), with monospace labels.

## Layout

`/learn` retains the React overview: introductory copy/library index, tabs, authored notes with decision diagram, filtered workflow cards, topic links and contact CTA. It retains its own responsive stylesheet and original content rather than becoming another new listing.

`/learn/blog` uses the approved sidebar/library selector and newsletter proposal, title/deck, complete clipped featured carousel, search/combined filters, result count, three-column editorial grid with a first wide card and load more. Desktop has a 240px sidebar, 127px gap and 64px gutters inside 1440px. At 1150px the sidebar/gap shrink; at 800px the selector precedes the title, articles stack, and newsletter follows the library. Blog mobile gutters are 34px.

`/learn/case-studies` uses a serif heading, split introduction/user-controlled film and three independent image-led columns with staggered image ratios. Mobile moves film before introduction and stacks images with a 1.6 ratio. Case listing gutters are 34px on mobile. Above 1700px both listing containers expand to 1600px.

Existing canonical article/workflow slugs remain valid under the library routes. `learn-content.json` owns default `layout`; a validated optional `?layout=` selects one of four approved arrangements. Invalid layout values fall back to the entry default; missing entries show recovery navigation. No public review toolbar or layout chooser is included.

| Template | Actual composition |
| --- | --- |
| `text-editorial` | Centered narrative; article metadata in a side rail, case context below introduction and 720px case reading column. No main-content images or case-related thumbnails. |
| `text-chapters` | Wide introduction and compact metadata, then 220px chapter rail, 72px gap and reading region. At 1100px rail/gap become 190px/40px; at 800px rail becomes static above content. |
| `images-inline` | Narrow editorial reading measure, captioned media between sections; article illustration cover and case lead/interlude photography. |
| `images-split` | Text/lead-photo introduction, then media/text section in the inverse desktop order. Other sections remain within 680px. At 800px text and media stack. |

Default notes: decision → images inline; assessment → images split; governance → text chapters. Default workflows: document review → images split; finance exceptions → text editorial; knowledge retrieval → text chapters. Excerpts and presentation aliases exercise additional defaults.

Native header offset is 68px on desktop and 60px at widths up to 1100px. Learn navigation sticks immediately below it. Desktop sidebar/chapter rails and chapter scroll margins use offset + 78px (146px desktop, 138px at the smaller header size). At 800px rails and sidebar are static. These offsets replace the prototype's 162px assumptions.

## Elevation & Depth

The Learn content is mostly flat, using borders, tonal fills and photograph placement. The film control has a shadow (`0 8px 24px #07111f55`). Prototype inspection-toolbar shadows and controls are absent from the actual application. Shared shell styling remains authoritative outside the Learn host.

## Shapes

Editorial cards and case media use rounded corners (16px). Panels/inline article imagery use 12px, search fields 14px and standard controls 8px. The small article cover uses a 176px square with 32px corners. Stock photography remains rectangular/cropped within its rounded frame; the film control is circular.

## Components

- **Shared shell:** React reuses the native Header and shared `Footer.jsx`. Footer home anchors start with `/`; its original four-column grid becomes two at 960px, with mobile base/brand changes at 560px. Learn navigation remains available alongside separate case chapters.
- **Carousel:** three authored featured notes; previous/next/dot and narrow spine selection, inert inactive panels, live announcement and no autoplay. Complete card/illustration clips at 16px. Expansion/corners take 600ms with `cubic-bezier(.645,.045,.355,1)`; basis takes 250ms; active panel enters over 300ms after 150ms and inactive panel exits over 200ms after 350ms. Active spine hides over 150ms; inactive spine shows over 200ms after 350ms.
- **Library controls:** local search over title/summary/category combines with topic and article/excerpt filtering. Result count, empty/reset state and load more remain functional; initial limit 11, then increments of six. Newsletter content is proposed and links to a conversation; no delivery service is connected.
- **Media and case links:** captioned stock photos and authored decision-path diagram are imported into the build. Case image reveal takes 800ms with a rounded clip; section heading entrance takes 650ms. Native observer triggers once at visibility threshold 0.12. Hover/focus scales images to 1.035 over 600ms and moves arrows 4px over 300ms.
- **Page motion:** Learn navigation uses a 400ms exit overlay and 300ms entry fade, with browser-back restoration. The native Header retains its existing behavior; the prototype header entrance is not transplanted. Article title/deck entrance takes 1s; case title entrance takes 800ms.
- **Copy/film:** clipboard copy offers a selectable URL fallback; film is muted/looping only after explicit play and exposes play/pause state. No autoplay starts on load.
- **Content evidence:** semantic dates remain visibly identified as examples in detail metadata. Case illustrative status now sits in the disclosure **below the deck**, alongside industry/reading time and the absence of client results. Operating-principle quotes are not testimonials; evaluation questions are not measured outcomes. Text templates suppress main-content imagery even in related case links.
- **Lifecycle/access:** React owns the host/shell; the scoped renderer escapes static data and maps Vite asset URLs before attachment. On unmount it aborts listeners, disconnects observers, cancels timers/animation frames, pauses video and clears its host. Focus outlines, named controls, state announcements, anchor navigation and reduced-motion behavior remain. Reduced motion disables reveals/transitions/hover transforms and bypasses navigation delay; it does not stop explicitly requested film playback.

## Do's and Don'ts

- **Do** preserve approved template structure, native shell ownership and scoped Learn styles.
- **Do** preserve the three authored notes and nine marked excerpts; nine case tiles represent three illustrative workflows, not nine client engagements.
- **Do** retain sample-date, stock-media and evaluation disclosures; provenance is in `../assets/learn/SOURCES.md`.
- **Don't** introduce public review controls, prototype runtime imports, CMS claims, newsletter delivery claims or invented client results.
- **Don't** treat private built-preview verification as deployment. The current private preview is `http://100.99.49.120:4106/learn/blog`.
- **Don't** expand this scoped record into global website authority.

Evidence: `../verification/learn/verification.json` records 20 desktop/mobile renders against the built preview at 1440px/390px. `case-revision.json` records eight case recaptures with disclosure below the deck and no overflow. `LEARN_IMPLEMENTATION.md` records passing build/browser commands; independent final review marked the disclosure issue resolved and disposition ship. This documentation pass inspected source and receipts; it did not rerun browser checks or deploy the website.
