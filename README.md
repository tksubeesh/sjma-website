# South Jersey Malayalee Association — Website

A static website (HTML + CSS + JS). No build step or server needed.

## Preview
Double-click `index.html`, or run a local server:

```
npx serve .
```

## Files
- `index.html` — all page content, plus the Kerala SVG artwork (elephant, palm, houseboat, lamp, map)
- `styles.css` — design (colors are at the top under `:root`)
- `script.js` — mobile menu, hero slider, scroll animations, contact form

## Theme
Kerala backwaters palette: deep teal, river blue, marigold and laterite red.
Kerala symbols are drawn in SVG, so they stay sharp at any size:
- **Elephant logo**: a caparisoned temple elephant (`<symbol id="elephant">`), used in the header, emblem, slider and footer
- **Kerala map**: a stylized map with the Periyar, Bharathapuzha, Pamba, Chaliyar and Valapattanam rivers and Vembanad Lake
- **Hero slider**: backwaters with a houseboat, a Pooram elephant procession, and an Onam pookalam with nilavilakku lamps

## Things to replace (all placeholders)
- **Phone number**: nav bar and contact section
- **Events**: dates, times and venues
- **Committee / trustees**: names and roles; swap `<div class="avatar">P</div>` for `<div class="avatar"><img src="images/name.jpg" alt="Name"></div>`
- **Gallery**: swap each `<div class="tile">` for `<img src="images/photo.jpg" alt="...">`
- **Contact emails** and **social links**
- **Hero slides**: you can replace a slide's `<svg class="scene">` with `<img class="scene" src="images/photo.jpg" alt="">` to use real event photos

After editing `styles.css` or `script.js`, bump the `?v=3` number in `index.html` so visitors' browsers fetch the new version.

## Contact form
By default it runs in demo mode: it shows a thank-you message but nothing is sent. To receive messages by email:
1. Create a free form at https://formspree.io
2. Set the form's `action` in `index.html` to your endpoint, e.g. `action="https://formspree.io/f/abcd1234"`

## Free hosting options
- **Netlify**: drag the folder onto app.netlify.com/drop
- **GitHub Pages**: push to a repo, enable Pages in settings
- **Cloudflare Pages**: connect a repo or upload the folder
