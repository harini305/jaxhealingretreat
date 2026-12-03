# JAX motion direction

## Fingerprint

- Archetype: quiet, cinematic and narrative; the site should feel like a held breath rather than a effects showcase.
- Signature: a sticky retreat-journey image frame that crossfades through JAX photography as guests move from arrival to practice, nourishment and integration. The sequence explains how the retreat holds a complete week.
- Supporting motion: three-frame cinematic hero with a single zoom wrapper per frame; one masked editorial statement; two seamless horizontal gallery loops moving in opposite directions with a keyboard-accessible lightbox; CSS state changes for navigation, buttons and FAQs. Gallery loops pause on hover, focus and open lightbox; reduced motion replaces them with manually scrollable rows.
- Tempo: measured, with short UI feedback and slower media transitions.
- Primary visitor task: understand the venue and make a retreat or hosting enquiry.

## Implementation

- Next.js App Router, JavaScript, React, GSAP, ScrollTrigger and `@gsap/react` only. Native CSS handles hover, press, menu, accordion and dialog state.
- All continuous movement uses transform or opacity. Image crossfades change opacity only; each frame owns its zoom wrapper.
- Desktop journey uses sticky positioning and scoped ScrollTriggers. Mobile presents each chapter with its own image, without pinning.
- Content renders visible by default. GSAP adds motion only after hydration and under `prefers-reduced-motion: no-preference`.
- Reduced motion disables scrub, parallax, autoplay and large transforms. The first hero image and all journey content remain visible.
- Ambient hero playback pauses when the tab is hidden. No custom cursor, smooth-scroll hijacking, marquees, magnetic/tilt effects, text scrambling, WebGL or generic repeated card entrances.

## Section plan

- Home: full-screen image sequence; overlapping editorial introduction; interactive offerings index; signature retreat journey; equal-size gallery; real review cards; final enquiry section fitted with the compact footer.
- Host: text heading, full-bleed split story, facility index, alternating room features, FAQs and fitted contact prompt.
- Retreats: text heading, editorial programme list, real training pricing and fitted contact prompt.
- Stay: text heading, room tabs with crossfading imagery, amenities mosaic and fitted contact prompt.
- About: text heading, sticky founder story and photo column, values and fitted contact prompt.
- Contact: direct details beside a frontend enquiry composer, practical information and fitted final panel.

No previous project motion history is available in this new workspace; the signature was selected against the supplied outcome references rather than claimed history.

## Implemented result

The delivered site uses the planned cinematic hero and sticky retreat journey. The gallery is an equal-tile grid with a native modal lightbox rather than a drag track, preserving the same keyboard/touch access with a simpler interaction. Room tabs, mobile navigation, FAQ state morphs and the enquiry composer were all verified in a real browser. Automated QA covered 48 route/viewport combinations with no horizontal overflow, console errors, hero-fit errors or final-section/footer-fit errors. Reduced-motion mode displays the first hero frame and all content without autoplay or scrub.
