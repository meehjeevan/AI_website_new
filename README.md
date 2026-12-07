# Nepal Yoga — Website Project

Professional yoga, wellness and retreat website for **Nepal Yoga**.

## Status

**Phase 0 — Analysis & Documentation (complete).** No production code implemented yet. The approved homepage design has been analysed and is treated as the master visual reference.

## Technology stack

- HTML5
- CSS3 (vanilla, CSS custom properties; no preprocessor required)
- Vanilla JavaScript ES6+ (no framework, no build step)
- JSON for structured content
- No Node.js dependency at runtime
- No Tailwind / Bootstrap
- No Docker
- No backend or database at this stage (REST API + administrative CMS planned for a later phase)

## Reference file

The approved homepage design is the single source of truth:

`reference/Nepal Yoga — Homepage Preview.html`

Do not modify this file. It defines the visual design, components, interactions, brand assets and sample content.

## Planned repository layout

```
/nepal-yoga-website/
├── README.md
├── PROJECT_PLAN.md
├── DESIGN_SYSTEM.md
├── DEVELOPMENT_STATUS.md
├── AGENTS.md
├── index.html                  # Homepage (reconstructed from reference)
├── assets/
│   ├── css/
│   │   ├── base.css            # reset, variables, typography, layout
│   │   ├── components.css      # buttons, cards, modal, lightbox, nav
│   │   └── sections.css        # per-section styles
│   ├── js/
│   │   ├── config.js           # NY.CONFIG (WhatsApp number, API base, etc.)
│   │   ├── data.js             # window.NYDATA (JSON content)
│   │   ├── api.js              # data service layer (swap for REST later)
│   │   ├── nav.js              # sticky header, mobile menu, dropdowns
│   │   ├── slider.js           # hero slideshow
│   │   ├── booking.js          # WhatsApp enquiry modal
│   │   ├── retreats.js         # retreat/program/teacher/testimonial rendering
│   │   ├── gallery.js          # lightbox
│   │   ├── animations.js       # reveal-on-scroll, totop, parallax
│   │   └── main.js             # DOMContentLoaded bootstrap
│   ├── images/                 # photographic assets (exported from reference)
│   └── icons/                  # SVG logo variants, social icons
├── pages/                      # future inner pages
│   ├── retreats.html
│   ├── training.html
│   ├── gallery.html
│   ├── journal.html
│   ├── contact.html
│   └── 404.html
└── api/                        # future REST endpoint stubs (placeholders only)
```

## What was analysed (Phase 0)

- Page structure and all 12 homepage sections
- Brand colour palette and typography (Cormorant Garamond / DM Sans)
- Navigation behaviour (sticky header, hamburger, dropdowns, active-state scroll spy)
- Embedded photographic assets (base64 JPG hero + SVG placeholders)
- Logo variants (inline SVG "NEPAL YOGA" wordmark)
- CSS component structure (custom properties, utility classes, refinement-pass overrides)
- JavaScript functionality (slider, booking modal, filters, lightbox, reveal animations)
- Existing retreat / training / teacher / testimonial data (window.NYDATA)
- WhatsApp booking enquiry system (modal form → wa.me deep link, copy to clipboard)
- Responsive breakpoints (1100px / 960px / 640px) and reduced-motion handling
- Future inner-page requirements

## Next step

Proceed to Phase 1: scaffold the repository, export reference assets, reconstruct the homepage as static HTML/CSS/JS that mirrors the reference design pixel-for-pixel, then validate visually against the reference at desktop/tablet/mobile.
