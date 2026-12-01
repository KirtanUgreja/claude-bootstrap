---
name: soham-ui
description: "Build or restyle web app screens in the Soham ERP look with its emerald skin: a white glass top bar of main functions (Desktop, Transactions, Masters, Reports, Utility, Settings) with department fly-out menus and short form IDs, a Ctrl+K Go-to palette, a Desktop with a greeting, KPI tiles and work queues, rounded shadowed cards, emerald gradient actions and screen banners, list, record and form screens, icon-plus-word status pills, a phone tab bar, and light, dark and night themes in Plus Jakarta Sans with IBM Plex Mono IDs. Use it whenever the user says soham-ui, erp-ui, soham UI, our ERP look or the same UI as the ERP, and whenever they ask to build, design or restyle the frontend, screens or layout of an ERP, CRM, inventory, accounting, HR, clinic, school, admin panel, back office or any internal records-and-workflow tool (orders, invoices, approvals, masters, reports), in any stack: plain HTML, Django, Flask, Rails, Laravel, React, Next.js, Vue or Svelte. Skip it when the project already has its own design system or the user asks for a different look, and for marketing sites, landing pages, games and native mobile apps."
---

# soham-ui

Our ERP's interface, packaged for reuse, in two layers:

- `soham.css` is the structure: one bar of main functions across the top, fly-out menus, Go to, keyboard, tables,
  forms, records, status labels, three themes. It is built for people who work in the app all day.
- `emerald.css` is the skin on top, the look of our current ERP (the Acme Fabrics build, Dec 2026): a green-
  tinted canvas, white cards with 18 px corners and soft shadows, a white glass bar, emerald gradient on the primary
  action and the current menu entry, every screen title in a gradient banner, a Desktop that greets the user and
  shows KPI tiles with coloured icon chips above the work queues, status pills, and a floating tab bar on phones.
  Plus Jakarta Sans for text; identifiers stay IBM Plex Mono.

Always load both, emerald after soham. Use soham.css alone only when the user asks for the plain, older soham look
(dark navy bar, blue ink, flat sheets).

The files in `assets/` are the real thing, the same CSS and behaviour as the ERP. Copy them; don't re-create the
look from memory or with another UI kit. The details are what make it feel right: input edges at exactly 3:1
contrast, status icons, a bar that gives up space in a fixed order as the window narrows, shadows that stay soft.

## What's here

| File | What it is | How to use it |
|---|---|---|
| `assets/soham.css` | The structure: base tokens for light, dark and night, and every component | Copy verbatim. Never edit it; brand changes go in emerald.css. |
| `assets/emerald.css` | The skin: emerald tokens for light and dark, cards, banners, KPI tiles, pills, tab bar, Plus Jakarta Sans | Copy verbatim and load it right after soham.css. Change only the brand tokens (see "Your brand"). |
| `assets/soham.js` | Shell behaviour: theme, menus and drawer, current screen and current phone tab, Back, status labels, Go-to palette, keys, help, clickable rows | Copy verbatim and load it at the end of `<body>`. Edit only the `KIND` status words and `ACRONYM`. |
| `assets/shell.html` | The page frame (bar, `.top` row, phone tab bar, dialogs, icon sprite) with the Desktop (greeting, KPI tiles, queues) as its body. It works when opened in a browser | The base layout of every signed-in page. |
| `assets/fonts/` | Plus Jakarta Sans (variable, Latin) and IBM Plex Sans and Mono (Latin-1), woff2, SIL OFL licences | Serve from `fonts/` next to the CSS; keep both OFL files with them. |
| `references/screens.md` | Markup for list, document, record, form, action, report, index and sign-in pages; the small parts; rules for dates, numbers and words | Read it before building screens. |

## Workflow

### 1. Map the app onto the frame

Before writing markup, write this down (in your reply or a comment), because every later step reads from it:

- **Main functions**, the bar, in this order: Desktop · Transactions · Masters · Reports · Utility · Settings.
  Transactions are the day-to-day records people create and move along (orders, invoices, tickets, visits). Masters
  are the reference data those records point at (customers, items, price lists). Reports only read. Utility holds
  tools (find, import, pending documents, all screens). Settings holds users, access and configuration. Keep these
  names for business software; in other domains you may rename one (Masters → Lists, Transactions → Work), but keep
  the split and the order, and leave out a function that would be empty.
