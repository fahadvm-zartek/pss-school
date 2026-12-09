# PSS Public School frontend

School homepage built with React, strict TypeScript, Vite, Tailwind CSS, and Lucide icons.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000.

If PowerShell blocks `npm.ps1`, use `npm.cmd` in the commands above and below.

## Manage school content

Use Node.js 24 or later. Copy `backend/.env.example` to `backend/.env` and set
`PSS_ADMIN_EMAIL` and a unique `PSS_ADMIN_PASSWORD` of at least 12 characters.
Set both variables in your hosting service's environment for production.
Start the content server.

```sh
npm run backend
```

In development, run `npm run dev` separately and open
`http://localhost:3000/admin/`. Sign in to add, edit, or remove journal stories,
notices, calendar entries, and gallery photos. Story covers and gallery photos
can use an HTTPS image URL or an uploaded JPEG, PNG, or WebP up to 8 MB.
All frontend pages live in `frontend/src/`, including `frontend/src/admin/`. Copy
`frontend/.env.example` to `frontend/.env.local` to configure Vite's backend origin.
Backend credentials belong in `backend/.env`. When hosting the frontend on
Vercel and the API on Render,
rewrite `/api/:path*` and `/school-media/:path*` to the corresponding Render
paths. Vercel serves `/admin/` from the frontend build.

Changes are published when you select **Publish** and appear on the next page
load. The first run starts with the site's existing entries. The public site
uses its bundled content if the API is unavailable.

For production, run `npm run build`, then run `npm run backend` to serve the
website, API, and admin panel together. Put the server behind an HTTPS reverse
proxy and set `PSS_SECURE_COOKIES=true`. If the proxy runs in a separate
container, set `PSS_HOST=0.0.0.0` and expose the port only to the proxy.
Set `MONGODB_URI` in `backend/.env` or in the hosting service's environment
variables to store published content in MongoDB. The database defaults to
`pss_school` and can be set with `MONGODB_DATABASE`.

Before deploying to a new database, run this locally to import your edited
`content.json` using the same MongoDB settings as production:

```sh
npm run backend -- --migrate-content
```

The import preserves existing published MongoDB content. On ordinary startup,
an empty MongoDB store initializes from the local file when available, or from
the bundled entries. Local JSON storage is used when `MONGODB_URI` is unset.
Keep any locally hosted images on persistent storage under `PSS_DATA_DIR`
or migrate them to Cloudinary. Restarting the server ends admin sessions.

Run `npm run test:backend` to check authentication and persistence.

## Check and build

```sh
npm run lint
npm test
npm run build
```

Production files are generated in `dist/`. Use `npm run preview` to serve that build.

The homepage includes responsive navigation, school sections, search, noticeboard,
and admission enquiries with a WhatsApp handoff. Several reference links open
the reference's coming-soon dialog. Typography is served locally; normal page
loads and builds do not require Google Fonts access.

All seven main navbar items link to sections on this homepage: Home, About Us,
Academics, Admissions, Campus Life, Events, and Contact. Fragment URLs support
direct section links and browser history. The active navbar item follows the
visible section; mobile selection closes the menu. Admission Enquiry opens the
WhatsApp enquiry form. `npm test` verifies destinations and active-link markup.

## Source structure

```text
frontend/src/
  app/app.tsx                # Thin application composition
  components/layout/
    navigation/              # Shared header and navigation configuration
    footer/                  # Shared footer and link configuration
  features/
    home/
      components/            # Hero, school information, institution, principal
      constants/             # Permanent institution facts
      hooks/                 # Homepage interaction orchestration
      views/                 # Homepage composition
    events/
      components/            # News, event cards, calendar sidebar
      constants/             # Calendar labels
      hooks/                 # Calendar state and handlers
      types/                 # Event and calendar contracts
    academics/               # Academic programmes and section
    campus-life/             # Campus information and section
    contact/                 # School contact section
    admissions/
      components/enquiry/    # Admission enquiry dialog
    noticeboard/
      components/            # Noticeboard dialog
      types/                 # Notice contract
    search/
      components/            # Search dialog
      types/                 # Search-result contract
    page-preview/
      components/            # Coming-soon dialog
  hooks/                     # Active-section tracking
  temp/                      # Demo events, calendar days, notices, search records
  styles/globals.css         # Tailwind entry and global styles
  assets/                    # Bundled image imports
  main.tsx                   # React DOM bootstrap
frontend/public/assets/               # Static images served at /assets/...
frontend/public/fonts/                # Self-hosted typefaces and OFL licenses
```

Use `@/` for imports from `frontend/src/`; Vite and TypeScript share the same alias.
Keep feature-specific UI, hooks, types, and constants inside the owning feature.
Only reusable components belong in `components/`, grouped by domain. Add service
and provider folders when an integration actually needs them. Use kebab-case files,
typed `FC` components with default exports, and focused files under 500 lines.

## Project guidance

Read the applicable guides under `.agents/` before changing source. This project
intentionally retains Vite. The guides' Next.js-specific `NextPage`, App Router,
`Next Link`, and `useRouter` requirements do not apply here. `frontend/src/app/` contains
only application composition; interaction logic stays in features. If routing is
introduced, provide shared Vite-compatible navigation controls.

The editorial redesign preserves the original hero source, all seven section
destinations, demo form submissions, required validation, and existing data.
News and calendar records use static 2024 reference data in `frontend/src/temp/`.

## Visual system and browser checks

Plus Jakarta Sans provides bold, expressive typography outside the hero.
The reusable rounded theme in `frontend/src/styles/bubbly-theme.css` defines panel,
card, field, and pill shapes with subtle shadows. Explicit `.bubbly-theme`
scopes cover the non-hero sections, navigation, footer, and dialogs.
Navy, ivory, paper, muted sage, and brass tokens live in
`frontend/src/styles/globals.css`. The hero retains Playfair Display and Plus Jakarta Sans
and is excluded from the new theme.
Font definitions are in `frontend/src/styles/fonts.css`; licenses are in `frontend/public/fonts/`.
Shared Motion reveals and dialog surfaces live in `components/animations/` and
`components/ui/overlays/`. Dialogs support focus containment, Escape, and focus
restoration while each feature retains its own state and submission logic.

Run `npm run build` followed by `npm run test:browser` for local Chromium checks.
Chrome/Edge is detected on Windows; set `CHROME_PATH` for another installation.
The checks cover section navigation, responsive overflow, dialog interactions,
font loading, form validation/submission, and keyboard behavior. Review screenshots
and results are written to the ignored `.artifacts/redesign/` directory.

Run `npm run test:theme` after building to compare the hero source and every
computed style against the pre-theme baseline at four viewport widths, and
verify the shared typography, rounded controls, and responsive overflow.

The audit, references, and visual direction are documented in
`docs/superpowers/plans/2026-11-15-editorial-redesign.md`.

The About photo stack supports tapping either side and dragging/swiping left or
right. The outgoing photo lifts away, returns behind the stack, and promotes the
next photo with spring-based motion. Short or cancelled gestures spring back;
rapid input is ignored while settling. Previous/next controls, autoplay,
reduced-motion support, and text-height alignment remain available. Autoplay
pauses while the stack is hovered or has keyboard focus. Run
`npm run test:gestures` after building to check real mouse/touch input, cancellation,
keyboard focus, rapid taps, and preference changes during a gesture.
