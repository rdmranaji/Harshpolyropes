# Harsh Poly Ropes — website (Next.js / React)

Static React site: every page is pre-rendered to HTML with its own title, meta description,
canonical URL, Open Graph tags and schema.org data. Runs on any shared hosting (GoDaddy cPanel etc.).

## Edit content
All text, products, contact details, blog posts: `lib/data.js`
Design: `app/globals.css`   Pages: `app/*/page.js`

## Build & upload
    npm install
    npm run build          # writes the finished site to /out
Upload everything inside `out/` (including the hidden `.htaccess`) to `public_html`.

## Products, applications, online listings
All in `lib/data.js`: `GROUPS` (product families), `PRODUCTS` (13 brands; add `img` when a real photo exists),
`APPLICATIONS` (application-wise products), `ONLINE` (IndiaMART, TradeIndia, JustDial, social links).

## Company profile PDF
`public/downloads/harsh-poly-ropes-company-profile.pdf` is generated from `lib/data.js`:
    python3 scripts/make-profile-pdf.py
Run it again after changing products or contact details.

## Blog
Built but hidden. To publish: set `BLOG_ENABLED = true` in `lib/data.js`, rebuild, re-upload.
It then appears in the menu ("Insights"), on the home page and in sitemap.xml.

## Photos
Currently load from https://harshpolyropes.com/img/. To self-host, copy the old `img` folder to `public/img`
and set `IMG = '/img/'` in `lib/data.js`.

## .htaccess (in public/)
Forces https://www., 301-redirects the old .php URLs to the new pages, enables caching + gzip.
