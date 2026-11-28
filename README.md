# Niharika Singh: Portfolio

React + Vite + TypeScript + Tailwind + Framer Motion. Frontend only.

## Run locally (VS Code terminal, Windows)
    npm install
    npm run dev
Open the URL it prints (usually http://localhost:5173).

## Build
    npm run build
    npm run preview

## Edit content
All content lives in `src/data/`:
- `personal.ts`: name, roles, email, **GitHub/LinkedIn links (currently empty, add yours)**, profile image, About cards
- `projects.ts`: add an object to the array and a new card appears. `github`, `demo`, `image` are optional.
- `skills.ts`, `experience.ts`, `education.ts`

Project images: put files in `public/` (e.g. `public/smartkart.png`) and set `image: '/smartkart.png'`.
Resume: replace `public/resume.pdf`.

## Deploy
1. Push to GitHub: `git init`, `git add .`, `git commit -m "Initial"`, create a repo, `git remote add origin <url>`, `git push -u origin main`.
2. Vercel: Add New Project, import the repo (Vite is auto-detected), Deploy.
   Netlify: Add new site, import from Git, build command `npm run build`, publish directory `dist`.
3. You get a public URL such as `https://your-name.vercel.app`.
