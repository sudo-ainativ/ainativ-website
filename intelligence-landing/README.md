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

## UI components

New reusable UI components live in `components/ui/`, with `@/` resolving to
this app directory. This is the shadcn-compatible location configured in
`components.json`; it keeps component imports consistent with registry examples.
Existing pages remain JavaScript/JSX. New `.tsx` components use `tsconfig.json`.
Run `npx tsc --noEmit` to check them.

Tailwind CSS 4 is integrated through `@tailwindcss/vite` and `tailwind.css`.
Its global reset is intentionally omitted to preserve the existing plain-CSS
pages. The app's shared styles remain in `styles.css`, with page-specific CSS
beside each page. Brand tokens for new utilities live in `tailwind.css`.
Use `npx shadcn@latest add <component>` from this directory for additional
registry components; no shadcn initialization is needed for the current setup.
