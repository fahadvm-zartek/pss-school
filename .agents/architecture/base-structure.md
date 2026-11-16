# Base structure

Read this for source changes. Use a thin App Router and feature-based architecture.

## Architecture

Use a **thin App Router + feature-based architecture**.

### Rules

- `app/` contains only Next.js routing files (`page.tsx`,
  `layout.tsx`, `loading.tsx`, `error.tsx`, `route.ts`).
- Do **not** place business logic, API calls, hooks, or large UI
  components inside `app/`.
- Every `page.tsx` should simply render the corresponding feature
  view.

Example:

```tsx
import ProductsPage from '@/features/products/views/products-page';

const Page: NextPage = () => {
  return <ProductsPage />;
};

export default Page;
```

## Folder Structure

```text
src/
├── app/
├── components/
│   ├── ui/
│   ├── layout/
│   └── animations/
├── features/
│   ├── auth/
│   ├── products/
│   ├── orders/
│   └── ...
├── hooks/
├── lib/
├── services/
├── store/
├── providers/
├── utils/
├── constants/
├── types/
└── styles/
```

## Components

- `components/` contains **only reusable components**.
- Never place feature-specific components here.
- Feature-specific UI belongs inside `features/<feature>/components`.
- If a feature has multiple UI domains, group feature components by
  domain folder inside `features/<feature>/components/`. For example:
  `components/task-listing/`, `components/create-task/`,
  `components/task-detail/`. Keep files flat only when the feature has a
  single small domain.
- Shared UI components must be grouped by domain under `components/ui/`.
  Examples: `ui/inputs/`, `ui/buttons/`, `ui/overlays/`,
  `ui/carousel/`.
- File names must use **kebab-case** (`form-input.tsx`,
  `auth-layout.tsx`). Route files keep Next.js reserved names such as
  `page.tsx` and `layout.tsx`.
- Components must be strictly typed with `FC`.

```tsx
const FormInput: FC<FormInputProps> = (props) => {
  return <input {...props} />;
};

export default FormInput;
```

## Features

Each feature owns its:

- components
- hooks
- services
- types
- utils
- views

Example:

```text
features/
└── products/
    ├── components/
    ├── hooks/
    ├── services/
    ├── types/
    ├── utils/
    └── views/
```

## Views

Views compose pages.

They combine feature components and hooks.

Views are imported directly by `app/page.tsx`.

Views are components and must also use `FC` with a default export.

## Pages

Every `page.tsx` must use `NextPage`, assign the component to `const Page`,
and default export it.

```tsx
import type { NextPage } from 'next';

const Page: NextPage = () => {
  return <FeatureView />;
};

export default Page;
```
