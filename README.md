# Baybars Yardım — Engineering Portfolio

Personal engineering portfolio for **Baybars Yardım** (electronics, embedded systems, software).
Static site: HTML5 + CSS3 + vanilla JavaScript. No build step, no dependencies, no backend.

- Live URL: https://ysrabyab.github.io/
- GitHub profile: https://github.com/Ysrabyab
- Repository: https://github.com/Ysrabyab/Ysrabyab.github.io

---

## 1. File structure

```
/
├── index.html                  # Single page: all sections + SEO/OG metadata + JSON-LD
├── assets/
│   ├── css/style.css           # All styles (design tokens at the top of the file)
│   ├── js/main.js              # TR/EN dictionary, nav, scroll reveal, header state
│   ├── images/                 # Project card visuals (SVG) + og-cover.png
│   └── icons/favicon.svg       # Vector favicon (used as SVG + apple touch icon)
├── favicon.ico                 # Classic favicon (16–64 px)
├── robots.txt                  # Crawl rules + sitemap reference
├── sitemap.xml                 # Sitemap with tr / en hreflang alternates
└── README.md                   # This document
```

Everything is served as static files. There is nothing to compile or install.

## 2. Local preview

Open `index.html` directly in a browser, or start a static server so that
root-relative behaviour (robots.txt, sitemap.xml) matches GitHub Pages:

```powershell
# Python 3 (any recent version)
python -m http.server 8000
# then open http://localhost:8000/
```

## 3. Deploying to GitHub Pages

The site is expected to live in the repository **`Ysrabyab/Ysrabyab.github.io`**,
which GitHub Pages serves from the repository root of the `main` branch.

1. Clone the repository (or create it if it does not exist yet):

   ```powershell
   git clone https://github.com/Ysrabyab/Ysrabyab.github.io.git
   cd Ysrabyab.github.io
   ```

2. Copy the contents of this project into the repository root (so that
   `index.html` sits at the top level).

3. Commit and push:

   ```powershell
   git add .
   git commit -m "Add engineering portfolio site"
   git push origin main
   ```

4. Verify the Pages settings: repository → **Settings → Pages** →
   *Source* = `Deploy from a branch`, *Branch* = `main`, *Folder* = `/ (root)`.

5. Wait for the deployment to finish, then check https://ysrabyab.github.io/.

Notes:
- The repository name must be exactly `Ysrabyab.github.io` for the site to be
  served at the root of the `ysrabyab.github.io` domain.
- If you rename or move the repository, update the absolute URLs in
  `index.html` (canonical, Open Graph, JSON-LD), `robots.txt` and `sitemap.xml`.

## 4. Day-to-day maintenance

### 4.1 Add a project card

Copy an existing `<article class="card project-card reveal">` block inside
`.project-grid` in `index.html` and edit it. Each card contains:

| Element | Purpose |
| --- | --- |
| `assets/images/…svg` + `alt` | Card visual (any 16:9 image works; SVG keeps it lightweight) |
| `data-i18n-alt="pX.alt"` | Translated alt text |
| `.badge` + `data-i18n="pX.status"` | Status label (`badge--published`, `badge--dev`, `badge--research`) |
| `data-i18n="pX.meta"` | Project type / technologies line |
| `.project-title` | Name (not translated when it is a proper name; drop `data-i18n` for those) |
| `data-i18n="pX.desc"` | Short description |
| `.tag-list` | Technology tags (plain text, no translation needed for names) |
| `.link-arrow href` + `data-i18n="pX.link"` | External link (repository URL, `target="_blank" rel="noopener noreferrer"`) |

Then add the matching keys to **both** `tr` and `en` dictionaries in
`assets/js/main.js` (keys such as `p5.status`, `p5.meta`, `p5.title`,
`p5.desc`, `p5.alt`, `p5.link`).

### 4.2 Remove a project

