# Approved Learn implementation

The user confirmed the four detail arrangements and authorized integration into the actual website. The implementation report was provided before source changes. This records the resulting implementation on branch `learn`.

## Implemented scope

- Approved blog listing at `/learn/blog`: rounded featured carousel, desktop sticky sidebar, dates, search, combined filters, empty/reset state and load more.
- Approved staggered case listing at `/learn/case-studies`: shared light brand treatment, linked photographs, controlled film playback and case motion.
- Four detail templates for each content type: `text-editorial`, `text-chapters`, `images-inline` and `images-split`.
- Existing article and case-study slugs remain valid. The `/learn` overview is retained.
- Real site Header is reused. `Footer.jsx` is shared by inner pages; the homepage retains its landing footer. Links resolve from nested URLs.
- Shared navigation overlay, carousel transitions, case reveals/hover effects, chapter anchors, reduced-motion behavior and browser-back restoration.
- No prototype toolbar, layout chooser or runtime dependency on prototype files appears in the actual pages. Assets are imported into the Vite build.

## Layout selection and content

`learn-content.json` owns authored content, sample dates, media and the default `layout` field. An optional validated `?layout=` URL selects another supported arrangement for review without adding a public chooser.

| Content | Default layout |
| --- | --- |
| Start with the decision | Images inline |
| A good assessment shows its working | Images split |
| Put governance where the work happens | Text with chapter rail |
| Document review | Images split |
| Finance exceptions | Text editorial |
| Knowledge retrieval | Text with chapter rail |

The listing contains three source notes plus nine marked excerpts, and nine presentation examples derived from three illustrative workflows. These are not additional completed client engagements. Excerpts and case presentation aliases exercise the remaining default templates. Sample dates and illustrative media retain their disclosures; image provenance is in `assets/learn/SOURCES.md`. No CMS or newsletter delivery service is introduced.

## Ownership

- `Learn.jsx`: React lifecycle and route entry; the current `/learn` overview is retained in `LearnOverview.jsx`.
- `learnRenderer.js`: scoped approved markup and interactions. Text is escaped, assets resolve before attachment, and event listeners, observers, timers and animation frames clean up on unmount.
- `learn.css`: approved layouts scoped to `.learn-page`, with unique animation names and sticky offsets matching the native header. The website's global header and footer CSS remain authoritative.
- `Footer.jsx`: standard inner-page footer. `App.jsx` retains the landing footer.

## Verification

`npm run build` passed without CSS warnings. The actual application was checked on the development server and the production-build preview using:

```sh
NODE_PATH=/tmp/ainativ-reference-tools/node_modules node verification/learn/check.cjs
LEARN_VERIFY_URL=http://100.99.49.120:4106 NODE_PATH=/tmp/ainativ-reference-tools/node_modules node verification/learn/check.cjs
```

Both listings and all eight detail arrangements passed desktop 1440px/mobile 390px checks: content preservation, loaded images, no horizontal overflow or JavaScript errors, shared header/footer, absence of review controls, filters/search/reset/load-more, carousel, mobile menu, sticky chapters, transitions, existing routes, invalid-route/layout recovery, copy-link fallback, browser back and reduced motion. Captures and the production receipt are in `verification/learn/`.

Development preview: http://100.99.49.120:4206/learn/blog

Production-build preview: http://100.99.49.120:4208/learn/blog

Independent visual review matched the approved layouts and shared shell. Its sole correction moved the case-study illustrative label below the introduction; all eight desktop/mobile case arrangements were rebuilt, recaptured and scored resolved. The final build passed. The follow-up receipt is `verification/learn/case-revision.json`.
