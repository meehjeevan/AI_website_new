# Nepal Yoga — Asset Manifest

Phase 1 asset extraction from the approved homepage reference:
`reference/Nepal Yoga — Homepage Preview.html`

All assets were extracted from embedded base64 data URIs and inline SVG tags in the reference file. No external images were downloaded or substituted. Original photographs, artwork, and logo designs are preserved exactly.

## Directory Structure

```
assets/
├── data/
│   ├── asset-extraction.json   # Extraction metadata (hash, size, usage context)
│   ├── retreats.json           # 6 retreat listings (sample/illustrative)
│   ├── programs.json           # 3 teacher training programs
│   ├── teachers.json           # 3 teacher profiles (demonstration)
│   ├── testimonials.json       # 3 guest testimonials (sample)
│   └── settings.json           # Site settings (name, contact, social, WhatsApp)
├── icons/
│   ├── arrow-right.svg         # Navigation arrow (inline SVG extracted)
│   ├── facebook.svg            # Facebook social icon
│   ├── instagram.svg           # Instagram social icon
│   ├── lotus.svg               # Lotus flower icon (.lotus class)
│   ├── map-pin.svg             # Location pin (retreat meta)
│   ├── mountain-decor.svg      # Decorative mountain graphic (.mt class)
│   ├── whatsapp.svg            # WhatsApp icon (FAB)
│   └── youtube.svg             # YouTube social icon
├── images/
│   ├── about/
│   │   ├── illustration-01.svg # About section gradient placeholder
│   │   └── illustration-02.svg # About section gradient placeholder
│   ├── blog/
│   │   ├── illustration-21.svg # Journal/blog gradient placeholder
│   │   └── illustration-22.svg # Journal/blog gradient placeholder
│   ├── destinations/
│   │   ├── illustration-10.svg # Explore Nepal destination placeholder
│   │   ├── illustration-11.svg # Explore Nepal destination placeholder
│   │   └── illustration-12.svg # Explore Nepal destination placeholder
│   ├── gallery/
│   │   ├── illustration-14.svg # Gallery lightbox placeholder
│   │   └── illustration-15.svg # Gallery lightbox placeholder
│   ├── hero/
│   │   ├── hero-slide-01.jpg   # Hero slideshow slide 1 (photograph, 205KB)
│   │   ├── hero-slide-02.jpg   # Hero slideshow slide 2 (photograph, 389KB)
│   │   └── hero-slide-03.jpg   # Hero slideshow slide 3 (photograph, 268KB)
│   ├── other/
│   │   ├── illustration-05.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-06.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-07.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-08.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-16.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-17.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-18.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-19.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-20.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-23.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-24.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-25.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-26.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-27.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-28.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-29.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-30.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-31.svg # Gradient placeholder (unassigned section)
│   │   ├── illustration-32.svg # Gradient placeholder (unassigned section)
│   │   └── illustration-33.svg # Gradient placeholder (unassigned section)
│   ├── retreats/
│   │   └── illustration-09.svg # Retreat card placeholder
│   ├── services/
│   │   ├── illustration-03.svg # Services card placeholder
│   │   └── illustration-04.svg # Services card placeholder
│   └── teachers/
│       └── illustration-13.svg # Teacher portrait placeholder
└── logo/
    ├── favicon.svg                     # Site favicon (68x58 viewBox)
    ├── logo-icon.svg                   # Icon-only logo mark (no text)
    ├── logo-standard-forest.svg        # Standard logo, forest text (sticky header)
    ├── logo-standard-ivory.svg         # Standard logo, ivory text (header/footer)
    └── logo-white.svg                  # White logo variant (dark backgrounds)
```

## Asset Summary

