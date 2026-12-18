# Lune Jewels

Static site, ready to deploy on Vercel or GitHub Pages (no build step).

- Open `index.html` (or run `npx serve`) to preview.
- Products, prices and image paths live in `products.js`.
- To swap a picture, replace the file in `images/` with one of the SAME name, or change the path in `products.js`.
- Wishlist: `wish.js` saves hearted product ids in the browser; `wishlist.html` shows them.
- Shop page: `collections.html` (filter chips are built from each product's "cat" in `products.js`).
- Buy now: `product.js` saves the item to `lune-buy`; `checkout.html` shows it with a details form and payment choices (gateway not connected yet).
- Bag: `bag.js` saves items as id, quantity and size; `bag.html` lists them and sends them to `checkout.html`.
- Other images: hero, cat-1..5, story-1..2, logo.png (edit in `index.html`).
- "Shop by the Look" reels live in `looks.js` (video file, poster, Instagram link, product image). Put mp4 files in `videos/`.
- Preview: `python3 tools/preview.py` bundles all pages into ONE clickable file (lune-jewels-preview.html) for quick previews. Not needed for deploying.
