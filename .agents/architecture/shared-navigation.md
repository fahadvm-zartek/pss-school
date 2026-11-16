# Shared navigation

Read this when adding links, imperative navigation, providers, browser-history
handling, or navigation blockers. For form rules, also read
[form integration](../forms/form-integration.md).

## Use the shared controls

- Use `AppLink` from `@/components/ui/navigation/app-link` for links.
- Use `useAppRouter` from `@/hooks/use-app-router` for imperative navigation.
- Import Next Link and `useRouter` directly only inside their shared wrappers.
  ESLint enforces this boundary.
- `AppLink` keeps the modern Next Link API, including caller cancellation,
  refs, prefetching, replace/scroll options, downloads, and modified clicks.
  Deprecated `legacyBehavior` and `passHref` props are excluded.
- `useAppRouter` guards `push`, `replace`, `back`, `forward`, and `refresh`.
  Prefetch is unchanged. Push and replace accept HTTP(S) destinations.
- Same-screen hash navigation is allowed. Pathname and query changes can
  trigger registered blockers.

## Provider responsibilities

- `NavigationGuardProvider` is mounted once in the root layout. Keep its
  implementation in `src/providers/navigation-guard/`, outside `app/`.
- The provider coordinates navigation attempts and blocker registrations.
  Forms own their values, dirty calculations, reset/discard logic, and popups.
- Consumers use `useNavigationBlocker({ enabled })`. It returns
  `pendingNavigation`, `proceed(requestId)`, and `cancel(requestId)` and handles
  registration updates and cleanup.
- `useNavigationGuard()` exposes `lastAttempt`, `hasActiveBlockers`, and
  `supportsHistoryBlocking`. Both hooks require the provider.
- Attempts contain `id`, `source`, `action`, `from`, `to`, and `canBlock`.
  `to` can be `null` for legacy programmatic Back/Forward when the browser
  cannot expose the destination.
- Use the consumer-specific `pendingNavigation` for confirmation UI.
  `lastAttempt` is an observation snapshot, not a confirmation request.

## Preserve request behavior

- Enabled blockers are consulted one at a time, newest registration first.
  Every participating blocker must approve; any cancellation stops the attempt.
- Additional guardable attempts are ignored until the first request resolves.
  New registrations do not join an existing request.
- Stale request IDs and duplicate responses are harmless. Approval applies
  only to the captured navigation and does not permanently disable a blocker.
- Disabling or unmounting a waiting blocker cancels the pending attempt.
  An already-approved blocker may reset or unmount without canceling the
  remaining approval sequence.
- Keep destructive side effects behind their own required approval. Guarding
  a router call cannot undo work already performed before that call.

## Browser behavior

- Cancelable same-document Back/Forward events use the Navigation API.
  Approved traversal replays the actual destination entry once and lets Next
  restore the route.
- Check event cancelability. API availability does not guarantee every event
  can be blocked; cross-document and repeated escape actions may proceed.
- Without the Navigation API, browser-button traversal is observed through
  `popstate` after navigation and reported with `canBlock: false`. It does not
  guarantee preservation of mounted forms. Programmatic Back/Forward through
  `useAppRouter` can still ask for approval before using the legacy router.
- Keep source URLs accurate using the route observer. Do not patch history
  methods or insert synthetic history entries.
- Attach `beforeunload` only while blockers are enabled. Hard reload, tab
  close, and document exits use the browser's native warning; do not rely on
  React effects or custom popups during unload.
- The browser controls native warning text and may suppress the warning.
  Do not promise protection against mobile process termination.
- Server redirects and navigation that bypasses the shared controls are
  outside the custom confirmation contract. Do not infer autosave or draft
  persistence from the presence of this provider.
