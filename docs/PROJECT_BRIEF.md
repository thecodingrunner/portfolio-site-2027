# Project Brief — finnmoffett.com ("Drafting" portfolio)

> **For the AI assistant:** Read this file before starting any work. It says what is being built, what is already decided (§2 and §8), the architecture and its rules (§3), and the phases with their acceptance criteria (§9).
>
> **Mode (from 2026-12-10): shipping.** The site is being built agentically, phase by phase. Implement directly, using each phase's "Done when" list as acceptance criteria; see `CLAUDE.md`. The learning material (§9.1's loop, the "Learning focus" lines, §10 and §11) is kept for reference. The toolkit commands in `.claude/commands/` run only when invoked explicitly.
>
> **Companion references** (next to this file in `docs/`): the design canvas, `finnmoffett.com — Engineering Drawing Redesign.html` (EN home, JA home, blueprint theme, mobile, and the Foreigners Traverse and The Arena project pages), and the design system (*finnmoffett.com — Drafting Design System*: README and 13 component specs; **not in the repo yet**. Its tokens now live in `frontend/app/globals.css`, see §5). Where they disagree with this brief, **this brief wins**. Where the canvas and the design system disagree, **the design system wins**.

---

## 1. The site

My developer portfolio, redesigned as an **engineering drawing set**. I have an MEng in Mechanical Engineering, retrained through the Northcoders bootcamp, and worked as a junior frontend developer at Hydra Creative (Mar 2025 – Oct 2026). The design says "an engineer's precision applied to the web", using the visual language of the discipline I came from, not a costume.

**Audience, in priority order:**

1. Recruiters and engineers at big tech. They skim for about 30 seconds, then dig into one project
2. Japanese companies. The Japanese version must read as if it was written for them
3. UK product companies

**Within the first viewport** a skimmer sees: name, role, location, GitHub / CV / contact links, and that I work in English and 日本語. **Clarity always beats decoration.**

| Page | What it contains |
|---|---|
| **Home** (`/en`, `/ja`) | Sheet 00 Cover (name, role, career dimension line, quick facts with the status in a revision cloud, CTAs) · 01 About (how I work, career revision table REV A–E) · 02 Skills (bill of materials, no ratings) · 03–06 Projects (one card per project) · 07 Contact (details plus a form) |
| **Project pages** (`/en/projects/[slug]`) | Foreigners Traverse and The Arena first. Title and links, a drawing view with up to 5 callouts, Problem → Approach → Outcome, project data, key decisions, one or two flow diagrams, previous/next |
| **CV** | A static PDF per language (`/cv/finn-moffett-cv-en.pdf`, `…-ja.pdf`) |

Kanjify and Citifi get cards with Live links only. Kanjify may get a page later, using the same template.

**Success looks like:** a recruiter on a phone finds everything they need on the first screen, an engineer can explain one of my projects' key decisions after reading its page, a Japanese reader never feels they are reading a translation, and the site scores well on accessibility and performance.

---

## 2. Decisions already made

These are settled. Don't reopen them during normal guidance. If I run `/explore` or `/arch` and ask to challenge one, that's fine.

