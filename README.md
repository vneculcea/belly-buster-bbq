# Belly Buster BBQ website

Static one-page site for Belly Buster BBQ (Texas-style barbecue, Chicagoland). Plain HTML, CSS and JavaScript with no build step.

## Updating content
Edit **`site-config.js`** for the things that change:
- `drop`: the current pre-order (title, slots left, order-by and pickup dates). Set `open: false` between drops.
- `menu`: items and prices. An empty price shows "Text for price".
- `events`: upcoming pop-ups. Past dates hide automatically.

Photos go in `images/`. See `images/README.md` for the file names.

## Ordering
All "Text to order" buttons and the catering form open the visitor's messages app with a pre-filled text to (708) 715-4108. No backend is needed.

## Hosting
Turn on GitHub Pages (Settings → Pages → Deploy from branch → `main` / root), or connect the repo to Netlify.
