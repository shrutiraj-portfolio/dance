# Shruti Raj — Bharatanatyam Dancer & Choreographer

A single-page performing-arts portfolio built with plain HTML5, CSS3, and vanilla JavaScript (ES6+). No frameworks, no build step, and no runtime dependencies beyond Google Fonts (`Cormorant Garamond`, `Great Vibes`, and `Lora`).

Open `index.html` directly in any browser, or deploy the folder as-is to GitHub Pages, Netlify, or any static host.

## File Structure

```text
/
├── index.html          # All content, semantic sections, SEO metadata, JSON-LD
├── css/style.css       # Design tokens, layout, components, responsive rules, motion
├── js/main.js          # Sticky nav, mobile menu, scroll reveal, timeline, gallery filter, lightbox
├── assets/
│   ├── images/         # Optimized WebP + JPG photos
│   └── icons/          # SVG lotus, diamond, dancer silhouette, SR favicon
├── robots.txt
├── sitemap.xml
└── README.md
```

## Editing Text Content

All copy lives directly in `index.html`. Search for any section by its `id`:

- `#top` — Hero title, tagline, and buttons
- `#about` — Biography and Strengths list
- `#journey` — 5-step vertical timeline
- `#achievements` — Performances & Achievements bullets
- `#gallery` — Photo captions and filter categories (`color`, `bw`, `achievements`)
- `#skills` — Gold-outlined skill chips
- `#contact` — Credential badge, email, and phone details

## Replacing Photos

Replace any matching pair (`.webp` and `.jpg`) in `assets/images/` using the same filename so you do not need to edit HTML paths:

| Filename | Where it appears |
| --- | --- |
| `color-02-hands-face` | Hero main portrait, Gallery, Open Graph preview |
| `color-03-mudra-standing` | Hero thumbnail 1, Gallery |
| `color-01-seated-smile` | Hero thumbnail 2, Gallery |
| `color-04-leg-lift` | Hero thumbnail 3, Gallery |
| `color-05-side-mudra` | Gallery (additional photo from `Assets/DSC_0124.JPG`) |
| `bw-01-arms-up` | About left panel, Gallery |
| `bw-02-small-pose` | About inset framed photo, Gallery |
| `bw-03-stairs` | Contact banner photo, Gallery |
| `folk-portrait` | Achievements dark photo column, Gallery |
| `achievement-group` | Achievements group photo, Gallery |
| `achievement-trophy` | Achievements trophy photo, Gallery |

Tips:
- Keep images at or under `1600px` wide and export both `.webp` and `.jpg` fallback.
- Update `width` and `height` attributes on the matching `<img>` tag if you change an image's aspect ratio.
- Tune `object-position` in `css/style.css` if a face sits higher or lower in the frame.

## Changing Colors & Typography

Edit the CSS custom properties at the top of `css/style.css` inside `:root`:

- `--black`, `--espresso`, `--ivory`, `--paper` — surface palette
- `--gold`, `--gold-light`, `--gold-text` — borders, accents, and WCAG AA accessible text gold on ivory
- `--font-serif`, `--font-script`, `--font-body` — font stacks

## Updating SEO URLs

Before publishing, replace `https://shrutiraj.example/` in `robots.txt` and `sitemap.xml` with your real domain URL.

## Deploying

### GitHub Pages
1. Push `index.html`, `css/`, `js/`, `assets/`, `robots.txt`, and `sitemap.xml` to a GitHub repository.
2. Go to **Settings → Pages**.
3. Set **Source** to **Deploy from a branch**, pick `main` / `/ (root)`, and save.

### Netlify
1. Drag and drop the project folder onto [app.netlify.com/drop](https://app.netlify.com/drop), **or** connect your Git repository.
2. Leave **Build command** empty and set **Publish directory** to `.`.
