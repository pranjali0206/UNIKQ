# UNIKQ Architectural Fabrics: homepage

The UNIKQ homepage (route `/`), built with React 19, TypeScript, Vite, Tailwind CSS 4,
Framer Motion, Lenis, roughjs and React Three Fiber. Its one job: get a quote enquiry through the
form. Links to inner product pages (`/products/{slug}`) are
placeholders; those pages are not part of this build. Blog articles open in place on the
home page (see "Blog" below), so they need no pages of their own.

## Setup

You need Node 20 or newer. The site was built with Node 24.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + lint (zero warnings) + production build into dist/
npm run preview    # serve dist/ locally
```

| Script                                       | What it does                                                        |
| -------------------------------------------- | ------------------------------------------------------------------- |
| `npm run lint`                               | ESLint, fails on any warning                                        |
| `npm run format` / `format:check`            | Prettier (with Tailwind class sorting)                              |
| `npm run check:contrast`                     | Checks every colour pairing on the page against WCAG                |
| `npm run make:images`                        | Regenerates `public/og-image.png` and `public/apple-touch-icon.png` |
| `node scripts/to-webp.mjs <in> <name> [w,w]` | Converts an image to WebP widths (default 800,1600), never upscales |

## Where things live

```
src/data/          All copy and facts. Edit text here, never in components.
  site.ts          Contact facts, hero (incl. banner labels), every section's copy, form, footer
  nav.ts           Navbar and footer links
  making.ts        The four photo tiles after the hero ("Engineered at every stage")
  products.ts      The eight products: name, link slug, image key, short article
  benefits.ts      The six benefits (number, title, text) and the photo in each wheel blade
  process.ts       The five process steps
  fabrics.ts       Fabric guide table and callouts (now on /fabric)
  fabric.ts        The fabric feature: seven layers, facts, specs, credits, /fabric copy
  images.ts        Every image slot, plus the hero banners and their quotes
src/components/    layout/, sections/, ui/ (sections/ProductTile.tsx is one collage tile),
                   fabric/ (FabricLayers and parts shared by both pages), fabric-page/ (/fabric sections)
src/pages/         HomePage.tsx and FabricPage.tsx (fabric.html loads src/fabric-main.tsx)
src/three/         The 3D tensile canopy (cloth simulation, textures, scene)
src/hooks/         useBannerCarousel, useActiveSection, useCountUp, useTilt, useMediaQuery, …
src/lib/           motion tokens, validation, submitEnquiry, smooth scroll, deferred mounting
src/index.css      Design tokens (colours, fonts, radii, shadows) and global CSS
```

## Making tiles

"Engineered at every stage" (`#making`) follows the hero: four photos, each a link to its
section on `/fabric`. Copy, alt text, panel colours and links are in `src/data/making.ts`,
the layout and animation in the `.making-*` rules in `src/index.css`. There are two layouts:

- **Desktop (1024px and up, `MakingMosaicTile.tsx`):** a mosaic with the titles on the photos. A
  tile opens on hover or keyboard focus: its colour sweeps over the photo and the text rises.
- **Phones and tablets (`MakingTile.tsx`):** every photo shows whole and untinted, with its words
  always open on a coloured panel below. Stacked on phones, two by two from 768px.

Under reduced motion everything is open and still.

| Tile | Photo                                 |
| ---- | ------------------------------------- |
| 01   | `public/images/making-yarn.webp`      |
| 02   | `public/images/making-chemistry.webp` |
| 03   | `public/images/making-coating.webp`   |
| 04   | `public/images/making-workshop.webp`  |

The photos were supplied at 1456x819, so that is the largest size served (no 1920px version:
it would only be upscaled). To replace one, save the new WebP under the same name, then run
`node scripts/to-webp.mjs public/images/making-yarn.webp making-yarn 640,1024` for the small
sizes, and update `makingImage` in `making.ts` if the size differs. A missing file leaves a
navy space.

