# Form integration

Read this when building or changing editable forms, validation, submission, API error handling, or unsaved-change protection.

## Forms

- Inputs must not ship with predefined sample values unless the screen is
  intentionally read-only demo data.
- Input placeholders must provide concise guidance or format information,
  such as `Enter your administrator email` or `Use at least 12 characters`;
  never use realistic example values, fake account data, or masked sample
  characters as placeholder text.
- Select-style fields must use the shared custom dropdown component from
  `components/ui/inputs/`; avoid native `select` when the app design needs
  the branded control, custom option content, or smart popover placement.
- Forms must use validators for required fields and format rules.
- Show a field's validation error after the field is edited and blurred, or
  after the form is submitted.
- On submit, validate every field, show all errors, focus the first invalid
  field, and block submission while errors remain.
- Field-related errors must move the user to the first errored field. Use
  the shared `useFocusFirstFieldError` hook from `src/hooks/` with an
  explicit field order and field-to-element-id map. Apply this to both
  client-side validation errors and API `fieldErrors`.
- Every form control that can receive validation or API field errors must
  have a stable `id`, including shared dropdowns and composite inputs such
  as phone fields.
- General-only API errors should continue to use toast/error messaging and
  must not move focus.
- Any form inside a modal, drawer, popover, or route transition must guard
  dirty/unsaved changes before closing or navigating away. Use the shared
  confirm-close pattern/component instead of `window.confirm`. The confirm
  modal must keep outside-click disabled and give a subtle wiggle feedback
  when the user clicks outside while it is open.
- Small forms with three or fewer editable inputs can keep local controlled
  state in the feature view or component.
- Any actual form with more than three editable inputs, any multi-step form,
  or any form shared across nested components must use `useReducer` so update
  logic, dirty/touched state, submit state, validation, dependent field
  clearing, and API error mapping are centralized.
- Reducer-backed forms must live in a domain `form/` folder under the owning
  feature component domain. Example:

```text
features/<feature>/components/<domain>/form/
├── <domain>-form-modal.tsx
├── <domain>-form-types.ts
├── <domain>-form-reducer.ts
├── <domain>-form-validators.ts
└── optional-child-editors.tsx
```

- The `*-form-modal.tsx` file should only compose UI, load options, and
  orchestrate submit/close flows. Keep value shapes, initial state, stable
  field IDs/order, reducer action types, and payload builders in
  `*-form-types.ts`.
- Keep field change/blur, submit attempt, submitting flag, reset, API errors,
  and dependent field clearing in `*-form-reducer.ts`.
- Keep client-side validators, visible-error helpers, `fieldErrors` mapping,
  and validation helper exports in `*-form-validators.ts`.
- Reducer state must include `values`, `dirtyFields`, `touchedFields`,
  `apiErrors`, `submitted`, and `isSubmitting`. Add `generalError` only when
  the form renders inline general error copy.
- Keep hydrated fields clean and untouched. They show errors only after the
  user edits and blurs them, or submits the form.
- API field errors are always visible and take priority over client errors.
  Clear an API error when its field changes. Keep client validation errors
  visible while an edited, blurred field remains invalid; clear them when the
  value becomes valid.
- Disable native browser validation with `noValidate`. Show validation errors
  in the app's form UI.

## Integrate unsaved-change protection

Read [shared navigation](../architecture/shared-navigation.md) for the
provider contract and browser behavior. The navigation foundation does not
automatically register forms; integrate each editable form explicitly when
working on that form.

- Derive `hasUnsavedChanges` from editable values and their initial or last
  successfully saved baseline. Focusing or blurring a field alone is not a
  mutation. Returning all values to their baseline should clear the guard.
- Include nested editors, lists, uploads, and dependent fields in the dirty
  calculation when they contain unsaved changes. Keep hydrated values clean.
- Call `useNavigationBlocker({ enabled: isOpen && hasUnsavedChanges })` for an
  overlay form. A route form can use `enabled: hasUnsavedChanges`.
- Use `pendingNavigation !== null` to display a form-owned discard popup.
  If popup state requires an effect, listen to the pending request or its ID.
- On "Keep editing", call `cancel(pendingNavigation.id)`. Retain the values.
- On "Discard changes", reset local values/drafts and call
  `proceed(pendingNavigation.id)` in the same confirmation handler. Do not
  defer approval to a later effect after disabling the blocker.
- Continue using `useConfirmClose` and the shared confirm-close modal for
  local modal/drawer close actions. The navigation blocker handles route and
  browser navigation; it does not intercept a local close callback.
- Compose local-close and navigation confirmation using the existing modal
  so a form presents one confirmation flow at a time. Keep outside-click
  disabled and preserve the subtle Motion wiggle feedback.
- Keep the blocker enabled after validation or API failure. On successful
  save, update the baseline and ensure the registration is clean before
  issuing success navigation. A reducer dispatch does not synchronously
  update the hook registration; sequence that navigation after the clean
  state has committed, rather than immediately after dispatching reset.
- If a waiting form becomes clean or unmounts, its pending request is
  canceled. Initiate a fresh navigation after cleanup when that is the
  intended result.
- Do not add separate `beforeunload` or `popstate` listeners to individual
  forms. The provider owns browser handling.

Example of the navigation confirmation handlers inside a form component:

```tsx
const { pendingNavigation, proceed, cancel } = useNavigationBlocker({
  enabled: hasUnsavedChanges,
});

const keepEditing = (): void => {
  if (pendingNavigation) cancel(pendingNavigation.id);
};

const discardAndLeave = (): void => {
  if (!pendingNavigation) return;
  resetFormToBaseline();
  proceed(pendingNavigation.id);
};
```

`resetFormToBaseline` is the owning form's reset handler, not a provider API.
Pair these handlers with the existing shared confirm-close modal and handle
local close confirmation separately within the same form-owned UI flow.
