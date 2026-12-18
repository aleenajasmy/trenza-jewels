/* ============================================================
   LUNE JEWELS - PRODUCT CATALOG
   Edit this file to change names, prices or images.
   Each product has a "cat" (Rings, Bangles, Earrings, Necklaces) used by the filter on the shop page.
   To swap a picture: drop the new file into /images and change
   the "image" path below (or keep the same filename).
   ============================================================ */
const PRODUCTS = {
  new: [
    { id: "pearl-ring-new", cat: "Rings",    name: "Pearl Ring",     price: 1499, image: "images/new-1.webp" },
    { id: "drop-earrings-new", cat: "Earrings", name: "Drop Earrings",  price: 1899, image: "images/new-2.webp" },
    { id: "coin-necklace-new", cat: "Necklaces", name: "Coin Necklace",  price: 2499, image: "images/new-3.webp" },
    { id: "cuff-bracelet-new", cat: "Bangles", name: "Cuff Bracelet",  price: 1799, image: "images/new-4.webp" }
  ],
  best: [
    { id: "stack-bangles-best", cat: "Bangles", name: "Stack Bangles", price: 2199, image: "images/best-1.webp" },
    { id: "lion-ring-best", cat: "Rings", name: "Lion Ring", price: 1999, image: "images/best-2.webp" },
    { id: "braided-necklace-best", cat: "Necklaces", name: "Braided Necklace", price: 2799, image: "images/best-3.webp" },
    { id: "baroque-earrings-best", cat: "Earrings", name: "Baroque Earrings", price: 2299, image: "images/best-4.webp" }
  ],
  more: [
    { id: "chain-bracelet-shop", cat: "Bracelets", name: "Chain Bracelet", price: 1599, image: "images/new-3.webp" },
    { id: "link-bracelet-shop", cat: "Bracelets", name: "Link Bracelet", price: 1699, image: "images/best-3.webp" },
    { id: "pearl-bracelet-shop", cat: "Bracelets", name: "Pearl Bracelet", price: 1899, image: "images/new-1.webp" },
    { id: "flat-bangle-shop", cat: "Bangles", name: "Flat Bangle", price: 1999, image: "images/new-4.webp" },
    { id: "signet-ring-shop", cat: "Rings", name: "Signet Ring", price: 1299, image: "images/best-2.webp" },
    { id: "pearl-necklace-shop", cat: "Necklaces", name: "Pearl Necklace", price: 2999, image: "images/new-3.webp" },
    { id: "gold-hoops-shop", cat: "Hoops", name: "Gold Hoops", price: 1199, image: "images/best-4.webp" },
    { id: "twist-hoops-shop", cat: "Hoops", name: "Twist Hoops", price: 1399, image: "images/new-2.webp" },
    { id: "pearl-hoops-shop", cat: "Hoops", name: "Pearl Hoops", price: 1599, image: "images/best-4.webp" }
  ]
};
