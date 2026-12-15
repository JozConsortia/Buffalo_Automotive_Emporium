# Buffalo Automotive Emporium

**Power. Performance. Trust.**

The website for **Buffalo Automotive Emporium**, the automotive trading name of Buffalo Business Enterprise (Pty) Ltd. The company supplies motor spares, automotive parts and service kits for all cars from Sharpeville, Vereeniging, Gauteng, and was established in 2016.

The site is a small, fast, multi-page static website built with plain HTML, CSS and TypeScript, bundled with [Vite](https://vite.dev/). It has no framework and no backend, so it can be hosted on any static host.

---

## Pages

Each page stands alone. There is no single long scrolling page, and you move between pages with the menu.

| Page | File | What it shows |
|---|---|---|
| **Home** | `index.html` | A single full-screen welcome with the "BUFFALO" wordmark and the **Browse parts** and **Request a part** buttons. This page does not scroll. |
| **Parts** | `parts.html` | 12 part categories, each with a photo. Clicking a card opens a larger view. Below them are the car makes supplied and a contact banner. |
| **Our story** | `story.html` | The company background (established 2016) and what *Power. Performance. Trust.* means. |
| **Contact** | `contact.html` | WhatsApp, call, email and directions buttons, a **Request a part** form that sends a ready-written WhatsApp message or email, and the address with a Google map. |

## Features

- **Separate pages** that share the same menu and footer, so navigation stays the same everywhere.
- **Larger view for part cards**: click or tap a card, or press Enter, to see the photo and text bigger. To close it, use the ✕ button, click the dark background or press Esc.
- **Part search** on the Parts page: filters the categories as you type, and understands plurals and common alternative words.
- **Floating "Contact us" button** on Parts and Our story, with quick links to WhatsApp, call, the request form and directions.
- **Sticky menu**: on inner pages a compact menu bar stays at the top once you scroll past the banner.
- **Smooth page transitions** in browsers that support them.
- **Responsive layout**: on phones the menu collapses into a **Menu** button and the grids become a single column.
- **Brand colours** taken from the logo: red for actions and highlights, and blue and navy for structure.
- **Accessibility**: the HTML uses meaningful elements, every image has alt text, keyboard focus is clearly visible and `prefers-reduced-motion` is respected.
- **SEO basics**: every page has its own `<title>` and meta description.

## Tech stack

| | |
|---|---|
| Markup | HTML5, one file per page |
| Styles | A single stylesheet, `style.css`, with no CSS framework |
| Scripts | TypeScript (`src/main.ts`) in strict mode |
| Build tool | Vite 7, set up for multiple pages in `vite.config.ts` |

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) **20.19 or newer**, or **22.12 or newer** (required by Vite 7)
- npm, which comes with Node.js

### Run it locally

```bash
git clone https://github.com/JozConsortia/Buffalo_Automotive_Emporium.git
cd Buffalo_Automotive_Emporium
npm install
npm run dev
```

Then open **http://localhost:5173/**. The page reloads by itself when you save a file.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with live reload |
| `npm run typecheck` | Checks the TypeScript for errors without building |
| `npm run build` | Type-checks, then builds the finished site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder so you can check it before publishing |

## Project structure

```
.
├── index.html          Home (single screen)
├── parts.html          Parts catalogue
├── story.html          Our story
├── contact.html        Contact and map
├── style.css           All styles
├── src/
│   ├── main.ts         Mobile menu, scroll effects, larger part view, contact buttons, request form
│   └── contact.ts      WhatsApp, cell and email settings
├── assets/
│   ├── logo.webp       Company logo
│   ├── road.webp       Hero background
│   ├── foreground.webp Hero foreground (the car in front of the wordmark)
│   ├── service.webp    Service kit photo (not used at the moment)
│   ├── parts.webp      Brake parts photo (not used at the moment)
│   └── parts/          One photo per part category
├── vite.config.ts      Lists every page so the build includes all of them
├── tsconfig.json
└── package.json
```

## Making changes

### Contact details (WhatsApp, cell, email)

All contact details live in one file, `src/contact.ts`:

```ts
export const CONTACT = {
  whatsapp: '082 123 4567',
  cell: '082 123 4567',
  email: 'sales@example.co.za',
}
```

Write numbers the way you would dial them locally. The site converts them to the international format (+27) for WhatsApp and call links. Once a value is filled in, its buttons on the Contact page work, and the **Request a part** form can send messages to it. A value left empty (`''`) shows as "coming soon".

### Edit text

All text is plain HTML in the page files. Open the page, change the words and save.

### Shared menu and footer

Every page has its own copy of the `<nav>` and `<footer>` markup, because the site has no template system. **When you change the menu or footer, make the same change in every page that has it.** Home has the menu but no footer.

### Add a page

1. Copy an existing inner page, such as `story.html`, and give it a new name.
2. Add a link to it in the `<nav>` of every page.
3. Add it to `build.rollupOptions.input` in `vite.config.ts`. Without this, it won't be included in `npm run build`.

### Add or change a part category

In `parts.html`, each category is an `<article class="cat">` inside the `.cat-grid`:

```html
<article class="cat" id="brakes">
  <div class="cat-img"><img src="assets/parts/brakes.webp" alt="Brake disc and caliper" loading="lazy" width="900" height="540"></div>
  <span>03</span><h3>Brakes</h3><p>Brake pads, discs, drums, shoes, calipers and brake hoses.</p>
</article>
```

- Photos should be **5:3 landscape**. 900 × 540 px in WebP format works well.
- The larger view picks up new cards on its own, so no code changes are needed.
- Only use photos the business owns, or ones whose licence allows business use **without credit** (for example CC0 or public domain).

### Colours

The brand colours are CSS variables in `style.css`, under *Brand colours*:

| Variable | Use |
|---|---|
| `--red` / `--red-dark` | Buttons, the "Request a part" button in the menu and highlights |
| `--blue` | The top edge of cards and accents |
| `--navy` / `--navy-deep` | The car-makes section and the footer |
| `--paper` | The light page background |

## Deployment

```bash
npm run build
```

The finished site goes into `dist/`. The build uses relative paths (`--base ./`), so you can upload the contents of `dist/` to any static host, in any folder:

- **GitHub Pages**: publish `dist/` with a GitHub Actions workflow.
- **Netlify, Vercel or Cloudflare Pages**: set the build command to `npm run build` and the output folder to `dist`.
- **Ordinary web hosting (cPanel or FTP)**: upload everything inside `dist/`.

`dist/` is listed in `.gitignore`, so it is never committed.

## Photo licences

The part photos in `assets/parts/` are **CC0 or public domain** images from Wikimedia Commons, Flickr, rawpixel and WordPress Photos. They can be used for business **without crediting the photographer**, so the site has no credits page.

If you replace a photo, use one the business owns or one with a no-credit licence such as CC0. Otherwise the site would need a credits page again.

The logo and brand name belong to Buffalo Business Enterprise (Pty) Ltd.

## Business details

**Buffalo Automotive Emporium**
8148 Dubula Drive, Sharpeville, Vereeniging, Gauteng, 1928, South Africa

---

© Buffalo Business Enterprise (Pty) Ltd, trading as Buffalo Automotive Emporium.
