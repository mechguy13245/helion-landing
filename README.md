# Helion

Next.js App Router landing page for Helion, adapted from the user-supplied Overstory Studio Landing template by Kedhareswer Naidu.

## Development

Requires Node.js 22.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` for production and `npm run typecheck` for a standalone TypeScript check.

## Content and design

The template provides the layout, animated typography, scroll scenes, expandable services, product mockups, process illustration, FAQ accordion, and footer. Helion’s messaging comes from `docs/brand-identity-and-landing-page-guide.txt`. The supplied template takes precedence for visual design.

Edit Helion’s page content in `app/page.tsx`. The adapted template component lives in `components/helion-template.tsx`. It uses GSAP and ScrollTrigger, with reduced-motion behavior built into the template.

The original H-and-solar-dot logo and both original generated photographs have been restored from the first build. The template’s original canopy image is used in the hero, including its portrait orientation behavior. The architectural image is used in the contact section. The operations image supports the AI training section. The canopy image is extracted unchanged from the supplied template into `public/template-canopy.avif`.

Product screens are labeled illustrative concepts. The sample data inside them demonstrates possible interfaces. Contact buttons open an email draft to `hello@helion.agency`. Set `NEXT_PUBLIC_CONTACT_EMAIL` to change the recipient.

## Policies and business information

The footer links to Terms & Conditions, Privacy Policy, Cancellation & Refunds, Service Delivery, and Contact. These pages live under `app/(legal)/`. Shared business details and policy links are in `app/business.ts`.

The business identity and registered address were supplied by the owner. The terms use Wyoming law, and project-specific fees, acceptance, cancellation, and refund arrangements follow written engagement agreements and applicable law. No fixed refund-processing period or blanket nonrefundable fee has been assumed. Privacy disclosures describe the current marketing website and email inquiry flow. Update them before adding tracking, checkout, account features, or new data practices.

The public Flex pages reviewed did not establish a website-approval checklist for this application. Check any application-specific requirements supplied by Flex against these policies.

## Vercel

Import this repository with the Next.js framework preset, its default build and output settings, and the repository root. Add `helion.agency` in the Vercel project’s domain settings.

## Attribution

The supplied template is MIT licensed. See `docs/template-license.txt`.

The original generated images are `public/studio.jpg` and `public/operations.jpg`. Both were created with the built-in imagegen tool during the first build.

### Studio image prompt

> Photorealistic natural architectural photography for the editorial hero of Helion, an engineering studio. Ultra-wide 2:1 composition. A monumental warm ivory board-formed concrete modernist research studio atrium, photographed low and diagonally across a broad quiet floor, an enormous elliptical ceiling aperture at upper right pouring a concentrated shaft of hard afternoon sunlight across the concrete floor, repetitive giant concrete structural piers on the right, shadowy interior at left and olive trees framed by a low open portico, one very small distant human figure for scale. Rich warm near-black shadows, tactile stone grain, cream highlights, understated museum architecture editorial with a tiny hint of rust tone, photographic film dynamic range, crisp rectilinear structural edges, restrained neutral palette. Fill the entire frame with the architecture, no outside margin, no typography or logos, no futuristic elements. Overall an inviting but monumental cinematic cover image, environment fills frame.

### Operations image prompt

> Photorealistic natural documentary editorial photograph, landscape 3:2, of two industrial operations colleagues seen candidly in three-quarter profile reviewing a work order at a desk in a working modern manufacturing facility, with one warehouse worker softly out of focus in background. Natural side light from tall factory windows, neutral unbranded workwear, desaturated warm gray and subtle olive, textured concrete and brushed steel, immersive composition, nuanced shadows, authentic body language, no posed smiles, no legible text or logos or watermark. Intended as editorial imagery for the AI implementation and training section of an engineering studio website.