| Decision | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript + Tailwind CSS v4** | My strongest stack, and what UK and big-tech recruiters expect to see |
| Rendering | **Static by default.** Every page is statically generated per locale. Only the contact form submission runs on the server | Fast, cheap to host, nothing to break at request time |
| Languages | **Two separate single-language versions, `/en` and `/ja`.** Never both languages side by side | Each version is written for its reader. Mirrors how Foreigners Traverse works |
| Japanese copy | **Written, not translated.** です・ます調, エンジニア not デベロッパー, 職務経歴書 not "CV", drawing terms 図面番号 / 縮尺 / 改訂 / 作成者 | The JA site is for Japanese recruiters, not English readers who happen to read Japanese |
| Design source | **`frontend/app/globals.css` is the single source of truth for tokens** (hand-maintained CSS variables per theme + Tailwind v4 `@theme`). The Drafting design system's components → React components here | Simplicity: one file, no generation step. Trade-off: the external design system can drift, so token changes go into `globals.css` first, then the design system is updated to match |
| Themes | **Paper** and **Blueprint**, set by `data-theme` on `<html>` by an inline script before first paint. With no saved choice, follow `prefers-color-scheme` (Paper for light, and when it is unavailable). An explicit pick in the switch is saved to `localStorage`; nothing is saved otherwise. **Never flashes** the wrong theme on load | It's a feature people try straight away; a flash looks broken. Static pages rule out a server-read cookie, so the choice is resolved in the browser |
| Content | **Typed TypeScript modules in the repo**, every user-facing string with `en` and `ja` fields. No CMS, no MDX | One author, rare updates. A CMS is a whole service to host for no reader benefit (the same reasoning as Foreigners Traverse, in reverse) |
| Missing facts | **Bracketed placeholders** (`[ARENA-URL]`), never invented copy or numbers | It's a CV: everything on it must be true |
| Skills | **Listed, not rated.** No bars, percentages or stars | Ratings are arbitrary and invite the wrong questions |
| Drawing devices | **Used meaningfully and sparingly** (rules in the design system README): grid references on the cover only, one dimension line, one revision cloud per page, up to 5 callouts per view | The site was too busy in an earlier draft. Readability won |
| Background grid | **24px grid at about 4.5% strength, outside sheets only.** Sheets have a solid background | Text never sits on lines |
| Responsive | **Container queries** on the page root, breakpoint 820px. Sheets collapse to a top and bottom strip on mobile, tables stack into labelled rows, tap targets ≥ 44px | The same components render correctly wherever they're placed |
| Motion | **Decorative only.** Linework may draw in; content never waits for animation; `prefers-reduced-motion` turns it all off | Nobody should scroll into a blank gap |
| Interactivity | **Server Components by default.** Client components only where state is needed: theme switch, callout highlighting, contact form | Small JS bundle; a clear boundary I can explain |
| Accessibility | **WCAG AA in both themes**, semantic headings, real `<a>` / `<button>` / `<label>`, redline focus ring, keyboard support for callouts | A frontend portfolio that fails accessibility undermines itself |
| Images | **Line drawings of each product's screen** (schematic SVGs) on the cards and project pages, with alt text. `next/image` stays available for a screenshot (`view.image`), but none is used | Finn's call on 2026-12-10, after trying the real screenshots: the drawings are more consistent with the engineering-drawing design |
| Hosting | **Docker on my Hetzner VPS via Coolify**, behind the host Nginx (shared with Kanjify, Citifi, Foreigners Traverse) | I already run this setup; it's part of the story |
| Analytics | **None, or self-hosted and cookie-free** (decided in Phase 8) | No cookie banner on a portfolio |
| i18n library | **`next-intl`** for locale routing, typed messages and the locale proxy (`proxy.ts`, Next 16's name for middleware) | Mature and typed; less to build, so the learning goes into the content model and SEO |
| Root URL | **`/` redirects by `Accept-Language`**: Japanese browsers to `/ja`, everyone else to `/en`. Both versions show the language switch | Japanese recruiters land on the version written for them |
| Contact | **A working form**: Server Action → validation → rate limit → transactional email to my inbox | A form lowers the effort for a recruiter compared with copying an address |
| Kitchen sink | **`/[locale]/dev` is a `page.dev.tsx` file**; `next.config.ts` adds `dev.tsx` to `pageExtensions` only for `next dev` | Never built for production, with no runtime check to forget. An e2e test asserts it 404s in the production build |
| SectionMarker | **A view's heading with its section reference** ("Section A–A") over diagrams and tables; the sheet reference + heading that opens a sheet is `SheetHeading` | The canvas draws no cutting-plane line anywhere, but tags its diagrams "Section A–A". Drawing one would add a device the design doesn't have |
| Content files | **One paired module instead of `content/en/` and `content/ja/`**: `content/site.ts` holds every string as `{ en, ja }`, side by side; `both("React")` marks text that's the same in both languages; `{ en: null, ja: "…" }` marks text shown in one language only | §8's completeness rule types every string as a pair, which separate per-locale files can't express. Side by side, a missing translation is visible in review |
| next-intl's role | **The proxy only** (redirect, cookie). Copy comes from the typed content modules through `getSite(locale)`, so there are no next-intl messages, no `NextIntlClientProvider` and no `next/root-params`: pages read the locale from `params`, which are static | Less to wire; nothing client-side depends on next-intl |
| Language switch | **Plain `<a>` links, not `next/link`** | next-intl writes the `NEXT_LOCALE` cookie only on full page loads (`sec-fetch-dest: document`), and switching changes `<html lang>` anyway. Its one locale comparison marks the current link; the markup is the same for every language |
| Phone header | **A Menu button opening a panel from the right** with the sheet links and both switches; the strip keeps only the FM mark and the button | The canvas's scrolling row of links was awkward, and wrapping took the header to 160–212px on a phone. The panel keeps it at 57px at every width. Before hydration the button does nothing; every link in it also exists on the page |
| Callout island | **`CalloutView` holds the drawing view and the callout list**; the drawing comes in as server-rendered `view` | The highlight is state shared by the balloons and the list, so the island must contain both; passing the view through keeps its SVG or image out of the client bundle |
| Callout control | **Each callout is a `<button>`**; hover, focus and tap highlight its balloon | Keyboard- and tap-reachable without a `tabindex` on a non-interactive element; balloons are `aria-hidden` and the list's order numbers the notes |
| Project-page labels in Japanese | **Written to the home page's vocabulary** (図面, 制作実績, 改訂), not placeholders | They're interface labels, not CV copy; the project copy itself stays `[JA: …]` until Finn writes it. To be confirmed by a Japanese reader with Phase 4 |
| Form timestamp | **Set in the browser on the first focus in the form**, sent as a hidden field | The page is static, so a server-rendered time would be the build's. Without JavaScript the field stays empty and the form answers with its "couldn't be sent" message; the address and LinkedIn stay beside it |
| Honeypot hit | **Answer "sent" and send nothing** | A bot told it failed adapts; a person never sees the field |
| Order of server checks | **Spam signals → rate limit → validation → send** | Junk counts against the limit too, so a script can't probe validation for free |
| Email format | **Plain text only**, the sender in `reply_to`, sent with `fetch` to Resend's API (no SDK) | HTML in a message is never rendered; one request needs no dependency |
| Client IP | **The X-Forwarded-For entry `TRUSTED_PROXY_HOPS` from the end** (default 1) | Entries before our own proxies' can be forged by the client. The right count depends on the deployed chain (host Nginx, Coolify's proxy): check it in Phase 8 |
| Form messages in Japanese | **Written in the form's です・ます tone** (入力してください。 …) | Interface text, like the project-page labels; to be confirmed by a Japanese reader with Phase 4 |
| Unknown project slugs | **404 from the proxy**, which rewrites `/{locale}/projects/<unknown>` to a path with no route | Under partial prerendering an unknown slug is served from the prerendered shell with `200` already sent, so `notFound()` in the page can only add `noindex` |
| Reduced motion | **`animation: none` and `transition: none`** under `prefers-reduced-motion`, not a near-zero duration | Scroll-driven animations ignore duration, so a shortened one still moves with the scroll |
| Share images | **Route handlers at `…/og.png`** (`next/og`), with `generateStaticParams` over locales × project sheets, instead of the `opengraph-image.tsx` convention | Under `cacheComponents` the convention's images aren't prerendered, so they'd fetch fonts and read `globals.css` at request time in the standalone build. The handlers are built once; `socialFor` in `lib/metadata.ts` points the metadata at them |
| Share-image fonts | **Fetched from Google Fonts at build** with `text=` (TrueType, as Satori needs); colours parsed from `globals.css` | Only the glyphs an image uses, and the images stay in step with the tokens |
| Japanese web font | **A self-hosted subset of IBM Plex Sans JP** (`assets/fonts/`, about 60 KB a weight) holding only the content's characters, served with `next/font/local`, not preloaded. `npm run fonts:ja` rebuilds it; a test fails if content uses a character the subset lacks | From Google it's ~360 unicode-range slices, ~100 KB of render-blocking `@font-face` CSS on every page, English included |
| Sitemap dates | **No `lastModified`** | There's no true per-page date without tracking one, and a wrong date is worse than none |
| Container base | **`node:24-slim` (Debian)**, three stages, the run stage as the image's `node` user, with a `HEALTHCHECK` on `/en` | sharp (`next/image`) is happier on glibc than Alpine's musl; the health check lets Coolify refuse a broken deploy |
| Caching headers | **Next's own**, nothing added in Nginx. Hashed assets are immutable for a year, optimised images 4 hours, pages `s-maxage` only (browsers revalidate). The app adds `X-Accel-Buffering: no` | Next's defaults are right for prerendered pages; an Nginx `expires` would override them. The header stops Nginx buffering streamed pages |

### Stack (defaults: use these unless Finn says otherwise)

