# Readability Widget (vendored)

Third-party widget vendored from
[NCSU-Libraries-UX/readability-widget](https://github.com/NCSU-Libraries-UX/readability-widget)
(upstream release 1.2.1, vendored 2025-12-17).

> This widget was created by Erik Olson, Meredith Wynn, and Robin Davis of the
> User Experience department at NC State University Libraries. (MIT License —
> see `LICENSE` in this folder.)

## Features

- Warm background overlay
- OpenDyslexic font (fonts in `fonts/`, loaded by `widget.css`)
- Highlight links in yellow
- Hide images

State is persisted in `localStorage` keys: `widget_hidden`, `warm_background`,
`hide_all_images`, `open_dyslexic_font`, `highlight_links`.

## Local modifications vs. upstream

1. **Matomo tracking removed.** All `_paq.push(...)` analytics calls and the
   `add_link_analytics()` method were deleted (this project uses GTM, not
   Matomo).
2. **No CDN fetch.** Upstream `widget.js` fetched `widget.html` from
   `https://cdn.lib.ncsu.edu/readability-widget/widget.html` at runtime. The
   markup is now inlined in `widget.js` as `ra_widget.WIDGET_HTML`, and the
   upstream `widget.html` file was deleted. No network dependency.
3. **Local CSS loading.** `widget.js` injects `widget.css` (sibling file) via
   a `<link>` resolved relative to the script's own URL
   (`document.currentScript.src`). The `sourceMappingURL` comment was stripped
   from `widget.css` (no `.map` shipped).
4. **Robust init.** Upstream only initialized on `DOMContentLoaded`; as a
   module-federation remote this script can load after the document is already
   interactive, so `widget.js` now initializes immediately in that case and is
   idempotent (double-init guard).

## How it is loaded

`src/app/services/readability-widget.service.ts` appends a `<script>` tag for
`assets/readability-widget/widget.js`, resolving the URL against
`__webpack_public_path__` (same approach as `AssetsPublicPathDirective`). It is
invoked from `AppModule.ngDoBootstrap` in `src/app/app.module.ts`.

The `@font-face` rules in `widget.css` use relative `./fonts/...` URLs, so the
`fonts/` directory must stay next to `widget.css`.

## Upgrading

Re-copy `widget.js`, `widget.css`, and `fonts/` from upstream, then re-apply
the modifications above (they are all marked with `// vendored:` comments in
`widget.js`).