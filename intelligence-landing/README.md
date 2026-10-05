# AInatiV Homepage

React 19, Vite, and JavaScript (JSX). This is the active single-page website;
the parent workspace contains separate design experiments.

Run commands from this directory:

```sh
npm install
npm run dev
npm run build
npm run preview
```

Development and production preview use port 4523. The browser URL is
http://100.99.49.120:4523/. Stop the development server before starting preview.
Deploy the generated `dist/` directory to a static host.

- `App.jsx`: homepage components and React-controlled mobile navigation.
- `usePageEffects.js`: video playback, section reveals, and scroll effects.
- `framework.js`: canvas particle renderer, initialized and cleaned up by React.
- `styles.css`: shared design and responsive layouts.
- `assets/`: images and videos bundled by Vite.

Existing `?mockup=4` and `?bg=signal` preview options remain supported.
