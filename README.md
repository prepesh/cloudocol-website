# Cloudocol Technologies — Website

Marketing website for **Cloudocol Technologies Pvt. Ltd.**, built with [Astro](https://astro.build) as a fast, static, fully responsive site with complete Light and Dark themes.

## Quick start

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-checks, then builds static output to dist/
npm run preview   # serve the production build
```

Requires Node 18.20+ (Node 22 recommended). The output in `dist/` is plain static files and can be deployed to any static host (Netlify, Vercel, Cloudflare Pages, S3, Nginx…).

## Configuration

Copy `.env.example` to `.env`:

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Canonical URL used for canonical links, Open Graph tags, sitemap and robots.txt. |
| `PUBLIC_FORM_ENDPOINT` | Optional. URL that accepts the inquiry form as a JSON `POST` (Formspree, Basin, Getform, or your own API). If unset, the form falls back to opening the visitor's email client with the inquiry prefilled. |

Company details live in **`src/config/site.ts`**.

## Before launch: content to verify

The site does **not** invent clients, metrics, certifications or achievements. A few things can only be confirmed by Cloudocol:

- [ ] **Contact email** (`hello@cloudocol.com`) and **social profile URLs** in `src/config/site.ts`.
- [ ] **Case studies** in `src/data/work.ts` are clearly labelled *placeholders* (marked `noindex` and left out of the sitemap). Replace them with real, client-approved details and set `placeholder: false`. Leave `outcomes` empty until results are verified.
- [ ] **Product showcase** (`src/data/products.ts`) shows *illustrative concepts with sample data*, and is labelled that way on the page.
- [ ] **Privacy Policy** and **Terms** (`src/pages/privacy.astro`, `src/pages/terms.astro`) are sensible starting points. Have them reviewed by legal counsel for your jurisdiction.
- [ ] Set `SITE_URL` to the production domain.

## Project structure

```
src/
  config/        site.ts (company info, nav) · content-utils.ts
  data/          services, products, process, industries, why, work (all page content)
  content/       insights/*.md (blog articles, Astro content collection)
  styles/        tokens.css (design tokens) · global.css (base, buttons, type, motion)
  layouts/       BaseLayout (SEO, theme bootstrap) · LegalLayout
  components/    Header, Footer, ThemeToggle, ContactForm, WorkCard, CtaBand, PageHeader
    home/        Hero, Positioning, Services, Showcase, Process, WhyCloudocol, Industries, FeaturedWork, Conversion
    detail/      DetailHero, Breadcrumbs, FeatureGrid, ApproachSteps, ChecklistCard, LinkCard, FaqList, PagerNav
    mockups/     AppMockup (data-driven, theme-aware dashboard) · ServiceVisual · WorkVisual
    ui/          Icon (Lucide, inlined at build time) · Logo
  scripts/       theme.ts · nav.ts · reveal.ts · form.ts
  pages/         /, /services, /services/[slug], /solutions, /solutions/[slug], /industries, /industries/[slug],
                 /process, /about, /contact, /insights, /insights/[slug], /work, /work/[slug], /privacy, /terms, 404
```

## Detail pages

Every section on the home page has its own page, generated from the data files:

| Section | Index | Detail pages | Content source |
| --- | --- | --- | --- |
| Services | `/services` | `/services/<slug>` (6) | `src/data/services.ts` |
| Solutions | `/solutions` | `/solutions/<slug>` (6) | `src/data/products.ts` (`productDetails`) |
| Industries | `/industries` | `/industries/<slug>` (9) | `src/data/industries.ts` |
| Process | `/process` | one page, six stages | `src/data/process.ts` |

Each detail page has the same structure: a breadcrumb header, overview, capabilities, approach, related pages, FAQ (with FAQPage JSON-LD), previous/next navigation and a call to action. To add or edit a page, edit the data file; the page, navigation, footer and sitemap update automatically.

## Design system

- **Brand:** Cloudocol Orange `#CD6525`, with Deep Charcoal `#171717`, Graphite `#242424`, Warm Off-White `#FAF8F6`, Light Surface `#F2EFEC`.
- **Tokens:** every themed color is declared once in `src/styles/tokens.css` with CSS `light-dark()`. The active theme is chosen by `color-scheme` on `<html>`. Any subtree can be pinned to a theme by setting `color-scheme` on it (the charcoal "Why Cloudocol" section uses this).
- **Accessible orange:** `--accent` (`#CD6525`) is used for fills, indicators and large display text. `--accent-text` is a darker or lighter variant that passes WCAG AA for small text in each theme. Primary buttons put charcoal text on `#CD6525` (4.7:1).
- **Type:** Geist and Geist Mono, self-hosted via Fontsource, with the Latin subset preloaded.

## Theme behaviour

- Defaults to the OS preference. Users can pick **Light / Dark / System** from the header popover or the mobile-menu segmented control.
- The choice persists in `localStorage` (`cloudocol-theme`), syncs across tabs, and follows live OS changes when set to System.
- An inline script in `<head>` applies the theme before first paint, so the wrong theme never flashes.
- Theme switches cross-fade with the View Transitions API, with a CSS transition fallback. Both are disabled under `prefers-reduced-motion`.

## Accessibility & quality notes

- Semantic landmarks, one `h1` per page, skip link, visible `:focus-visible` rings.
- Keyboard support for the theme menu (arrows, Home/End, Esc), product tabs (WAI-ARIA tabs pattern) and the mobile menu (native `<dialog>`).
- The inquiry form has inline validation messages tied to `aria-describedby`, focuses the first invalid field, and has loading, success and error states, a live region and a honeypot.
- All content is visible without JavaScript. Reveal animations only apply once JS is running.
- Per-page titles and descriptions, canonical URLs, Open Graph and Twitter cards, Organization JSON-LD, sitemap and robots.txt.
