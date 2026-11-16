# Self-hosted typefaces

Newsreader and Source Sans 3 form the editorial design system. Playfair Display,
Plus Jakarta Sans, and Caveat preserve the original hero's typography.

These Latin WOFF2 files are distributed under the SIL Open Font License. Each
family's license is included beside the font files. Sources are Google Fonts
and the official https://github.com/google/fonts repository.

`node scripts/download-fonts.mjs` refreshes these assets from the same font-family
definitions. It needs network access. Normal development/builds require no font
downloads. Font definitions live in `src/styles/fonts.css`.
