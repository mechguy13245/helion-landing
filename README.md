# Helion

Next.js App Router website for Helion, a software development studio and AI consulting agency. The site is designed for deployment on Vercel and uses Node.js 22.

## Local development

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` for a production build and `npm run typecheck` for a standalone TypeScript check.

## Vercel deployment

Import this repository as a Next.js project. Use its repository root and the default Next.js build and output settings. Set `NEXT_PUBLIC_CONTACT_EMAIL` in Vercel if the studio will use an address other than `hello@helion.agency`. After deployment, add `helion.agency` to the project and follow [Vercel’s domain setup instructions](https://vercel.com/docs/domains/working-with-domains/add-a-domain).

The inquiry form opens a draft in the visitor’s email app. Verify that the configured recipient accepts mail before launch. Update the clearly labeled product concepts in `app/product-previews.tsx` when verified product names, screenshots, and destinations are available.

## Photography

Both images were generated with the built-in imagegen tool and are stored in `public/`.

**studio.jpg**

> Photorealistic natural architectural photography for the editorial hero of Helion, an engineering studio. Ultra-wide 2:1 composition. A monumental warm ivory board-formed concrete modernist research studio atrium, photographed low and diagonally across a broad quiet floor, an enormous elliptical ceiling aperture at upper right pouring a concentrated shaft of hard afternoon sunlight across the concrete floor, repetitive giant concrete structural piers on the right, shadowy interior at left and olive trees framed by a low open portico, one very small distant human figure for scale. Rich warm near-black shadows, tactile stone grain, cream highlights, understated museum architecture editorial with a tiny hint of rust tone, photographic film dynamic range, crisp rectilinear structural edges, restrained neutral palette. Fill the entire frame with the architecture, no outside margin, no typography or logos, no futuristic elements. Overall an inviting but monumental cinematic cover image, environment fills frame.

**operations.jpg**

> Photorealistic natural documentary editorial photograph, landscape 3:2, of two industrial operations colleagues seen candidly in three-quarter profile reviewing a work order at a desk in a working modern manufacturing facility, with one warehouse worker softly out of focus in background. Natural side light from tall factory windows, neutral unbranded workwear, desaturated warm gray and subtle olive, textured concrete and brushed steel, immersive composition, nuanced shadows, authentic body language, no posed smiles, no legible text or logos or watermark. Intended as editorial imagery for the AI implementation and training section of an engineering studio website.
