# AInatiV website

React 19, Vite and JavaScript. Run commands from this directory:

```sh
npm install
npm run dev
npm run build
npm run preview
```

Development: http://100.99.49.120:4105/

Production-build preview: http://100.99.49.120:4106/

Both bind to `0.0.0.0`; deploy the generated `dist/` directory to a static host.

- `App.jsx`: homepage and shared native navigation.
- `Footer.jsx`: original footer shared by the homepage and Learn routes.
- `Learn.jsx` / `learnRenderer.js`: approved blog and case-study listings/detail layouts.
- `learn-content.json`: content, sample dates, media and default layout settings.
- `learn-docs/DESIGN.md` and `LEARN_IMPLEMENTATION.md`: approved design and implementation record.
- `verification/learn/`: browser checks and JSON receipts; generated captures stay local.
- `usePageEffects.js`, `framework.js`: existing video, scroll and canvas effects.
- `styles.css`: global design; `learn.css` scopes Learn layouts.
- `assets/`: media bundled by Vite, including disclosed illustrative imagery.

The approved Learn experience is available at `/learn/blog` and `/learn/case-studies`. Review mockups have been removed.
