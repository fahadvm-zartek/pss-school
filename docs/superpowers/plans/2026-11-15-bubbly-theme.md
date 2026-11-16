# Bold rounded theme

Apply a cohesive modern rounded theme to the existing non-hero UI. Keep all
content, section order, actions, form state/validation, data, and routes intact.

The hero is excluded from every theme selector and source edit. Keep global
legacy font, color, spacing, heading-line, and animation utilities unchanged.
Capture the hero's source hash and every element's computed styles at four widths
before implementation; compare the same values after implementation.

Reuse the existing Plus Jakarta Sans family for bold display typography outside
the hero. Use 28px cards, 40px section panels, 20px fields, pill buttons, restrained
navy shadows, existing colors, and the current spacing hierarchy. Use shared
Tailwind theme utilities and an explicit non-hero theme scope. Apply to sections,
navigation, footer, dialogs, the photo stack, fields, and content cards.

Verify strict types, existing tests, production build, navigation and dialogs,
photo controls/gestures, responsive screenshots, and the hero preservation check.

Completed: reusable scoped theme, all non-hero sections, navigation, footer,
dialogs, fields, photo cards, and button styling. Review identified calendar
date widths at tablet sizes; fluid square buttons now fit their columns.

Validation passed: TypeScript, five navigation tests, production build, browser
navigation and form flows at 320–1440px, all four dialogs at 320px, tablet
calendar geometry, image controls/autoplay, and mouse/touch gesture tests.
The hero source hash and every computed style match the pre-change baseline
at 320, 390, 768, and 1440px. Screenshots and baseline are in
`.artifacts/bubbly-theme/`.
