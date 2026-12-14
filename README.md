# Photographer Portfolio — Farangiz Akhmedova

A single-page portfolio for a portrait photographer in Milan, built as the exam
project for the **Web Communication** course (UNIMI).

**Live site:** https://farangiz30.github.io/photographer-portfolio/

Plain HTML5, CSS3 and vanilla JavaScript — no build step and no runtime
dependencies, deployed from `main` via GitHub Pages. Bootstrap was deliberately
not used: the site needs seven bespoke gallery grids and an editorial type
scale, so CSS Grid and Flexbox cover the same ground without importing a
framework in order to override it.

## External sources and acknowledgements

Everything in this project that is not my own work.

### Fonts

- **[Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond)**
  — body and headings. By Christian Thalmann / Catharsis Fonts.
  [SIL Open Font License 1.1](https://openfontlicense.org/).
- **[Pinyon Script](https://fonts.google.com/specimen/Pinyon+Script)** —
  decorative script accents. By Nicole Fally.
  [SIL Open Font License 1.1](https://openfontlicense.org/).

### Services

- **[Google Fonts](https://fonts.google.com/)** — font delivery
  (`fonts.googleapis.com`, `fonts.gstatic.com`).
- **[Formspree](https://formspree.io/)** — backend for the booking enquiry
  form. Free tier; no server-side code of my own.
- **[YouTube](https://www.youtube.com/)** — embedded backstage video.
  Loaded only after cookie consent.
- **[Google My Maps](https://www.google.com/maps/about/mymaps/)** — embedded
  map of favourite shooting locations. Loaded only after cookie consent.

### Techniques referenced

- The `.visually-hidden` pattern follows the
  [A11Y Project](https://www.a11yproject.com/posts/how-to-hide-content/),
  using `clip-path` rather than the deprecated `clip`.
- Carousel behaviour follows the
  [MDN CSS scroll snap guide](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap).

### Not used

No CSS or JavaScript framework, no icon library, no analytics, no tracking
pixels, no package manager. Every line of CSS and JavaScript here was written
for this project.

### Photography

All photographs and the hero video are **original work by Farangiz Akhmedova**,
shot in Milan, published with the consent of the people photographed.

## Licence

The **source code** is released under the [MIT Licence](LICENSE).
The **photographs and video** are © 2026 Farangiz Akhmedova, all rights
reserved, and are not covered by that licence.

## AI Use

AI tools (ChatGPT / Gemini) were used during development as a coding assistant to help debug responsive CSS layouts, refine JavaScript interactions, and verify W3C HTML5 validation compliance. All visual design decisions, photography, video, copywriting, and final code assembly were created and verified by Farangiz Akhmedova.
