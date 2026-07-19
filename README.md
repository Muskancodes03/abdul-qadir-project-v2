# Abdul Qadir — Portfolio (Next.js)

A premium, one-page portfolio for an Architectural Modeler / Draftsman (Revit & AutoCAD),
built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

All copy and career data comes from `lib/data.ts`, sourced only from the uploaded CV.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Project structure

```
app/
  layout.tsx        Root layout, fonts, metadata
  page.tsx           Assembles all sections
  globals.css        Design tokens, blueprint background, glass, animations
components/
  Navbar.tsx
  Hero.tsx
  About.tsx
  Stats.tsx
  Skills.tsx
  Experience.tsx
  Projects.tsx
  Gallery.tsx
  EducationSoftware.tsx
  Contact.tsx
  Footer.tsx
  Loader.tsx
  MouseGlow.tsx
  Reveal.tsx          shared scroll-reveal wrapper (Framer Motion)
lib/
  data.ts             single source of truth for all CV content
public/
  profile.jpg         profile photo
  Abdul_Qadir_CV.pdf   downloadable CV
```

## Replacing placeholder content

- **Project photography**: `lib/data.ts` → `projects[]`. Each entry has an `image` URL
  (currently Unsplash placeholders) and a suggested local filename (`project-01.jpg`, etc).
  Drop your real images into `public/projects/` and update the `image` field to
  `/projects/project-01.jpg`.
- **Gallery photos**: same pattern in `gallery[]`.
- **LinkedIn URL**: `components/Contact.tsx`, the LinkedIn row currently reads
  "add your profile URL" — replace with an `<a href="...">`.
- **Contact form**: currently shows a confirmation message on submit but does not send
  email. Wire it to an API route, or a service like Formspree / Resend, in
  `components/Contact.tsx`.

## Design system

- Colors, type and the "drawing sheet" signature device are defined in
  `tailwind.config.ts` and `app/globals.css`.
- Palette: navy `#071A2E` / `#102B45`, gold accent `#D4AF37`.
- Type: Playfair Display (headings), Poppins (body), JetBrains Mono (technical labels).

## Deployment

Deploy directly to Vercel, or any Node host that supports Next.js:

```bash
npm run build
npm start
```