- **Departments** inside each function, named the way the organisation works (Sales, Purchase, Stores, Accounts),
  each with an icon from the sprite. A function whose only department has its own name lists its screens directly.
- **Screens**, each with a short **form ID**: 2–6 capitals, mnemonic (SO, PO, GRN, CUST; reports SR01). People type
  them into Go to and see them in the menus and in the chip beside the title. Keep them even in a small app: a
  shortcut for daily users that costs nothing.
- **One registry** of screens (ID, title, URL, department, function, who may open it). The menus, Go to, the chip,
  "All screens" and the Desktop tiles are all generated from it, filtered on the server by the user's rights. A
  menu written out by hand twice drifts.
- **Desktop**: a greeting ("Good morning, Priya" + one line on today), then 3–5 **KPI tiles** per role (the number,
  a note saying why it matters, an icon chip coloured by the news: green good, red needs action, amber watch, blue
  neutral; each links to the list behind it), then the **work queues**: what each role has to act on (waiting for
  your approval, overdue, below re-order level, due this week). The queues are the point: people open the app to
  work. At most one or two small charts may sit between KPIs and queues; the rest go in Reports.
- **Phone tabs**: the 3–5 jobs people do most on a phone (Home first, Go to or the most-used action last).
- **Statuses** of every record type, each mapped to a kind: done-ok, ok, warn (pending), hold, test (in progress),
  bad, done-bad, done-grey (expired, obsolete), or neutral (draft, closed). Add any missing words to `KIND`.

### 2. Install the kit

Copy `soham.css`, `emerald.css`, `soham.js` and `fonts/` into the project's static files, with `fonts/` beside the
CSS (both stylesheets load `fonts/…` relative to themselves). Then, by stack:

- **Server-rendered** (Django, Flask or Jinja, Rails, Laravel, Express templates, PHP): `shell.html` becomes the base
  layout. The menu markup becomes a loop over the registry; user, location and environment badge come from the
  session; messages render as `<p class="flash ok|warning|error" role="status">` first in `<main>`. Add `data-post`
  to `<html>` on any response to a POST, so the reload after a restore from the browser cache never re-sends a
  form. With no static file server, inline the CSS in a `<style>` (as the ERP does) and make the font URLs absolute.
- **Static prototype** (a few .html files): put the four assets next to the pages, link Desktop to `index.html`
  and each screen to its file. soham.js finds the home page by the Desktop link's href, so it must not stay `?`.
- **React, Next.js, Vue, Svelte**: import `soham.css` then `emerald.css` once, globally, after any reset. It styles elements and
  attributes (`form[method=post] button`, `table`, `dialog`), so it has to stay global: no CSS modules, no Tailwind
  rewrite. The root layout renders the frame with the same DOM and class names. Port soham.js instead of loading it:
  the theme script stays inline in the document head; a `<Status>` component computes class, `data-i` and text from
  the same `KIND` table; menus, drawer, palette and keys become handlers in the layout; current screen, breadcrumb
  and Back are recomputed on every route change; a `<TabBar>` sets `aria-current="page"` on the current tab. In
  Next.js you may load Plus Jakarta Sans with `next/font` instead of the woff2: give it `variable: "--font-jakarta"`
  and set `--font: var(--font-jakarta), system-ui, sans-serif` in emerald.css. Give saving forms `method="post"` (harmless with preventDefault) so
  their button turns primary, or use `className="btn primary"`.
- **Tailwind already in the project**: load soham.css after Tailwind's base layer and keep utility-styled components
  out of soham screens.

### 3. Build the frame

Start from `shell.html` and change content only: the brand (the mark holds 1–2 initials; its small line is location
· financial year, or whatever tells people where they are), the menus, the phone tabs, the user card, the environment badge (only
outside production: TEST, UAT, DEMO) and the help dialog's keys. Drop what the app doesn't have: the location switch
for a single site, the Sign tool without approvals, record tools that don't apply. Page titles read
"Screen — Brand"; the breadcrumb takes the part before the dash.

