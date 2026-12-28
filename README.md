# Hamza Usman — Portfolio

Single-page portfolio for **Hamza Usman — Automation & Web App Developer** (Pakistan, working worldwide), built with Next.js 16 (App Router, TypeScript) and hand-written CSS.

The page is designed to convert visitors into enquiries while staying fully SEO-friendly: one clear H1, section H2s, structured data, a designed social share image, `robots.txt`, `sitemap.xml`, a web manifest and Vercel Web Analytics.

## Tech stack

- Next.js 16.5.3 (App Router, Turbopack, typed routes)
- React 19.3
- TypeScript
- Hand-written CSS (`src/app/globals.css`) — no UI framework
- `next/font` for Space Grotesk (headings) and Inter (body)
- `@vercel/analytics` for privacy-friendly page-view analytics on Vercel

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

1. **Header** — “HU.” mark with accent dot, name and descriptor, nav (Work, Services, Process, FAQ, About), availability badge, WhatsApp link (green icon button on mobile) and “Start a project” → `#contact`. On mobile it stays on one ≤64 px row with a full-screen menu sheet.
2. **Hero** — H1, description, “Start a project” / “See project demos” CTAs and the sample “Lead management” dashboard (`LIVE DEMO / SAMPLE DATA`).
3. **Trust strip** — Clear fixed quotes · Weekly progress updates · You own the code · Replies within 24 hours.
4. **Projects** (`#work`) — three demo builds with real screenshots, a “Build this for my business” email CTA on each card, and one honest note.
   - 01 / Lead workflow automation
   - 02 / Commerce website
   - 03 / Institute management
5. **Services** (`#services`) — Automation & AI agents; Websites & e-commerce; Web apps & dashboards; Integrations & clean-ups, plus “Not sure which one fits? → Send a WhatsApp message” and a “Start a project” CTA.
6. **Process** (`#process`) — “From first chat to first release” / “How I work”: Map the work → Agree on scope → Build and test → Refine & hand over.
7. **Why work with me** (`#about`) — five commitments.
8. **FAQ** (`#faq`) — six questions and answers (mirrored in FAQPage JSON-LD).
9. **Contact + footer** (`#contact`) — dark section with WhatsApp + Email buttons, a short form, contact details row, response promise and footer links.

## Environment variables (placeholders to fill before publishing)

All placeholder values live in `src/lib/site.ts` and are read from environment variables. Set them in **Vercel → Project → Settings → Environment Variables** (and `.env.local` for local testing), then redeploy.

| Variable | Required | Example / notes |
| --- | --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Yes | `[REPLACE: WhatsApp number, digits only]` e.g. `923001234567`. Used by the header, services and contact WhatsApp CTAs with the pre-filled message. Until set, those links fall back to `#contact` / email. |
| `NEXT_PUBLIC_SITE_URL` | Yes | `[REPLACE: custom domain]` e.g. `https://hamzausman.dev`. Drives canonical URL, Open Graph/Twitter URLs, JSON-LD, `robots.txt` and `sitemap.xml`. When set to a custom domain, requests to `hamza-usman-portfolio.vercel.app` are 301-redirected to it. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Yes | Full form URL. Current production value: `https://formsubmit.co/ajax/hamzausmanqureshi0@gmail.com` (FormSubmit AJAX; activate via the first email). Also accepts a bare Formspree form ID or a Formspree/Web3Forms URL. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Only for Web3Forms | Web3Forms access key. Also sent automatically from the form when the endpoint contains `web3forms`. |
| `NEXT_PUBLIC_LOCATION` | Yes | `[REPLACE: city, Pakistan]` e.g. `Lahore, Pakistan`. Shown in contact details and footer. |
| `NEXT_PUBLIC_CITY` | Optional | City only, e.g. `Lahore`, used as `addressLocality` with `addressCountry: "PK"` in JSON-LD. Defaults to the first part of `NEXT_PUBLIC_LOCATION`. |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional | `[REPLACE: LinkedIn profile URL]`. Omitted everywhere while empty. |
| `NEXT_PUBLIC_GITHUB_URL` | Optional | `[REPLACE: GitHub profile URL]`. Omitted everywhere while empty. |

