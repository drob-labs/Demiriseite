# Demiri Trockenbau UG – Website (Concept B · Light Architectural)

Build the marketing website for **Demiri Trockenbau UG**, a German interior-construction company
(Trockenbau, Dämmung, Sanierung, Bodenverlegung). Instagram: https://www.instagram.com/demiri.trockenbau.ug/
Brand claim: **"Alles aus einer Hand."** All site copy is **German**.

The look is "Light Architectural": light concrete ground, near-black ink, one deep-blue accent,
wide bold uppercase headlines, thin 1px hairlines, square corners (no rounded cards), lots of space.
It must feel premium, calm and precise – never busy.

---

## Tech stack

- **Astro** (static output) + **Tailwind CSS**. Minimal client JS (mobile menu + form only).
- TypeScript, Prettier.
- Images through Astro `<Image>` (AVIF/WebP, responsive `srcset`, lazy below the fold).
- **Fonts self-hosted** (via `@fontsource-variable/archivo` and `@fontsource-variable/inter`),
  never loaded from fonts.googleapis.com – German GDPR (DSGVO) issue.
- No cookies, no trackers by default. If analytics are added later: cookieless only (e.g. Plausible).
- Deploy target: Vercel. Contact form via a Vercel serverless function (Astro API route with
  `@astrojs/vercel` adapter, `output: 'hybrid'`/server for that route only) that sends mail through
  Resend (env: `RESEND_API_KEY`, `CONTACT_TO`). Honeypot field + basic server-side validation.

## Design tokens (put in tailwind.config + CSS variables)

| Token        | Value      | Use                                   |
|--------------|------------|---------------------------------------|
| `ground`     | `#F3F3F1`  | page background                       |
| `surface`    | `#FFFFFF`  | services band, form card              |
| `ink`        | `#121417`  | text, dark band, outline buttons      |
| `muted`      | `#5E636B`  | secondary text (6:1 on ground)        |
| `line`       | `#DCDCD8`  | hairlines, image placeholders         |
| `field`      | `#C4C4BF`  | input borders                         |
| `accent`     | `#1D4ED8`  | primary buttons, numbers, eyebrow     |

- Radius: **0** everywhere.
- Container: `max-width: 1320px`, horizontal padding 40px (20px on mobile).
- Section vertical padding: 110px desktop / 72px mobile.
- Hairlines: 1px `line`; strong rules: 1.5px `ink`.

### Typography

- **Display / headings:** Archivo variable, `font-stretch: 112–118%`, weight 800, UPPERCASE,
  letter-spacing −0.02em, line-height ~1.0.
  - H1: 76px desktop → 44px mobile (use `clamp()`).
  - H2: 54px → 36px.
  - H3 (cards): Archivo 26px / 700, normal case.
- **Body:** Inter 400–600. Lead 19px/1.6, body 15–17px/1.6–1.65.
- **Eyebrow labels:** Inter 13px / 600, letter-spacing 0.22em, uppercase, `accent`.
- Numbers on service cards: Archivo 15px / 700, `accent`, two digits ("01").

### Buttons

- Primary: `accent` bg, white text, 58px high, 32px side padding, 16px/600, optional arrow icon →.
- Secondary: transparent, 1.5px `ink` border, `ink` text, same size.
- On dark band: `ground` bg, `ink` text.
- All interactive targets ≥ 44px. Visible focus ring (2px accent, 2px offset).
- Hover: primary darkens (`#1E40AF`); secondary fills `ink` with `ground` text. 150ms ease.

### Icons

Inline stroke SVGs (2px stroke). Logo mark in header = small house outline in `accent`
(roof + walls + small window), followed by wordmark **DEMIRI** (800) **TROCKENBAU** (500, muted).
Replace with the client's real logo file (SVG) when delivered.

---

## Page structure (single page `/` + `/impressum` + `/datenschutz`)

### 1. Header (sticky, `ground` bg with 1px bottom line after scroll)
- Left: logo. Center/right: nav – Leistungen · Referenzen · Karriere · Kontakt (anchor links, smooth scroll).
- Right: outline button with phone number `[TELEFON]` (tel: link).
- Mobile: hamburger → full-screen overlay menu, large uppercase Archivo links, phone button at bottom.

