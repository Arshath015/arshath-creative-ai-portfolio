# Portfolio UI direction

Follow this visual and engineering direction for all frontend work in this repository.

## Art direction

- Build a full-bleed, cinematic Creative AI and design portfolio with high-fashion editorial restraint: dark studio, soft atmosphere, confident type, and real work as the visual focus.
- Use obsidian `#08080A`, crisp light typography `#F5F5F7`, restrained vermilion `#DE4B4B`, and warm ember `#FF5500`. Use blurred radial light for depth, not generic gradient panels.
- Use Anton for expressive display moments, Syne for polished editorial headings, Space Grotesk for readable body copy, and JetBrains Mono for concise technical labels.
- Keep media spacious and tactile. Use natural-aspect-ratio masonry for the work archive and restrained, softly rounded surfaces for the four systems case studies.
- Keep section backgrounds full width. Center content in a `max-width: 1600px` shell with responsive horizontal padding; never leave an artificial empty viewport gutter.

## Never ship

- No spreadsheet-like box layouts, repeated hard grid borders, or cramped micro-labels.
- No clipping, ellipsized identity labels, colliding text, or hero type overlapping the portrait.
- No generic SaaS navbar or template copy. Use the floating single-row portfolio navigation and direct section anchors.
- No walls of text or unexplained placeholder titles. Clean raw asset filenames into concise editorial display titles.
- No horizontal overflow. Fix intrinsic sizing issues and retain `overflow-x: clip` on both `html` and `body`.

## Layout and implementation

1. Read `src/data/portfolio-manifest.json` before connecting media. Use its exact URLs, slugs, categories, and subcategories; never fabricate asset paths or counts.
2. Keep the hero spatially separated: editorial role and headline in one column, portrait in a distinct frame, and a muted loop from the manifest as a softly blurred full-bleed video layer. Reveal headline lines with masked upward motion and use only subtle transform-based portrait parallax.
3. Use a continuous CSS-transform visual/text marquee with duplicated content for a seamless loop; pause on hover and disable it for reduced-motion preferences.
4. Curate exactly eight strong visual assets as the initial gallery view. Provide no more than six filters, then reveal non-featured results in batches of 12. Keep PDFs out of Featured; preserve full archive access, collection selection, and nested SKU/stage filters where relevant.
5. Build the vault with responsive CSS columns (1 / 2 / 3 / 4) and preserve each image's intrinsic aspect ratio. Animate cards on scroll and hover using opacity and transforms; keep video previews and the accessible lightbox responsive.
6. Present the four systems as sticky, incrementally offset cards over a pinned ambient background, with a scroll-linked progress indicator. Keep system headings readable (at least 28px), body copy at least 14px, and experience/capability content comfortably readable at 16–20px where space allows.
7. Make all media and navigation keyboard accessible. Keep lightbox Escape/arrow-key controls, visible focus states, useful alt text, and intentional failed-media fallbacks.
8. Honor reduced-motion preferences. Animation must not hide content, cause layout shift, or block the primary interaction. Prefer GPU-friendly transforms and opacity; avoid animating layout properties or introducing horizontal overflow.
9. Use semantic React/TypeScript and the existing Next.js App Router patterns. Avoid unnecessary dependencies and unrelated changes.
10. Verify `npm run build` and inspect responsive layouts at 1440px and 390px. Confirm the full page has no horizontal overflow, text truncation, or overlap.
