# JAX motion direction

## Fingerprint

- Archetype: quiet, cinematic and narrative; the site should feel like a held breath rather than an effects showcase.
- Signature: a compact retreat journey where focusing or hovering its four chapters crossfades a shared JAX photograph through arrival, practice, nourishment and integration. Mobile presents every chapter with its own image.
- Supporting motion: three-frame cinematic hero with a single zoom wrapper per frame; masked editorial image reveals; two seamless horizontal gallery loops moving in opposite directions with a keyboard-accessible lightbox; CSS state changes for navigation, buttons and FAQs.
- Tempo: measured, with short UI feedback and slower media transitions.
- Primary visitor task: understand the venue and make a retreat or hosting enquiry.

## Implementation

- Next.js App Router, JavaScript, React, GSAP, ScrollTrigger and `@gsap/react` only. Native CSS handles hover, press, menu, accordion, dialog and gallery-loop state.
- Continuous movement uses transform or opacity. Image crossfades change opacity only; each hero frame owns its zoom wrapper.
- Content renders visible by default. GSAP adds motion only after hydration and under `prefers-reduced-motion: no-preference`.
- Reduced motion disables scrub, parallax, autoplay and large transforms. The first hero image and all journey content remain visible. Gallery rows become manually scrollable.
- Hero playback pauses when the tab is hidden. Gallery loops pause on hover, focus and open lightbox.
- No custom cursor, smooth-scroll hijacking, moving text, magnetic/tilt effects, text scrambling, WebGL or generic repeated card entrances.

## Section plan

- Home: full-screen image sequence; four-image introduction mosaic; interactive offerings index; compact retreat journey; two-row moving gallery; real review cards; final enquiry section fitted with the compact footer.
- Host: two-tone text masthead, full-bleed split story, facility index, room mosaic, FAQs and fitted contact prompt.
- Retreats: two-tone masthead, editorial programme list, real training pricing and fitted contact prompt.
- Stay: two-tone masthead, room tabs with crossfading imagery, amenities mosaic and fitted contact prompt.
- About: two-tone masthead, compact founder story with paired photos, values and fitted contact prompt.
- Contact: direct details beside a compact frontend enquiry composer, practical information and fitted final panel.

## Responsive sizing

- Section gap is 16px following the latest correction.
- Desktop sections are sized to fit within the viewport, with dedicated short-laptop rules through 800px viewport height. Programme entries fit individually while their collection remains naturally scrollable.
- Mobile content keeps natural document flow and never clips to force a screen fit.
- Final sections and the footer retain their measured one-screen fit.

No previous project motion history was available in this new workspace; the initial signature was selected against the supplied outcome references rather than claimed history.

## Implemented verification

The site was checked across 48 route/viewport combinations. Menus, tabs, lightbox controls, gallery direction and pausing, enquiry preparation and reduced-motion fallbacks were exercised in a real browser. Production build and ESLint pass. No content is intentionally clipped to achieve viewport fitting.
