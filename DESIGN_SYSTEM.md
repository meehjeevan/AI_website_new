# Nepal Yoga — Design System

Brand identity, typography, colour palette, component structure, layout and responsive rules extracted from the approved homepage reference.

Source of truth: `reference/Nepal Yoga — Homepage Preview.html` (do not modify).

## Brand colours

CSS custom properties (`:root`) as defined in the reference:

| Variable | Value | Role |
|----------|-------|------|
| `--green` | `#315B49` | Primary brand green; buttons, price text |
| `--forest` | `#203D31` | Deep forest; header/footer backgrounds, section backgrounds |
| `--gold` | `#D5A45D` | Accent gold; underlines, icons, emphasis text |
| `--ivory` | `#F8F5ED` | Off-white; cards, modal background, page background |
| `--sage` | `#E5EDE5` | Pale sage; section background |
| `--terra` | `#B66D50` | Terracotta; tags, secondary accents |
| `--char` | `#29332E` | Charcoal; body text |
| `--white` | `#fff` | White |
| `--wa` | `#25D366` | WhatsApp green; FAB, WhatsApp buttons |

Semantic usage:
- Backgrounds: ivory (page), sage (services/teachers/journal), forest (training/contact/footer), white (cards).
- Text: char (body), forest (headings), terra (tags/meta), green (price), gold (eyebrow/accent).
- Interactive: gold/dark/ghost/wa button variants.

## Typography

Font stack (loaded from Google Fonts):
- Headings: `Cormorant Garamond`, Georgia, serif (`--serif`), weights 400/500/600.
- Body: `DM Sans`, system-ui, sans-serif (`--sans`), weights 400/500/700.

Scale:
- `h1, .h1`: clamp(2.8rem, 7vw, 5.6rem), weight 500, line-height 1.1
- `h2`: clamp(2.2rem, 4.5vw, 3.6rem), weight 400 (refinement), letter-spacing -0.012em
- `h3`: 1.5rem, weight 500
- Body: 1.05rem / 1.75, weight 400
- Small/meta: 0.85–0.92rem
- Eyebrow: 0.78rem, letter-spacing 0.28em, uppercase feel, terra/gold

## Logo variants

Inline SVG wordmark `NEPAL YOGA`:
- "NEPAL" in Cormorant Garamond, 26px, weight 600, letter-spacing 4, ivory (`#F8F5ED`) on forest header; gold (`#D5A45D`) in the solid/sticky variant.
- "YOGA" in DM Sans, 14px, weight 400, letter-spacing 9, gold (`#D5A45D`).
- Icon mark: abstract path + two circles (green `#315B49`, gold `#D5A45D`).
- Favicon: same icon mark as base64 SVG.

Used at: header (height 46px), sticky header (same SVG swapped to gold text via `content:url(...)`), footer (height 46px).

## Spacing & layout

| Token | Value | Use |
|-------|-------|-----|
| `--max` | 1320px | Container max width |
| Container padding | 0 24px | Page container |
| `.sec` padding | 110px 0 (clamped 80–140px) | Section vertical padding |
| Grid gap | 32px / 40px / 72px | Component grids |
| Border radius | 6px / 40px (cards); 0 after refinement | Card corners |
| Button padding | 14px 30px (base); 15px 32px (refinement) | Primary buttons |

Layout primitives:
- `.container`: max-width 1320px, centred, padding 0 24px
- `.grid3`: 3-column grid, gap 32px (2 cols ≤1100px, 1 col ≤640px)
- `.split`: 1.1fr / 1fr, gap 80px (1 col ≤960px)
- `.fgrid` footer: 1.4fr / 1fr / 1fr / 1.2fr, gap 48px (stacks ≤1100px)
- `.masonry`: CSS columns (4 → 3 → 2)

## Component structure

Buttons (`.btn` base):
- `.gold` — gold fill, forest text, hover lift + darker gold
- `.dark` — green fill, white text, hover forest
- `.ghost` — transparent, white border/text, hover fill
- `.wa` — WhatsApp green fill — used for WhatsApp actions
- Refinement: border-radius 0, uppercase, letter-spacing 0.14em, 0.76rem

Cards (`.card`):
- White background, border-radius `6px 40px 6px 6px`, subtle shadow
- Image aspect-ratio 3/2, hover scale 1.06

