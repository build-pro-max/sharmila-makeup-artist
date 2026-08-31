# Sharmila Makeup Artist — Website

Static website for **Sharmila Makeup Artist**, a bridal and occasion makeup artist
based in Pudukkottai, Tamil Nadu, India.

---

## Technology

Plain, dependency-free static web:

- HTML5 (one `index.html` per route, clean URLs)
- CSS (single stylesheet, `css/style.css`, CSS custom properties)
- Vanilla JavaScript (`js/config.js` + `js/main.js`, no framework, no build step)
- Google Fonts: Cormorant Garamond + Manrope
- JSON-LD structured data, per-page canonical/Open Graph metadata

There is **no build system, no backend and no database**. Every file in this
repository is served exactly as it is.

---

## Pages

| Page | Path |
| --- | --- |
| Home | `/` |
| About | `/about/` |
| Services | `/services/` |
| Portfolio | `/portfolio/` |
| Writing (journal index) | `/writing/` |
| Contact | `/contact/` |
| Article — choosing an artist | `/writing/how-to-choose-a-bridal-makeup-artist-in-pudukkottai/` |
| Article — when to book | `/writing/when-to-book-a-bridal-makeup-artist/` |
| Article — skin preparation | `/writing/how-to-prepare-your-skin-before-bridal-makeup/` |
| Article — bridal vs reception | `/writing/bridal-makeup-vs-reception-makeup/` |
| Article — Tamil wedding tips | `/writing/bridal-makeup-tips-for-a-tamil-wedding/` |
| Article — bridal checklist | `/writing/bridal-makeup-checklist/` |
| 404 | `/404.html` |

---

## Structure

```
sharmila-makeup-artist/
├── index.html                 Home
├── about/index.html
├── services/index.html
├── portfolio/index.html
├── writing/index.html         Journal index
│   └── <slug>/index.html      Six articles
├── contact/index.html
├── 404.html
├── css/style.css              All styles
├── js/
│   ├── config.js              ← EDIT THIS FILE for business details
│   └── main.js                Menu, lightbox, filters, form, scroll progress
├── assets/
│   ├── images/                Photography (10 files)
│   └── logos/                 Brand wordmark
├── favicon/                   favicon.ico, 16/32, apple-touch, 192, 512
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── .nojekyll                  Tells GitHub Pages to serve files as-is
├── .gitignore
└── README.md
```

---

## Local development

No tooling required. Any static file server works — open the site through a
server rather than `file://` so that the clean URLs (`/about/`) resolve.

```bash
# Python 3
python3 -m http.server 8000

# or Node
npx serve .

# then open http://localhost:8000
```

## Build

None. The repository *is* the production site.

---

## Deployment

### GitHub Pages

1. Push this folder's contents to the repository root.
2. Repository → **Settings → Pages** → Source: *Deploy from a branch* →
   Branch `main`, folder `/ (root)`.
3. The site is served at `https://<username>.github.io/<repository-name>/`.

All internal links and assets use **relative paths**, so the site works both
under a repository subpath and at a domain root. `404.html` additionally
detects a `github.io` subpath at runtime and sets its `<base>` accordingly.

### Netlify

Drag the folder into Netlify, or connect the repository with:

- Build command: *(leave empty)*
- Publish directory: `/`

`404.html` is picked up automatically as the not-found page.

### Vercel

Import the repository as a static project. Framework preset: **Other**,
build command empty, output directory `/`.

### Cloudflare Pages

Connect the repository, build command empty, output directory `/`.

---

## Configuration

All business details live in **one file: `js/config.js`**.

```js
window.SITE_CONFIG = {
  BUSINESS_NAME:    'Sharmila Makeup Artist',
  LOCATION:         'Pudukkottai, Tamil Nadu, India',
  WHATSAPP_NUMBER:  '+91 7639289860',   // international format
  EMAIL:            '',                  // add when available
  INSTAGRAM_URL:    'https://www.instagram.com/ss_elite_makeover',
  FACEBOOK_URL:     '',
  SITE_URL:         'https://YOURDOMAIN.com',
  FORM_ENDPOINT:    ''                   // see "Contact form" below
};
```

`js/main.js` applies `WHATSAPP_NUMBER`, `INSTAGRAM_URL` and the displayed number
to every page at load time. The same values are also written into the HTML, so
the links still work with JavaScript disabled — if you change the WhatsApp
number or Instagram URL and want the no-JS fallback to match, search and replace
the old value across the `.html` files as well.

### Setting the production domain

The domain appears as the placeholder `https://YOURDOMAIN.com` in:

- every page's `<link rel="canonical">`, `og:url` and `og:image`
- `sitemap.xml`
- `robots.txt`
- the JSON-LD structured data
- `js/config.js` (`SITE_URL`)

Replace it everywhere in one pass:

```bash
grep -rl "YOURDOMAIN.com" . | xargs sed -i '' 's#https://YOURDOMAIN.com#https://www.yourdomain.com#g'   # macOS
grep -rl "YOURDOMAIN.com" . | xargs sed -i    's#https://YOURDOMAIN.com#https://www.yourdomain.com#g'   # Linux
```

For a custom domain on GitHub Pages, also add a `CNAME` file containing the
bare domain (e.g. `www.sharmilamakeupartist.com`).

### Contact form

The site is static, so there is **no server receiving the form**. Out of the box
the enquiry form on `/contact/` opens WhatsApp with the enquiry pre-filled — a
real, working path, not a fake submission.

To send enquiries by email instead, create an endpoint with
[Formspree](https://formspree.io), [Web3Forms](https://web3forms.com) or
[EmailJS](https://emailjs.com) and paste the URL into `FORM_ENDPOINT` in
`js/config.js`. The form then POSTs there and shows a success message; no other
change is needed.

For **Netlify Forms**, add `netlify` and `name="enquiry"` to the `<form>` tag in
`contact/index.html` and remove the `data-enquiry-form` attribute so the script
stops intercepting the submit.

### Social links

Instagram is set in `js/config.js`. Facebook is empty; add the URL there and add
a matching link in the footer of the HTML files if you want it displayed.

---

## Content

- Article content lives directly in each article's `index.html`.
- Photography lives in `assets/images/`. Filenames are descriptive for SEO —
  keep that convention when adding new images, and add `loading="lazy"` to any
  image below the fold.
- The logo wordmark (`assets/logos/`) is used as a CSS mask so it can be tinted
  ink or cream; replacing the file updates the header, footer and journal cards
  at once.

---

## Notes

- No secrets, API keys or tokens are used anywhere in this repository.
- No third-party scripts, analytics or trackers are included.
- Structured data describes only what is visible on the page — there are no
  invented ratings, reviews or awards.
