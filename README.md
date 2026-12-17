# VictoryLink Homecare Services LLC

A scalable, responsive React website built with Vite, React Router, GSAP and Lucide icons.

## Pages and routes
- `/` — Home
- `/about` — About, mission, vision and guiding principles
- `/services` — CIH and FSW service catalogue
- `/services/:slug` — Reusable individual service detail template
- `/careers` — Careers and employment enquiry form
- `/news` — News and insights listing
- `/news/:slug` — Reusable article detail template
- `/contact` — Contact information and enquiry form

## Run locally
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
npm run preview
```

## Architecture
- `src/app` — route composition
- `src/components/common` — reusable UI components
- `src/components/layout` — site shell, header, footer and brand
- `src/data/site.js` — central content and navigation configuration
- `src/hooks` — reusable GSAP reveal hook
- `src/pages` — route-level page components
- `src/styles` — design tokens, base styles, components and page layouts
- `public/assets` — supplied brand assets

## Branding
The logo supplied by the client is used in `public/assets/victorylink-mark.webp`. The green and gold palette is derived from the mark.

## Important launch checklist
1. Replace the placeholder phone, email, address and social links in `src/data/site.js`.
2. Confirm programme names, service eligibility and service descriptions with the organization.
3. Connect contact and careers forms to a secure backend or form provider. They are demonstration front-end forms and do not send/store submissions.
4. Replace remote Unsplash image URLs with licensed, approved VictoryLink photography and store them locally.
5. Add privacy policy, accessibility statement, cookie handling if needed, and legal/compliance review.
6. Configure production hosting, HTTPS, analytics consent and SEO metadata per route.

## Motion and accessibility
GSAP + ScrollTrigger animate elements marked `data-reveal` and `data-stagger`. Motion is disabled when `prefers-reduced-motion: reduce` is active. Service cards use restrained CSS perspective hover rather than a heavy WebGL engine.
