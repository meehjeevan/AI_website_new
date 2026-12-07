# Nepal Yoga — Deployment Guide

This document describes how to deploy the Nepal Yoga website to production.

## 1. Local Development Instructions

### Prerequisites

- Python 3.x (for local development server only — the site itself is static HTML/CSS/JS with no build step)
- No Node.js, npm, or build tools required

### Running Locally

```bash
cd /Users/jeevan/Documents/AI_website_new
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

The site is fully static — all pages, assets, and data files are served directly. No server-side processing is required.

## 2. Production File Structure

```
/nepalyoga/
├── index.html                    # Homepage
├── about.html                    # About Us
├── contact.html                  # Contact
├── programs.html                 # Yoga & Wellness Programs
├── retreats.html                 # All Retreats
├── teacher-training.html         # Teacher Training
├── teachers.html                 # Meet Your Guides
├── destinations.html             # Explore Nepal
├── gallery.html                  # Gallery
├── blog.html                     # Yoga Journal
├── privacy-policy.html           # Privacy Policy
├── terms.html                    # Terms & Conditions
├── 404.html                      # Page Not Found
├── sitemap.xml                   # XML sitemap
├── robots.txt                    # Robots exclusion
├── programs/                     # Program detail pages
│   ├── yoga-classes.html
│   ├── meditation-mindfulness.html
│   ├── sound-healing.html
│   ├── yoga-retreats.html
│   ├── yoga-teacher-training.html
│   └── yoga-trekking-spiritual-tours.html
├── retreats/                     # Retreat detail pages
│   ├── himalayan-yoga-escape.html
│   ├── yoga-mindfulness-retreat.html
│   ├── himalayan-wellness-retreat.html
│   ├── silent-meditation-retreat.html
│   ├── himalayan-yoga-trek.html
│   └── spiritual-journey-nepal.html
├── training/                     # Training detail pages
│   ├── 100-hour-yoga-training.html
│   ├── 200-hour-yoga-training.html
│   └── 300-hour-yoga-training.html
├── blog/                         # Blog article pages
│   ├── the-art-of-daily-practice.html
│   ├── meditation-for-beginners.html
│   └── yoga-trekking-nepal.html
├── css/                          # Stylesheets
│   ├── base.css
│   ├── components.css
│   └── sections.css
├── js/                           # JavaScript modules
│   ├── config.js
│   ├── data.js
│   ├── api.js
│   ├── nav.js
│   ├── slider.js
│   ├── booking.js
│   ├── retreats.js
│   ├── gallery.js
│   ├── animations.js
│   └── main.js
├── data/                         # JSON content files
│   ├── settings.json
│   ├── navigation.json
│   ├── homepage.json
│   ├── services.json
│   ├── retreats.json
│   ├── training.json
│   ├── teachers.json
│   ├── destinations.json
│   ├── testimonials.json
│   ├── gallery.json
│   ├── blog.json
│   └── faqs.json
├── assets/                       # Static assets
│   ├── images/
│   │   ├── hero/
│   │   │   ├── hero-slide-01.jpg
│   │   │   ├── hero-slide-01.webp
│   │   │   ├── hero-slide-02.jpg
│   │   │   ├── hero-slide-02.webp
│   │   │   ├── hero-slide-03.jpg
│   │   │   └── hero-slide-03.webp
│   │   ├── about/
│   │   ├── blog/
│   │   ├── destinations/
│   │   ├── gallery/
│   │   ├── other/
│   │   ├── retreats/
│   │   ├── services/
│   │   └── teachers/
│   ├── icons/
│   └── logo/
└── DEPLOYMENT.md                 # This file
```

**Do NOT deploy the following:**
- `reference/` — Reference homepage preview (internal only)
- `README.md`, `PROJECT_PLAN.md`, `DESIGN_SYSTEM.md`, `DEVELOPMENT_STATUS.md`, `TEST_REPORT.md`, `API_SPECIFICATION.md`, `LAUNCH_CHECKLIST.md` — Internal documentation
- `assets/data/asset-extraction.json` — Internal asset tracking
- `/tmp/` scripts — Temporary build scripts

## 3. Static Hosting Instructions

The site is 100% static HTML/CSS/JavaScript. It can be hosted on any static web hosting service:

### Options

- **GitHub Pages**: Push to a repository, enable Pages in settings
- **Netlify**: Drag and drop the folder, or connect via Git
- **Vercel**: Connect via Git or use CLI
- **AWS S3 + CloudFront**: Upload files to S3 bucket, enable static website hosting
- **Apache/Nginx**: Upload files to document root
- **cPanel**: Use File Manager or FTP to upload to `public_html`

### No Build Step Required

Simply upload all files (except those listed under "Do NOT deploy") to the web server's document root. The site will work immediately.

### MIME Types

Ensure your server serves the correct MIME types:
- `.html` → `text/html`
- `.css` → `text/css`
- `.js` → `application/javascript`
- `.json` → `application/json`
- `.svg` → `image/svg+xml`
- `.webp` → `image/webp`
- `.jpg` → `image/jpeg`

## 4. Apache/cPanel Deployment Instructions

### cPanel File Manager

1. Log in to cPanel
2. Open File Manager
3. Navigate to `public_html`
4. Upload all production files (use the file structure in Section 2)
5. Ensure `.htaccess` supports HTML5 history if needed (not required for this static site)

### Apache `.htaccess` (optional)

Create an `.htaccess` file in the document root for better caching and compression:

```apache
# Enable compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript image/svg+xml
</IfModule>

