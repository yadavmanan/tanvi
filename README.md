# Crown Dental & Aesthetic Studio — Frontend

React + TypeScript + Vite implementation, built from the spec in `../docs/`.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check, regenerate sitemap.xml, build to dist/
npm run preview   # preview the production build
```

## What's implemented

- Full routing for every page in the sitemap (`docs/02-information-architecture.md`): home, services hub/category/detail (20 Tier-3 treatment pages, data-driven from `src/data/services.ts`), about/practitioner/technology/safety, gallery, testimonials, clinic tour, contact, booking, pricing, blog + articles, FAQ, legal pages, 404.
- Dual-track theming (`data-track="dental"` vs aesthetic tracks) via CSS custom properties, per `docs/01-brand-and-design-system.md`.
- Mobile-first responsive layout, sticky mobile action bar (Call / WhatsApp / Book), mega-menu + mobile drawer navigation.
- SEO: per-page `<Helmet>` metadata, JSON-LD (LocalBusiness, MedicalProcedure, Person, FAQPage, BreadcrumbList), `robots.txt`, and a generated `sitemap.xml` (`npm run generate:sitemap`, also runs automatically before `build`).
- Accessibility basics: skip link, focus rings, `prefers-reduced-motion` support, labeled form fields, semantic breadcrumbs.
- Real clinic photography (from the client-supplied assets) used across Home, About, Gallery, and Clinic Tour — see `docs/12-content-and-assets.md` for the outstanding high-res asset request.

## What's intentionally not done yet

- **No SSG/prerendering build step.** The spec (`docs/03-technical-architecture.md`) calls for prerendering every route to static HTML via `vite-plugin-ssg` for crawler-friendly SEO. This scaffold ships as a client-rendered SPA for now; wiring up prerendering is the top follow-up item before this is production-SEO-ready.
- **No backend.** Contact and booking forms validate client-side and simulate submission (see the `NOTE` comments in `Contact.tsx` / `BookingPage.tsx`). Wire these to a real endpoint per the API contract sketched in `docs/09-page-contact-and-booking.md`.
- **Blog post images** are gradient placeholders, not real photography.
- **Analytics** (GA4/GTM) is not yet wired in.

## Key data files (single sources of truth)

- `src/data/clinic.ts` — NAP, hours, socials, promo toggle. `experienceYears` is set to 15 pending client confirmation (banner says 12+, Practo says 15 — see `docs/00-project-overview.md` §2).
- `src/data/services.ts` — the cleaned 20-service Tier-3 taxonomy plus Tier-2 listings.
- `src/data/testimonials.ts`, `src/data/faq.ts`, `src/data/blog.ts`.

Add a new service by adding one entry to `SERVICES` in `services.ts` — the route, category page listing, mega-menu entry all pick it up automatically. Re-run `npm run generate:sitemap` (or just `npm run build`) to add it to `sitemap.xml`.
# tanvi