The form posts to FormSubmit (AJAX) with `Accept: application/json`, shows a green success banner (`Message sent — I will reply within 24 hours`) and resets the fields. On failure it shows a red-tinted error banner and keeps everything the visitor typed. A hidden `_honey` honeypot field filters spam. Until the endpoint is set, submitting shows an inline configuration error asking the visitor to use email or WhatsApp.

Also confirm before publishing:

- FAQ timeline (“about a week”, “2–4 weeks”) in `src/lib/content.ts` (`faqItems`) — adjust if needed.
- Response promise (“within 24 hours”) and trust-strip commitments in `src/lib/content.ts`.
- Connect the custom domain in Vercel and enable **Web Analytics** for the project (analytics script is only rendered on Vercel).

## SEO checklist

- Title (55 chars) and meta description (139 chars) in `src/lib/site.ts`.
- Canonical, Open Graph and Twitter (`summary_large_image`) metadata using `/og.png` (1200×630) in `src/app/layout.tsx`.
- Three JSON-LD blocks: `Person`, `ProfessionalService` (with `hasOfferCatalog` for the four services) and `FAQPage`.
- `src/app/robots.ts` → `/robots.txt`; `src/app/sitemap.ts` → `/sitemap.xml`.
- `public/manifest.json`, `public/apple-touch-icon.png` (180×180) and SVG favicon (`src/app/icon.svg`).
- One H1 (hero), one H2 per major section, H3 for cards/FAQ items.
- Below-the-fold demo screenshots use `next/image` (lazy-loaded by default) with descriptive alt text.

## Project structure

```
src/
  app/
    globals.css        all styles, responsive rules, focus and reduced-motion handling
    icon.svg           favicon
    layout.tsx         fonts, SEO metadata, JSON-LD, analytics
    page.tsx           page composition
    robots.ts          /robots.txt
    sitemap.ts         /sitemap.xml
  components/
    Header.tsx         nav, availability, WhatsApp link, CTA
    Hero.tsx           H1, CTAs, sample lead dashboard
    TrustStrip.tsx
    Work.tsx           three demo cards + note
    Services.tsx       four services + WhatsApp CTA row
    Process.tsx
    Why.tsx
    Faq.tsx
    Contact.tsx        dark contact section + details + footer
    ContactForm.tsx    client form (Formspree/Web3Forms POST with success/error banners)
    ScrollReveal.tsx   IntersectionObserver scroll-reveal (fade + 16 px rise, staggered)
    Icons.tsx          inline SVG icons
  lib/
    site.ts            central config + env-driven placeholders + link helpers
    content.ts         services, projects, process, FAQs and other copy (also used by JSON-LD)
public/
  og.png               1200×630 social share image
  apple-touch-icon.png 180×180
  manifest.json
  hero-bg.webp         hero background image (WebP quality 80; replace from hero-bg.png if assets change)
  dark-bg.webp         dark contact background image (WebP quality 80; replace from dark-bg.png if assets change)
  demos/               real screenshots of the three demo builds
figma/                 reference files exported from the Figma document (design source)
```

## Interaction & accessibility notes

- **Mobile header** — sticky single row (≤64 px): logo, 44 px green WhatsApp icon button, 40 px “Start a project” button and a hamburger that opens a full-screen menu sheet (Escape closes, body scroll locks, links stagger in). Buttons are thumb-reachable (≥44 px touch targets).
- **Scroll reveal** — sections/cards fade in and rise 16 px once via IntersectionObserver; content stays visible without JavaScript and under `prefers-reduced-motion`.
- **Hero dashboard** — one short orchestrated load sequence, disabled under `prefers-reduced-motion`.
- **FAQ** — native `<details>/<summary>` accordion (works without JavaScript).
- **Form** — client-side POST to FormSubmit/Formspree/Web3Forms (`Accept: application/json`), green success banner + reset, red-tinted error banner that keeps the typed message, `_honey` honeypot field.
- **Quality floor** — skip-to-content link, visible keyboard focus rings, aria-labels on icon-only links, AA colour contrast, reduced-motion support, no horizontal scroll from 320 px up.
- **Security headers** — CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP and HSTS in `next.config.ts`; CSP allows the form providers and Vercel Analytics.