| Category | Count | Format | Location |
|----------|-------|--------|----------|
| Photographs | 3 | JPEG | assets/images/hero/ |
| Logos (incl. favicon, icon-only, white variant) | 5 | SVG | assets/logo/ |
| Icons | 8 | SVG | assets/icons/ |
| Illustrations (gradient placeholders) | 33 | SVG | assets/images/*/ |
| JSON content files | 5 | JSON | assets/data/ |
| **Total** | **54** | | |

## Photograph Details

| File | Size | Source | Usage |
|------|------|--------|-------|
| hero-slide-01.jpg | 205,897 bytes | base64 in reference HTML | Hero slideshow, slide 1 |
| hero-slide-02.jpg | 389,170 bytes | base64 in reference HTML | Hero slideshow, slide 2 |
| hero-slide-03.jpg | 268,164 bytes | base64 in reference HTML | Hero slideshow, slide 3 |

All three hero photographs are embedded in the reference HTML's `<section id="home" class="hero">` as `<img src="data:image/jpeg;base64,...">` elements within `.slide` articles. No cropping or composition changes were made.

## Logo Variants

| File | Description | Text Color | Usage |
|------|-------------|------------|-------|
| logo-standard-ivory.svg | Standard wordmark | Ivory (#F8F5ED) | Header, footer |
| logo-standard-forest.svg | Standard wordmark | Forest (#315B49) | Sticky/solid header |
| logo-white.svg | White wordmark variant | White (#FFFFFF) | Dark backgrounds |
| logo-icon.svg | Icon-only mark | N/A | Favicon fallback, app icon |
| favicon.svg | Site favicon | N/A | Browser tab |

Logo SVGs use `viewBox="0 0 250 58"` and contain the "NEPAL YOGA" wordmark with Cormorant Garamond ("NEPAL") and DM Sans ("YOGA") typography, plus an abstract icon mark.

## Icon Details

| File | Source | Usage |
|------|--------|-------|
| instagram.svg | Inline SVG, topbar & footer | Social link |
| facebook.svg | Inline SVG, topbar & footer | Social link |
| youtube.svg | Inline SVG, topbar & footer | Social link |
| whatsapp.svg | Inline SVG, FAB button | WhatsApp enquiry |
| lotus.svg | Inline SVG, hero section | Decorative |
| map-pin.svg | Inline SVG (JS template), retreat cards | Location marker |
| mountain-decor.svg | Inline SVG, contact section | Decorative masthead |
| arrow-right.svg | Inline SVG, `.arrow` links | Navigation arrow |

## Illustration Details

All 33 illustrations are gradient placeholder SVGs (`viewBox="0 0 1200 800`) extracted from base64 data URIs in the reference HTML. They serve as visual placeholders where actual photography will be inserted later.

| File | Section | Size | Purpose |
|------|---------|------|---------|
| illustration-01.svg | about | 2,430 B | About section visual |
| illustration-02.svg | about | 2,370 B | About section visual |
| illustration-03.svg | services | 2,282 B | Services card |
| illustration-04.svg | services | 2,412 B | Services card |
| illustration-05.svg | other | 2,349 B | Unassigned placeholder |
| illustration-06.svg | other | 2,390 B | Unassigned placeholder |
| illustration-07.svg | other | 2,434 B | Unassigned placeholder |
| illustration-08.svg | other | 2,348 B | Unassigned placeholder |
| illustration-09.svg | retreats | 2,391 B | Retreat card placeholder |
| illustration-10.svg | destinations | 2,370 B | Destination placeholder |
| illustration-11.svg | destinations | 2,348 B | Destination placeholder |
| illustration-12.svg | destinations | 2,392 B | Destination placeholder |
| illustration-13.svg | teachers | 2,394 B | Teacher portrait placeholder |
| illustration-14.svg | gallery | 2,412 B | Gallery image placeholder |
| illustration-15.svg | gallery | 2,434 B | Gallery image placeholder |
| illustration-16.svg | other | 2,392 B | Unassigned placeholder |
| illustration-17.svg | other | 2,411 B | Unassigned placeholder |
| illustration-18.svg | other | 2,349 B | Unassigned placeholder |
| illustration-19.svg | other | 2,435 B | Unassigned placeholder |
| illustration-20.svg | other | 2,432 B | Unassigned placeholder |
| illustration-21.svg | blog | 2,454 B | Blog post placeholder |
| illustration-22.svg | blog | 2,475 B | Blog post placeholder |
| illustration-23.svg | other | 2,412 B | Unassigned placeholder |
| illustration-24.svg | other | 2,431 B | Unassigned placeholder |
| illustration-25.svg | other | 2,436 B | Retreat image (r1) |
| illustration-26.svg | other | 2,329 B | Retreat image (r2) |
| illustration-27.svg | other | 2,325 B | Retreat image (r3) |
| illustration-28.svg | other | 2,349 B | Retreat image (r4) |
| illustration-29.svg | other | 2,412 B | Retreat image (r5) |
| illustration-30.svg | other | 2,349 B | Retreat image (r6) |
| illustration-31.svg | other | 2,391 B | Teacher image |
| illustration-32.svg | other | 2,432 B | Teacher image |
| illustration-33.svg | other | 2,455 B | Teacher image |

Retreat and teacher image references in `assets/data/retreats.json` and `assets/data/teachers.json` have been updated from base64 data URIs to relative file paths pointing to the extracted illustration files above.

## JSON Content Files

### retreats.json (6 items)
Sample retreat listings — marked as illustrative in the reference. Fields: id, title, category, duration, location, level, price, image.

### programs.json (3 items)
Teacher training programs. Fields: title, duration, text.

### teachers.json (3 items)
Demonstration teacher profiles. Fields: name, focus, text, image.

### testimonials.json (3 items)
Sample guest testimonials — marked as not genuine in the reference. Fields: quote, name, country.

### settings.json (1 object)
Site configuration: name, tagline, location, email, phone, social, whatsapp.

## Placeholders & Licensing

### Image Placeholders
The following assets are **gradient placeholder SVGs**, not actual photographs:
- All 33 files under `assets/images/*/illustration-*.svg`
- These will need to be replaced with real photography before production

### Photographs
- 3 hero photographs extracted from the reference (`assets/images/hero/hero-slide-0{1,2,3}.jpg`)
- These are the actual photographs from the approved design and should be used as-is

### Licensing Status
All assets were extracted from `reference/Nepal Yoga — Homepage Preview.html`, which is the approved homepage design provided by the client. Licensing for photographs and artwork embedded in the reference is **unverified** — the client should confirm rights to use all imagery in production. The logo design, typography (Cormorant Garamond / DM Sans from Google Fonts), and color palette are part of the approved brand identity.

### Unverified Content
- All retreat/training content in `retreats.json` and `programs.json` is marked illustrative/sample in the reference
- All testimonials in `testimonials.json` are marked as sample content, not genuine reviews
- WhatsApp number in `settings.json` (`9779841380624`) is a placeholder from the reference

## Extraction Notes

- 41 base64 data URIs were found in the reference HTML; 39 unique assets extracted
- 26 inline SVG tags were found; 8 unique icons extracted after deduplication
- No duplicate files: identical base64 content was saved once
- Original reference HTML remains unchanged at `reference/Nepal Yoga — Homepage Preview.html`
- No image composition, cropping, or visual appearance was altered
