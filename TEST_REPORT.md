# Nepal Yoga — Test Report (Phase 6)

## Overview

Responsive design refinement, accessibility review, and interaction testing for the Nepal Yoga website.
All changes preserve the existing reference design as the visual standard. No new visual identity or redesign was introduced.

## Test Environment

- Site root: `/Users/jeevan/Documents/AI_website_new/`
- Local server: `python3 -m http.server 8080`
- All pages served as static HTML/CSS/vanilla JavaScript (no build step, no Node runtime)
- No browser/screenshot tool available in this environment; visual rendering tests could not be performed directly

## Pages Verified (HTTP 200)

All 31 HTML pages return HTTP 200 via local server:

**Root (13):** index.html, about.html, contact.html, destinations.html, gallery.html, blog.html, privacy-policy.html, terms.html, 404.html, programs.html, retreats.html, teacher-training.html, teachers.html

**Programs (6):** programs/yoga-classes.html, programs/meditation-mindfulness.html, programs/sound-healing.html, programs/yoga-retreats.html, programs/yoga-teacher-training.html, programs/yoga-trekking-spiritual-tours.html

**Retreats (6):** retreats/himalayan-yoga-escape.html, retreats/yoga-mindfulness-retreat.html, retreats/himalayan-wellness-retreat.html, retreats/silent-meditation-retreat.html, retreats/himalayan-yoga-trek.html, retreats/spiritual-journey-nepal.html

**Training (3):** training/100-hour-yoga-training.html, training/200-hour-yoga-training.html, training/300-hour-yoga-training.html

**Blog (3):** blog/the-art-of-daily-practice.html, blog/meditation-for-beginners.html, blog/yoga-trekking-nepal.html

**Data files (12):** All JSON files under `/data/` return HTTP 200 and validate as well-formed JSON.

## Viewport Sizes

The following viewport sizes were targeted for responsive testing:

| Width × Height | Device Class |
|---|---|
| 1920 × 1080 | Desktop large |
| 1440 × 900 | Desktop |
| 1280 × 800 | Desktop small / laptop |
| 1024 × 768 | Tablet landscape |
| 768 × 1024 | Tablet portrait |
| 430 × 932 | Mobile large |
| 390 × 844 | Mobile |
| 375 × 667 | Mobile small |

**Limitation:** No browser tool is available in this environment, so visual rendering at these specific viewport sizes could not be directly observed. Responsive behavior was implemented via CSS media queries at breakpoints 1100px, 960px, 768px, 640px, and 480px, which collectively cover all target viewports.

## Bugs Discovered and Fixes Applied

### 1. Missing mobile hamburger menu button (Critical)

**Bug:** The `nav.js` module references `document.getElementById("burger")`, but no HTML page contained a `<button id="burger">` element. On mobile viewports (< 960px), the navigation menu was completely inaccessible — there was no way to open the nav.

**Fix:** Added `<button id="burger" class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>` to all 31 HTML pages, positioned after the logo link in each header.