**Check before going live:** the photos look AI-generated and their origin is not recorded. The
workshop one sits beside the words "In our Indore workshop": use a real photo of it if possible.

## Hero banners

The hero shows four photos of fabric being made, supplied by the client on 19 Dec 2026. The
order is the client's choice: finishing, weaving, coating, finished rolls. They are
full-bleed and crossfade every 6.5 seconds. Each has a short quote about the fabric, set as
plain text in the top-right corner (at the bottom on phones), which writes itself in word by
word. Grey arrows step through the photos, next to a pause button: anything that moves on its
own must be stoppable (WCAG 2.2.2). Autoplay also pauses on hover and keyboard focus, stops while the hero is off
screen, and is off for visitors who prefer reduced motion.

Edit the images, alt text and quotes in `heroBanners` in `src/data/images.ts`. Files are
`public/images/banner-<id>-800.webp` and `-1600.webp` (originals 1672x941). The first one
(`banner-finishing`) is preloaded in `index.html`; change that link if the order changes.

**Check before going live:** the photos look AI-generated and their origin is not recorded.
Confirm the client may use them commercially. The quotes speak about the fabric only: they
must never suggest that UNIKQ owns or runs the mill shown.

## Client-supplied photos (not cleared)

Six product cards and the three blog cards use photos the client saved to their Downloads
folder on 13 Dec 2026. None is a UNIKQ project, and their rights are unknown. Several file
names are other companies' pages. Each slot in `src/data/images.ts` keeps
`placeholder: true` and names its source file. **Replace them with UNIKQ's own photos, or
get permission, before going live.**

| Slot              | Source file                                                               |
| ----------------- | ------------------------------------------------------------------------- |
| Car parking       | Car Parking Tensile Structures.jpg                                        |
| Entrance canopy   | Stanford Vision Center – Palo Alto, CA \_ Tension Structures.jpg          |
| Pergola           | roof top seatin.jpg                                                       |
| Umbrella          | Malibu Shade Sails Sydney \_ Shade Sail & Shade Structures.jpg            |
| Amphitheater      | Tensile Umbrella Structure Manufacturer & Supplier in Jammu & Kashmir.jpg |
| Walkway           | Walkway Shade Canopy in Dubai & UAE \_ Pedestrian Walkway … .jpg          |
| Blog: fabric      | download (57).jpg (fabric facade)                                         |
| Blog: sustainable | Conservatory shade sail - Design of the Month - Shade Plus.jpg            |
| Blog: load        | Wedding Dress \_ New Arrivals.jpg (cable-net sail; white frame trimmed)   |

Not used: "Tensile Structure for Swimming Pool Roofing.jpg" (it carries another company's
logo), plus "download (56).jpg" and "Urban Tensile Bridge …" (they look AI-generated, and
neither shows one of the eight products). The blog photos are cropped to the card's 16:10 shape.

The pool and retractable cards use free-licence placeholders from Wikimedia Commons, not
UNIKQ work: shade sails over a splash pool in Budapest (Christo, CC BY-SA 4.0) and a
freestanding retractable awning uploaded by its maker (Schmitz-Werke, CC BY-SA 4.0). Both
are credited in the footer. The retractable card is 4:3 so the whole awning fits.

## Replacing images

1. `node scripts/to-webp.mjs photo.jpg product-pergola 800,1200` writes
   `public/images/product-pergola-800.webp` and `-1200.webp`.
2. In `src/data/images.ts`, set `file`, the real `width`/`height`, `alt`, `source` and
   `photographer` on the slot (e.g. `pergola`). A slot with no `file` shows its drawing.
3. Keep `placeholder: true` for stock or borrowed photos. Set it to `false` only for real
   UNIKQ photos.

Rules: use UNIKQ's own photos, or free-licence stock that you download and host yourself
(never hotlinked). Pinterest is a mood board, not a source.

