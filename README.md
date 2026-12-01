# Helion

Next.js App Router landing page for Helion, built around the Glassy / Solana Edition brand guide in `docs/brand-identity-and-landing-page-guide.txt`.

The page includes a floating glass navigation, a custom iridescent glass hero, locally hosted Syne ExtraBold typography, product concept filters, an enterprise dashboard preview, keyboard-accessible AI workflow tabs, and an email inquiry form. Motion respects the visitor’s reduced-motion preference.

## Development

Requires Node.js 22.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

```sh
npm run build
npm run typecheck
```

## Vercel

Import this repository with the Next.js framework preset and its default build and output settings. Use the repository root.

Set `NEXT_PUBLIC_CONTACT_EMAIL` to change the default recipient, `hello@helion.agency`. The inquiry form prepares a draft in the visitor’s email app. Confirm the recipient before launch. Add `helion.agency` in the Vercel project’s domain settings.

## Content

Briefing, Space, and Protocol workspace are illustrative product concepts. The dashboard also uses illustrative data. Replace the concepts with verified names, screenshots, and product URLs when available. Performance figures and team portraits can be added when verified material is supplied.

## Assets

The original glass sculpture is stored at `public/solar-glass.jpg`. It was created with the built-in imagegen tool using this prompt.

> Use case: stylized-concept. Asset type: premium engineering studio landing page hero artwork. A single sculptural twisted glass solar torus floating in a deep almost black #050507 void. Landscape 3:2 composition. Macro close view, large thick asymmetrical loop with elegant liquid curved facets and an elliptical opening, diagonal angle, occupying center and right of frame. Material is heavy optically clear smoked crystal with caustic streaks and chromatic dispersion, lit with fiery solar orange along the upper left and bottom front lip, vivid magenta and violet across the right edge, luminous icy mint on a small lower right rim. Inner opening very dark, with translucent layered refractions. Sophisticated tactile high contrast 3D CGI, studio product shot with dramatically focused specular light, deep shadows. No text, no logos, no background objects, no UI, no particles. Soft faint violet and warm orange haze close behind the object only, outer edges of frame remain pure near black. Beautiful art direction reminiscent of experimental glass sculpture photography, physically realistic optical distortion, polished luxury material, restrained glow. Full image asset suitable for a web hero.

Syne is bundled under the SIL Open Font License in `public/fonts/OFL-Syne.txt`.
