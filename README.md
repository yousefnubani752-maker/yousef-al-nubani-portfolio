# Yousef Al-Nubani — Photography Portfolio

Modern, mobile-first, bilingual (**Arabic & English**) photography portfolio built with React, Vite, and Tailwind CSS.

## Quick Customization

### 1. Replace Portfolio Photos
1. Place your photos inside `public/photos/` (for example: `public/photos/bakery-01.jpg`).
2. Open `src/data/photos.js` and update `HERO_IMAGE`, `ABOUT_PORTRAIT_IMAGE`, and the `PHOTOS` array.
3. Each photo object supports:
   - `id`, `titleEn`, `titleAr`, `category` (`"food" | "people" | "places"`), `imageUrl`, `descriptionEn`, `descriptionAr`.

### 2. Update Contact Details & Text
- Open `src/data/translations.js`.
- Update `CONTACT_CONFIG` with your real email, phone/WhatsApp number, and social links.
- To receive real emails from the booking form via **Formspree**, create a free form at [formspree.io](https://formspree.io) and paste your endpoint URL into `CONTACT_CONFIG.formspreeEndpoint`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Deploy the project for free on **Vercel** or **Netlify** — both automatically detect Vite (`npm run build` → `dist`).
