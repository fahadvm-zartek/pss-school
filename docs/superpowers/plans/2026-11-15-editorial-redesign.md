# PSS Editorial Redesign

## Audit and intent

Retain Vite, the feature architecture, the single-page destinations, existing
forms/validation, demo data, callbacks, SEO metadata, and the existing hero.
The site's audience is prospective families and current school community members.
Its visual identity is a Kerala school with a navy crest, a legacy dating to
1985, and a focus on education and values.

The existing non-hero sections repeat oversized Playfair headings, small Jakarta
body copy, heavily rounded cards, shadows, icon badges, decorative blobs, and
image/text grids. Long principal content is visually over-framed. The calendar,
notices, and enquiry need to remain usable. Some small extracted images include
existing design graphics; these should not be enlarged into photographic heroes.

## Research

- https://www.mad-keen.co.uk/bedales — school-specific identity and campus-derived
  palette, considered parent journeys, and editorial storytelling.
- https://www.bedales.org.uk/ — clear education, admissions, events, and next-step
  content hierarchy.
- https://www.wellingtoncollege.org.uk/ — distinctive school stories, authentic
  leadership content, photographic rhythm, and clear admissions access.
- https://www.siteinspire.com/ and https://www.lapa.ninja/ — varied composition,
  intentional whitespace, and typographic hierarchy.
- https://www.framer.com/marketplace/ — studied for interaction/composition,
  without adopting a template.
- Awwwards timed out; Behance returned 403; Godly was inaccessible through the
  research tool. No visual or factual claims are inferred from inaccessible pages.

## Design system

- Hero: retain its source and legacy typography exactly.
- Editorial display: Newsreader, 400/500; section headings 36–56px depending on
  composition, compact headings 24–32px. Avoid universal giant headings.
- Body: Source Sans 3, 16–18px, line-height 1.65–1.75. Labels 11–12px with
  deliberate tracking. Maintain the hero's existing type families separately.
- Navy #0f2b5c, ink #192c37, ivory #f5f2ea, paper #fffdf8, sage #e6ebe4,
  muted text #58666a, brass #8b642e, fine rule #d7dbd3.
- A shared 1280px content width, 24px mobile gutters, 40px large-screen gutters,
  64–112px section spacing, clean 12-column desktop layouts.
- Rectangular photographic crops, open rows, and thin dividers. Rounded corners
  and shadows are reserved for necessary dialog surfaces; avoid decorative blobs.
- Small, reusable Motion reveals with reduced-motion support; clear keyboard
  focus, native anchors, and understated action feedback.

## Composition

1. Simplify the header into an ivory institutional masthead; keep all seven
   links, mobile menu, social actions, enquiry, and expose existing search.
2. About becomes a spacious editorial introduction with values as a ruled list.
3. Institution pairs the existing building photo with a typographic fact panel.
   Keep source statistics; do not fabricate achievements or reconcile conflicting
   supplied affiliation IDs by guessing.
4. Principal becomes a human welcome with the original office portrait, a
   pull quote, and the complete original message in a native disclosure.
5. Academics becomes an indexed curriculum, rather than four matching cards.
6. Admissions becomes a focused navy section with existing steps and enquiry.
7. Campus uses a clean high-resolution campus asset with unboxed activity copy.
8. Events uses editorial article rows, plus a distinct calendar/bulletin column.
   Preserve all event records, calendar state, notices, and actions.
9. Contact becomes a readable contact directory; footer becomes a restrained
   institutional colophon with every existing resource and legal action.
10. Restyle all four existing overlays to the same system without rewriting their
    submission/filter/search/state logic. Preserve required validation behavior.

## Implementation and verification

Work directly in this existing, non-Git checkout with a temporary source backup.
No dependency additions or deployment. Preserve a SHA-256 of the hero and source
data for comparison. Use Tailwind theme tokens and focused feature components.
Run strict type check, existing destination tests, and production build. Verify
desktop/tablet/mobile layouts and interactions in headless Chrome, capture local
screenshots, review the results, and fix observed issues before completion.

## Completion evidence

- Rebuilt every non-hero section, the masthead, footer, and four dialog surfaces.
  Removed the unused generic card/section primitives and ornamental counter hooks.
- The original hero's SHA-256 matches the pre-redesign backup. Every original
  record in `src/temp/` and every original title/meta tag remains unchanged.
- Fonts are self-hosted with their SIL Open Font Licenses. The browser confirmed
  Newsreader, Source Sans 3, Playfair Display, and Plus Jakarta Sans load locally;
  no runtime exceptions or failed asset requests occurred.
- Strict TypeScript, all five navigation/render tests, and production build pass.
- Headless Chrome verified all seven destinations, active states, heading offsets,
  and mobile menu closing at 1440, 1024, 768, 390, and 320px, without horizontal
  overflow. All four dialogs also passed phone-width overflow checks.
- Verified principal disclosure/full message, direct fragment loading, admission
  required validation and submission/reset, success focus and accessible name,
  notification submission, search, notice filtering, calendar controls, Escape,
  focus containment, and body-scroll restoration.
- Independent review's admission success-state focus/title finding was corrected
  and rechecked by both the reviewer and a browser regression test.
- Desktop/mobile screenshots were inspected for every major section, the footer,
  and all dialog surfaces. Proof and results live in `.artifacts/redesign/`.

Supplied affiliation IDs are inconsistent between existing data sources. Their
source records were preserved rather than replaced with an unverified number.