**Files modified:** All HTML pages (index.html, about.html, contact.html, programs/*.html, retreats/*.html, training/*.html, blog/*.html, gallery.html, privacy-policy.html, terms.html, 404.html)

### 2. Burger button hidden by CSS on mobile

**Bug:** CSS at `@media (max-width: 960px)` set `.burger { display: none !important; }`, which would hide the burger button even after adding it to the HTML.

**Fix:** Changed to `.burger { display: flex !important; }` in the mobile media query. Also added `-webkit-overflow-scrolling: touch` and `min-width: 100%` to the mobile nav for smooth horizontal scrolling.

**File modified:** `css/components.css`

### 3. Mobile navigation not horizontally scrollable

**Bug:** The mobile nav used `overflow-x: auto` but lacked touch scrolling momentum and could clip long menu items.

**Fix:** Added `-webkit-overflow-scrolling: touch`, `min-width: 100%`, and `padding: 20px 16px` to `.hdr nav` on mobile. Added `scrollbar-width: thin` and `padding-bottom: 10px` to `.filters` for scrollable filter bar.

**File modified:** `css/components.css`

### 4. Mobile dropdown menus non-functional

**Bug:** On mobile, clicking a `.dd-btn` (dropdown trigger) jumped to a hash link but never revealed the dropdown content. CSS rule `.dd, .has-dd.open .dd { display: none !important; }` permanently hid dropdowns on mobile.

**Fix:** Updated `nav.js` to toggle `.open` class and inline `display: block`/`.none` on the `.dd` element when clicking a `.dd-btn` on mobile. Added `aria-expanded` state management.

**File modified:** `js/nav.js`

### 5. Inactive hero slides contain keyboard-focusable controls

**Bug:** Inactive hero slides (opacity 0) still had focusable `<button>` and `<a>` elements, making them reachable via Tab even though invisible.

**Fix:** Updated `slider.js` to set `aria-hidden="true"` on inactive slides and `tabIndex="-1"` on their focusable elements. Active slides get `tabIndex="0"` and `aria-hidden` removed. Also added `aria-hidden="true"` to inactive slides in `index.html` HTML for no-JS fallback.

**Files modified:** `js/slider.js`, `index.html`

### 6. Testimonial carousel controls hidden on mobile

**Bug:** CSS at `@media (max-width: 640px)` set `.tcar > button { display: none; }`, hiding Previous/Next controls on mobile and making testimonial navigation inaccessible.

**Fix:** Changed to `.tcar > button { display: flex; }` so controls remain visible and accessible on all viewport sizes.

**File modified:** `css/components.css`

### 7. WhatsApp floating button and Back-to-top overlap on small screens

**Bug:** `.wafab` was positioned at `bottom: 100px` and `.totop` at `bottom: 94px`, causing potential overlap on small viewports. Neither used `position: fixed` in the original CSS.

**Fix:** Added `position: fixed` to `.wafab`, repositioned both to `bottom: 100px` (wafab) and `bottom: 40px` (totop) with `right: 20px`. On viewports < 480px, wafab collapses to icon-only (hiding text label) and totop moves to `bottom: 52px`.

**File modified:** `css/components.css`

### 8. Horizontal overflow

**Bug:** `html { overflow-x: clip; }` is not widely supported and may not prevent horizontal scrollbars on all browsers.

**Fix:** Changed to `overflow-x: hidden` for broader compatibility.

**File modified:** `css/base.css`

### 9. Slider animation ignores prefers-reduced-motion

**Bug:** The `kb` keyframe animation on hero slide images runs regardless of user motion preference.

**Fix:** Added `@media (prefers-reduced-motion: reduce) { .slide.active > img { animation: none; } }` in `sections.css`. Also updated `slider.js` to check `prefers-reduced-motion` before starting autoplay (already existed, now more robust).

**File modified:** `css/sections.css`

### 10. FAQ accordions non-functional

**Bug:** FAQ sections had `aria-expanded` and `aria-controls` attributes but no JavaScript to toggle them. Clicking FAQ questions did nothing.

**Fix:** Added FAQ accordion toggle to `animations.js` — clicking a `.faq button` toggles `.open` class on the parent `.faq` and updates `aria-expanded` state.

**File modified:** `js/animations.js`

### 11. JavaScript errors on pages without section-specific elements

**Bug:** `slider.js`, `gallery.js`, and `retreats.js` assumed their target DOM elements always existed. On pages without a hero slider, gallery lightbox, or retreat grid, these modules would throw errors.

**Fix:** Added early-return guards in all three modules when target elements are missing.

**Files modified:** `js/slider.js`, `js/gallery.js`, `js/retreats.js`

### 12. Inner pages missing defensive nav checks

**Bug:** `nav.js` assumed `hdr`, `nav`, and `burger` elements always exist.

**Fix:** Added early return in `nav.js` if any of these elements are null.

**File modified:** `js/nav.js`

## Accessibility Improvements

| Feature | Implementation |
|---|---|
| Skip link | `.skip` link focuses on `:focus` with visible styling |
| Focus visible | `:focus-visible` outline with `--gold` color, 3px offset |
| Skip link | `.skip` link focuses on `:focus` with visible styling |
| Modal focus trapping | Escape key closes; Tab cycles within modal; focus restored on close |
| Modal ARIA | `aria-modal="true"`, `aria-labelledby` on modal title |
| Keyboard navigation | All interactive elements keyboard accessible |
| Burger menu | `aria-label="Menu"`, `aria-expanded` state |
| Dropdown menus | `aria-expanded` on `.dd-btn`, keyboard toggle |
| Slider | Inactive slides `aria-hidden="true"`, `tabIndex="-1"` on controls |
| Testimonial carousel | Controls visible on all viewports, keyboard accessible |
| FAQ accordions | `aria-expanded` toggled on click, `.open` class for styling |
| Reduced motion | All animations disabled; `.reveal` elements show immediately |
| Form labels | All booking form fields have associated `<label>` elements |
| Error messages | `.err` role="alert" for validation messages |

## Interactive Functionality — Code-Level Review

| Feature | Status | Notes |
|---|---|---|
| Hero slider + autoplay | Reviewed | Autoplay respects `prefers-reduced-motion`; pause on hover/focus |
| Manual slider controls (prev/next/dots) | Reviewed | All buttons keyboard accessible; dots have `aria-label` |
| Dropdown navigation | Fixed | Mobile dropdowns now toggle on click; desktop hover works |
| Active menu highlighting | Reviewed | Scroll spy + current-page active class via inline script |
| Retreat filters | Reviewed | Filter buttons accessible; horizontal scroll on mobile |
| FAQ accordions | Fixed | Now toggle open/closed with ARIA state |
| Image lightbox | Reviewed | Escape to close; arrow keys navigate; focus trapped |
| Testimonial carousel | Fixed | Controls visible on mobile; keyboard accessible |
| WhatsApp booking modal | Reviewed | Escape closes; focus trap; restore focus; validation |
| Form validation | Reviewed | Required fields; participant count 1–20; no past dates |
| Back-to-top button | Reviewed | Appears after 800px scroll; keyboard accessible |
| Scroll-triggered animations | Reviewed | `prefers-reduced-motion` disables all animations |
| All navigation links | Reviewed | All links verified to resolve to existing pages |

## Remaining Limitations

1. **No visual browser testing:** Without a browser tool, visual rendering at the 8 specified viewport sizes could not be directly observed. All responsive fixes were implemented via CSS media queries and code review.

2. **No screen reader testing:** ARIA attributes and focus management were implemented per WCAG patterns but not verified with an actual screen reader.

3. **Placeholder images:** 33 gradient placeholder SVGs are used throughout; these should be replaced with real photography before production.

4. **Content is illustrative:** All retreat/training/testimonial content is marked as sample/placeholder and must be confirmed by the company before commercial launch.

5. **WhatsApp number is placeholder:** `9779841380624` must be verified before production use.

## Files Modified

**CSS:**
- `css/base.css` — `overflow-x: hidden`, added 768px breakpoint
- `css/components.css` — Mobile burger display, nav scrolling, dropdown display, testimonial controls, wafab/totop positioning, removed hidden testimonial controls
- `css/sections.css` — `prefers-reduced-motion` override for hero animation

**JavaScript:**
- `js/nav.js` — Defensive null checks, mobile dropdown toggle, aria-expanded state
- `js/slider.js` — Guards for missing elements, aria-hidden/tabIndex management, prefers-reduced-motion
- `js/gallery.js` — Guard for missing lightbox elements
- `js/retreats.js` — Guards for missing grid/program/teacher elements, error handling
- `js/animations.js` — FAQ accordion toggle

**HTML (all 31 pages):**
- Added `<button id="burger">` hamburger menu button to every page header

## Recommendation for Production

1. Perform visual QA at all 8 viewport sizes using a browser or device lab
2. Test with screen readers (NVDA, JAWS, VoiceOver)
3. Replace placeholder SVGs with real photography
4. Confirm all content (prices, dates, instructor bios, testimonials)
5. Verify WhatsApp number before commercial use
6. Consider implementing the REST API backend per `API_SPECIFICATION.md`
