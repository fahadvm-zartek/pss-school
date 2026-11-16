# Styling and UI components

Read this for UI work, including responsive layouts, shared primitives, icons, and Tailwind classes.

## UI Guidelines

- Build mobile-first.
- Use reusable UI components.
- Avoid duplicate code.
- Prefer composition over large components.

## Icons

Use **lucide-react** exclusively.

Do not mix multiple icon libraries.

## Styling

- Tailwind CSS only.
- Keep components responsive.
- Extract repeated Tailwind classes into reusable components when
  appropriate.
- Prefer Tailwind default scale utilities over arbitrary values.
  For example, use `h-11` instead of `h-[46px]` when the nearby default
  value is acceptable.
- Use arbitrary values only when an exact value is genuinely required by
  the design or cannot be represented by the default scale.
