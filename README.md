# Buffalo Automotive Emporium

**Power. Performance. Trust.**

🌐 **Live site: [www.bautomotive.co.za](https://www.bautomotive.co.za)**

The website for **Buffalo Automotive Emporium**, the automotive trading name of Buffalo Business Enterprise (Pty) Ltd. Since 2016 the company has supplied motor spares, automotive parts and service kits for all cars from Sharpeville, Vereeniging, Gauteng.

It's a small, fast, multi-page static site written in plain HTML, CSS and TypeScript and built with [Vite](https://vite.dev/). There's no framework and no backend. Vercel hosts it and redeploys it automatically every time something is pushed to `main`.

---

## Contents

- [Pages](#pages)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Making changes](#making-changes)
- [Working as a team](#working-as-a-team)
- [Deployment and domain](#deployment-and-domain)
- [Testing checklist](#testing-checklist)
- [Troubleshooting](#troubleshooting)
- [Photo licences](#photo-licences)
- [Business details](#business-details)

---

## Pages

Each page stands on its own and has its own content, with nothing repeated across pages. You move between pages with the menu.

| Page | Address | File | What it shows |
|---|---|---|---|
| **Home** | [`/`](https://www.bautomotive.co.za) | `index.html` | A single full-screen welcome: a photo slideshow (Brakes, Engine, Lighting, Batteries) behind the "BUFFALO" wordmark, the **Browse parts** and **Request a part** buttons, and a moving strip of all 12 part categories. It **never scrolls**, on any device. |
| **Parts** | [`/parts`](https://www.bautomotive.co.za/parts) | `parts.html` | A photo header, live search, 12 part categories with photos (tap a card to see it larger), the car makes supplied and a "Can't find your part?" banner. |
| **Our story** | [`/story`](https://www.bautomotive.co.za/story) | `story.html` | A photo header, the company background (established 2016), key facts, and what *Power. Performance. Trust.* means. |
| **Contact** | [`/contact`](https://www.bautomotive.co.za/contact) | `contact.html` | A photo header, WhatsApp, call and email cards, a **Request a part** form that writes the WhatsApp message or email for you, and the address with directions and a map. |

## Features

- **Clean addresses:** `/parts`, not `/parts.html`. Old `.html` links still work and redirect automatically. See [Deployment and domain](#deployment-and-domain).
- **Works on every screen size,** from small phones (320 px) to 2560 px monitors, including phones turned sideways. Below 1000 px the menu becomes a three-line button that turns into an ✕ when opened.
- **Home slideshow:** four full-screen photos fade from one to the next. Red bars along the bottom fill up to show which photo is on and how long until the next. Click a bar to jump to that photo; pointing at the bars pauses the slideshow.
- **Moving parts strip:** a row of all 12 part categories scrolls slowly across the bottom of Home. Each tile opens that category on the Parts page.
- **Photo headers:** Parts, Our story and Contact each open with a full-width photo under the same navy tint, with a red accent bar above the heading.
- **Larger view for part cards:** click or tap a card, or press Enter, to see the photo and text bigger. Close it with ✕, by clicking the background or by pressing Esc. It also has an "Ask about this part" button that fills in the request form.
- **Part search:** filters the categories as you type, and understands plurals and common alternative words ("battery", "shocks", "oil"…). If nothing matches, it offers to send the search as a part request.
- **Contact without showing the numbers:** the WhatsApp and Call buttons work, but the numbers aren't printed on the page. The email address, **info@bautomotive.co.za**, is shown on the Email card.
- **Request a part form:** collects the name, vehicle, year, engine/VIN and part, then opens WhatsApp or email with a ready-written message.
- **Floating "Contact us" button** on Parts and Our story.
- **Sticky menu** on inner pages once you scroll past the banner.
- **Consistent design:** every page uses the same brand red, blue and navy, the same red labels, the same blue italic accent words and the same square buttons.
- **Accessibility:** proper HTML elements, alt text on every image, visible keyboard focus, menus that close with Esc, and respect for `prefers-reduced-motion` (the slideshow and the moving strip stand still for people who turn motion off).
- **SEO basics:** every page has its own `<title>` and meta description.

## Tech stack

| | |
|---|---|
| Markup | HTML5, one file per page |
| Styles | One stylesheet, `style.css`, with no CSS framework |
| Scripts | TypeScript in strict mode (`src/main.ts`, `src/contact.ts`) |
| Build | Vite 7 with several pages (`vite.config.ts`) |
| Hosting | Vercel (`vercel.json`), with automatic deploys from `main` |
| Domain | `bautomotive.co.za`, registered with Truehost |

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) **20.19 or newer**, or **22.12 or newer** (Vite 7 needs this)
- npm, which comes with Node.js
- Git

### Run it on your computer

```bash
git clone https://github.com/JozConsortia/Buffalo_Automotive_Emporium.git
cd Buffalo_Automotive_Emporium
npm install
npm run dev
```

Open **http://localhost:5173/**. The page reloads automatically when you save a file. Clean addresses such as `http://localhost:5173/parts` work locally too.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with live reload |
| `npm run typecheck` | Checks the TypeScript for errors |
| `npm run build` | Runs the type check, then builds the finished site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder so you can check it before publishing |

## Project structure

```
.
├── index.html            Home (single screen, no scrolling): slideshow and parts strip
├── parts.html            Parts catalogue, search and car makes
├── story.html            Our story
├── contact.html          Contact cards, request form, address and map
├── style.css             All styles
├── src/
│   ├── main.ts           Menu, scroll effects, home slideshow, larger part view, search, contact buttons, request form
│   └── contact.ts        WhatsApp, cell and email settings
├── assets/
│   ├── logo.webp         Company logo (also the browser tab icon)
│   ├── hero/             Large photos for the Home slideshow and the page headers
│   │   ├── brakes.webp       Home slideshow 1
│   │   ├── engine.webp       Home slideshow 2, and the Parts page header
│   │   ├── lighting.webp     Home slideshow 3
│   │   ├── electrical.webp   Home slideshow 4 (Batteries)
│   │   ├── story.webp        Our story header
│   │   └── contact.webp      Contact header
│   ├── parts/            One photo per part category (Parts page and the Home strip)
│   ├── road.webp         Old Home background (no longer shown)
│   ├── foreground.webp   Old Home foreground car (no longer shown)
│   ├── contact-gear.webp Old Contact header (no longer used)
│   ├── service.webp      Spare photo (not used)
│   └── parts.webp        Spare photo (not used)
├── vercel.json           Clean addresses on Vercel
├── vite.config.ts        Lists every page so the build includes all of them
├── tsconfig.json
└── package.json
```

## Making changes

### Contact details (WhatsApp, cell, email)

All contact details live in **one file**, `src/contact.ts`:

```ts
const businessNumber = '0xx xxx xxxx'

export const CONTACT = {
  whatsapp: businessNumber,
  cell: businessNumber,
  email: 'info@bautomotive.co.za',
}
```

- Write numbers the way you'd dial them locally. The site converts them to +27 for WhatsApp and phone links.
- An empty value (`''`) shows its button as **Coming soon**.
- **Email:** the site uses **info@bautomotive.co.za**. It is shown on the Contact page's Email card, and the **Send an email** and **Send by email** buttons write to it. To change it, edit `email` and push.

### Links between pages

Always link with the **clean address**, starting with `/`:

| Page | Write |
|---|---|
| Home | `href="/"` |
| Parts | `href="/parts"` |
| Our story | `href="/story"` |
| Contact | `href="/contact"` |
| Request form | `href="/contact#request"` |

Don't write `parts.html`. It still works, but every click then goes through an extra redirect.

### Edit text

All text is plain HTML in the page files. Open the page, change the words and save.

### Shared menu and footer

The site has no template system, so **every page has its own copy of the `<nav>` and `<footer>`**. When you change the menu or footer, make the same change on every page. Home has the menu but no footer.

### Add a page

1. Copy an inner page, such as `story.html`, and give it a new name, for example `services.html`.
2. Add `<a href="/services">Services</a>` to the `<nav>` on every page. Add it to the footer too if you want.
3. Add `services: page('services.html'),` to `build.rollupOptions.input` in `vite.config.ts`. Without this, `npm run build` leaves it out.
4. Give it its own `<title>` and meta description.

Vercel automatically serves `services.html` at `/services`.

### Add or change a part category

In `parts.html`, each category is an `<article class="cat">` inside `.cat-grid`:

```html
<article class="cat" id="brakes" data-keywords="brake pad disc rotor drum shoe caliper">
  <div class="cat-img"><img src="assets/parts/brakes.webp" alt="Brake disc and caliper" loading="lazy" width="900" height="540"></div>
  <span>03</span><h3>Brakes</h3><p>Brake pads, discs, drums, shoes, calipers and brake hoses.</p>
</article>
```

- `data-keywords` adds extra words the search should match.
- Photos should be **5:3 landscape**. 900 × 540 px in WebP format works well.
- The larger view and the search pick up new cards automatically, so no code changes are needed.
- See [Photo licences](#photo-licences) before adding a photo.

### Home slideshow and header photos

- **Slideshow photos** are the `<img>` tags inside `.bg-slides` in `index.html`. Each photo has a matching button in `.hero-steps` with its name (Brakes, Engine…). Keep the photos and buttons in the same order and the same number. The script works out the rest.
- **The moving strip** is the `.parts-rail` section in `index.html`. It holds the 12 tiles **twice** (the second copy makes the loop seamless), so add, remove or rename a tile in both copies.
- **Page header photos** are set near the end of `style.css`, under *Inner pages: photo headers*, for example `.hero-parts .landscape { background-image: url('assets/hero/engine.webp'); }`.
- Header and slideshow photos should be large landscape images, about **1920 × 1200 px** in WebP format.
- **The business sells parts, not tools.** Only use photos of car parts or cars. Leave out photos of spanners, drills, tool kits and similar.

### Colours

The brand colours are CSS variables at the top of the *Brand colours* section in `style.css`. **Use the variables rather than new colour codes**, so every page stays consistent.

| Variable | Use |
|---|---|
| `--red` / `--red-dark` | Buttons, the "Request a part" button in the menu, labels and highlights |
| `--blue` | Card edges, accent words and links |
| `--navy` / `--navy-deep` | Headers, the car-makes section and the footer |
| `--paper` | The light page background |
| `--wa` | WhatsApp green (only for WhatsApp buttons) |

### Design rules

To keep the pages looking like one site:

- **Labels** above headings use `<p class="eyebrow">LIKE THIS</p>` (small, red, spaced capitals).
- **Accent words** in headings use `<em>`, which shows them in blue serif italic: `The right part, <em>first time.</em>`
- **Buttons** use `class="btn"`, which makes them square and uppercase. Add `ghost` or `outline` for the lighter versions.
- **Text never repeats** from another page.

## Working as a team

Two GitHub accounts work on this repository. Vercel deploys whatever lands on `main`, so:

1. **Pull before you start:** `git pull origin main`
2. Make your changes and check them with `npm run dev`.
3. Run `npm run build`. It must finish without errors.
4. Commit with a clear message and push: `git push origin main`
5. Check the live site a minute later. Press **Ctrl+F5** to skip the cached copy.

If `git push` is rejected because someone else pushed first, run `git pull origin main` and push again.

## Deployment and domain

### How it deploys

Vercel watches this GitHub repository. Every push to `main`:

1. runs `npm run build`
2. publishes `dist/` to **www.bautomotive.co.za**

There's nothing to upload by hand. Each deployment and its build log are listed in the Vercel project under **Deployments**.

### Clean addresses

`vercel.json` turns on Vercel's clean URLs:

```json
{
  "cleanUrls": true,
  "trailingSlash": false
}
```

| Request | Result |
|---|---|
| `/parts` | Serves `parts.html` |
| `/parts.html` | Permanently redirects (308) to `/parts` |
| `/index.html` | Redirects to `/` |
| `bautomotive.co.za` | Redirects to `www.bautomotive.co.za` |

> **Note:** the page links start with `/`, so the site has to be served from the **root of a domain**, not from a subfolder. If you ever move it to a host other than Vercel, set up the same clean-URL rule there (for example `try_files $uri $uri.html` on nginx). Otherwise `/parts` will show "not found".

### Domain

- `bautomotive.co.za` is registered with **Truehost**. Renewals and contact details are managed in the Truehost client area under **Domains → My Domains**.
- The domain points to Vercel. Its status is in the Vercel project under **Settings → Domains**: both `bautomotive.co.za` and `www.bautomotive.co.za` should show a blue tick.
- **Turn on auto-renew in Truehost.** If the domain lapses, the site goes offline.

## Testing checklist

Before pushing a change to the layout:

- [ ] `npm run build` passes
- [ ] Home fits on one screen without scrolling, on both a phone and a laptop
- [ ] Nothing spills sideways on a 320 px wide phone
- [ ] The three-line menu opens and closes on a phone and on a tablet (768 px)
- [ ] Every menu link opens the right page
- [ ] The WhatsApp and Call buttons on Contact open WhatsApp or the dialler
- [ ] The Email button and the form's **Send by email** open an email to info@bautomotive.co.za
- [ ] The Home slideshow moves on to the next photo and the parts strip scrolls

Preview phone and tablet sizes in your browser with **F12 → Ctrl+Shift+M**.

## Troubleshooting

| Problem | Fix |
|---|---|
| The live site still shows the old version | Press **Ctrl+F5**. Then check that the latest deployment in Vercel says **Ready**. |
| A Vercel deployment failed | Open it in Vercel and read the build log. Usually it's a TypeScript error, and running `npm run build` on your computer shows the same error. |
| `/something` shows "not found" | Check that the file exists and is listed in `vite.config.ts`, and that the link is spelled correctly. |
| `npm run dev` fails after pulling | Run `npm install` again, because someone may have added a package. |
| Git asks you to log in when pushing | Sign in through the browser window that opens (Git Credential Manager). |

## Photo licences

The part photos in `assets/parts/` are **CC0 or public domain** images from Wikimedia Commons, Flickr, rawpixel and WordPress Photos. Businesses can use them **without crediting the photographer**, which is why the site has no credits page.

The same rule applies to the header and slideshow photos in `assets/hero/`. When you replace a photo, only use one the business owns or one with a no-credit licence such as CC0. Otherwise the site would need a credits page again.

The logo and brand name belong to Buffalo Business Enterprise (Pty) Ltd.

## Business details

**Buffalo Automotive Emporium**
Buffalo Business Enterprise (Pty) Ltd · Established 2016
8148 Dubula Drive, Sharpeville, Vereeniging, Gauteng, 1928, South Africa
✉️ [info@bautomotive.co.za](mailto:info@bautomotive.co.za)
🌐 [www.bautomotive.co.za](https://www.bautomotive.co.za)

---

© Buffalo Business Enterprise (Pty) Ltd, trading as Buffalo Automotive Emporium. All rights reserved.
