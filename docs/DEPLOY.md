# Put the OPTIQ web app (iPhone) online

This project is the web version of OPTIQ, made to be added to an iPhone's home screen.
It uses the same Supabase project as the Android app, so accounts, quizzes, courses and
notes are shared. Do not run the database migrations again. They already live in the Android project.

## 1. Host it on Vercel
1. Push this folder to its own GitHub repo.
2. In Vercel: **Add New > Project**, pick the repo. Framework: **Vite**. Build command `npm run build`, output folder `dist`.
3. Before deploying, open **Environment Variables** and add both:
   - `VITE_SUPABASE_URL` = your Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY` = your anon / publishable key (never the secret key)
4. Deploy. Without these two values the app runs in local preview mode and nothing is saved online.

## 2. Allow sign-in to come back to the web app
In Supabase, **Authentication > URL Configuration**:
- Add your Vercel address (for example `https://optiq-web.vercel.app/`) under **Redirect URLs**.
- Keep the existing Android entry (`com.optiq.app://login-callback`) there too.

Google sign-in needs nothing else. Its redirect still goes through Supabase.

## 3. Install on an iPhone
Open the address in **Safari** (not Chrome), tap **Share**, then **Add to Home Screen**.

## Releasing a change
Push to GitHub and Vercel redeploys. Phones pick up the new version the next time the app is opened
with a connection. To make every phone drop its saved files at once, change `CACHE` in `public/sw.js`.
