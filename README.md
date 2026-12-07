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
| Primary orange: buttons, fills, illustrations, indicators, chart lines | `#FF914D` | `#FF914D` | `--accent` |
| Large orange headlines and icons | `#CD611D` | `#FF914D` | `--accent-display` |
| Small orange text | `#A14C17` | `#FF914D` | `--accent-text` |
| Text and icons on orange fills | `#171717` | `#171717` | `--on-accent` |

### Contrast (WCAG 2.2)

- Body and secondary text pass AA in both themes: secondary text is 6.3:1 on the light background, 5.3:1 on peach, and 7.4:1 or more on dark surfaces.
- `#FF914D` is light, so white on it is only 2.2:1. Anything placed on an orange fill (button labels, badge numbers, icons) uses near-black `#171717`, which is 8.0:1.
- In light mode `#FF914D` is never used for text (2.1:1 on the page background). Small orange text uses `#A14C17` (5.6:1), or `#984716` on peach and tinted chips (5.2–6.0:1). Large headlines, icons and focus rings use `#CD611D` (3.7:1 on the page, 3.1:1 on peach; large text and UI need 3:1).
- In dark mode `#FF914D` is used directly as text: 8.0:1 on the page background and 7.0:1 on elevated surfaces.
- Field outlines and focus rings meet the 3:1 non-text minimum in both themes.
- An axe-core run over every page in both themes reports 0 contrast or structure issues.

### Buttons

One button system in both themes (`.btn`, tokens under "Buttons" in `tokens.css`):

| State | Light | Dark |
| --- | --- | --- |
| Primary | `#FF914D` fill, `#171717` text (8.0:1) | same |
| Primary hover / pressed | `#FF7B29` fill, `#171717` text (6.9:1) | same |
| Secondary | White fill, `#FF914D` border, `#A14C17` text (5.9:1) | Transparent, graphite `#4A4643` border, `#FF914D` text (8.0:1) |
| Secondary hover | `#FFF4ED` tint, `#CD611D` border, `#984716` text | Faint orange tint, `#FF914D` border, `#FFA66E` text |
| Focus | 2px `#CD611D` outline, 3px offset | 2px `#FF914D` outline, 3px offset |
| Disabled | `#EBE6E1` fill, `#8F8882` text, no hover | `#2C2C2C` fill, `#77726D` text, no hover |

All buttons share a 10px radius, semibold labels, 1.5px borders and 200ms transitions. Sizes: small 38px / 14px, default 44px / 15px, large 50px / 16px.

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
