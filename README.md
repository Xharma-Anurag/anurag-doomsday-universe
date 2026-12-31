# Anurag Sharma — Developer Universe

An immersive, Doom-inspired multiverse portfolio built with React, Vite, Framer Motion, Lucide icons and custom CSS. It is designed as a cinematic, long-form universe: the hero scene leads into a continuous scroll story with identity, skills, projects, experience and contact visible on the same page. Navigation smoothly scrolls to sections rather than opening detail modals.

## Included
- Animated multiverse-collapse intro with rift rings, fractured energy, terminal boot logs and progress sequence.
- Full-screen cosmic environment with starfield canvas, nebula layers, dimensional rings, perspective grid and scanline overlay.
- Theme-specific masked portraits swap smoothly when the user selects Doctor Doom, Thor, Iron Man, Hulk, or Spider-Man. The original unmasked avatar returns with the Reveal Identity control.
- A cinematic collision intro with two textured worlds converging, a hot plasma column, expanding shockfronts, ejecta/debris, impact illumination, dimensional rings, terminal boot logs, and a progress sequence.
- Five interactive superhero-inspired energy profiles with distinct colour palettes, a theme-specific artifact pointer using isolated cursor objects from the supplied cursor collection, plus ambient signature effects and tactile hover transitions. The full portrait source is displayed with contain sizing and no screen-blend cropping.
- Hover-reactive technology bubbles, grouped skills, searchable/filterable projects, a scroll-based experience timeline, and profile/contact links. Thor, Hulk, Iron Man and Spider-Man use isolated object cursor artwork (hammer, fist, gauntlet and mask); Doctor Doom uses a custom metallic mask SVG.
- Responsive layout, keyboard Escape to close panels, reduced-motion support, and optional synthesized ambient drone (browser audio starts only after the user toggles it on).
- Resume PDF at `public/Anurag-Sharma-Resume.pdf`.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL shown by Vite.

## Production build
```bash
npm run build
npm run preview
```

## Deploy
Import this folder into Vercel or Netlify. Use `npm run build` as the build command and `dist` as the output directory.

## Notes
- Project links are only included where supplied or available in the existing portfolio materials. Some secondary project cards link to the GitHub profile when a dedicated repository URL was not supplied; review those links before publication if you want only individual repository links.
- No live GitHub statistics or connected inbox are simulated. The contact action uses `mailto:`.
- Character names are used as playful theme selectors; the effects are original CSS interpretations, not official character assets.

### V4 visual assets
The theme portraits now use the supplied full avatar images for Iron Man, Spider-Man, Hulk, and Thor. Doctor Doom remains the existing Doom-themed avatar, and the original unmasked coding avatar is used by Reveal Identity. The loading sequence uses CSS-rendered planet objects—not the supplied Earth image—with layered planetary texture, collision timing, a plasma flare, shockwaves and debris. All local visual assets live in `public/assets/`.

### V5 changes
- Replaced click-to-open detail overlays with a continuous long-scroll portfolio; navigation controls smoothly jump to sections, while all sections remain present on the page.
- Reworked theme pointers into more detailed, animated object-style SVGs for Thor, Spider-Man, Hulk, Iron Man and Doctor Doom.
- The Earth reference is treated as visual direction only; the intro collision uses CSS-built planet objects and atmospheric layers rather than showing the reference image as a flat loading background.


## V6 — cinematic collision + object cursors

- The intro collision is drawn with CSS gradients, layered planet objects, ember/crack textures, animated impact light, shockwaves, plasma and randomized debris. The Earth reference image is not used in the loader.
- Debris directions, lengths and ignition delays are randomized per page load so the collision does not replay as an identical particle pattern.
- The five selectable universe themes remain Doctor Doom, Thor, Iron Man, Hulk and Spider-Man.
- The pointer is drawn as a theme-specific object: a detailed web reticle for Spider-Man, a Mjölnir-inspired hammer with lightning for Thor, a gamma-green clenched fist for Hulk, an Iron Man helmet/reactor motif, and a metallic mask-inspired pointer for Doctor Doom.
- Portfolio sections remain in one continuous page with smooth scrolling; project details are not hidden behind popups.
- Reduced-motion preferences and coarse/touch pointer devices are respected.

### Run locally

```bash
npm install
npm run dev
```

Use the localhost URL printed by Vite. For a production bundle:

```bash
npm run build
npm run preview
```

Note: this environment could not complete dependency installation, so run the commands above locally to verify your machine-specific dependency install and production build.


## V7 — cinematic object loading + artifact pointers

- Removed the flat Earth reference-image overlay from the loader. Both colliding worlds are rendered as CSS planet objects with layered continent-like shapes, atmosphere, cloud texture, molten surface, plasma, impact flash, expanding shockwaves and randomized debris.
- Increased the loading headline and terminal text for stronger readability and a more cinematic hierarchy.
- Isolated individual cursor objects from the supplied cursor-collection image: Mjölnir-style hammer, gamma fist, Iron Man gauntlet and Spider-Man mask. The sprite sheet itself is not displayed anywhere in the website. Doctor Doom uses a custom metallic mask pointer.
- Added object-specific cursor sizing, glow, reticle shapes and theme-reactive aura. Touch devices continue to use their native pointer.


## V8 — twin-Earth collision and reliability pass

- The loading scene now uses **two separate CSS-rendered Earth-like planets** with distinct continent patterns, ocean shading, cloud layers, rim lighting and opposing approach animations. They converge at the center with a plasma ignition, shockwaves and randomized debris; no flat Earth image is used in the loader.
- Improved the loading timer cleanup so its interval and completion timeout are both cleared if the loader unmounts.
- Kept the five selectable themes: Doctor Doom, Thor, Iron Man, Hulk and Spider-Man.
- Added performance hints for animated debris/shockwaves and preserved reduced-motion support.

If `npm install` appears to hang, make sure the terminal is inside the extracted `anurag-portfolio` folder (the one containing `package.json`) and check that your internet connection permits npm registry access.


### V9 loading and performance fixes
- Fixed the loading-screen effect restarting on every progress update because its completion callback changed identity on each parent render. The progress timer now runs once and completes reliably.
- Shortened the loader to approximately 2.8 seconds, reduced collision debris, lowered the background star count, and shortened the exit transition.
- Removed the requested universe-number reference from visible portfolio/loading copy.
- Kept the twin-planet collision built from CSS gradients and animated objects; no loading-screen image is used.


### V10 — soundtrack and polish
- Added the user-supplied Avengers theme audio as `public/assets/avengers-theme.mp3`.
- Added automatic playback attempts and mute/unmute controls to both the collision intro and persistent sound control. Browsers may block audible autoplay; the app falls back to muted playback and unmutes on the first user interaction where allowed.
- Audio playback is local to the website. Keep in mind that the supplied commercial soundtrack may require permission/licensing before publishing the portfolio publicly.
- Kept the existing twin-planet collision and superhero themes; added subtle hover feedback and an animated playing indicator.


### V11 — theme controls and identity reveal
- Theme soundtrack attempts to start automatically. If browser autoplay policy blocks audible playback, it falls back to muted autoplay and unmutes on the first interaction; the controls are mute/unmute rather than pause/play.
- The universe selector tray's border, accent line, active-power readout and glow now react to the selected superhero colour.
- “Reveal Identity” is more visible and opens a confirmation warning before swapping to the unmasked coding avatar. The user can cancel, reveal, or re-mask.
- Added Escape-key and backdrop dismissal for the identity confirmation.
