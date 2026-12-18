# Aditya Balaso Patil — Portfolio

Personal portfolio website of Aditya Balaso Patil, MERN stack developer
from Mulshi, Pune, Maharashtra. Built with React, Vite and Tailwind CSS.
Contact form is powered by EmailJS.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and log in with GitHub.
2. **Add New → Project** and import the `Portfolio` repository.
3. Root Directory: `./` (repository root). Framework preset: Vite
   (detected automatically). Build command `npm run build`, output
   directory `dist` — all set in `vercel.json`.
4. Environment variables: none required. The EmailJS service/template/
   public key are public browser IDs kept in
   `src/components/pages/Contact.jsx`.
5. Click **Deploy**.

Before deploying, upload the updated resume as `public/resume.pdf` so the
**Download Resume** button on the home section works.

After the first deploy, update the `og:` meta tags in `index.html` with
the production domain if you want absolute share-preview URLs.
