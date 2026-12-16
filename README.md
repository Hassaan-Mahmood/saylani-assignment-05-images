# Assignment 05: Images

A simple, responsive image-gallery page built for the Saylani IT Training LMS (Modern Web Application Development). It demonstrates the HTML `<img>` tag: external images with captions, a clickable linked image, an intentional broken image showing alt text, and small images with text inside an unordered list. A JavaScript lightbox and a dark/light theme toggle are included as interactive extras.

## Features

- Five external gallery images (stable `picsum.photos` seed URLs), each with a caption
- Every `<img>` has `src`, `alt`, `width`, and `height` attributes
- First gallery image is wrapped in a link and opens the full-size photo in a new tab
- One intentionally broken image, clearly labelled, demonstrating alt text without breaking the layout
- Three small images with accompanying text inside a `<ul>`
- Click-to-enlarge lightbox (keyboard accessible: Enter/Space to open, Esc to close)
- Dark/light theme toggle, remembered with `localStorage`
- Fully responsive layout (CSS grid + media queries), lazy-loaded images

## Tech Stack

- HTML5
- CSS3 (`style.css`)
- Vanilla JavaScript (`script.js`)
- No build step — static site, ready for Vercel

## How to Run

Open `images-assignment.html` directly in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8000
```

On Vercel, `vercel.json` rewrites `/` to `/images-assignment.html`, so the site root serves the assignment page.

## Assignment Requirements Checklist

- [x] Simple image-gallery page in a single HTML file named `images-assignment.html`
- [x] Five external images with captions
- [x] Every image has `src`, `alt`, `width`, and `height`
- [x] One image clickable through a link
- [x] One intentionally broken image demonstrating alt text, clearly labelled
- [x] Three small images with accompanying text inside a `<ul>`
- [x] Responsive, professional UI with working interactive features (lightbox, theme toggle)

## Author

**Hassaan Mahmood** — Karachi, Pakistan
SMIT (Saylani Mass IT Training), Modern Web Application Development, Batch 23
GitHub: [Hassaan-Mahmood](https://github.com/Hassaan-Mahmood) · LinkedIn: [hassaan-mahmood007](https://www.linkedin.com/in/hassaan-mahmood007/)