| Area | Choice |
|---|---|
| Validation | Zod, shared by the contact form's client and server |
| Email | Resend, called from the Server Action. The API key lives only in a server environment variable (Coolify) |
| Testing | Vitest for pure logic (content helpers, validation); Playwright for a few end-to-end checks; axe for accessibility |
| Fonts | `next/font/google` for IBM Plex Mono and Plex Sans; Plex Sans JP self-hosted as a content subset (see Japanese web font in §2) |
| Deploy | Multi-stage Dockerfile with Next.js `output: 'standalone'` |

---

## 3. Architecture

```
app/
 ├─ [locale]/                  ← "en" | "ja", statically generated for both
 │   ├─ layout.tsx             ← <html lang>, fonts, theme script, header strip
 │   ├─ page.tsx               ← Home: Sheets 00–07
 │   ├─ og.png/route.tsx       ← the home page's share image, built per locale
 │   └─ projects/[slug]/
 │       ├─ page.tsx           ← Project sheet template
 │       └─ og.png/route.tsx   ← each project's share image, built per locale
 ├─ actions/contact.ts         ← Server Action: spam checks → rate-limit → validate → send email
 ├─ sitemap.ts · robots.ts     ← every page in both locales, with hreflang alternates
 ├─ fonts.ts                   ← next/font: Plex Sans and Mono from Google, Plex Sans JP local
 └─ (no other server code)

components/
 ├─ drawing/   SheetFrame · TitleBlock · DimensionLine · SectionMarker · RevisionCloud · Stamp
 ├─ data/      SpecTable · BOMTable · RevisionTable · DecisionTable · FlowDiagram
 ├─ home/      CoverSheet · AboutSheet · BomSheet · ProjectsSheet · ContactSheet
 │             · ContactForm (client)
 ├─ project/   ProjectCard · ProjectSchematic · ProjectHero · DrawingView · ViewSchematic
 │             · CalloutView (client) · Balloon · CaseStudy · SheetLinks
 ├─ og/        ShareCard (Satori JSX) · shareCards (content per page) · shareImage
 └─ ui/        Button · SegmentedControl · ThemeSwitch (client) · LanguageSwitch (client)
               · HeaderMenu (client) · SiteHeader · SiteFooter

content/
 ├─ site.ts    ← all site copy, every string an { en, ja } pair
 ├─ contact.ts ← contact details (facts: placeholders until confirmed)
 ├─ projects/  ← one typed module per project, with en and ja fields
 ├─ types.ts   ← the content model (§4)
 └─ index.ts   ← the data layer: getSite / getProjects / getProjectPage (locale flattening)

i18n/routing.ts ← next-intl routing config, used by the proxy
proxy.ts        ← locale redirect and cookie; 404 for unknown project slugs
Dockerfile      ← standalone server image (deploy steps: docs/DEPLOY.md)
scripts/        ← check-placeholders.ts (npm run check:placeholders)
                  check-client-bundle.ts (npm run check:bundle: no secrets in client JS)
                  build-ja-font.ts (npm run fonts:ja: rebuild the Japanese font subset)
assets/fonts/   ← the Plex Sans JP subset (woff2 per weight) and its character list
.env.example    ← the contact form's server settings (Resend key, addresses, proxy hops)

lib/          ← plain TypeScript shared by routes and components (no JSX, no
                route-specific code): theme constants, locale helpers, the
                Placeholder type, the contact schema, spam checks, rate
                limiter, client-IP parsing, metadata helpers (socialFor),
                theme-token parsing and font helpers for the share images
                and the Japanese subset. Client-safe by default; a
                server-only module marks itself with `import 'server-only'`
                (email.server.ts, which holds the Resend key).

app/globals.css ← tokens (CSS variables per theme) + Tailwind @theme, hand-maintained (§5)
```

**Rules of the architecture:**

1. **Components never branch on language.** The data layer resolves the locale and passes plain strings (locale flattening, as in Foreigners Traverse). A component that contains `locale === 'ja'` is a bug, except for typography switches driven by a class on the root.
2. **Every colour, size and font comes from a token.** No raw hex values or magic pixel numbers in components. A new value goes into `globals.css` first (then the design system is updated to match).
3. **Content is data, components are layout.** No project copy inside a component file.
4. **Both locales must be complete.** A missing Japanese string fails the build. It never silently falls back to English.
5. **Client components are leaves.** They receive serialisable props and hold only UI state (active callout, theme, form state). Pages and data stay on the server.
6. **The contact form is the only write path.** It validates on the server (the client check is for UX only), rate-limits, and never exposes the email API key to the client.
7. **Decorative SVG is `aria-hidden`; meaningful SVG has `role="img"` and a label.** Diagrams also exist as an ordered list in the markup.
8. **Placeholders are typed.** A `Placeholder` type marks values still to fill (`[ARENA-URL]`), and a check lists them before deploy.

---

## 4. Core concepts to design (Phase 3)

I design these myself in `/arch`. They're listed so the assistant knows what exists, not to dictate fields.

| Concept | What it represents |
|---|---|
| `Locale` | `'en' \| 'ja'`, and how routes, metadata and `hreflang` use it |
| `Dictionary` | All site copy for one locale (nav, sheet titles, title-block labels, form labels, errors) |
| `Project` | Slug, sheet number, drawing number, name per locale, URLs, status, `preliminary` flag, summary, decision, stack, and (if it has a page) its sheet content |
| `ProjectSheet` | Lead, drawing view (screenshot or schematic), callouts with positions, Problem / Approach / Outcome, project data rows, key decisions, flow diagrams, previous / next |
| `Callout` | Number, title, text, balloon position on the view (percentages) |
| `BOMGroup` / `Part` | Skills as a parts list: group, part, spec. Item numbers derived, never stored |
| `Revision` | Career timeline entry: letter, description, place, date, current flag |
| `TitleBlock` | Drawing number, title, revision (plus scale, date, author on the cover) |
| `Theme` | `'paper' \| 'blueprint'`, where it's stored and how it's applied before first paint |

---

## 5. The design system in code

The Drafting design system (see the companion references above) defines:

