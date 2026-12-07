# Belly Buster BBQ website

Plain HTML, CSS and JavaScript, no build step. Theme: '67 Camaro (Bolero red, black, chrome, ermine white).

## Pages
- `index.html` opens on the motto with buttons. Each button (The meat, Pre-orders, Catering, Pop-ups, Our story, FAQ) opens its section below.
  Links like `index.html#catering` open that section directly.
- `gallery.html` is the photo gallery. Tap a photo to see it full screen.

## Updating content
Edit **`site-config.js`**:
- `drop`: the current pre-order (title, slots left, order-by and pickup dates). Set `open: false` between drops.
- `menu`: items and prices. An empty price shows "Text for price".
- `events`: upcoming pop-ups. Past dates hide automatically.

Photos: see `images/README.md`.

## Ordering
"Text to order" buttons and the catering form open the visitor's messages app with a pre-filled text to (708) 715-4108.

## Hosting
GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).
