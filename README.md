# OPTIQ web app (PWA for iPhone)

A study and quiz app for Optometry students, installed from Safari onto the home screen.
React, Vite and TypeScript. It shares one Supabase project with the Android app (separate repo).

```
npm install
npm run dev
npm run build     # output in dist
```

Hosting and setup: see `docs/DEPLOY.md`.

- `public/manifest.webmanifest`, `public/sw.js` and the icons make it installable.
- `src/data/` holds the offline copies of courses and quizzes. Live content comes from Supabase.
- There is no update prompt here. The app updates when you redeploy.