- **Colours** (Paper / Blueprint): `bg`, `ink`, `muted`, `line`, `rule`, `tint`, `grid`, `hatch`, `red` (strokes and fills only), `redtext` (red as text), `btn`, `btntext`. Each token's note gives its contrast ratio
- **Type:** `title-xl`, `title-lg` (Plex Mono, uppercase), `h2`, `h3`, `lead`, `body`, `body-sm` (Plex Sans), `label`, `data` (Plex Mono), `ja-h2`, `ja-body` (Plex Sans JP, line height 1.8, no letter-spacing)
- **Spacing:** `space-1` … `space-16` (4, 8, 12, 16, then 24px grid multiples)
- **Radius:** `radius-none` everywhere, `radius-balloon` for callout balloons only
- **Stroke:** `stroke-hair` 1px, `stroke-line` 1.5px, `stroke-heavy` 2px
- **Sizes:** `grid-pitch` 24px, `tap-min` 44px, `sheet-max` 1360px, `breakpoint-m` 820px
- **Components:** Button, SegmentedControl, SheetFrame, TitleBlock, DimensionLine, SectionMarker, Callout, SpecTable, RevisionCloud, BOMTable, ProjectCard, Stamp, FlowDiagram, each with usage rules

**How it maps:** `frontend/app/globals.css` holds the token values directly: raw values as `--fm-*` custom properties per `data-theme`, exposed through a Tailwind v4 `@theme` block so classes like `bg-paper text-ink border-line` work. No generation script (decided in Phase 1, for simplicity). The design system's components are reference implementations: I rebuild them here as typed React components with Tailwind, keeping their props and behaviour.

---

## 6. Content (facts to use, placeholders to fill)

| Item | Value |
|---|---|
| Name / role | Finn Moffett · Frontend developer — React · Next.js · TypeScript |
| Location | United Kingdom |
| Languages | English (native) · Japanese — JLPT N1 |
| Status | Open to roles — UK & Japan |
| GitHub | github.com/thecodingrunner |
| Email | `[EMAIL]` |
| LinkedIn | `[LINKEDIN URL]` |
| Career (REV A–E) | MEng Mechanical Engineering, University of Bristol (`[YEAR]`) · International support, Leopalace21, Tokyo (2023) · Northcoders full-stack bootcamp (`[YEAR]`) · Junior frontend developer, Hydra Creative, Sheffield (2025–26) · Current: building and self-hosting my own products |
| Projects | Kanjify (kanjify.net) · Foreigners Traverse / 外人縦断 (foreigners-traverse.com) · Citifi (citifi.biz) · The Arena (`[ARENA-URL]`, `preliminary` until launch) |
| Screenshots | `[SCREENSHOT]` for each project view; Foreigners Traverse at `/explore/9` to match its callout positions |
| Arena outcome | `[launch date · matches played · cost per match · fallback rate]` |

The project-page copy (callouts, case studies, key decisions) already exists on the design canvas. Treat it as the starting draft.

---

## 7. Scope

**In:**
- Home and two project pages, in English and Japanese, both themes, desktop and mobile
- Working theme switch (persisted, no flash) and language switch (to the same page in the other locale)
- Working contact form with validation, spam protection and email delivery
- SEO and sharing: per-locale metadata, `hreflang`, sitemap, Open Graph images
- Accessibility and performance passes, deployed on my VPS

**Out (for now):**
- A CMS, a blog, or any login
- A Kanjify project page (the template supports it; the content comes later)
- Comments, likes, newsletters, cookie banners
- Animation beyond decorative line drawing (no scroll-jacking, no page transitions that delay content)
- A third language

---

## 8. Decisions on the former open questions

These were open questions. **Status: approved by Finn on 2026-12-10.** They're settled decisions with the same standing as §2.

| Question | Default | Why |
|---|---|---|
| **next-intl with static pages** | next-intl 4.x. The locale comes from **`next/root-params`** (built in from Next 16.3), so there are no `setRequestLocale` calls. `generateStaticParams` stays in `[locale]/layout.tsx`, and unknown locales call `notFound()` (`dynamicParams` is not allowed with `cacheComponents`). Only the proxy runs per request; pages stay static | This is next-intl's current recommended setup for Next 16 ([next-intl.dev/blog/nextjs-root-params](https://next-intl.dev/blog/nextjs-root-params)). **Caveat:** root params don't work in Server Actions, so the contact action receives the locale explicitly |
| **Root redirect** | next-intl's **`proxy.ts`** (Next 16's name for middleware) with `localePrefix: 'always'`. Order: URL prefix → `NEXT_LOCALE` cookie → `Accept-Language` → `en`. Visiting a locale updates the cookie, so a manual switch is remembered. Keep next-intl's default *session* cookie (no `maxAge`) | Nothing to configure in Nginx. A session cookie respects a manual choice during the visit without raising cookie-consent questions |
| **hreflang** | In the HTML via the Metadata API (`alternates.languages`): `en`, `ja`, and `x-default` → `/`. Set next-intl's `alternateLinks: false` so the proxy doesn't send duplicate `Link` headers | Checkable in the built HTML (a Phase 3 done-when item), and it doesn't depend on proxy headers reaching the client through Nginx |
| **Completeness check** | Types plus a test. Every user-facing string is typed `{ en: string; ja: string }`, so a missing key fails `tsc` (and `next build`). A Vitest test walks every content module and fails on an empty or whitespace-only string | Types catch missing keys; only a test catches `ja: ""` |
| **Theme without a flash** | Decided in Phase 1: see the Themes row in §2 | — |
| **Language switch on a project page** | The same slug in both locales: `/en/projects/x` ↔ `/ja/projects/x`. Rule 4 requires every page to exist in both locales, so there's no one-locale case. The switch swaps only the locale prefix | Simplest mapping, with nothing to translate in URLs |
| **Callout positions** | Stored as percentages in the project's content module, next to the screenshot path and its width and height. Replacing a screenshot means re-checking its callouts (a Phase 5 done-when item covers this) | No extra tooling for 2 pages × ≤ 5 callouts |
| **Contact form spam** | A honeypot field, a minimum time-to-submit (about 3 s, from a timestamp field), and an in-memory per-IP rate limit (for example, 5 per 10 minutes) keyed on Nginx's `X-Forwarded-For`. No Turnstile at launch; add it if spam gets through | One container on one VPS, so in-memory state is fine (it resets on restart). No third-party script and no cookies |
| **Draw-in animation** | CSS only: scroll-driven animations inside `@supports (animation-timeline: view())`. Browsers without support just show the finished linework. Everything is off under `prefers-reduced-motion` | No JavaScript, and nothing can be left hidden if the animation never runs |
| **Open Graph images** | Generated at build time with `next/og` per page and locale, using Plex fonts (Plex Sans JP for `/ja`). Built as `og.png` route handlers, not `opengraph-image.tsx` (see Share images in §2) | Stays in step with content and titles automatically |
| **Analytics** | None at launch. Revisit after launch (self-hosted Umami on the VPS if needed) | No cookie banner and nothing extra to run |
| **CV PDFs** | Maintained by hand, stored at `public/cv/finn-moffett-cv-{en,ja}.pdf` | Generating a well-typeset PDF from content is a project of its own |