Delete the `<article>` block from `index.html` and delete its `pX.*` keys from
both dictionaries in `main.js`.

### 4.3 Update text, skills, navigation

- Turkish text lives directly in `index.html` (default language, also works
  with JavaScript disabled).
- English text lives in the `en` dictionary in `assets/js/main.js`.
- Skills are the `.skill-item` list items; `is-core` = active working area,
  `is-focus` = developing interest.

### 4.4 Replace the placeholders

Search for these before going live (they are intentional placeholders):

| Placeholder | Where | Action |
| --- | --- | --- |
| `email@example.com` | `index.html` → Contact section (`href="mailto:…"` and the visible `.contact-text`) | Replace with the real address; update the `mailto:` subject text if desired |
| Social link template | `index.html` → commented-out LinkedIn card | Fill in and uncomment only if the profile really exists |
| `og-cover.png` | `assets/images/` | Optional: replace with your own 1200×630 cover image |

Do not invent email addresses, social accounts, job titles, certifications or
project results. The project status labels must reflect reality.

### 4.5 Regenerating the favicon and cover image

`favicon.ico` was generated from the design of `assets/icons/favicon.svg`, and
`assets/images/og-cover.png` is a 1200×630 social preview image. If you change
the brand colours, regenerate both with .NET `System.Drawing` from PowerShell:

```powershell
# favicon.ico (16, 32, 48, 64 px frames) — adjust the script to your taste
Add-Type -AssemblyName System.Drawing
```

Or simply export `favicon.ico` / `og-cover.png` from a vector editor using
`assets/icons/favicon.svg` as the source.

## 5. SEO configuration

Already implemented in `index.html`:

- Descriptive `<title>` and `<meta name="description">` for both languages
  (updated dynamically when the language changes).
- `<link rel="canonical">` plus `hreflang` alternates (`tr`, `en`, `x-default`).
- Open Graph and Twitter Card metadata with a 1200×630 image.
- Semantic HTML landmarks (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`).
- Heading hierarchy: one `h1` (hero), `h2` per section, `h3` for cards.
- `JSON-LD` `Person` structured data.
- `robots.txt` and `sitemap.xml`.

### Google Search Console

1. Add the property `https://ysrabyab.github.io/` (URL prefix).
2. Choose verification by **HTML tag** and paste the provided `<meta …>` tag
   into the `<head>` of `index.html`, just after the `theme-color` meta tag.
   Alternatively use the domain-verification TXT record route.
3. Submit `sitemap.xml` under *Sitemaps*.

SEO work improves discoverability but does not guarantee ranking or indexing.

## 6. Performance, accessibility, privacy

- No external fonts, CSS/JS frameworks, trackers or CDN requests; system fonts
  are used for a fast first paint and offline resilience.
- Project visuals are SVG (very small), the cover image is the only raster asset.
- Keyboard support: skip link, focus-visible outlines, `Esc` closes the mobile
  menu, `aria-expanded` / `aria-pressed` states are maintained.
- `prefers-reduced-motion: reduce` disables animations and smooth scrolling.
- No cookies, no analytics, no personal data collection.

## 7. Language support

- Turkish is the default and lives in the markup.
- The language selector writes the choice to `localStorage` and to the `?lang=`
  query parameter (`?lang=en`), so links can be shared per language.
- Runtime machine translation is deliberately not used; both languages are
  maintained by hand in `main.js`.

## 8. Acceptance checklist

- [ ] Site loads at https://ysrabyab.github.io/
- [ ] All navigation links work on desktop and mobile
- [ ] TR and EN both render correctly, including `<html lang>` and meta tags
- [ ] Project 1 links to https://github.com/Ysrabyab/ESP32_C3_LCD_1in47
- [ ] No broken images or missing resources (check the browser console/network tab)
- [ ] Placeholders from section 4.4 replaced
- [ ] Pages deployed with *Source: Deploy from a branch → main → / (root)*
