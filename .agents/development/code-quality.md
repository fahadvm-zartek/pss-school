# Code quality

Read this for source changes. Follow the typing, naming, and file-size conventions below.

## TypeScript

- Strict mode.
- Never use `any`.
- Prefer explicit types and interfaces.
- Prefer `const Component: FC<Props> = ...` for components.
- Prefer `const Page: NextPage = ...` for `page.tsx`.

## Code Quality

- Keep files focused.
- Keep every source file under 500 lines. Go above 500 only when it is
  genuinely necessary, such as generated or static dataset files.
- Prefer files around 200-300 lines by splitting large components,
  containers, hooks, helpers, and constants by feature or UI domain.
- When splitting a feature or container, group the related files in a
  domain folder and use that folder's `index.tsx` as the main entrypoint
  component.
- Prefer small reusable components.
- Extract repeated logic into hooks.
- Keep business logic inside features.
- Keep infrastructure inside `lib`.
- Keep routing inside `app`.
