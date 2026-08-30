# Dembra Dental Clinic — Website

A complete, interactive, responsive website for Dembra Dental Clinic, built with **React + TypeScript + Tailwind CSS**.

## How to view it

This project needs **no install and no build step** — it runs directly in the browser using in-browser JSX/TypeScript transpilation (Babel) and the Tailwind CDN runtime. To view it:

1. Keep `index.html`, `styles.css`, `src/`, and `images/` together in the same folder.
2. Open `index.html` in a modern browser (Chrome, Edge, Safari), or serve the folder with any static host (see Deploying below).
3. An internet connection is required on the visitor's device the first time the page loads, because fonts, React, and Tailwind are loaded from a CDN.

To preview it locally with a simple server (recommended over double-clicking the file, for best results):

```bash
# from inside this folder
python3 -m http.server 8080
# then open http://localhost:8080
```

## Editing content

Almost everything you'll want to change lives in **`src/config.tsx`**:

- `CLINIC` — clinic name, WhatsApp number, Google Maps link, default WhatsApp message
- `IMAGES` — paths to the image files (swap files in `/images` and update paths here)
- `DOCTORS` — doctor names, specialties, bios, portraits
- `SERVICES` — the six service cards
- `STATS` — the trust statistics (**demo values — replace with real figures**)
- `TESTIMONIALS` — patient testimonials (**demo content — replace with verified reviews**)
- `FAQS` — the FAQ accordion
- `APPOINTMENT_SERVICES` / `APPOINTMENT_TIMES` — options in the booking wizard
- `QUIZ_QUESTIONS` — the smile quiz

Components and layout live in `src/app.tsx`, organized by section with clear comment headers (Header, Hero, Statistics, InteractiveTooth, Services, SmileExplorer, SmileQuiz, WhyChooseUs, Doctors, BeforeAfterSlider, ClinicSection, Testimonials, FAQ, AppointmentWizard, Location, Footer, FloatingWhatsApp, CustomCursor).

Visual design tokens (colors, jelly/glass effects, animations) live in `styles.css`.

## Important notes

- **Demo content**: statistics, testimonial quotes, and doctor bios/specialties are placeholder content clearly structured for easy replacement — confirm real figures and doctor details with the clinic before launch.
- **Confirmed details**: the clinic name, WhatsApp number (+92 333 2410839), and Google Maps link are used exactly as provided and should not be changed without checking with the clinic.
- **Appointment booking**: there's no backend, so the booking wizard hands off the collected details to WhatsApp (pre-filled message) rather than claiming the appointment is confirmed — the clinic confirms via WhatsApp.
- **Before/after slider**: built from the single supplied comparison image (it already shows a stained vs. whitened smile side by side); the draggable slider adds a "before" color treatment on top so the comparison is genuinely interactive. Swap in two independent photos in `IMAGES.smileBeforeAfter` handling if the clinic supplies real patient before/after pairs later.
- **Custom cursor**: desktop only, automatically disabled on touch devices, and respects `prefers-reduced-motion`.

## Migrating to a build pipeline (optional)

This project intentionally avoids a bundler so it works instantly with zero setup. If you'd like a standard Vite + React + TypeScript + Tailwind project instead (for npm scripts, minification, code-splitting, etc.), the files translate directly:

- `src/config.tsx` and `src/app.tsx` can be split into `src/config.ts` and one file per component under `src/components/`.
- Replace the CDN `<script>` tags in `index.html` with a normal Vite entry point.
- Move `tailwind.config` from the inline script into `tailwind.config.js` and run Tailwind's CLI/PostCSS build instead of the CDN runtime.

## Structure

```
dembra-dental/
├── index.html          Page shell, CDN includes, Tailwind config, SEO/meta tags
├── styles.css           Jelly UI, glass effects, cursor, animations
├── src/
│   ├── config.tsx       Central content configuration (edit here first)
│   └── app.tsx          All React components + app entry point
├── images/               Clinic-supplied photos (optimized for web)
└── README.md
```