Retreat cards (`.rc` refinement):
- No border/shadow, image aspect-ratio 4/3, absolute tag badge, duration in serif italic, price + WhatsApp enquiry + view details row

Modal (`.modal` / `.mbox`):
- Fixed backdrop `rgba(20,35,28,0.8)`, centred, max-width 560px, ivory background
- Refinement: border-radius 0, 3px gold border-top, radiusless inputs

Lightbox (`.lb`): fixed backdrop, contain image, prev/next, close, keyboard nav.

Header (`.hdr`):
- Fixed, transparent → solid ivory on scroll (>40px), logo left, nav right, book button
- Mobile ≤960px: horizontally scrollable nav bar, hamburger removed, dropdowns hidden on mobile
- Dropdowns (`.dd`): absolute, ivory, hover/focus-open, gold top border after refinement

WhatsApp FAB (`.wafab`):
- Fixed bottom-right, 58px circle → refinement: full-width bottom pill on mobile, rounded desktop pill
- Back to top (`.totop`): fixed, appears after 800px scroll

Sections (homepage, in order):
1. `#home` Hero — slideshow (3 slides), Ken Burns scale animation, dots with progress, prev/next, slide counter, scroll indicator
2. `#about` About — philosophy, image + text split, signature
3. `#services` Services — grid3 cards with numbered counters
4. `#retreats` Retreats — filter chips, renderable grid, "View All Retreats"
5. Immersive — full-bleed image band with overlay text, parallax
6. `#why` Why — 2-col list with icons, bordered image offset
7. `#training` Teacher Training — forest background, program cards
8. `#explore` Explore Nepal — destination grid (4 cols → 2 → 1), staggered margins, hover reveal
9. `#teachers` Teachers — grid3 portraits, demo profiles
10. `#testimonials` Testimonials — carousel blockquote with prev/next
11. `#gallery` Gallery — masonry, lightbox on click
12. `#journal` Journal — blog post grid
13. `#faq` FAQ — accordion (`aria-expanded`, `+`/rotated icon)
14. `#contact` Contact CTA — WhatsApp + Enquiry buttons, decorative mountain SVG

## Responsive breakpoints

| Breakpoint | Behaviour |
|------------|-----------|
| ≤1100px | grid3 → 2 cols; destgrid → 2 cols; masonry 3 cols; fgrid 2×2; services span 6 |
| ≤960px | burger hidden; scrollable header nav; grid3/destgrid/whylist → 1 col; slide padding adjusted; filters scroll horizontally |
| ≤640px | masonry 2 cols; section padding 72px 20px; hero image masked; lead hidden; FAB full-width bottom; totop bottom-right |

Reduced motion: all animations/transitions disabled, reveals shown immediately, scroll-behavior auto.

## Asset inventory (from reference)

- Hero photography: base64 JPEG (3 slides) → export to `assets/images/hero/`
- Placeholder illustrations: base64 SVG (gradient + circles) used for about, services, immersive, why, explore, gallery, journal, retreat cards → replace with real photography in Phase 1
- Logo mark: inline SVG → `assets/icons/logo.svg` (+ wordmark variants)
- Social icons: Instagram, Facebook, YouTube (stroke SVG) → `assets/icons/social/`
- WhatsApp icon: inline SVG → used on FAB, modal, footer
- Map pin icon: inline SVG → retreat meta line
- Decorative mountain SVG: contact section masthead

## JavaScript namespace

`window.NY`:
- `NY.CONFIG` — WHATSAPP_NUMBER, SLIDE_INTERVAL, API_BASE, SITE_NAME
- `NY.DATA` — JSON content (retreats, programs, teachers, testimonials, settings)
- `NY.api.get(resource)` — data service seam (swap to fetch later)
- `NY.nav()`, `NY.slider()`, `NY.booking()`, `NY.gallery()`, `NY.retreats()`, `NY.animations()`
- `NY.openBooking(pre)` — opens WhatsApp enquiry modal
- FAQ accordion via document click delegation

## Future inner-page design notes

All inner pages must reuse:
- Same header, footer, topbar, FAB, totop
- Same type scale and colour variables
- Same button and card variants
- `NY.api` for content (retreat detail, training detail, blog post, gallery)

Planned inner pages: retreats listing/detail, teacher training (100/200/300-hour), gallery, journal post, contact, 404.
