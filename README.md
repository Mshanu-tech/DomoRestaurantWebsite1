# Savoria — Premium Restaurant Website

A production-ready, luxury restaurant website built with React 19, Vite, Tailwind CSS, GSAP, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview
```

Output goes to `dist/`.

## Project structure

```
src/
  components/
    layout/     Navbar, Footer, MobileBottomNav, WhatsAppButton
    sections/   Hero, Stats, Menu, About, FeaturedDishes, Gallery,
                Testimonials, Chef, Reservation, Contact
    ui/         Button, GlassCard, Rating, SectionHeading (reusable primitives)
  data/         content.js — all copy, menu items, testimonials, gallery data
  hooks/        useScrollReveal (GSAP), useCountUp (animated stats)
  pages/        Home, FullMenu, NotFound
  App.jsx       Routes + persistent layout
  index.css     Design tokens, glass utility, accessibility resets
```

## Before you launch

1. **Replace placeholder photography.** All images currently point to Unsplash
   placeholders — swap every URL in `src/data/content.js` and `Hero.jsx` for
   your restaurant's real photography.
2. **Update contact details** in `src/data/content.js` (`CONTACT` object) —
   phone, email, address, hours.
3. **Wire up the reservation form** — it currently prevents default submit.
   Connect it to your booking backend or a service like Tock/OpenTable.
4. **Google Map** — the embed in `Contact.jsx` uses a generic query string.
   Replace with your exact address or a proper Google Maps embed API key.
5. **WhatsApp number** — update the `wa.me` link in `WhatsAppButton.jsx`.

## Design tokens

Colors, fonts, and radii are defined in `tailwind.config.js` and mirrored as
CSS custom classes in `src/index.css`. Change the palette there once — it
propagates everywhere.

## Accessibility

- All interactive elements have visible focus rings (`:focus-visible`).
- Reduced-motion preference disables GSAP/scroll animations gracefully.
- Lightbox gallery supports Escape / Arrow key navigation and is a proper
  `role="dialog"`.
- Images use descriptive `alt` text; decorative elements are `aria-hidden`.
