# Krewe de 30 page for theatlasstudios.com

A self contained static page: one `index.html` plus its images and videos. No build step and no libraries; fonts load from Google Fonts.

## Where it goes

Put this whole folder on the site so it is served at **theatlasstudios.com/krewe**. Keep every file in the same folder as `index.html`, because the page loads them by relative path.

- **Next.js on Vercel:** copy the folder to `public/krewe/`. Next serves it at `/krewe/index.html`. To make `/krewe` work too, add a rewrite in `next.config.js`:
  ```js
  async rewrites() { return [{ source: '/krewe', destination: '/krewe/index.html' }]; }
  ```
- **Plain static hosting:** upload the folder as `/krewe/`.

## Settings at the top of the script in index.html

| Setting | What it does |
| --- | --- |
| `TICKETS_URL` | Paste the Ticket Tailor link to switch the ticket buttons on |
| `RAISED` | Dollars raised or committed, shown on the bead tracker |
| `GOAL`, `STRETCH` | 5000 and 10000 |
| `ATELIER_LOOP` | File name of the atelier loop video (clip 5) when it is added |

## How the opening works

1. `krewe-march.mp4` plays once on load. Partway through, `lettering-crop.webp` is revealed over the wall with a left to right brush mask.
2. When the march ends, the still `wide.jpg` shows with a flickering lamp glow and drifting dust.
3. Scrolling scrubs `krewe-scrub.mp4` (street to shutters, then into the atelier).
4. At the end, `atelier.jpg` shows and the Story copy fades in.

Screens close to square or wider get this scene. Phone shaped screens currently get the vertical flyer (`tall.jpg`) until vertical versions of the clips are made.

## Files

| File | Use |
| --- | --- |
| index.html | The page |
| krewe-march.mp4 | Parade march in (plays once) |
| krewe-scrub.mp4 | Camera move into the atelier (scroll controlled) |
| march-poster.jpg | First frame of the march, shown while it loads |
| wide.jpg, wide-ext.jpg | Street painting, and a taller version for screens narrower than 16:9 |
| lettering-crop.webp | "The Feast Before the Fast" lettering for the brush reveal |
| atelier.jpg | Atelier painting |
| tall.jpg, tall-ext.jpg | Vertical flyer for phones |
| wall.jpg, velvet.jpg | Section background textures |
| logo.png | Atlas monogram (used as a CSS mask) |
