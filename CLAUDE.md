# CLAUDE.md

**MY INSTRUCTIONS:**
- Never alter git commits, push, or run git commands yourself
- Never alter git yourself
- Ask me before removing any file
- Never build nor serve Jekyll yourself
- Never execute the test script yourself
- Never mention Claude in git comments nor files
- **Never commit without explicit instruction** — implement, test, report, then wait
- Use **J3ZZ** (not Jérôme Li Thiao Té nor JLTT) throughout the project for consistency
- Respect the naming convention before even passing the tests

---

## Project Editorial Guidelines

### Career Narrative
J3ZZ's career arc: violinist/musician (2008–2015) → film composer/performer (2013–2020) → new media artist (2016–present, accelerating). The website reflects this evolution — foregrounding the new media identity while honoring the musical foundation.

### Three Professional Identities (in priority order for new commissions)
1. **New Media Artist** — Installations, sensor-driven interactive works (IRIS, Vibrotanica, Unbalanced Forces, Park in Progress)
2. **Composer & Producer** — All compositional work: film scores, soundtracks, releases, installation soundscapes
3. **Performer** — Violinist, electronic musician, laserist (Racines & Résonances, Sur le fil, ensemble collaborations)

### Key Distinction: Vibrotanica vs. Racines & Résonances
- **Vibrotanica** — Future interactive installation (currently unpublished, `published: false`). Work in progress using bioelectrical sensors to capture plant bio-signals.
- **Racines & Résonances** — Immersive live audiovisual performance (released, performed since 2019, `published: true`). A mature touring show that demonstrates biosonification with plants and synthesizers.

### Publishing & Status Fields
- `published: true` = appears on public site
- `published: false` = hidden from site, preserved in repository
- **Never delete files** — unpublish instead
- `status` field in front matter classifies work: `major` (flagship), `minor` (real work, lower weight), `archived` (complete, intentionally hidden), `draft` (in progress)
- **Titles must be unique** — if you have duplicate/archived versions of the same work, use `[Archive YYYY]` suffix and unique `work_id` to distinguish them

### Event Calendar Rules
- **Only publish events where J3ZZ is the author/leader/co-leader**
- Member-only appearances (Buddha Bar, Willany Léo, etc.) → `published: false`, `status: archived`
- **Every city mention in prose/descriptions must be followed by country in parentheses**, e.g. "Budapest (Hungary)", "Paris (France)", "Saint-Denis (Réunion Island)"

### Portfolio Grid Purpose
The grid answers: "What does J3ZZ make?" Start with installations (new media identity), then performances and significant films, then releases. Not a complete diary.

---

## SEO Best Practices

The site implements comprehensive SEO with special attention to:

### Bilingual (EN/FR) Content
- All pages with `lang_alternate` in front matter automatically emit `<link rel="alternate" hreflang="...">` tags in the `<head>`
- Each EN/FR page pair signals the alternate language version to Google
- `hreflang="x-default"` points to the homepage

### Robots & Indexing
- Pages can opt-out of indexing via `noindex: true` in front matter
- Currently applied to: `404.html`, `_pages/privacy.markdown`, `_pages/licensing.markdown` (and FR equivalents)
- Default: all pages are `index, follow`

### Structured Data
- Portfolio works emit `CreativeWork` (overrides jekyll-seo-tag default)
- Artworks emit `VisualArtwork` (overrides jekyll-seo-tag default)
- Both include breadcrumb schemas for enhanced search result display
- Both include `license`, `usageInfo`, `copyrightNotice`, and `creditText` fields sourced from `site.license_url`/`site.copyright_notice`
- Configured via `seo.type` defaults in `_config.yml`
- The homepage (`page.url == "/"`) and both bio pages (`page.page_type == "bio"`) additionally emit a top-level `Person` schema (name, `sameAs` from `_data/social.yml`, description, image) — an E-A-T/Knowledge Panel signal, independent of the per-work `author`/`creator` sub-objects above

