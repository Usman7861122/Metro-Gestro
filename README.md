# Metro Gestro

Stack: Astro 5 + React islands + Tailwind CSS v4 + Framer Motion.

## Commands
- `npm install`  - install packages
- `npm run dev`  - start dev server (http://localhost:4321)
- `npm run build` - build for production
- `npm run preview` - preview the build

## Folders
- `src/pages` - routes (index, about, contact)
- `src/layouts` - base layout
- `src/components/astro` - static components (no JS)
- `src/components/react` - React islands (Framer Motion animations)
- `src/styles/global.css` - Tailwind + theme colors
- `src/lib/site.ts` - site name and nav links

## Island tips
- `client:load` - hydrate at once (hero)
- `client:visible` - hydrate when scrolled into view
- `client:media="(max-width: 767px)"` - hydrate only on mobile

## Typography
- Headings: **Lora** (`font-serif`, `font-heading`)
- Body: **Source Sans 3** (`font-sans`, default)
- Loaded from Google Fonts in `src/layouts/BaseLayout.astro`; set in `src/styles/global.css`.

## Design standards
- **Images:** square (1:1) with slightly rounded edges - use `.img-square`.
- **Buttons:** sleek thin border, slightly rounded edges - use `.btn`.
- **Appointment button:** animated border + glare - use `.btn-appointment` or `<AppointmentButton />` (`src/components/astro/AppointmentButton.astro`).
- All are defined in `src/styles/global.css`. Animation turns off for users who prefer reduced motion.