---

## 9. How the project progresses

### 9.1 The loop every phase follows

> **Shipping mode:** the toolkit steps below are optional now. What's required for each phase: implement it, test the logic (step 4), run the checks in `CLAUDE.md`, and meet the phase's "Done when" list before starting the next phase.

| Step | Toolkit | What happens |
|---|---|---|
| 1. Warm-up | `/retrieve` | At the start of a session, a short quiz on earlier phases, using `learning/` |
| 2. Design | `/arch` | I design the phase before writing code. One question at a time, and you challenge my assumptions |
| 3. New libraries | `/api` | Whenever I pick up a new library or API, before using it |
| 4. Contract first | `/test` | For content helpers, token generation, validation and rate limiting: I define the contract and edge cases, then write failing tests |
| 5. Build | `/hint`, `/debug` | I implement. Hints come one level at a time, and I form a hypothesis before any debugging help |
| 6. Review | `/code-review` | I name my weakest part first, then you review, correctness before style |
| 7. Post-mortem | `/autopsy` | After any non-trivial bug. You prompt me to do this |
| 8. Stress-test | `/explore` | At the end of the phase, introduce constraints one at a time (a third locale, a slow phone, a spam wave, a screen reader) |
| 9. Teach back | `/explain` | I explain the phase's key concept as if to a beginner |
| 10. Log | — | Update `learning/concepts.md` and `learning/mistakes.md`, then check the phase's "done when" |

**Don't start the next phase until the current phase's "done when" is met.** If I try to skip ahead, point it out.

### 9.2 Roadmap at a glance

| Phase | What | Milestone |
|---|---|---|
| 0 | Scaffolding | Repo builds and lints |
| 1 | Tokens and themes | Paper and Blueprint switch with no flash |
| 2 | Drawing primitives | Every primitive renders on a kitchen-sink page, in both themes and at both widths |
| 3 | Content model and i18n | Both locales build from typed content |
| 4 | Home page | Sheets 00–07 complete in EN and JA |
| 5 | Project pages | Foreigners Traverse and The Arena complete in EN and JA |
| 6 | Contact form | A real message arrives; spam doesn't |
| 7 | Motion, accessibility, SEO, performance | Audits pass |
| 8 | Deploy | Live at finnmoffett.com |

**Target:** no fixed date yet. Add one here once it's set: `[TARGET DATE]`.

---

### Phase 0 — Scaffolding *(shipping mode)*

**Goal:** a Next.js App Router project with TypeScript strict mode, Tailwind v4, ESLint, Prettier, Vitest and Playwright installed, the toolkit files in place, and `docs/` holding the design references.

**Done when:** `npm run build`, `npm run lint` and `npm test` all pass on an empty app.

---

### Phase 1 — Tokens and themes

**Goal:** the design system's tokens drive every style, and the theme switch works on a statically generated page without a flash.

**Order:** `/arch` how tokens flow from `globals.css` variables to Tailwind classes → `next/font` for the three Plex families, and the `.ja` typography switch → `/arch` theme persistence and first paint → build `ThemeSwitch` → the drafting-grid background and solid sheet ground.

**Learning focus:** CSS custom properties and cascade, Tailwind v4 `@theme`, how static rendering and hydration interact with client-only state, avoiding the flash of the wrong theme.

**Shipping zone:** font setup and Tailwind config boilerplate once the token flow is designed.

