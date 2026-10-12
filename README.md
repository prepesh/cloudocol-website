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

All colours live in `src/styles/tokens.css` as tokens declared once with CSS `light-dark()`. The active theme is chosen by `color-scheme` on `<html>`, and a subtree can be pinned to one theme by setting `color-scheme` on it (the charcoal "Why Cloudocol" band does this).

| Role | Light | Dark | Token |
| --- | --- | --- | --- |
| Page background | `#FAF8F6` | `#171717` | `--bg` |
| Cards, menus, windows | `#FFFFFF` | `#242424` | `--bg-elevated` |
| Secondary surface (section bands, feature panels) | `#F1E3D9` peach | `#202020` graphite | `--surface` |
| Small neutral fills inside cards | `#F4F0EC` | `#2A2A2A` | `--fill` |
| Primary text | `#171717` | `#F7F5F3` | `--text` |
| Secondary text | `#615B56` | `#B7B2AE` | `--text-muted` |
| Borders | `#E5E0DB` | `#343434` | `--border` |
| Form field outlines | `#958D86` | `#7A746F` | `--field-border` |
| Brand orange: highlights, icons, indicators, focus rings, large display text | `#CD6525` | `#CD6525` | `--accent` |
| Small orange text | `#A94E19` | `#E78A53` | `--accent-text` |
| Numbered badges and other text-bearing orange fills (white text) | `#B9561F` | `#B9561F` | `--accent-strong` |

### Contrast (WCAG 2.2)

- Body and secondary text pass AA in both themes: secondary text is 6.3:1 on the light background, 5.3:1 on peach, and 7.4:1 or more on dark surfaces.
- `#CD6525` is never used for small text on light surfaces (3.6–3.8:1). Small orange text uses `#A94E19` (5.2:1 on the page background), or `#9C4816` on peach and tinted chips (5.0–5.7:1).
- Field outlines and focus rings meet the 3:1 non-text minimum in both themes.
- An axe-core run over every page in both themes reports 0 contrast or structure issues.

### Buttons

One button system in both themes (`.btn`, tokens under "Buttons" in `tokens.css`):

| State | Light | Dark |
| --- | --- | --- |
| Primary | `#CD6525` fill, white text | `#CD6525` fill, white text |
| Primary hover / pressed | `#B9561F` fill, white text | `#B9561F` fill, white text |
| Secondary | White fill, `#CD6525` border and text | Transparent, graphite `#4A4643` border, `#E78A53` text |
| Secondary hover | `#FDF3EC` tint, `#B9561F` border and text | Faint orange tint, `#E78A53` border |
| Focus | 2px `#CD6525` outline, 3px offset | 2px `#E78A53` outline, 3px offset |
| Disabled | `#EBE6E1` fill, `#8F8882` text, no hover | `#2C2C2C` fill, `#77726D` text, no hover |

All buttons share a 10px radius, 19px bold labels, 1.5px borders and 200ms transitions. Sizes are small (42px), default (48px) and large (56px).

**Why 19px bold:** white on `#CD6525` is 3.83:1 and `#CD6525` text on white is 3.83:1. WCAG AA requires 4.5:1 for normal text but 3:1 for large text (at least 18.66px bold). Setting every label at large-text size keeps the exact brand orange and still passes AA. On peach section bands, secondary text and focus rings shift to `#B9561F` (3.8:1) for margin. Hover (4.76:1) and the dark secondary text (6.0–7.0:1) pass at any size.

Type is Geist and Geist Mono, self-hosted via Fontsource, with the Latin subset preloaded.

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
