# Figwright UI Conversion Guide

Read this for Figma/Figwright-driven UI conversion. Start with the root [AGENTS.md](../../AGENTS.md) and load the related architecture, UI, animation, data, and form guides for the task.

## Required workflow

1. Read `AGENTS.md` and inspect the existing route, feature components, shared primitives, tokens, and temporary data before editing.
2. Confirm the Figwright plugin is connected with `mcp__figwright__ping`.
3. Pull the current selection with `mcp__figwright__get_selection`.
4. Pull and inspect the selected frame screenshot with `mcp__figwright__get_screenshot` before writing UI. Screenshots are for visual verification; never measure spacing or colors from the screenshot.
5. Ground the frame with `mcp__figwright__get_design_context`. For large frames, use the returned section plan and request each section by node id.
6. Reuse existing components and tokens. Check `component_map`, `token_map`, and `icon_map` before creating equivalents.
7. Derive DOM nesting and layout from the Figwright tree: frames become containers, layout properties become flex/grid/padding/gap/alignment, and text styles become the local typography classes.
8. Keep static/demo data in `src/temp/`, routes thin, and feature UI under `src/features/`. Use shared `AdminDataTable`, pagination, inputs, dropdowns, animations, and layout components where applicable.
9. Implement interactions with typed local contracts. Persist tab/filter state in query params when the surrounding feature already does so.
10. Compare the result against the pulled frame screenshot using a local browser screenshot at desktop and a responsive width. Fix structure, spacing, typography, color, and overflow before reporting completion.

## Verification checklist

- Run `bun run lint` and `bun run build`.
- Check desktop, tablet, and mobile behavior.
- Confirm every table uses `AdminDataTable` and the global page-size config.
- Confirm active tabs use the project animation pattern (`AnimatePresence` and `layoutId` where applicable).
- Confirm `#DC2626` is used for red variants and Lucide icons are used exclusively.
- Keep every source file below the 500-line project limit.