Useful free-licence searches:
[Pexels "canopy"](https://www.pexels.com/search/canopy/),
[Unsplash "canopy tent"](https://unsplash.com/s/photos/canopy-tent),
[Wikimedia Commons "tensile structures"](https://commons.wikimedia.org/wiki/Category:Tensile_structures).

## Colour

The accent is cyan, set only as tokens in `src/index.css`: `sky` #00CCFF, `sky-soft`
#CCF4FE, `sky-deep` #007A99. Navy #0B2545 is the text on every cyan button and pill; white
text never sits on cyan (1.6:1). On light backgrounds, small text, thin lines, rules and small
icons use `sky-deep`; cyan is for fills, thick bars, large shapes and anything on navy. The
FAQ's sky-soft background is used at 50% over white. `npm run check:contrast` lists every
pairing.

## Logo

Put the official files in `src/assets/`:

- `logo-dark.svg`: navy logo for light backgrounds (navbar)
- `logo-light.svg`: white logo for dark backgrounds (footer)
- `logo-mark.svg`: the canopy mark alone (the preloader draws its strokes)

`src/lib/logo.ts` picks them up automatically. Until then the site shows the text wordmark
"UNIKQ" with a sky rule. Also replace `public/favicon.svg`, which is an interim "U" monogram.
Every spot that needs the logo is marked `TODO(logo)`.

## Connecting the quote form

`src/lib/submitEnquiry.ts` POSTs the form as JSON to `VITE_ENQUIRY_ENDPOINT`:

```bash
# .env.local
VITE_ENQUIRY_ENDPOINT=https://your-endpoint.example/enquiries
```

Any endpoint that accepts JSON works: a form service (Formspree, Basin, Getform), a
serverless function that emails the team, or a CRM webhook. The payload:

```json
{ "name": "", "phone": "", "structure": "", "area": "", "message": "", "source": "unikq-homepage" }
```

A 2xx response shows the success message. While no endpoint is set, the form says that
nothing was sent. It never shows a false "sent" message. **Connect it before launch:** the
form is now the only way to get in touch (see "Contact details" below).

## Contact details (removed)

At the client's request (13 Dec 2026) the site shows **no phone number, WhatsApp, email or
address**: the details in the original brief belonged to another business, not UNIKQ. That
removed the Call and WhatsApp buttons (floating stack and phone bar), the contact list in the
Contact section, the footer's contact column, the WhatsApp fallback in the form, and the
phone, email and address in the structured data (now `Organization`, not `LocalBusiness`).
The phone bar now holds one "Get free quote" button. The hero, footer, page title and share
image no longer name a city or region.

To add UNIKQ's own details later, put them in `site` in `src/data/site.ts` and bring the
buttons back where needed.

## The fabric feature (homepage preview and /fabric)

- All copy, the seven layers, the three facts, the spec rows and both credits are in
  `src/data/fabric.ts`. No number is invented: every spec value and test standard is `null`
  and shows "From datasheet" until it is filled in from the maker's datasheet. When the fire
  or tensile row gets a value, it also appears under the Flame or Pull demo card.
- The illustrations (the hero roll, the four demos, the three shaping drawings) are drawn
  fresh in SVG. In the hero, the sheet the roll lays down is the client's cream knit photo
  (`public/images/texture-roll-fabric.webp`, supplied 19 Dec 2026, origin unverified), tiled
  at half size with mirrored tiles so no seam shows; it is uncovered with a clip that keeps
  pace with the roll, so the knit never stretches. Nothing is taken from the maker's site or brochure.
- **/fabric order, below the hero (unchanged):** What your roof is made of (the homepage
  section, larger, no button) → Where the fabric is made (mill slider + navy band) → What the
  membrane offers (six features) → Where your roof takes shape (workshop slider + cyan band)
  → What it can take → Which fabric to choose → How a tensile structure carries load (the 3D
  model, moved from the homepage) → Specifications → How we shape it → closing.
- **Mill band:** the facts are as published by SRF for its plant, kept in
  `mill` in `src/data/fabric.ts` with the note "Facility details as published by SRF…".
  Nothing on the page says or implies that UNIKQ owns or runs the plant; keep it that way.
- **Workshop band:** the figures are in `src/data/workshop.ts` and are all `null`. A null
  tile is hidden, and the row is hidden while all five are null, so the band shows only
  its heading and paragraph until real figures are supplied. Never fill in a guess.
- **Sliders** (`fabric-page/PhotoSlider.tsx`): 4:5 on phones, 16:10 from 640px (capped at
  88% of the screen height). Cross-fade with a slow 1.05 → 1 zoom, auto-advance every 5 s
  while in view, held while hovered or touched, a pause button in the dots pill, swipe, and
  the arrow, Home and End keys on any control. Slides after the first are mounted only
  when they are next. Reduced motion: first slide, paused, no zoom.
- **Background texture** of "What your roof is made of": `public/images/texture-fabric-weave.webp`,
  a scan of real plain-weave canvas (ambientCG, CC0, listed under footer photo credits),
  blended into the navy with `soft-light` (`.fabric-weave` in `index.css`).
- `/fabric` is a second HTML page (`fabric.html`), not a client-side route, so the homepage
  never downloads it. Cloudflare static assets serve `/fabric` from `fabric.html` with no
  extra setup, and so does `npm run dev` / `npm run preview`.
- Links: on the homepage the nav uses `#section`; on /fabric it uses `/#section`
  (`src/lib/route.ts`). The nav's "Fabric" and "How it works" links open `/fabric` and
  `/fabric#how-it-works`; they are page links, not homepage sections, so they are left out of
  the scroll spy.
- "What your roof is made of" shows the membrane cutaway photo the client supplied on
  19 Dec 2026 (`public/images/fabric-layers-800.webp` / `-1600.webp`, origin unverified),
  with a numbered marker on each of its seven layers (a row of buttons under it on phones).
  The marker positions are `layerY` in `fabricLayersImage` in `src/data/images.ts`;
  re-measure them if the image is replaced.
- Homepage preview: the photo settles in as the section scrolls in. If nobody picks a layer it steps
  01 to 07 every 3 seconds (starting after 04, the default); it stops on the first pick, and a
  Pause button stops it too (needed for WCAG 2.2.2). Under reduced motion it starts paused.
- **Canonical URL and sitemap.** The domain is not known yet, so each page gets a root-relative
  canonical link. Build with the live address to make them absolute and to write
  `dist/sitemap.xml` (listing / and /fabric):

  ```
  SITE_URL=https://www.your-domain.com npm run build
  ```

  Without SITE_URL no sitemap is written, because a sitemap must hold absolute URLs. Add
  `Sitemap: https://www.your-domain.com/sitemap.xml` to `public/robots.txt` at the same time.

- **Placeholders:** every spec value and test standard; all five workshop figures; the
  optional workshop photo for each shaping step (`image: null` in `fabricPage.shape.steps`);
  and all six slider images (below).

### "Our fabric partner" block (SRF)

Sits right after "What your roof is made of" (`fabric-page/PartnerBlock.tsx`,
`PartnerProducts.tsx`; copy in `src/data/partner.ts`). Header band (the block's only H2),
then three parts with an H3 each: SRF's product range (three lines: Tensile Architectural
Membranes, Awnings, Luxury Tent & Pagodas; vertical tabs on desktop, accordion on phones), manufacturing footprint, and textile / coating / lacquering (slider + navy band),
then a cyan hand-over strip whose button scrolls to "How we shape it".

- Facts are as published by SRF and supplied by the client; the wording is new. The block
  credits SRF throughout and never says UNIKQ owns the plant or sells these products.
- **UNIKQ designs, makes and sells its structures; it does not install them.** Keep
  installation, on-site work and install times out of all copy, meta tags and the social
  image (`npm run make:images` rebuilds `public/og-image.png` from
  `scripts/make-social-images.mjs`).
- SRF is shown only as the maker of the fabric. Keep fabrication, installation and any other
  downstream work out of its copy: that part of the story belongs to UNIKQ.
- Every partner slot (`partner-plant`, `partner-weaving`, `partner-coating`,
  `partner-lacquering`, `product-01` to `product-03`) now holds a free-licence Wikimedia
  Commons photo (looms, a jacquard weaving hall, two textile finishing machines with the
  maker's nameplate blurred, airport membrane canopies, terrace awnings, glamping tents),
  credited in the footer and marked "Illustrative image". None shows SRF or UNIKQ, and the
  block names no SRF location. Replace them with photos SRF permits, or UNIKQ's own.
- Every image is a slot in `src/data/images.ts` with `art: 'slot'`: until its file is set,
  it shows a navy panel naming the slot plus the "Illustrative image" chip. Never use images
  from srf.com unless SRF has given written permission. To add one, save it under the file
  name below, then set `file`, `width`, `height`, `source` and `photographer` for the slot
  (keep `placeholder: true` to keep the chip).

| Slot                 | File to supply                          | Where                         | Shows                                      |
| -------------------- | --------------------------------------- | ----------------------------- | ------------------------------------------ |
| `partner-plant`      | `public/images/partner-plant.webp`      | Manufacturing footprint, 16:9 | Plant exterior or aerial view              |
| `partner-weaving`    | `public/images/partner-weaving.webp`    | Textile slider, slide 1       | Weaving hall                               |
| `partner-coating`    | `public/images/partner-coating.webp`    | Textile slider, slide 2       | Coating line                               |
| `partner-lacquering` | `public/images/partner-lacquering.webp` | Textile slider, slide 3       | Lacquering / printing line                 |
| `product-01`         | `public/images/product-01.webp`         | Product range panel, 4:3      | Tensile Architectural Membranes (DURATENS) |
| `product-02`         | `public/images/product-02.webp`         | Product range panel, 4:3      | Awnings (FABAWN)                           |
| `product-03`         | `public/images/product-03.webp`         | Product range panel, 4:3      | Luxury Tent & Pagodas                      |

### Slider images still to supply

No photo could be downloaded while building, so each slide shows a line drawing on a navy
panel with an "Illustrative image" chip. To add a photo: download it from Unsplash or Pexels
(never from SRF's or any other company's website, never hotlinked), save it as WebP (max
1920px wide) in `public/images`, and fill in `file`, `width`, `height`, `source` and
`photographer` for its slot in `src/data/images.ts`. Keep `placeholder: true` for stock
photos (the chip stays); set it to `false` for UNIKQ's own photos (the chip goes). The
workshop slides should become UNIKQ's own photos.

| Slot              | Shows                                     | Search terms                                                             |
| ----------------- | ----------------------------------------- | ------------------------------------------------------------------------ |
| `millWeaving`     | Weaving hall, white fabric rolls on looms | industrial weaving loom, textile mill looms, fabric roll loom            |
| `millCoating`     | Coating line                              | textile coating machine, fabric coating line, industrial textile rollers |
| `millRolls`       | Finished white rolls in a warehouse       | white fabric rolls warehouse, textile rolls stack, fabric bolts factory  |
| `workshopCutting` | Cutting table                             | fabric cutting table, textile cutting factory, industrial cutting table  |
| `workshopWelding` | Membrane welding                          | PVC fabric welding, tarpaulin welding machine, high frequency welding    |
| `workshopSteel`   | Steel fabrication                         | steel fabrication welding, welder steel beam, metal workshop sparks      |

## Decisions I made where the brief was silent

**Hero**

- The banner backdrop has scroll and pointer parallax and a slow push-in, and is revealed
  by a navy wipe (transform only).
- The navy scrim is light. It is dense only behind the text column (left on desktop, top on
  phones) and in the quote corner, so the photos stay clear. Text carries a soft navy shadow
  (`text-legible`) so it stays readable over bright photos.
- The quote card with counter and previous/next buttons was removed at the client's
  request. The pause button remains for accessibility.
- The hero eyebrow is paper white, not sky, because it sits over photos. The hero CTAs rise
  behind a clip instead of fading: a fade blends the sky button into the navy while it runs.
- The hero curve below is mist, so it flows into Products.

**Products (collage)**

- The eight products sit in independent masonry columns, so a short tile never leaves a gap
  under it: three columns on desktop (the heading tops the first), two on tablets and
  phones. Phones show four products (`PHONE_FIRST` per column) as small tiles with just the
  name, one column wider and the other starting lower; "View all products" opens the other
  four in place, because there is no `/products` page yet. The tables are `COLUMNS` and `TILES` in `src/components/sections/Products.tsx`.
- On desktop the second and third columns start lower and drift at different speeds as you
  scroll (not under reduced motion).
- Each tile is one link, labelled by the product name and described by its short article. The
  article shows on hover or focus. On touch tablets and under reduced motion it
  is always visible, and the navy gradient then covers the whole tile so the text stays
  readable.
- The articles describe what each product is. They contain no figures or claims. The "U"
  badge is a stand-in for the logo mark.

**Benefits (photo wheel)**

- One SVG wheel of six blades, each a window onto its own photo, with a white hub. The hub
  shows the active benefit's number and title. The wheel is the same on every screen; only
  its size changes.
- The tour moves by itself: 1.2s after the wheel comes on screen, then every 3.5s, the next
  blade lifts and gets a cyan outline, the other five go pale, its number disc turns cyan
  and grows, and the hub and caption change. It runs only while the wheel is on screen. It
  does not pause for the mouse (the section is so wide the pointer is nearly always over it),
  only for keyboard focus. Picking a blade or a benefit stops it for good. A Pause/Play
  button sits under the wheel (WCAG 2.2.2). Under reduced motion it starts paused.
- On desktop (1024px and up) the six benefits sit around the wheel, each beside its own
  blade: 01-03 down the right, 06-04 down the left, the top and bottom ones leaning in to
  follow the circle. The active one is outlined, with a cyan bar showing time to the next
  step. On phones and tablets a caption sits under the wheel, with the list below it.
- Blades, discs and list items are buttons (`aria-pressed`); arrow keys, Home and End move
  round the wheel, and Escape clears it. The live region is silent while the tour plays.
- **The photos are placeholders** from Wikimedia Commons, none of them UNIKQ work. Their
  licences require credit: it is in the footer's collapsed "Photo credits" line, which lists
  every free-licence photo on the page. Keep it while they are used. Photo 06
  shows a roof being taken down, not put up. To replace one, add the webp to
  `public/images`, update `benefit01`-`benefit06` in `src/data/images.ts`, and set
  `fit` in `src/data/benefits.ts` if the blade should show a different part of it.

**Blog (articles open in place)**

- Clicking a card grows it to fill the screen: its frame, photo and title move into place
  (shared layout animation) and the article fades in below. Escape, the close button or a
  click on the dim backdrop shrinks it back, and focus returns to the card. The page behind
  is locked while it is open, and Tab stays inside the article.
- The article text is in `src/data/blog.ts`. It uses only facts already on the site (fabric
  guide, benefits, how it works). The fabric article shows the same
  comparison table as the Fabric guide. Reading time is worked out from the word count.
- Each article ends with "Get free quote", which closes it and scrolls to the form, and a
  link to the related section (the fabric article links to /fabric#compare).

**Fabric guide** (moved to /fabric, section "Which fabric to choose", id `compare`)

- On phones the table scrolls sideways. Choosing PVC, PVDF or PTFE slides it so that
  fabric's column sits beside the property names, which stay pinned on the left.

**Why us**

- Navy section with a 12% sky glow and a faint grid that drifts with scroll. The tiles are
  glass with a sky border; a light travels round each border once every 6s, each tile
  starting at a different point. Tiles lift 6px and glow on hover or keyboard focus, and a
  spotlight follows a mouse pointer (never on touch).
- The two stats count up once. Their size is `clamp(56px, 6vw, 84px)`, capped at 11.5vw so
  "800+" still fits its tile on 360-390px phones (about 41px there).
- "UNIKQ" in the heading, and "One team" and "clear pricing" in the paragraph, are
  highlighted. The phrases are listed in `whyUs` in `src/data/site.ts`.
- The process timeline below was recoloured for the navy background.
- Under reduced motion the borders are plain sky: nothing travels, counts or drifts.

**How it works (3D)** (on /fabric, id `how-it-works`)

- The cloth is a Verlet simulation with pre-stress, settled before first paint. Load path is
  on by default; wind runs from Calm to Strong.
- Labels are a projected DOM overlay instead of drei `<Html>`, which failed to render the first
  label.
- three.js is pinned to 0.182: React Three Fiber 9.8 still uses `THREE.Clock`, which three
  r183 deprecates with a console warning. Shadows use `percentage`, because PCFSoft was
  removed.
- The scene is a lazy chunk (about 250 kB gzipped). It loads only when the section is within
  600px of the viewport, and stops rendering off screen. Vite's chunk-size warning limit is
  raised to 1000 kB for that chunk only. WebGL support is checked at that moment too, not on
  page load.
- Visitors with reduced motion, or without WebGL, see a static SVG diagram instead.
- The 3D materials (steel, concrete, warm key light) use colours outside the brand palette,
  so they read as real materials.

**Other sections**

- In Why us, the last two tiles span two columns.
- Section edges fade into each other with gradient bands.
- The FAQ accordion animates its height, as the brief asked.
- Contact is styled as a sketchbook page:
  - graph-paper ground and pencil drawings of canopies with dimensions;
  - a pencil underline under the heading, and a "Start here" note with an arrow to the form;
  - masking-tape strips, and pencil outlines on the form and each field.
  - Field outlines turn sky on focus and red on error. The real border stays transparent,
    except in Windows high-contrast mode.
- Services in the footer are plain text, since there are no service pages yet.
- The floating "Top" button's label opens with a clip-path reveal. On phones a bottom bar
  holds one "Get free quote" button, hidden while the form is on screen.
- Structured data (Organization and FAQPage JSON-LD) is generated at build time from
  `src/data` by a small Vite plugin, so it can never drift from the page copy.

**Performance**

- Sections below the hero mount one per idle task (`src/lib/deferredMount.ts`) instead of all
  in the first render. Content is unchanged. An in-page link or a deep link (`/#faq`) mounts
  everything first and then scrolls.
- The preloader's state lives in its own wrapper. When it finishes, only the components that
  read it re-render, not the whole page.
- The preloader runs once per session and was shortened to about 2.1s. It never runs under
  reduced motion.
- Sketch strokes are generated only near the viewport and drawn with one CSS keyframe, not
  ~50 animated components.

## Testing done

These checks ran in headless Chrome against `npm run preview`:

- **Widths:** 360, 390, 768, 1024, 1440 and 1920px, plus reduced motion at 1024 and 1440px.
- **Layout:** no horizontal scroll; one h1, eight h2s, every section labelled; all tap
  targets at least 44px.
- **Behaviour:** no console errors or warnings; every reveal ends visible; the stat reaches "800+"; JSON-LD is present. The benefits tour advances, holds on hover, pauses, stops
  when a benefit is picked, and stays still under reduced motion. No product tiles overlap,
  and every photo loads.
- **3D:** all four model labels render inside the canvas. Under reduced motion the static
  diagram shows instead.
- **Build:** `npm run build` has zero TypeScript errors, zero lint warnings and no build
  warnings. `npm run check:contrast` passes for every pairing in use.

Lighthouse 12, mobile, three runs on the final build:

| Category       | Scores     |
| -------------- | ---------- |
| Performance    | 83, 91, 90 |
| Accessibility  | 100        |
| Best Practices | 100        |
| SEO            | 100        |

Scores varied with load on the test machine, so re-run on the deployed site. Speed Index
(about 5s) is the weakest metric, because the first-visit preloader covers the page.

Still to do by hand: a keyboard-only pass and a screen-reader pass in a real browser.

The v1 build is backed up at `d:\unikq-v1-backup`.