# Browser caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType image/svg+xml "access plus 1 month"
  ExpiresByType image/webp "access plus 1 month"
  ExpiresByType image/jpeg "access plus 1 month"
</IfModule>

# Serve WebP with fallback
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTP_ACCEPT} image/webp
  RewriteCond %{DOCUMENT_ROOT}/$1.webp -f
  RewriteRule ^(.+)\.(jpe?g)$ $1.webp [T=image/webp,E=accept:1]
</IfModule>
```

### 404 Page

Ensure your server returns the custom `404.html` for missing pages:

**Apache:**
```apache
ErrorDocument 404 /404.html
```

**cPanel:** Use the "Error Pages" tool in cPanel to set `404.html` as the 404 error document.

**Netlify/Vercel:** Configure in `netlify.toml` or `vercel.json` respectively.

## 5. Domain Configuration

### Current Configuration

The site uses a configurable domain placeholder in `js/config.js`:

```javascript
window.NY.CONFIG = {
  ...
  API_BASE: "data/",
  ...
};
```

Canonical URLs in HTML pages use `https://nepalyoga.example.com` as a placeholder.

### Before Production Launch

1. **Replace the domain placeholder**: Update `https://nepalyoga.example.com` to your actual production domain in:
   - `sitemap.xml` — all `<loc>` URLs
   - `robots.txt` — Sitemap URL
   - All HTML pages — `<link rel="canonical">` and `og:url` values
   - Schema.org JSON-LD — `url` and image URLs
   - Open Graph — `og:url` and `og:image` values

2. **Update WhatsApp number**: Verify `9779841380624` in `js/config.js` before commercial use.

3. **Update contact information**: Verify email, phone, and address in `data/settings.json` and page content.

4. **SSL/HTTPS**: Obtain an SSL certificate for your domain. Most hosting providers offer free SSL via Let's Encrypt.

## 6. HTTPS Requirements

- All pages must be served over HTTPS in production
- Update all canonical URLs to use `https://`
- Update all `og:url` and `og:image` URLs to use `https://`
- Ensure mixed content warnings are resolved (no HTTP resources on HTTPS pages)
- Set up HSTS header if supported by your hosting provider

## 7. Future Backend Integration

The frontend is backend-agnostic. To connect a PHP, Node.js, or other backend:

1. Set `API_MODE: "remote"` in `js/config.js`
2. Implement the REST API endpoints documented in `API_SPECIFICATION.md`
3. The `NY.api` data service will automatically call remote endpoints instead of local JSON files
4. No changes to HTML, CSS, or UI JavaScript are required

### Endpoint Mapping

| Frontend Function | Remote Endpoint |
|---|---|
| `getSettings()` | `GET /api/settings` |
| `getServices()` | `GET /api/services` |
| `getRetreats()` | `GET /api/retreats` |
| `getTrainingPrograms()` | `GET /api/training` |
| `getTeachers()` | `GET /api/teachers` |
| `getBlogPosts()` | `GET /api/blog` |
| `getGallery()` | `GET /api/gallery` |
| `getFAQs()` | `GET /api/faqs` |
| `getNavigation()` | `GET /api/navigation` |
| `getHomepage()` | `GET /api/homepage` |

## 8. Pre-Launch Checklist

See `LAUNCH_CHECKLIST.md` for the complete list of items requiring business confirmation before public deployment.

## 9. Authorization

**Do not deploy publicly without explicit authorization from the site owner.**
