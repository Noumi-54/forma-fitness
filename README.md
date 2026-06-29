# FORMA Athletic Club

A complete, working luxury-fitness-club website built with **React + Vite + Tailwind CSS v4**.

This project replicates the *functionality* of a typical luxury gym/fitness-club
website — club locator, membership builder, class schedule, personal training,
Pilates & Spa, contact form — with original branding and copy. It does not
reuse anyone else's copyrighted text, photography, or logo.

## Features

- **Responsive marketing site** with 10 routes (Home, Clubs, Membership, Classes,
  Personal Training, Pilates & Spa, Contact, FAQ, Privacy, Terms, 404)
- **Interactive membership builder** — pick a base plan, toggle add-ons, watch
  the monthly price update live
- **Club locator** — search + filter clubs by city, with a list/detail layout
- **Class schedule** — filter by day and category, with a booking detail modal
- **Testimonials carousel**, **FAQ accordion**, **newsletter signup**, and a
  validated **contact form**
- Sticky navbar that goes from transparent to solid on scroll, with a mobile
  drawer menu
- Built with **Tailwind CSS v4** (CSS-first `@theme` config — no separate
  `tailwind.config.js` needed) and **lucide-react** icons
- Accessible: visible keyboard focus states, `prefers-reduced-motion` respected,
  semantic headings and `aria-*` attributes throughout

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/   # Navbar, Footer, Hero, MembershipCalculator, LocationsFinder,
                 # ClassSchedule, Testimonials, FAQAccordion, ContactForm, etc.
  pages/         # One file per route
  data/          # Mock content: locations, classes, trainers, testimonials, FAQs
  lib/           # Small hooks (scroll reveal, scroll-to-top on route change)
  index.css      # Tailwind v4 theme tokens (colors, fonts) + small custom CSS
```

## Customizing

- **Brand name & colors** — edit the `@theme` block at the top of `src/index.css`
  (`--color-ink`, `--color-bone`, `--color-brass`, etc.) and replace "FORMA" in
  `Navbar.jsx` / `Footer.jsx` / `index.html`.
- **Images** — all photos are placeholder stock images from Unsplash, loaded by
  URL in `src/data/*.js` and the page/component files. Swap in your own photos
  or licensed assets before using this for a real business.
- **Content** — locations, classes, trainers, testimonials, and FAQs all live in
  `src/data/`, so you can change the roster without touching component code.
- **Pricing** — membership plans and add-ons live in `src/data/membership.js`.

## Notes

This is an original template inspired by the general layout conventions of
luxury fitness-club marketing sites (hero -> offerings -> membership ->
locations -> classes -> testimonials -> FAQ -> footer). It does not contain any
text, images, or logo copied from any specific real company's website —
those are copyrighted/trademarked and were intentionally not reproduced. Treat
this as a strong starting point to make your own.