### Image Performance
- All `<img>` tags include `loading="lazy"` for deferred image loading
- Improves page load performance by deferring off-screen images until viewport approach
- Applied to: hero images, grids, logos, gallery images, bio photos
- Hero and gallery images are served as WebP via `<picture>`/`<source>` with the original JPEG/PNG as fallback — see `docs/IMAGE-NAMING-CONVENTION.md` → "WebP Generation" and the AI-Scraping & Rights Protection Workflow section below (`scripts/generate-webp.sh`)

### App Manifest
- `site.webmanifest` (repo root, Liquid-processed like `404.html`) declares `name`/`short_name`/`description` from `_config.yml`, `theme_color`/`background_color`, and an icon pointing at `assets/bio/logo-square.png`
- Linked from all three layouts via `<link rel="manifest">` + `<meta name="theme-color">`
- `logo-square.png` is a true 1000×1000 square (wordmark centered on its own bounding-box center, ~25% padding each side), safe for favicon, apple-touch-icon, and PWA home-screen install use cases.

**For details:** See [Architecture > SEO Architecture](docs/architecture.md)

---

## AI-Scraping & Rights Protection Workflow

The site asserts a machine-readable opt-out of AI/LLM training use, at multiple layers, per Article 4(3) of the EU Digital Single Market Directive (2019/790). This is separate from ordinary search-engine SEO (above) — search indexing stays fully enabled; only AI-training use is opted out.

**Layers:**
1. **`robots.txt`** (repo root) — `Disallow: /` blocks for ~20 known AI-training crawlers (`GPTBot`, `CCBot`, `ClaudeBot`, `Google-Extended`, `Bytespider`, `PerplexityBot`, etc.), while `User-agent: * / Allow: /` stays untouched so normal search indexing is unaffected. Do not add bare `Applebot`/`Googlebot` disallows — only the `-Extended`/AI-specific variants.
2. **Meta tag** — `_includes/seo.html` emits an unconditional `<meta name="robots" content="noai, noimageai">` on every page (separate from, and in addition to, the standard indexing `<meta name="robots">` tag).
3. **Structured data** — `license`/`usageInfo`/`copyrightNotice`/`creditText` fields in the JSON-LD blocks (see Structured Data above), sourced from `_config.yml`'s `copyright_notice` and `license_url` keys.
4. **Licensing & Rights page** — `_pages/licensing.markdown` + `_pages/fr-licensing.markdown` (`/licensing/`, `/fr/licensing/`), given the same discreet treatment as the Privacy Policy: `noindex: true`, linked only from the footer (all three layouts), no main-nav entry. States the TDM opt-out explicitly and distinguishes it from the bio-gallery press photos (which remain intentionally downloadable for press/media use).
5. **Embedded image metadata** — `scripts/embed-image-rights.sh` writes IPTC/XMP rights-reserved + "not licensed for AI/ML training" tags (`XMP-xmpRights:Marked`, `XMP-xmpRights:WebStatement`, `IPTC:CopyrightNotice`, `XMP-dc:Rights`) into image files via `exiftool`. This is the most robust layer — it travels with the file itself even if downloaded or copied, unlike `robots.txt` which only stops crawlers that choose to respect it.