### 4. Build the screens

Pick the pattern from `references/screens.md` for each screen: list, document (has a lifecycle and approvals),
record (an operational thing: customer, patient, machine), form, action page, report, index, sign-in. Compose from
those classes; a screen should need no CSS of its own. When something truly new is needed, build it from the tokens
(`var(--…)`, including emerald's `--card`, `--glow`, `--grad` and `--c-*` chip colours) and the existing scale
(radii 10 px for controls and 18 px for cards, 36 px controls, `.875rem` table text) in a `<style>` on that page.

### 5. Check it in a browser before calling it done

Open the pages (agent-browser, Playwright, or the user's browser) and confirm:

- Light, dark and night all read well (night is soham's dim warm theme with the glow and gradients turned off); no
  colours outside soham.css and emerald.css (`grep -rnE "#[0-9a-fA-F]{3,8}\b"` over the
  templates finds none, apart from `href="#…"` anchors).
- At 1600, 1280, 1000 (drawer) and 390 px wide, the bar gives up space step by step and nothing scrolls sideways
  except a wide table inside its `.wrap`. At 390 px the tab bar floats at the bottom and covers nothing. Six functions fit at 1530 px; with more or longer ones, re-measure the
  bar's breakpoints in soham.css (the order of what drops stays the same).
- Ctrl/⌘ K opens Go to, and a form ID plus Enter opens that screen; F1 opens help; Ctrl/⌘ S saves the form;
  Alt ↑ / ↓ moves between records; Esc closes menus.
- Every status shows an icon and a word; every table has an empty-state row; numbers are right-aligned; identifiers
  are mono.
- One h1 per page, a label on every control, visible focus, the frame hidden in print preview, no console errors.

## The rules that make the look

The reasons behind the CSS. Follow them in anything you add.

- **Type.** Plus Jakarta Sans: body 15 px, tables 14 px, labels 13–14 px; h1 30 px (34 px greeting) at 800 with
  tight tracking, h2 at 700; KPI numbers 32 px at 800; table headers 11 px small caps. Every identifier (document
  number, code, form ID) is IBM Plex Mono with a slashed zero: people read them aloud and type them back, and an O
  read as 0 is an expensive mistake.
- **Colour.** Tokens only. Emerald ink (`--ink`) means "you can act on this" or "you are here": links, focus, the
  current lifecycle step. The emerald gradient (`--grad`) with its glow marks the one primary button, the current
  bar function, the current phone tab and the avatar; `--grad-hero` is only for screen banners. Status colours mean
  status and nothing else; the soft `--c-*` chips only colour KPI icons. Everything else is green-tinted greys:
  white cards on a pale green canvas.
- **Status** is always icon + word + colour in a soft pill, never colour alone. Final states (released, paid,
  rejected, expired) are solid; the rest are tinted. Write `<span class="status">PARTLY_PAID</span>` and the label
  does the rest.
- **Layout.** The bar, then the `.top` row (Back · department / screen · form-ID chip · record tools), then `<main>`
  at full width: tables need the width, and forms cap themselves at 80 rem. Every screen except the Desktop opens
  with its title in `<div class="head">` (h1, form ID or status, actions), which the skin turns into the gradient
  banner. No left sidebar. The bar's fly-outs are the navigation; below 1080 px the same lists become a drawer, and
  below 640 px the tab bar adds the main jobs at the bottom.
- **Cards.** Panels, KPI tiles, table `.wrap`s and key facts are white cards with 18 px corners and the soft `--card`
  shadow instead of borders; cards in a row share one height. Still 36 px controls (44 px on touch), 9 × 13 px table
  cells and 10 px control corners. One level of cards: never cards inside cards.
- **Tables are the main surface.** Each sits in a `.wrap`: header on `--sheet-2`, hover tint, numbers `.num`, a
  second line in `<small>`. The first column links to the record, the whole row is clickable (`tr[data-href]`), an
  empty table says so in plain words with the next step, and long lists are capped with a note to narrow the search.
- **Forms are pages**, never modals. Label above field; the red star comes from `required`; help and errors go under
  the field, and problems that belong to no single field go in a red box on top. One primary button: a POST form's
  own submit gets the emerald gradient automatically, the rest are `quiet`, destructive ones `danger` (`danger solid` on the confirming
  page). The footer says what saving does and shows `Ctrl S`.
- **Records.** Title banner = number or name + status, actions to the right of it, one `.sub` line, a lifecycle
  for documents, 3–7 key facts as small cards (label over value), "Next steps" buttons for what is allowed now (decided on the
  server), all fields in a `table.kv`, then lines, related records, signatures and history.
- **Consequential actions** get their own page or the signing panel: what the action does, the fields it needs, a
  password if it is signed, and a button that names it ("Approve", "Cancel order"), never "Submit" or "OK". Never the
  browser's `confirm()`.
- **Messages.** After every action a flash at the top of `<main>` says what happened in a full sentence; a warning
  comes before a consequential save. No toasts.
- **Keyboard first.** Ctrl/⌘ K or F9 Go to, F1 help, Ctrl/⌘ S save, Alt N new, Alt ↑ / ↓ previous and next record,
  Alt F find, arrow keys through the menus. The help dialog lists them.
- **Back** is the app's own button: it reopens the previous page fresh, so it shows what is saved now, and skips
  forms already submitted.
- **Accessibility.** Skip link, one h1, a label on every control (`.vh` hides it visually), `aria-expanded` on menus,
  `aria-current` on the current screen, tab and step, visible focus, WCAG AA contrast in all three themes (white
  on `--grad` is 4.5:1 at the centre; the banner's left end is 3.8:1, enough for its 30 px title but not for small
  text, so small banner text sits on the darker right; the mint `#34d399` is only for glows, never under text), 44 px targets on touch, reduced motion turns off the entrance
  animation and the KPI lift.
- **Print.** The frame and tab bar hide themselves, banners print flat, and print is always light. Records that leave the building get a print view.

## Your brand

Emerald is the look the team chose; keep it unless asked. To rebrand, change only these tokens, in the light and
dark blocks of emerald.css: `--ink`, `--ink-2`, `--ink-wash`, `--ink-line`, `--primary`, `--primary-2`, `--sel`,
`--focus-ring`, `--mark-bg`, `--grad`, `--grad-hero`, `--glow`, and the tint of `--bench`, `--sheet-2`, `--hover`,
`--rule*` and `--text*` (keep their lightness, move their hue). Keep the status colours and the `--c-*` chip
colours; people learn them. Then check contrast: text and ink on `--sheet` at least 4.5:1, white on both ends of
`--grad` and `--grad-hero` at least 4.5:1 for small text (3:1 for the banner's 30 px title), `--bar-fg` on `--bar`
at least 4.5:1, `--edge` at least 3:1. Change the typeface only if the brand requires it: swap `--font` and the
`@font-face` rule in emerald.css; keep Plex Mono for identifiers.

## Don't

- Rebuild the styles with another kit (Bootstrap, MUI, shadcn, Tailwind utilities) or "improve" them. Copy the CSS.
- Add a sidebar, a marketing hero, a chart dashboard as the home page, cards inside cards, illustrations or emoji.
- Put gradients anywhere but the primary button, the current bar function and tab, the mark, the avatar and the
  screen banner. More than one gradient button per screen means the screen has more than one primary action.
- Put forms in modals or confirmations in toasts. Dialogs are for help and Go to.
- Hard-code colours or fonts in a screen, or show a status by colour alone.
- Paginate with page-number widgets or infinite scroll. Cap the list and say so.

Source: soham.css is the Acme Health ERP (`erp/core/templates/core/_app.css` and `base.html`), Nov 2026; emerald.css
is the Acme Fabrics ERP demo (`demo/app/emerald.css`), Dec 2026, minus its demo-only screens (quote calculator,
weighing scale, charts, guided tour) and plus the KPI tile base styles. Changed in the soham.css port:
generic comments, a relative font path, the Desktop styles moved into the stylesheet, the checkbox field width, and
the focal queue count using `--primary` so it keeps its contrast in dark and night.
