# Data and services

Read this when adding API integrations, data contracts, services, mock data, or shared infrastructure.

## Temporary Data

- Fake, static, seed, or placeholder data must live under `src/temp/`.
- Components and views should import mock data from `src/temp/` instead
  of declaring arrays inline.
- Keep temp files grouped by domain, for example `dashboard-data.ts` or
  `tasks-data.ts`, so they can be deleted cleanly when APIs are wired.
- Permanent UI options, navigation config, and local constants are not
  temp data. Keep them beside their owning feature or shared component
  domain.
- Once an API is wired, use the API response as the source of truth for
  rendering and types. Do not remap live API data to fit old mock, dummy,
  fallback, or `src/temp/` shapes. Replace the UI contract with the API
  contract instead.

## Services

### Feature services

Used only by one feature.

```text
features/products/services/product.service.ts
```

### Shared services

Used by multiple features.

```text
services/
├── upload.service.ts
├── notification.service.ts
└── payment.service.ts
```

## lib

`lib` is for shared infrastructure only.

Examples:

- axios client
- fetch wrapper
- Supabase client
- Firebase
- Query Client
- authentication helpers
- cookie helpers

Never place business logic in `lib`.
