# Bhavani Constructions — Portfolio Website

Interactive, lightweight-animated construction portfolio built with **Next.js (App Router static export)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

- **Location:** 1/449-6, Kurinji Nagar, Virapandianpatanam, Tamil Nadu 628216 (`8.5133417, 78.1148012`)
- **Phone / WhatsApp:** `+91 87600 06727`
- **Google Maps:** https://maps.app.goo.gl/X4TuGGwHxzK5r5cF9

---

## How to Add a New Construction Project (No Coding Needed!)

Adding a new completed project takes under a minute:

1. Create a new folder inside `public/projects/`, ideally prefixed with `YYYY-MM-`:
   ```
   public/projects/2027-02-modern-villa/
   ```
2. Copy all photos of that project into the folder (`.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif`).
   - Naming them `01.jpg`, `02.jpg`, `03.jpg` controls the gallery order automatically.
3. *(Optional)* Copy `public/projects/_template/project.json` into your new folder and edit the details:
   ```json
   {
     "title": "Modern Villa — Tiruchendur",
     "titleTa": "நவீன இல்லம் — திருச்செந்தூர்",
     "date": "Feb 2027",
     "sortDate": "2027-02",
     "year": "2027",
     "location": "Tiruchendur",
     "category": "Residential Construction",
     "status": "Completed",
     "summary": "2-story residential home with modern elevation and interiors.",
     "cover": "01.jpg"
   }
   ```
   *If you skip `project.json`, the site automatically derives a clean title, upload date, and cover image from the folder name and first photo.*
4. Run the build (or dev server):
   ```bash
   npm run build
   ```
   `scripts/sync-projects.mjs` runs automatically before every `dev` and `build`, updates `src/data/projects.generated.json`, and generates the new project page at `/projects/2027-02-modern-villa`.

---

## Updating Business Info or WhatsApp Number

Edit `src/data/site.ts` to change the address, phone number, WhatsApp number, office hours, Google Maps link, or Tamil/English builder message.

---

## Commands

| Command | Description |
|---|---|
| `npm run sync-projects` | Rescan `public/projects/` and regenerate `src/data/projects.generated.json` |
| `npm run dev` | Sync projects and start local dev server |
| `npm run build` | Sync projects and export static site to `out/` |
| `npm run deploy` | Sync projects, build, and deploy to Cloudflare Workers Static Assets |
| `npm run lint` | Run ESLint checks |