**Done when:**
- [x] No component file contains a raw colour value (enforced for every `.tsx` in `app/` and `components/` by `app/design-tokens.test.ts`)
- [x] Changing a `--fm-*` value in `globals.css` changes the site, in the right theme only (colours exist only as `--fm-*` per theme block; `e2e/theme.spec.ts` checks the rendered ground matches each theme's `--fm-paper`)
- [x] Reloading in Blueprint never shows Paper first, even with JavaScript slowed down (checked by Finn with 6× CPU slowdown; `e2e/theme.spec.ts` checks it with all app JavaScript blocked; logic in `lib/theme.test.ts`)
- [x] Contrast for every text token passes AA in both themes (computed by `app/design-tokens.test.ts`; lowest is Blueprint button text at 4.57:1)

---

### Phase 2 — Drawing primitives

**Goal:** SheetFrame, TitleBlock, DimensionLine, SectionMarker, RevisionCloud, Stamp, SpecTable, BOMTable, RevisionTable, FlowDiagram and Button as typed Server Components, shown on a `/dev` kitchen-sink page (excluded from production builds).

**Order:** `/arch` the component API for each (what's a prop, what's children, what's derived) → SheetFrame with grid references and the 820px container query → TitleBlock (full and compact, labels per locale) → DimensionLine and SectionMarker (SVG arrowheads, `aria-hidden` vs `role="img"`) → RevisionCloud (`/test` the scallop path generator) → data tables as accessible markup that stacks on mobile → FlowDiagram (arrows turn downward on mobile) → Button and SegmentedControl.

**Learning focus:** container queries, SVG drawing and `vector-effect`, accessible tables and decorative graphics, designing component APIs.

**Shipping zone:** styling details once a component's structure and API are designed.

**Done when:**
- [x] Every primitive renders correctly in both themes, at 1440px and 390px wide. *Full-page screenshots of `/en/dev` and `/ja/dev`, Paper and Blueprint, at both widths.*
- [x] Tables are read correctly by a screen reader (row and column headers announced). *Chromium's accessibility tree shows a named table, column headers and a row header in every row, for all four tables in both locales; Finn confirmed with NVDA (2026-12-10).*
- [x] All interactive elements are at least 44px tall and show the redline focus ring. *Tabbed through every control at both widths and in both themes: 44px (segments, small buttons) or 48px (buttons), 2px red outline.*
- [x] Each primitive matches its design-system spec, and any difference is a deliberate decision written down. *Against the canvas (the component specs aren't in the repo yet); differences below.*

**Differences from the canvas:**
- **Tables:** the canvas's ARIA is fixed rather than copied. The BOM gets visually hidden column headers (Item / Part / Spec) with the part as the row header; the canvas had one heading posing as a column header over three columns. RevisionTable's revision letter is the row header. SpecTable's caption sits outside `role="table"` and names it via `aria-labelledby`.
- **Current revision:** marked with screen-reader text ("current") as well as the red balloon, because colour alone doesn't carry meaning (WCAG 1.4.1).
- **Stacked tables on mobile:** the canvas's stacking rule never applied, because each row's `grid-cols-[…]` utility beat it. Fixed in `globals.css` with `!important`.
- **Flow diagram on mobile:** forced to one column below 820px. Otherwise two boxes could sit side by side while their arrows already point down.
- **Title block:** a `<dl>` (term + value) instead of loose spans.
- **One-off sizes:** emphasised table text uses the `body` token (16px) instead of 15.5px; SectionMarker headings use `h3` (24px) instead of 22px or 28px.
- **Stamp:** a `<p>`, not a `<div>`, so it reads as text in order.

---

### Phase 3 — Content model and i18n

**Goal:** `/en` and `/ja` routes statically generated from typed content, with locale flattening in the data layer and a language switch that lands on the same page.

**Order:** `/api` on `next-intl` → `/arch` the content types (§4), locale routing, the `Accept-Language` root redirect and metadata → `/test` the content helpers (flattening, item numbering, completeness check that fails on a missing JA string) → content modules for site copy and all four projects → `[locale]` layout with `<html lang>`, metadata and `hreflang` → `LanguageSwitch` → placeholder check script.

**Learning focus:** App Router dynamic segments and `generateStaticParams`, type-safe content, i18n routing and SEO, enforcing invariants at build time.

**Shipping zone:** entering the copy into content files once the types exist.

**Done when:**
- [x] Both locales build statically, and a missing Japanese string fails the build. *`/en` and `/ja` are static in the build output. Removing a `ja` key fails `tsc` ("Property 'ja' is missing"); an empty `ja` string fails `next build` with the path of the string (`assertComplete` runs as the content loads). Both tried and reverted.*
- [x] No component contains a language check (§3 rule 1). *A search for locale comparisons in `components/`, `app/` and `content/` finds only LanguageSwitch marking its current link, which renders the same for every language.*
- [x] Switching language keeps you on the same page. *e2e: `/en/projects/the-arena` ↔ `/ja/projects/the-arena`.*
- [x] `/` sends a Japanese browser to `/ja` and others to `/en`, and a manual switch is respected. *e2e: ja-JP → `/ja`, en-GB and fr-FR → `/en`; after switching to EN, a ja-JP browser's next visit to `/` lands on `/en`.*
- [x] `hreflang`, `lang` and per-locale titles are correct (checked in the built HTML). *e2e reads the production HTML: `lang`, `<title>`, canonical, and `hreflang` for en, ja and x-default.*
- [x] The placeholder check lists every unfilled value. *`npm run check:placeholders`: 161 values, including every `[JA: …]` string on the two project sheets (the canvas has those in English only). `--strict` also fails, for the pre-deploy check.*

---

### Phase 4 — Home page

**Goal:** Sheets 00–07 in EN and JA, desktop and mobile, matching the canvas.

**Order:** `/arch` the page structure and heading outline → Sheet 00 Cover (name, role, CTAs, quick facts with status in a revision cloud, career dimension line) → Sheet 01 About and the revision table → Sheet 02 BOM → Sheets 03–06 project cards (Open sheet only where a page exists; the Arena's `preliminary` stamp from its data flag) → Sheet 07 contact details (form comes in Phase 6) → header strip with nav, language and theme switches → mobile pass.

**Learning focus:** semantic page structure, responsive composition with container queries, first-viewport priorities.

**Shipping zone:** layout and spacing once the structure is designed.

**Done when:**
- [x] On a 390px phone, the first screen shows name, role, location, GitHub / CV / contact and the languages. *e2e at 390×660 (Safari's visible area on a 390×844 iPhone), in both languages.*
- [x] The heading outline makes sense read on its own (one `h1`, sheets as `h2`). *h1 the name; h2 per sheet; h3 for the career table, BOM groups and project cards. e2e checks one h1 and each sheet labelled by its h2.*
- [ ] The JA page reads naturally to a Japanese reader (ask one if possible) and no layout breaks with the length differences. *Layout: checked at 390 and 1440 in both themes, no horizontal overflow; Japanese breaks at phrase boundaries (`word-break: auto-phrase`). Still to do: a Japanese reader.*
- [x] Removing the Arena's `preliminary` flag removes the stamp everywhere, with no other change. *`ProjectCard.test.tsx` renders the card both ways in both locales: the only difference is the stamp element. (Phase 5 adds the project page's stamp, from the same flag.)*

**Differences from the canvas:**
- **Phone first screen:** the canvas's "Based in the United Kingdom" and "Works in English and 日本語" lines (defined but never shown) appear under the role below 820px, because the spec table falls below the fold there. Below 820px the primary button spans the row and the others share rows at their natural width, so all four links fit.
- **Buttons never wrap their label** (`white-space: nowrap`); "職務経歴書（PDF）" broke mid-word.
- **Japanese line breaks** at phrase boundaries (`word-break: auto-phrase`, Chromium; others keep the default).
- **Card stamp** is at most 85% of the card's width, centred with a translate; at 300px it overhung the card on a phone.
- **Card schematics** take their visible labels from content (福岡 / 青森 on the Japanese route); the Kanjify caption's Japanese is a placeholder. Colours are tokens rather than inline styles.
- **"SPEC FM-00"** reads 仕様 FM-00 in Japanese, and the dimension line's refs use the title block's Rev label (改訂 A), so no English shows in the Japanese build.
- **Contact details:** the brief's `[EMAIL]` and `[LINKEDIN URL]` instead of the canvas's sample address; a placeholder renders as text, not a link. The form column is empty until Phase 6.
- **Type sizes:** the role line has its own token (`text-role`, 22px). Paragraphs use `body` (16px) instead of 17px, and card text `body-sm` (14.5px) instead of 15px.
- **Cover date:** `[DATE]`, since the revision date is a fact.

---

### Phase 5 — Project pages

**Goal:** the project sheet template, filled for Foreigners Traverse and The Arena, in EN and JA.

**Order:** `/arch` the template and the server/client boundary (the drawing view and case study on the server, callout highlighting as a small client island) → DrawingView with `next/image` and positioned balloons → `CalloutList` (hover, focus and tap highlight the matching balloon; keyboard reachable) → case study, project data, key decisions → FlowDiagram sections → previous / next → screenshots replace schematics → Japanese copy for both pages.

**Learning focus:** the Server/Client Component boundary and serialisable props, shared UI state between sibling components, image optimisation and layout shift, keyboard interaction patterns.

**Shipping zone:** page styling once the template is designed.

**Done when:**
- [x] Every callout can be highlighted by mouse, keyboard and touch, and the balloon it highlights is in the right place on the screenshot. *`e2e/project.spec.ts`: hover (desktop), Tab through all five (both), tap (Pixel 7) on both pages; each balloon's centre is within 0.5% of its content position on the view. Positions are measured against the screenshots, as percentages of the image.*
- [x] The client JavaScript for a project page is only the callout island and the switches. *`components/client-boundary.test.ts` fails if any other file declares `'use client'`. Since added: `HeaderMenu`, the phone menu's open state (one more switch-like leaf).*
- [x] Screenshots cause no layout shift. *The picture's box takes its aspect ratio from the screenshot's size in content, and the image fills it (`next/image` with `fill`), so it can't move anything as it loads. e2e sums layout-shift entries after scrolling the page: 0 on both pages, with the real screenshots.*
- [x] Adding a third project page needs only a content file. *Numbering, neighbours, labels, routes, metadata and the proxy's slug list all derive from the register; `getProjectPage` is tested for every project with a `sheet`. A view without a schematic draws a blank tint until its screenshot exists.*

**Still to come from Finn:** the Japanese copy for both pages (`[JA: …]`, `npm run check:placeholders` lists them).

**Differences from the canvas:**
- **Screenshots keep their own shape** (Foreigners Traverse is 2:1, The Arena 16:10) instead of a fixed 16:10 crop, which would have cut off the edge of the day panel; the address bar sits above the picture, and balloons are placed on the picture alone.
- **View schematics** (the fallback for a project without a screenshot) **drop the product-UI labels** ("STAGE 09", "BROADCAST", "SCHEMATIC — REPLACE WITH SCREENSHOT"), which would be English on the Japanese page; text lines stand in. The route keeps 福岡 / 青森 from content.
- **Callouts are buttons** in an ordered list, not focusable `div`s. Callout titles are `body` (16px) and their text 14px, instead of 15px and 14px; the case study's paragraphs are `body` instead of 16.5px.
- **The sheet-link hover outline** is kept off `:focus-visible`, so the redline focus ring shows.
- **The live button** appears only once the URL is real, so the Arena shows GitHub and Case study until `[ARENA-URL]` is filled in; its label is per project ("Play").
- **Phone header:** a Menu button and panel replace the canvas's scrolling row of links (§2, Phone header). `e2e/menu.spec.ts` covers opening, focus, Escape, choosing a link and tabbing out.
- **The header's Projects link** isn't marked current on a project page: the header is a Server Component in the layout and doesn't know the path.

---

### Phase 6 — Contact form

**Goal:** a working form that delivers messages to my inbox and resists spam.

**Order:** `/api` on Server Actions and the email provider → `/arch` validation, spam protection, rate limiting and error states → `/test` the shared Zod schema and the rate limiter → the Server Action → the form with labels, inline errors, a pending state and a success message in both languages → honeypot and time checks → `/explore` abuse cases (a script posting in a loop, huge messages, HTML in fields).

**Learning focus:** Server Actions, validating on both sides with one schema, rate limiting on a single server, keeping secrets server-side.

**Done when:**
- [ ] A real message arrives in my inbox from the deployed preview. *Delivery through Resend works: Finn verified the domain and received messages sent from a local run. Still to do: the same from the deployed preview (Phase 8). In e2e, `CONTACT_EMAIL_TRANSPORT=console` stands in for delivery.*
- [x] Invalid input is rejected on the server even if the client check is bypassed. *`app/actions/contact.test.ts` calls the action directly with bad data: field errors come back and nothing is sent. The schema itself is in `lib/contact-schema.test.ts` (missing, malformed, too short or long, non-string values, newlines in the name, HTML kept as text).*
- [x] A script submitting in a loop gets rate-limited. *The action test sends 7 in a loop from one address: 5 are sent, the rest refused, another address unaffected; invalid submissions count too. `e2e/contact.spec.ts` does the same through the form and shows the message, keeping what was typed. Limiter logic in `lib/rate-limit.test.ts`.*
- [x] The API key never appears in client bundles (checked). *`npm run check:bundle` scans `.next/static` for the key's name, its value, Resend's API address and the inbox. Built with a canary key and inbox: none found. Negative control: a value that is in the bundle is reported. The key lives only in `lib/email.server.ts` (`server-only`).*
- [x] Errors and success messages are announced to screen readers. *Field errors are tied to their fields (`aria-invalid`, `aria-describedby`) and focus moves to the first one; the outcome (sending, sent, check the fields, rate-limited, failed) goes to a `role="status"` region. e2e checks the descriptions and the status text in both languages. Worth a listen with NVDA.*

**Still to come:** the three environment variables on the deployed server, and a message sent from the preview to tick the first box.

---

### Phase 7 — Motion, accessibility, SEO and performance

**Goal:** the finishing pass.

**Order:** draw-in linework (scroll-driven CSS with a fallback), callout leader transitions, pencil-trace hovers → reduced motion → axe and a manual keyboard and screen-reader pass in both locales → sitemap, robots, Open Graph images per page and locale → Lighthouse on a throttled mobile profile → `/explore` (slow 3G, a 320px screen, 200% zoom, Windows high contrast).

**Learning focus:** progressive enhancement for animation, accessibility testing beyond automated tools, Core Web Vitals.

**Done when:**
- [x] No content is hidden or delayed by animation, and reduced motion turns all motion off
  *Only the cover's draw-in linework and the dimension line animate, and both start finished in the markup; reduced motion sets `animation`/`transition` to `none` (`e2e/motion.spec.ts`: no running animations at all under reduced motion).*
- [ ] axe reports no violations; the site is fully usable by keyboard and screen reader
  *axe: no violations (WCAG 2.2 AA + best practice) on all six pages in both themes, the open phone menu and the form showing errors (`e2e/a11y.spec.ts`, 28 checks). Still to do: Finn's manual keyboard and NVDA pass in both locales.*
- [ ] Lighthouse mobile scores are high across the board (record the numbers)
  *Local, 2026-12-10, production build, Lighthouse 12 mobile (simulated slow 4G, 4× CPU), median of 2–3 runs:*

  | Page | Perf | A11y | Best pr. | SEO | FCP | LCP | TBT | CLS |
  |---|---|---|---|---|---|---|---|---|
  | `/en` | 58 | 100 | 100 | 100 | 1.9 s | 4.3 s | 1,530 ms | 0 |
  | `/ja` | 54 | 100 | 100 | 100 | 2.0 s | 4.3 s | 2,280 ms | 0 |
  | `/en/projects/foreigners-traverse` | 72 | 100 | 100 | 100 | 1.0 s | 2.5 s | 1,350 ms | 0 |
  | `/ja/projects/the-arena` | 77 | 100 | 100 | 100 | 1.6 s | 2.4 s | 830 ms | 0 |

  *Fixed on the way: the Japanese font's ~100 KB of render-blocking `@font-face` CSS on every page (now a self-hosted subset; all CSS went from 333 KB to 50 KB), and View A being lazy-loaded though it's the project pages' largest paint. Performance is held back by blocking time, and these local runs overstate it: the machine was under load (single runs varied 53–77 on one page), and an unthrottled full relayout of `/ja` takes ~8 ms. Re-measure on the deployed site with PageSpeed Insights in Phase 8 and tick this box then.*
- [x] Sharing a page link shows the right title and image in each language
  *Every page and locale has Open Graph and Twitter card metadata in its language and a 1200×630 share image built at build time (`…/og.png`); `e2e/sharing.spec.ts` checks the tags, that each image is served as PNG, and the sitemap and robots.txt.*

---

### Phase 8 — Deploy *(mostly shipping mode)*

**Goal:** live at finnmoffett.com on my VPS.

**Order:** multi-stage Dockerfile with standalone output → Coolify app, environment variables and domain → host Nginx forwarding, TLS, caching headers for static assets → redirect from `www` and from `/` → analytics decision → final placeholder check → `/explore` the failure cases (container restart, email provider down, a bad deploy and how I roll back).

**Done when:**
- [ ] finnmoffett.com serves both locales over HTTPS with correct caching headers
  *Repo side ready: `frontend/Dockerfile` (standalone output), built and run locally. Every route, the `/` redirect, the 404, share images, sitemap and robots answer correctly, and the headers are as listed in `docs/DEPLOY.md` §3. Coolify, Nginx and TLS follow `docs/DEPLOY.md`.*
- [ ] The placeholder check is empty
  *18 left on 2026-12-11 (10 distinct), all facts: the Arena's URL, launch date, stats and status, the cover's date, and the meta description. The Japanese project copy is written and the CV PDFs are in `public/cv/`.*
- [x] A failed email send shows a useful error, not a crash
  *`lib/email.server.test.ts`: Resend erroring, unreachable, timing out, or a missing setting all resolve to a failure without throwing, and nothing personal is logged. In the container with no settings, the form says "Your message couldn't be sent. Please try again in a moment." (and the Japanese equivalent) and keeps what was typed.*
- [ ] I can roll back a bad deploy in under five minutes, and have done it once
  *Steps in `docs/DEPLOY.md` §5; to do on the VPS.*

---

## 10. About me (learner profile)

- **Role:** Junior frontend developer, about 1.5 years in React / JavaScript and about 1 year in WordPress / PHP (Hydra Creative)
- **Strong in:** React, Next.js, TypeScript, Tailwind. Some Three.js. Built Foreigners Traverse (React Router, Strapi, GraphQL codegen, Three.js, MapLibre) in about three weeks
- **Infrastructure:** I self-host on a Hetzner VPS with Coolify, Docker and Nginx
- **Languages:** English native, Japanese JLPT N1
- **Less experienced with:** theming without hydration flashes, i18n routing in the App Router, container queries and complex SVG, Server Actions and form security, rigorous accessibility testing, Core Web Vitals tuning
- **Pitch level:** I know the web stack well. Skip basics; focus on *why*, trade-offs, and what a senior frontend engineer would notice

---

## 11. How to guide me

> **Shipping mode:** every zone below is now built directly. The list of things to flag under **Style** still applies in full, and it's repeated as the red lines in `CLAUDE.md`.

### Learning zones (toolkit rules — I try first, I predict, hints one level at a time)

- The token pipeline and theming (first paint, persistence, hydration)
- Component API design for the drawing primitives
- Container queries, SVG drawing and accessible graphics
- The content model, locale flattening and build-time completeness checks
- i18n routing, metadata and `hreflang`
- The Server/Client Component boundary and the callout interaction
- Server Actions, validation, rate limiting and spam protection
- Accessibility testing and fixes
- Performance and Core Web Vitals
- Any bug I hit: `/debug`, then `/autopsy` if it was non-trivial

### Shipping zones (give me a working answer when I say "ship this")

- Project scaffolding, config files, linting and formatting
- Tailwind and font boilerplate once the token flow is designed
- Page layout and styling once the structure and component APIs are designed
- Entering copy into content files once the types exist
- Dockerfile, Coolify and Nginx config
- Sitemap and robots boilerplate

### Style

- **One question at a time.** Don't front-load long explanations.
- Begin every phase with `/arch` and every new library with `/api`.
- Keep me to the roadmap. If I start styling pages before Phase 2's primitives exist, or polishing motion before Phase 6, say so.
- Flag these immediately, even in shipping mode: a raw colour or magic number in a component; a component branching on language; English text in the Japanese build (or a silent fallback); invented facts or numbers in copy; a skill rating; a client component that could be a Server Component; the email API key reachable from the client; form input trusted without server validation; interactive elements under 44px or without a visible focus; text below AA contrast in either theme; content hidden until an animation runs; more drawing devices than the design system allows on a page.
- Point me to official docs when relevant (Next.js, Tailwind, MDN, WAI-ARIA Authoring Practices, web.dev).

---

## 12. Conventions

- **Language:** TypeScript strict mode everywhere
- **Package manager:** npm
- **Components:** PascalCase files, one component per file, props typed as `<Name>Props`. Server Components by default; `'use client'` only at the leaves
- **Styling:** Tailwind classes using token names only. Arbitrary values (`[13px]`) need a comment saying why
- **Content:** one file per project in `content/projects/`, every user-facing string with `en` and `ja`
- **Naming:** drawing terms in code match the design system (`SheetFrame`, `TitleBlock`, `dwg`, `rev`)
- **Copy:** British English; Japanese in です・ます調; placeholders in `[CAPS]`
- **Tests:** content helpers, validation and rate limiting are tested before they're implemented. Every bug fix gets a regression test
- **Commits:** small, one concern each, with a message saying *why*
- **Learning logs:** the `learning/` folder. Update it at the end of every phase and after each `/autopsy`