**Automation — fully local, no CI changes:**
- A Lefthook `pre-commit` command (`embed-image-rights` in `lefthook.yml`) automatically runs `embed-image-rights.sh` on any staged `assets/**/*.{jpg,jpeg,png}` file, then re-stages the modified file (`stage_fixed: true`) — every future commit touching an image gets it protected with no manual step. This matches the project's existing convention (`lefthook.yml`'s own header comment: *"GitHub Actions only builds and deploys — it does NOT run tests. These hooks are your ONLY safety net."*) — this hook lives in Lefthook, not `.github/workflows/jekyll.yml`.
- `scripts/process-artworks.sh` also calls `embed-image-rights.sh` directly after generating each `thumbnail.png`/`print.png`.
- Both paths no-op gracefully (warn, don't block) if `exiftool` isn't installed locally. Install with `sudo apt-get install libimage-exiftool-perl` (or `brew install exiftool`).
- **One-time backfill required** for images already committed before this system existed (the hook only catches future commits): run `./scripts/embed-image-rights.sh assets/` once, locally.
- `scripts/generate-webp.sh` (WebP performance pipeline, see [Code Quality](docs/code-quality.md)) also embeds this same rights metadata into every `.webp` it generates, via the same `embed-image-rights.sh`. It's wired into the identical Lefthook pattern: a `generate-webp` pre-commit command (`lefthook.yml`) runs on any staged `assets/**/*.{jpg,jpeg,png}` (excluding `assets/concepts/**`, standalone HTML bundles that never reference `.webp`) with `--stage`, so new images automatically get a rights-protected `.webp` sibling generated and committed alongside them. No-ops gracefully if `cwebp` isn't installed (`sudo apt-get install webp`). One-time backfill for pre-existing images: `./scripts/generate-webp.sh` once, locally.

**Explicitly out of scope** (visual/infra decisions requiring separate sign-off, not implemented): watermarking gallery images; fronting GitHub Pages with a CDN/proxy (e.g. Cloudflare) for actual request-time bot blocking — `robots.txt` only works on crawlers that choose to respect it, and GitHub Pages has no native mechanism to block ones that don't.

---

## Confidential Concept Dossiers (`assets/concepts/`)

Everything under `assets/concepts/` is **unlisted**: reachable only by people who were given the URL, never linked or indexed.

- **Never link** to `assets/concepts/` from any page, nav, sitemap, `_data/` file or work front matter. `generate-sitemap.rb` only scans `_pages/`, `_portfolio/`, `_artworks/` etc., so concepts never appear in `sitemap.xml`.
- **Do not add `assets/concepts/` to `robots.txt`** — `robots.txt` is public and would advertise the folder, and a `Disallow` stops crawlers from ever seeing the `noindex` tag.
- Every concept HTML page carries `<meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex, noai, noimageai">` + `<meta name="referrer" content="no-referrer">` (so the private URL isn't leaked via the Referer header when visitors click outbound links). Injected by `scripts/protect-concepts.sh` (idempotent, marker comment `concepts-unlisted`), run automatically by the `protect-concepts` Lefthook pre-commit command on staged `assets/concepts/**/*.{html,htm}` files (`stage_fixed: true`). Manual run: `./scripts/protect-concepts.sh`.
- Limits: GitHub Pages cannot send `X-Robots-Tag` headers or password-protect files, so non-HTML files (PDF, XLSX, ODT, images) rely solely on never being linked publicly. This is "unlisted", not access control — anyone holding the URL can view and share it.

---

## Page Performance: Conditional Script Loading

All pages in `_pages/` that use `layout: portfolio` must declare a `page_type:` field in front matter to control which JavaScript files load. This optimizes performance by only loading scripts relevant to the page.

**Add `page_type:` to pages:**

```yaml
---
layout: portfolio
title: Works
page_type: works  # ← Add this
permalink: /works/
```

**Valid page_type values:**
- `works` — Portfolio works grid and index (portfolio.js, portfolio-filter-nav.js, etc.)
- `gallery` — Fine art gallery (gallery-qrcode.js, gallery-hearts.js, artwork-inquiry.js)
- `bio` — Bio/CV page (bio-section-nav.js, bio-links-qrcode.js, iframe-print-qrcode.js — needed for the intro video's print fallback)
- `bio-gallery` — Bio gallery/press photos (bio-gallery-qrcode.js, bio-gallery-copy.js, bio-links-qrcode.js)
- `contact` — Contact form (newsletter-form.js, contact-social-qrcodes.js)
- `events` — Events calendar (events-year-nav.js, events-description.js, events-tickets-qrcode.js)
- *(omit field)* — Pages with no page-specific scripts (privacy.markdown loads universal scripts only)

**Result:** Scripts only load on pages where they're needed, reducing parse/execution time.

---

## Bio Gallery (Press Photos) Workflow

The bio gallery displays press and media-use photos with both web and high-resolution downloads.

**Setup:**
- English page: `_pages/bio-gallery.markdown` at `/bio-gallery/`
- French page: `_pages/fr-bio-gallery.markdown` at `/fr/bio-gallery/`
- Web images: `assets/bio/gallery/` — 1440px wide (proportional height)
- High-res images: `assets/bio/gallery/hires/` — Original high-resolution files (3000px+)

**To add/update photos:**
1. Place web version at `assets/bio/gallery/photo-XX.jpg` (1440px wide)
2. Place high-res version at `assets/bio/gallery/hires/photo-XX-hires.jpg`
3. Edit `_pages/bio-gallery.markdown` and `_pages/fr-bio-gallery.markdown`:
   - Add/update entry in `gallery_images` array with filename, hires path, caption
   - Caption format: "J3ZZ by Photographer Name, City (Country), Year"
   - Both pages must include `description:` field for SEO meta descriptions
4. All UI strings auto-translate via `_data/translations.yml` under `bio_gallery` section
5. Captions (photographer names, locations) are proper nouns — not translated between languages

**Press bios (below the photos):**
- Ready-to-use third-person bios (~15 / ~100 / ~200 words) live in the `press_bios:` front matter list of each page — EN texts in `_pages/bio-gallery.markdown`, FR texts in `_pages/fr-bio-gallery.markdown`. Order: shortest first. Markdown allowed (`*italics*` for work titles, blank line = new paragraph).
- The word count label is computed automatically (Liquid `number_of_words`) — just edit the text. Keep EN and FR versions in sync, and keep the career order (new media artist → composer → performer).
- Each bio has a "Copy" button (`assets/js/bio-gallery-copy.js`, copies plain text); buttons only appear when JavaScript is available and are hidden in print. UI strings: `bio_gallery.bios_*` in `_data/translations.yml`.

**Features:**
- Web grid: 4-column square crop (responsive to 2-column at 900px, 1-column at 480px)
- Lightbox: Click image to open full-screen viewer with prev/next navigation
- Download: Click link to download high-res version (opens browser download dialog)
- Print: Full-size images (not cropped), includes QR codes for each photo
- Bilingual: `/bio-gallery/` (EN) ↔ `/fr/bio-gallery/` (FR) with language switcher

---

## Intro / Press Video Workflow

A single video (currently a Réunion La 1ère news feature) appears in two places on the site:
1. **Homepage splash screen** — a full-screen overlay shown only on a visitor's true first visit to `/` (gated by a permanent `localStorage` flag, `hasVisitedSplash`). Returning visitors skip straight to the portfolio grid, exactly as before. Markup/behavior: `_includes/splash-init.html` (no-flash gate), `_includes/splash-screen.html` (dialog), `assets/js/splash-screen.js`, `_sass/_splash.scss`.
2. **Bio page** — the same video is embedded under the profile photo in `.bio-image` (`_pages/bio.markdown`, mirrored in `_pages/fr-bio.markdown`), via the standard `work-modules/iframe.html` include (responsive 16:9, with an automatic print QR/link fallback since a live iframe can't print).

**To change the video** (including switching providers, e.g. YouTube → Vimeo), edit only these 5 keys in `_config.yml` — no template edits needed:
```yaml
intro_video_embed_url: "https://www.youtube-nocookie.com/embed/VIDEO_ID" # full embeddable PLAYER url
intro_video_title: "..."       # EN — splash dialog title
intro_video_title_fr: "..."    # FR
intro_video_caption: "..."     # EN — caption shown under the bio page embed
intro_video_caption_fr: "..."  # FR
```
`intro_video_embed_url` must be a full player URL (e.g. `https://www.youtube-nocookie.com/embed/VIDEO_ID` or `https://player.vimeo.com/video/VIDEO_ID`), not a bare ID or a `youtu.be/...` share link — both usages build an `<iframe src="...">` directly from this value.

---

## Artwork Gallery Workflow

The website includes a dedicated fine art gallery (`_artworks/` Jekyll collection) with square thumbnails and high-resolution print images.

**Source Image Requirements:**
- Format: JPEG | Resolution: ~3000px longest side | File size: 3–7 MB | Aspect ratio: Any (will be letterboxed)

**Step-by-Step: Adding a New Artwork Series**

1. **Source files:** Place high-res JPEG in `docs/HIGHRES-IMAGES/` named `1200p_{KEY}.jpg`
2. **Update mapping:** Add key → slug entry to `MAPPING` table in `scripts/process-artworks.sh`
3. **Create markdown file:** `_artworks/YYYY-MM-DD-{slug}.md` with front matter and sections
4. **Create output directory:** `assets/artworks/{slug}/` (one per artwork)
5. **Run the script:** `./scripts/process-artworks.sh` (or `--dry-run`, `--force`)
6. **Verify output:** Check thumbnails and print images at correct sizes

**Documentation & Reference:**
- Full script docs: [Artwork Processing Script](scripts/ARTWORK-PROCESSING.md)
- Script: `scripts/process-artworks.sh`
- Gallery page: `/gallery/`

---

## Documentation Structure

This project's documentation is organized into topic-specific files for performance and maintainability. **Claude loads the full index below into context for every task.**

| Document | Purpose |
|----------|---------|
| **[Content Coherence Framework](docs/CONTENT-COHERENCE.md)** ⭐ | Three layers of organization (Portfolio Grid, Bio/CV, Events), category system, residency framework, decision trees, coherence rules |
| **[File Organization & Data](docs/FILE-ORGANIZATION-AND-DATA.md)** | Filenames, directory structure, data formats, work ID system, checklists |
| **[Development Workflow](docs/WORKFLOW.md)** ⭐ | Complete workflow with commands, Lefthook testing, manual workflows, setup, optional config |
| **[Architecture](docs/architecture.md)** | Site structure, pages, styling, print, SEO, analytics, cookie consent, deployment, configuration |
| **[Content Management](docs/content-management.md)** | Front matter standards, adding works and events, multi-category support |
| **[Modules Reference](docs/modules-reference.md)** | All 11 module types, configuration, examples |
| **[Metadata Reference](docs/metadata-reference.md)** | Category-specific templates (installations, live-acts, releases), industry identifiers |
| **[Best Practices](docs/best-practices.md)** | Workflow for creating works, metadata DO's/DON'Ts, templates |
| **[Testing](docs/testing.md)** | Automated testing (yamllint, html-proofer, Lighthouse, print tests), CI/CD, config |
| **[Testing & Deployment Tutorial](docs/TUTORIAL-testing-deployment.md)** ⭐ | Step-by-step testing and deployment guide, local vs GitHub, troubleshooting |
| **[Code Quality & Best Practices](docs/code-quality.md)** | JS standards, accessibility, security, performance, maintainability, quality score |

---

## Portfolio Categories & Classification

**Output Format-Based Categories:**
- `installations` — Physical/spatial works in specific locations
- `live-acts` — Performing arts (concerts, live shows)
- `films` — Cinema/video works
- `performances` — Dance/theater stage works
- `releases` — Published works (albums, books)
- `workshops` — Educational workshops

**Residencies** are NOT a portfolio category. They're hidden from grid (`show_in_grid: false`) but linked from bio. Each residency connects to an output work.

**Commission Status:**
- `commissioned: true` = Specific requirements from client/commissioner
- `commissioned: false` = Full creative freedom (self-initiated, collaborative, artistic)

**Decision Flowchart:** See [Content Coherence Framework](docs/CONTENT-COHERENCE.md) for complete decision trees and 9 residency→output work examples.

---

## Common Tasks

### Adding a New Portfolio Work
1. Copy the master template: `_portfolio/1900-01-01-TEMPLATE-all-layouts.md`
2. Create new file: `_portfolio/YYYY-MM-DD-{category-prefix}-{slug}.md`
3. Choose category (see Portfolio Categories above)
4. Set `commissioned: true/false`
5. Use category-specific metadata fields from the template
6. Combine modules from [Modules Reference](docs/modules-reference.md)
7. Test locally: `bundle exec jekyll serve` (see [Development Workflow](docs/WORKFLOW.md) for full details)

**Master Template:** `_portfolio/1900-01-01-TEMPLATE-all-layouts.md` — Single comprehensive reference covering all 8 categories, all metadata fields, all module types, and best practices.

**Reference:** [Best Practices](docs/best-practices.md)

### Adding a New Event
1. Create file: `_events/YYYY-MM-DD-{event-slug}.md`
2. Follow event front matter standards from [Content Management](docs/content-management.md)
3. Optionally link to a work using `work_id` field
4. Test and verify on `/events/`

**Reference:** [Content Management](docs/content-management.md#events)

### Modifying Site Pages
- **Bio:** `_pages/bio.markdown` — See [Content Coherence Framework](docs/CONTENT-COHERENCE.md) for CV section structure. IMDb composer profile linked in top links block and inline next to "Films" subtitle. A video embed sits under the profile photo in `.bio-image` (mirrored in `_pages/fr-bio.markdown`) — see "Intro / Press Video Workflow" above.
- **Bio Gallery:** `_pages/bio-gallery.markdown` — Currently shows "coming soon" message. Add press photos when ready.
- **Events:** `_pages/events.markdown` — Includes year navigation widget
- **Contact:** `_pages/contact.markdown`
- **Homepage:** `_pages/index.markdown` or manage via `_portfolio/` collection. First-time visitors see a full-screen splash overlay with the intro video before reaching the grid — see "Intro / Press Video Workflow" above.

**Reference:** [Architecture > Modifying Page Content](docs/architecture.md)

### Configuring the Site
- SEO, Google Analytics 4, cookie consent, Mailchimp, social media → See [Architecture > Configuration Variables](docs/architecture.md)
- Updating `_config.yml` requires Jekyll server restart

---

## Workflow Quick Reference

**Standard workflow:** Make changes → Preview locally → Commit → Push → Auto-deploy

**Local testing:** `./test-before-push.sh` (runs automatically before commits via Lefthook)

**Full details:** See [Development Workflow](docs/WORKFLOW.md) and [Testing & Deployment Tutorial](docs/TUTORIAL-testing-deployment.md)

---

## Need Help?

- **Understanding categorization, residencies, professional identities:** [Content Coherence Framework](docs/CONTENT-COHERENCE.md)
- **File naming, structure, front matter reference:** [File Organization & Data](docs/FILE-ORGANIZATION-AND-DATA.md)
- **Step-by-step workflow, testing, deployment:** [Development Workflow](docs/WORKFLOW.md)
- **Modules, layouts, configuration:** [Architecture](docs/architecture.md)
- **Creating portfolio works, events:** [Best Practices](docs/best-practices.md) and [Content Management](docs/content-management.md)
- **Metadata templates, industry identifiers:** [Metadata Reference](docs/metadata-reference.md)
- **Code quality standards:** [Code Quality & Best Practices](docs/code-quality.md)
- **Testing troubleshooting:** [Testing](docs/testing.md) and [Testing & Deployment Tutorial](docs/TUTORIAL-testing-deployment.md)
