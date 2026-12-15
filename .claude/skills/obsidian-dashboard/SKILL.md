---
name: obsidian-dashboard
description: "Build or restyle a Next.js / React app in the ObsidianUI analytics-dashboard look: a sidebar with icons and labels that folds to icons, a quiet header bar, big page titles, soft grey cards, slot-machine rolling numbers, KPI cards with sparklines and change badges, stacked bar charts, smooth area/line charts, donut rings, ranked share bars, meters with a target tick, status pills, a right-hand details panel with an ask box, segmented tabs, light and dark themes and an accent colour picker, all animating in with a staggered entrance. Use it whenever the user says obsidian-dashboard, obsidian ui, obsidianui, the analytics dashboard look, 'like obsidianui.dev', or asks for a dashboard, admin panel, analytics page, back office, ERP/CRM screen or internal tool with charts, colours, graphs and smooth animations, or says their dashboard looks plain and wants it to look premium. Works in Next.js App Router with TypeScript; adapts to plain React. Skip it when the project already has its own design system or the user asks for a different look, and for marketing sites, landing pages and games."
---

# obsidian-dashboard

A full app look, packaged for reuse: the **ObsidianUI analytics dashboard** (https://www.obsidianui.dev, MIT) turned into
a general app frame, with a set of charts and screen patterns added on top. It was built and tested on a real client
demo (an ERP for a fabric maker) and then made generic.

What it looks like, so you know what you are aiming for:

![Overview, light](references/img/overview.png)

The files in `assets/` are the real, working thing. **Copy them; do not re-create the look from memory or with
another UI kit.** The feel comes from small details already in them: the slot-machine digits, the staggered entrance,
the sidebar pill that slides between items, the tooltip on every chart, the 14 px corners, the ink-based palette that
flips cleanly to dark.

## What's here

| Path | What it is | Edit? |
|---|---|---|
| `assets/components/ad/ad.css` | ObsidianUI's stylesheet: tokens, frame, rail, cards, stats, charts, pills, panel, composer, tooltips, dark palette, container queries | **Never.** Override in `app.css`. |
| `assets/components/ad/ui.tsx` | `Digits` (rolling number), `Segmented` (sliding tabs), `Sparkline`, `Switch`, `formatCount` | No |
| `assets/components/ad/number-animation.tsx` + `.module.css` | The slot-machine reel engine behind `Digits` (uses `motion`) | No |
| `assets/components/ad/icons.tsx` | The dashboard's own icons: `PanelIcon`, `TrendIcon`, `ArrowUpIcon`, `SearchIcon`, `TriangleIcon`, … | No |
| `assets/components/AppFrame.tsx` | The frame: rail + header bar + page + details panel, theme and accent state, `useFrame()` | Rarely |
| `assets/components/DetailsPanel.tsx` | Right-hand panel with chat thread and ask box; `Disclosure` (collapsible section) | Rarely |
| `assets/components/bits.tsx` | `PageHead`, `Stats`/`Stat` (KPI cards), `Pill`, `Flash`, `Badge`, number formats (`rs`, `lakh`, `crore`, `num`, `compact`, `pct`) | Add status words to `KIND` |
| `assets/components/charts.tsx` | `StackedBars`, `AreaChart`, `Donut`, `Leaders`, `Meter`, `Legend`, `niceCeil` | Only to add a chart |
| `assets/lib/utils.ts` | `cn()` (clsx + tailwind-merge), used by `ui.tsx` | Skip if the project already has `cn` |
| `assets/app/app.css` | The app layer: page base, forms, tables, row lists, flash, pills, facts, chat, settings, the new charts, phone fixes | Yes: brand overrides go here |
| `assets/app/layout.tsx`, `shell.tsx` | Root layout (fonts, no-flash dark mode) and the menu definition | Yes: your brand and menu |
| `assets/app/page.tsx` | Example overview: KPI cards and every chart type | Replace with your data |
| `assets/app/orders/page.tsx` | Example list screen: search, tabs, rows that open the panel, table, form | Use as a pattern |
| `assets/app/settings/page.tsx` | Dark mode switch and accent swatches | Keep, add your settings |
| `references/charts.md` | **Every chart**: what it is for, data shape, props, code, screenshot, pitfalls | Read before drawing a chart |
| `references/patterns.md` | Screen recipes and the full class vocabulary (cards, rows, forms, tables, panel, tokens, motion) | Read before building a screen |
| `LICENSE-ObsidianUI` | MIT licence of the original files | Keep it next to the copied files |

## Set up (Next.js App Router, TypeScript)

1. **Have a Next.js app.** New: `npx create-next-app@latest my-app --ts --app --eslint --no-tailwind --import-alias "@/*"`.
   Existing: it needs the App Router and the `@/*` import alias (check `tsconfig.json` → `paths`). Tailwind is fine
   but not needed; this look is plain CSS.
2. **Install the four packages:** `npm i motion clsx tailwind-merge lucide-react`.
3. **Copy the files** (from this skill folder into the project root):
   - `assets/components/` → `components/` (keeps the `ad/` subfolder)
   - `assets/lib/utils.ts` → `lib/utils.ts`, unless `lib/utils.ts` already exports `cn` (shadcn projects do)
   - `assets/app/app.css` → `app/app.css`
   - New app: also copy `assets/app/layout.tsx`, `shell.tsx`, `page.tsx`, `orders/`, `settings/` and delete
     `app/page.module.css` and `app/globals.css`. Existing app: merge by hand (see "Existing app" below).
4. **Make it yours** in `app/shell.tsx`: `brand` (name + a 2-letter mark), `NAV` (one entry per route, a `lucide-react`
   icon each), `user`. Set `badge="Demo data"` for demos, or remove it.
5. **Check it:** `npx tsc --noEmit && npx eslint . && npm run build`, then open it, click every menu item, open a
   details panel, switch dark mode, and look at a 390 px wide window. Nothing may scroll sideways.

### Existing app

- Wrap the routes that should get the look: put `<Shell>` (from `shell.tsx`) around `children` in the root layout,
  or in a route-group layout such as `app/(app)/layout.tsx` to leave marketing pages alone.
- `ad.css` and `app.css` are scoped to `.obsidian-analytics-dashboard`; they will not restyle the rest of the site.
  Only the top of `app.css` touches `html, body` (margin 0, height 100%, page background): drop those lines if the
  rest of the site needs its own body styles.
- Keep the theme `<script>` from `layout.tsx` in `<head>`: it adds `dark` to `<html>` before paint, so dark mode never
  flashes white. The dashboard follows any ancestor with the `dark` class, which is also the next-themes/shadcn
  convention, so an existing theme toggle keeps working.
- Fonts: the look uses Inter (text) and JetBrains Mono (IDs) through `--font-inter` and `--font-jetbrains-mono`.
  Load them with `next/font` as in `layout.tsx`; without them it falls back to system fonts.

### Plain React (Vite) instead of Next.js

`AppFrame.tsx` uses `next/link` and `usePathname`. Replace them with your router (`react-router`: `Link` and
`useLocation().pathname`). Everything else is framework-free React 19 (it renders `<FrameContext value>`, which needs
React 19; on React 18 write `<FrameContext.Provider value>`).

## How a screen is put together

Every page is a client component that returns one `<div className="page-content">` (the padding and the container
query that makes cards stack on narrow screens). Inside, in this order:

```tsx
<div className="page-content">
  <PageHead title="Orders" sub="One line that says what this screen is for.">
    <button className="btn btn-primary press">New order</button>      {/* optional actions, right side */}
  </PageHead>
  {msg && <Flash>{msg}</Flash>}                                       {/* result of the last action */}
  <Stats items={[…]} />                                               {/* 4 KPI cards, optional */}
  <div className="overview-grid">                                     {/* two cards side by side, 1.6 : 1 */}
    <section className="card enter" style={{ "--i": 3 } as CSSProperties}>…</section>
    <section className="card enter" style={{ "--i": 3.5 } as CSSProperties}>…</section>
  </div>
  <ul className="pr-list">…rows…</ul>                                  {/* or a table, or a form */}
</div>
```

- **Entrance stagger:** add `enter` and a `--i` index to each block, increasing down the page (0 is the header bar,
  1 the page head, 2+ content). Blocks then fade up one after another. Pages are keyed by route, so every page change
  replays it. Do not add other entrance animations.
- **Numbers that should feel alive** go through `<Digits value="₹62.1 L" />` (already inside `Stat`, `Leaders`,
  `Donut`, `Meter`). Use it for the one or two figures a screen is about, not for every cell in a table.
- **The details panel** opens with `useFrame().openDetails({ id, title, body, onAsk })`. Use it for "show me more
  about this row" instead of a modal or a new page. Mark the row's button `aria-pressed={shownId === row.id}`.
- **Status** is always a `<Pill value="in-production" />`: icon + word + colour, never colour alone. Unknown words
  render grey; add yours to `KIND` in `bits.tsx`.

Full recipes (overview, list + panel, form with live figures, settings, chat) and every class: `references/patterns.md`.

## Charts

Pick by the question the chart answers. Full reference with screenshots, props and pitfalls: `references/charts.md`.

| Question | Component | Looks like |
|---|---|---|
| How is one number doing, and which way is it going? | `Stats` / `Stat` (value, delta badge, sparkline) | ![](references/img/chart-stats.png) |
| How much per period, and what is it made of? | `StackedBars` (1 series = plain columns) | ![](references/img/chart-columns.png) |
| How does a trend move over time, one or more lines? | `AreaChart` | ![](references/img/chart-area.png) |
| How is one whole split into 3–6 parts? | `Donut` | ![](references/img/chart-donut.png) |
| Who or what leads, ranked? | `Leaders` | ![](references/img/chart-leaders.png) |
| How far toward a limit or target? | `Meter` | ![](references/img/chart-meter.png) |

Rules that keep charts in this look:

- Every chart sits in a `card` with a `card-head`: a `card-title` on the left, a `Legend` or a `card-aside` unit
  ("₹ lakh", "kg", "this month") on the right. Put the unit there, not in every tick.
- Colours: the accent (`var(--accent)`) for a single series; for several, the palette in `references/charts.md`
  (emerald `#10b981`, blue `#4c9bff`, amber `#f2b54a`, violet `#9d8df5`, coral `#f07a6a`). Red `#ef4444` only for
  bad/late/loss. Real-world colours (fabric, product) use the real colour.
- Every chart has a written `name` that becomes its `aria-label` with all values, and a tooltip per bar/point.
  Never draw a chart that only works by colour.
- No chart library. These are plain SVG/CSS so they share the look, animate the same way and stay small. If the
  user needs something these cannot show (scatter, map, candlestick), say so and add one chart in the same style
  in `charts.tsx`, following `references/charts.md` → "Adding a chart".

## Theme, accent and brand

- Light and dark come from `ad.css`: everything is drawn with `rgb(var(--ad-ink) / alpha)`, so one ink colour flips
  the whole UI. `AppFrame` keeps the choice in `localStorage("ui.theme")` and toggles `dark` on `<html>`.
- The accent defaults to emerald. `ACCENTS` in `AppFrame.tsx` has emerald, blue, violet, amber; the settings page
  lets the user switch. To change the brand colour, change `defaultAccent` or add an entry to `ACCENTS`.
- Status colours (`--ok`, `--warn`, `--danger`, `--info`, `--hold`) are at the top of `app.css`, with dark variants.
- `variant="fill"` (default) runs edge to edge, for an app. `variant="floating"` puts the app in a rounded window
  with a margin, for a preview or a landing page.

## Layout behaviour (already built in, do not re-implement)

- The frame responds to its **own width** (container queries), not the window: it works inside a panel or iframe.
- Above 1180 px the details panel docks on the right; below, it slides over the page with a scrim.
- The sidebar starts open with labels; the menu button folds it to icons.
- Below 760 px the rail starts as icons and the menu button opens it with labels, floating over the page.
- Below 520 px (page width): metric cards go 2-up, cards stack, rows wrap their figure and buttons under the text,
  tabs wrap their labels, tables scroll inside their own box. Mark table columns that can go with `hide-sm`.
- Escape closes the panel or the floating menu and returns focus to the button that opened it.
- With reduced motion, entrances fade in place and numbers, charts and panels skip their movement.

## Rules

- Copy `ad.css` verbatim. Fix or extend in `app.css`, scoped under `.obsidian-analytics-dashboard`.
- One `PageHead` per page; the sidebar label and the page title should match.
- One primary button (`btn btn-primary`) per area. Secondary: `btn`. Low emphasis: `btn btn-quiet`. Row actions:
  `btn-details`. Destructive: `btn btn-danger`, behind a confirm step.
- Forms: `fields` grid of `label.field` (label text in `field-label`, help in `field-hint`, errors in `field-error`
  with `aria-invalid` on the input). Mark required fields with `<span className="req">*</span>`.
- After every action, say what happened in a `Flash` ("Order SO-0142 created for Bharat Plastics.").
- Empty lists say what to do next (`empty-row` with a link), never just "No data".
- Keep `LICENSE-ObsidianUI` with the copied files; the original is MIT and asks for the notice.

## Verify before you say it is done

1. `npx tsc --noEmit`, `npx eslint .`, `npm run build` all pass. Next 16's lint is strict about `setState` in effects;
   the frame's one exception has a comment explaining it.
2. Open every route at about 1440 px and at 390 px. Check there is no sideways scroll:
   `document.documentElement.scrollWidth - innerWidth` must be 0, and nothing inside `main` should scroll sideways
   except tables.
3. Check alignment by measuring (`getBoundingClientRect`), not by eye: the brand mark, menu icons and avatar share one
   centre line; neighbouring cards have the same top and title height; figures, pills and buttons in a list sit in
   straight columns from row to row. `app.css` handles all of this for the built-in parts, so check what you add.
4. Wait about 2 seconds after load before judging a screenshot: numbers roll and charts grow in for ~1.5 s.
5. Open a details panel, switch to dark mode, reload (dark must stay without a white flash), check the console has
   no errors.

## Credits

Frame, rail, tokens, rolling numbers, sparkline, stacked bars, ranked rows, details panel and tooltips: ObsidianUI
analytics-dashboard block by Atharvsinh (MIT, `LICENSE-ObsidianUI`). Generic frame, area chart, donut, meter, pills,
forms, tables, row lists, phone fixes and the screen patterns: added for this skill.
