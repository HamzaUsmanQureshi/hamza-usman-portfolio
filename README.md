# Hamza Usman — Portfolio

Personal portfolio website for Hamza Usman (automation, websites and apps), built from the Figma design **“Personal Digital Solutions Portfolio”** using the latest Next.js (App Router, TypeScript).

## Tech stack

- [Next.js 16.5.3](https://nextjs.org) (App Router, Turbopack, typed routes)
- React 19.3
- TypeScript
- Hand-written CSS (`src/app/globals.css`) — no UI framework
- `next/font` for Manrope (headings) and Inter (body)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Page sections

1. **Header** — “HU.” wordmark, descriptor, anchor navigation (Work / Services / About), availability badge and “Let’s talk” CTA.
2. **Hero** — headline, description, “See project examples” CTA and a sample “Lead management” dashboard preview (Flow / Operations).
3. **Selected work** (`#work`) — three concept cards:
   - 01 / Lead workflow automation (process diagram: Capture → Qualify → Route → Follow up)
   - 02 / Commerce website (Form / Goods storefront preview)
   - 03 / Institute management (Campus dashboard preview)
4. **Services** (`#services`) — Automation & AI, and Web & app development.
5. **About & approach** (`#about`) — short introduction and the 4-step process (Map → Scope → Build & test → Refine).
6. **Contact + footer** (`#contact`) — “What would you like to fix?”, email CTA and footer.

All previews use sample data only.

## Project structure

```
src/
  app/
    globals.css        all styles, responsive rules and reduced-motion handling
    icon.svg           favicon
    layout.tsx         fonts, metadata, root layout
    page.tsx           page composition
  components/
    Header.tsx
    Hero.tsx
    Work.tsx
    Services.tsx
    About.tsx
    Contact.tsx
    ConceptLink.tsx    "Explore concept" button + accessible concept brief dialog
    Icons.tsx          inline SVG arrows and close icon
figma/                 reference files exported from the Figma document (design source)
```

## Interaction notes

- **Hero dashboard** — one short, orchestrated load sequence: the three metric tiles and three activity rows of the sample Lead management card settle into place. The rest of the page is still.
- **Explore concept** — opens a modal brief for that concept (what it covers, what it would be built with) with a prefilled email link. Closes with Escape, the close button, or a click outside; focus returns to the trigger.
- **Navigation** — the header links and hero CTA scroll to the matching section; “Let’s talk”, “Email me” and the email address open the visitor’s mail app.
- **Quality floor** — skip-to-content link, visible keyboard focus rings, native dialog semantics, and `prefers-reduced-motion` support (the dashboard boot and dialog transitions are disabled).

## Notes

- Desktop layout matches the 1440 px Figma frame (container 1220 px, 110 px side margins).
- Smaller screens are adapted with sensible breakpoints (stacked hero and cards, vertical workflow, wrapped header nav, 2×2 / single-column process steps).
- The page is fully static. Content, navigation and email links work without JavaScript; only the concept brief buttons need it.
