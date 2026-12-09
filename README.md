# Rebelle — Shift / 01 + Whiteout

An original cold-weather streetwear brand chapter for [Kout Project](../): what if Rebelle were a fashion house? Independent concept, not affiliated with any beverage or energy brand.

Version 2 is a full fashion-house site built with Next.js 16, Tailwind CSS 4, Motion, GSAP ScrollTrigger and Lenis: a cinematic home, a 12-piece shop (two capsules, Shift / 01 and Whiteout) with filters, product pages with size guide and "worn with" pairings, collection pages, a five-look lookbook rail, a campaign film, a brand house page, a journal, a wishlist, a care guide and a three-step demo checkout. Old routes `/about`, `/contact`, `/cart` and `/checkout/*` redirect to their new homes.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Run `npm run check` and `npm run build` before publishing.

## Brand files

- [Brand system](./BRAND_SYSTEM.md)
- [Image prompts](./IMAGE_PROMPTS.md)
- `public/images/`: original campaign and product concept images, optimized as WebP

## Publishing

GitHub: https://github.com/Adam-Elmekadem/kout-rebelle  
Netlify: https://kout-rebelle.netlify.app/

## Demo interactions

- The bag persists in this browser through local storage. Sizes and quantities can be changed before checkout.
- The bag, wishlist and size choices persist in local storage.
- The checkout is a three-step demo with no address or payment fields: no order is placed and nothing is charged.
- The house page's concept section links to the project creator's GitHub profile.

The site is a portfolio concept. Products and prices are illustrative. It is not affiliated with any existing fashion, automotive, or beverage company.