### 2. Hero (two columns, stacks on mobile)
- Left column (text, vertically spaced between top and bottom):
  - Eyebrow: `TROCKENBAU · DÄMMUNG · SANIERUNG · BÖDEN`
  - H1: `Alles aus einer Hand.`
  - Lead: `Präziser Innenausbau für Neubau, Umbau und Renovierung – von der ersten Gipskartonplatte bis zum fertigen Parkett.`
  - Buttons: **Angebot anfragen →** (primary, #kontakt) · **Referenzen** (secondary, #referenzen)
- Right column: tall photo (min-height 620px desktop, 4:5 on mobile) – herringbone-parquet attic photo.
- Subtle entrance: text fades up 12px, image reveals with a clip-path wipe. Respect `prefers-reduced-motion`.

### 3. Leistungen (white band with top/bottom hairline)
- Header row: H2 `Leistungen` left; right: `Alle Gewerke des Innenausbaus aus einer Hand – ein Ansprechpartner, ein Zeitplan.`
- Grid of 6 cells, 3 columns desktop / 2 tablet / 1 mobile, separated by 1px hairlines
  (outer border top+left on grid, each cell right+bottom). Each cell: number, H3, one line text.
  Hover: cell background `ground`, number slides right 4px.
  1. **Trockenbau & Gipskarton** – Trennwände, Vorsatzschalen, abgehängte Decken und Lichtvouten.
  2. **Dämmung** – Wärme- und Schallschutz für Wände, Decken und Dach.
  3. **Sanierung** – Entkernung und Neuaufbau von Bestandsräumen.
  4. **Neubau** – Kompletter Innenausbau für neue Häuser und Wohnungen.
  5. **Umbau & Renovierung** – Neue Grundrisse und Modernisierung bestehender Räume.
  6. **Bodenverlegung** – Parkett, Fischgrät, Vinyl und Laminat.

### 4. Referenzen (id `referenzen`)
- H2 `Referenzen`.
- 3 project cards in a row (stack on mobile): portrait image 3:4, below a 1.5px ink rule,
  then caption row: project title (600) left, category (muted) right.
  - Dachgeschossausbau – Parkett
  - Deckenvoute mit LED – Trockenbau
  - Komplettsanierung – Sanierung
- Click opens a lightbox gallery for that project (keyboard + swipe, Esc closes).
- Optional (phase 2): a before/after comparison slider for one project.
- Projects come from a content collection `src/content/projects/*.md` (title, category, cover, images[]),
  so new projects can be added without touching components.

### 5. Statement band (dark)
- `ink` background, `ground` text.
- Big Archivo uppercase line (44px → 28px): `Ein Team. Ein Ansprechpartner. Vom Rohbau bis zum fertigen Boden.`
- Right: button **Projekt besprechen** (ground bg).

### 6. Karriere (id `karriere`)
- Box with 1.5px ink border, padding 48px.
- H2 (34px) `Jetzt Verstärkung gesucht (m/w/d)` + text `Trockenbauer, Bodenleger und Helfer – bewerben Sie sich bei uns.`
- Button **Jetzt bewerben** (primary) → opens contact form with "Bewerbung" preselected
  (or mailto if the client prefers).

### 7. Kontakt (id `kontakt`)
- Left: H2 `Kontakt`, text `Beschreiben Sie Ihr Vorhaben – wir melden uns zeitnah mit einem Termin zur Besichtigung.`
  Then a definition list with small uppercase labels: TELEFON `[TELEFON]`, E-MAIL `[E-MAIL]`, EINSATZGEBIET `[REGION]`.
- Right: white form card (1px line border, 40px padding):
  Name, E-Mail (two columns), Telefon (optional), Leistung (select: Trockenbau & Gipskarton, Dämmung,
  Sanierung, Neubau, Umbau & Renovierung, Bodenverlegung, Bewerbung, Sonstiges), Nachricht (textarea),
  checkbox for privacy consent linking to /datenschutz, submit **Anfrage senden** (full-width, ink bg).
- Real `<label>`s, inline validation messages in German, success and error states.

### 8. Footer
- 1px top line. `© {year} Demiri Trockenbau UG` left; Instagram · Impressum · Datenschutz right.

### Legal pages
- `/impressum` and `/datenschutz` with simple text layout (max-width 760px). Content comes from
  the client (placeholders until then). Both are legally required in Germany.

---

## Quality bar

- Lighthouse ≥ 95 on all four scores, mobile.
- WCAG 2.1 AA: contrast, focus states, semantic landmarks, alt texts in German.
- Fully responsive from 360px up; no horizontal scroll.
- SEO: German `<title>`/meta per page, Open Graph image, `sitemap.xml`, `robots.txt`,
  JSON-LD `LocalBusiness` (name, telephone, address, areaServed, sameAs Instagram) filled from one
  `src/config/site.ts` file that also holds phone, email, region, address.
- No lorem ipsum, no invented reviews or numbers. Missing facts stay as `[PLACEHOLDER]` in `site.ts`.

## Open items from the client

- Phone, email, address / service area, Impressum data (Geschäftsführer, register number, address)
- ~~Logo as SVG / high-res PNG~~ – delivered in `/brand`. Web variants are generated by
  `npm run logos` (`scripts/build-logos.mjs`): `public/brand/logo-light.svg` (dark steel, for light
  backgrounds), `logo-dark.svg` (original), favicon, apple-touch-icon, OG image.
- High-resolution project photos (originals, not Instagram screenshots), incl. before/after pairs.
  Interim: hero and `src/assets/projects/*` are **Unsplash stock photos** for the client
  presentation (sources in `src/assets/PHOTO-CREDITS.md`). Projects carry `stock: true` and the
  production build prints a warning while any do – Referenzen must show real projects at launch.
- Domain name

## Working order

1. Scaffold Astro + Tailwind, tokens, fonts, `site.ts`, layout, header/footer.
2. Hero → Leistungen → Referenzen → Statement → Karriere → Kontakt.
3. Contact API route + Resend, validation, honeypot.
4. Legal pages, SEO, JSON-LD, sitemap.
5. Responsive + a11y pass, Lighthouse check, deploy preview to Vercel.
