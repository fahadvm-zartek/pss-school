# Feature Structure Implementation Plan

**Goal:** Keep the Vite application and current UI behavior while applying the project's feature-based architecture.

**Architecture:** `src/app/app.tsx` composes the home view. Each feature owns its UI, types, hooks, and constants. Shared layout stays under `components/layout`, global hooks under `hooks`, demo records under `temp`, and CSS under `styles`. The `@/` alias resolves to `src` in Vite and TypeScript.

**Constraints:** Preserve public asset URLs and current interactions. Use kebab-case filenames, typed FC components, default component exports, strict TypeScript, and files under 500 lines. Next.js-specific routing and navigation APIs do not apply to this Vite application. Do not create unused service/provider folders or add dependencies.

**Approach:** The user chose retaining Vite with feature folders over migrating to Next.js. This refactor changes ownership and imports rather than framework or product behavior.

## Tasks

- [x] 1. Capture a recoverable source baseline and run existing type/build checks.
- [x] 2. Move home sections, events, admissions, notices, search, and coming-soon UI into their owning features. Group shared navigation/footer under layout domains.
- [x] 3. Extract home orchestration, calendar state, reusable count-up logic, statistics UI, demo records, and navigation constants. Make app composition thin.
- [x] 4. Align aliases, enable strict TypeScript, move global styles, and update README with ownership rules and Vite-specific guidance.
- [x] 5. Run type checking and production build. Check imports, source file limits, asset references, and rendered HTML against the baseline where possible.

## Review focus

Preserve modal callback wiring, calendar selection/month transitions, navigation behavior, static asset loading, and responsive Tailwind utilities after file moves. Existing form validation and animation implementations remain behaviorally unchanged; broader UX changes are outside this restructure.

## Execution notes

Baseline: `npm.cmd run lint` and `npm.cmd run build` both passed. This workspace has no Git repository; changes are applied in place with an external temporary source backup instead of a worktree. No commits or branches are available.

Final verification: strict TypeScript and production build passed. The homepage's
79,919-character initial rendered HTML matches the baseline after normalizing the
temporary backup's imported image URL. All four dialogs match their original open
and closed HTML. The production stylesheet retains the baseline content hash.
All 32 source files stay under 500 lines and contain no `any` types. The built
homepage, JS/CSS bundles, and all 11 static image references returned HTTP 200
with appropriate content types. Independent review found no significant issues
in hook extraction, modal wiring, calendar handlers, ownership, or alias setup.
Browser interaction and screenshot tests were not run; checks cover compilation,
rendered markup equivalence, source review, and production HTTP responses.
