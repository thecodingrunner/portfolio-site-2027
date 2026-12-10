# Design canvas source

These are the readable sources of the design canvas, `docs/finnmoffett.com — Engineering Drawing Redesign.html`. That file is a bundle: every board is a gzipped, base64-encoded page inside it. These files were unpacked from it on 2026-12-10, without changing their content, so agents and people can read and search the design directly.

**The canvas is a reference, not the code.** The site rebuilds it as typed React components with Tailwind (`frontend/`). Where the canvas disagrees with `docs/PROJECT_BRIEF.md`, the brief wins. For example, segmented-control buttons are 44px high in the site but 40px in the canvas.

## Layout

| Path | What it is |
|---|---|
| `styles.css` | The compiled CSS shared by every board: Tailwind v4 output of the Drafting design system, with tokens as `--fm-*`, utilities, and the component classes (`.sheet`, `.title-block`, `.data-table`, `.dimension`, `.rev-cloud`, `.stamp`, `.flow`, `.callout`, `.seg`, `.btn`, …). It's formatted one rule per line. `frontend/app/globals.css` is the maintained source; don't edit this file |
| `home/markup.html` | Home page markup: header strip, Sheets 00–07, footer |
| `home/logic.jsx` | Home page logic and **all home copy in EN and JA** (`dict()`), plus the BOM, revisions and project cards (`data`) |
| `project-foreigners-traverse/` | Project sheet template (markup) and Foreigners Traverse content in EN and JA (logic) |
| `project-the-arena/` | The same template, with The Arena's content and its `preliminary` stamp |

## Reading the markup

The markup is a template, not plain HTML:

- `{{t.s0.title}}` and similar insert values from `logic.jsx`. `t` is the dictionary for the current locale.
- `<sc-for list="{{…}}" as="x">` repeats its content for each item. `<sc-if>` renders conditionally.
- `sc-camel-on-click="{{handler}}"` attaches an event handler.
- `data-theme="{{theme}}"` and `lang="{{locale}}"` are canvas preview switches. In the site, the theme script and the `[locale]` route set them instead.

## Boards in the canvas

The variants differ only in their default `locale` and `theme` (and the preview width), so they share these sources:

| Board | Source |
|---|---|
| EN home — desktop (paper), JA home — desktop, EN home — blueprint theme, EN home — mobile 390 | `home/` |
| Sheet 04 — Foreigners Traverse (desktop and mobile 390) | `project-foreigners-traverse/` |
| Sheet 06 — The Arena (desktop and mobile 390; `preliminary` on by default) | `project-the-arena/` |

## Copy

Treat the copy in `logic.jsx` as the starting draft (brief §6). Bracketed values like `[EMAIL]` are placeholders, and must stay placeholders until the real facts exist.
