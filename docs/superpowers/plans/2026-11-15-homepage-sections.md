# Homepage Sections Plan

Keep Vite and one homepage. Provide Home, About Us, Academics, Admissions,
Campus Life, Events, and Contact sections matching the existing navy, amber,
serif-heading design. Reuse school descriptions, imagery, and contact details
already present in the project; do not invent fees, deadlines, or contact data.

- Reuse About and Events. Add Academics, Admissions, Campus Life, and Contact.
- Group existing institution and principal content with About.
- Give each navbar entry a native fragment link and a unique matching section.
- Track the active section while scrolling; close mobile navigation on selection.
- Offset anchors below the fixed header and respect reduced-motion preferences.
- Keep Admission Enquiry opening the existing local demo form.
- Reuse Motion section reveals and typed section/card primitives.
- Verify section resolution, all navigation targets, active link markup,
  strict TypeScript, and production build.

## Completed verification

- `npm.cmd run lint`, `npm.cmd test` (5 tests), and `npm.cmd run build` passed.
- Headless Chrome at 1440px and 390px verified all seven section links,
  active states, heading offsets, mobile menu closing, and no horizontal overflow.
- Direct `#academics-section` loading and Admission Enquiry opening passed.
- No browser runtime exceptions occurred. Independent review found no significant
  outstanding issues after fixing the stale mobile Soon badge and sharing the
  reduced-motion behavior with the hero's About action.
