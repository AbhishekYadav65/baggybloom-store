# BaggyBloom

A storefront for handmade quilted bags, built with TanStack Start, React 19, Tailwind CSS 4 and Motion. Front end only.

[View the live site](https://blood-the-baggy.vercel.app)

![BaggyBloom logo](public/og.jpg)

## Develop

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (Nitro; set NITRO_PRESET=vercel|netlify|cloudflare-module… to target a host)
npm test
```

## Make it yours

- `src/lib/site.ts` — founder name, Instagram handle, email (anything left empty is hidden).
- `src/lib/catalog.ts` — collections and products. Prices, materials and descriptions are draft copy:
  please review them. Product photos live in `src/assets/products` as `<slug>-<role>.webp`
  (`ext` outside, `inn` inside, `d1`–`d3` close-ups, `life` in use). Every photo has a large version and a
  card-size `-sm` version (grids load the small ones). A product with an `inn` photo automatically gets the
  hover "peek inside" reveal.
- `src/assets/brand` — logo, bag mark, wordmark and sprig (transparent PNGs); `public/` has favicons and the social image.

## Performance notes

- Images are WebP (large ≤1200px, card-size ≤720px). Fonts are self-hosted: Fraunces (optical-size axis only), Hanken Grotesk, and a Basic-Latin Caveat subset; the two main fonts are preloaded.
- `compressPublicAssets` is on, so JS/CSS are served pre-compressed (Brotli/gzip) with immutable caching.
- `brand-kit/` holds the full logo for design use; it is not part of the shipped bundle.
