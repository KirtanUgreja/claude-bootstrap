---
name: soham-ui
description: "Build or restyle web app screens in the Soham ERP look: a dark navy bar of main functions (Desktop, Transactions, Masters, Reports, Utility, Settings) with department fly-out menus and short form IDs, a Ctrl+K Go-to palette, a Desktop of work queues, dense list, record and form screens, icon-plus-word status labels, and light, dark and night themes in IBM Plex. Use it whenever the user says soham-ui, erp-ui, soham UI, our ERP look or the same UI as the ERP, and whenever they ask to build, design or restyle the frontend, screens or layout of an ERP, CRM, inventory, accounting, HR, clinic, school, admin panel, back office or any internal records-and-workflow tool (orders, invoices, approvals, masters, reports), in any stack: plain HTML, Django, Flask, Rails, Laravel, React, Next.js, Vue or Svelte. Skip it when the project already has its own design system or the user asks for a different look, and for marketing sites, landing pages, games and native mobile apps."
---

# soham-ui

Our ERP's interface, packaged for reuse: white sheets on a grey bench, one dark bar of main functions across the
top, blue ink on everything you can act on, colour kept for status. It is built for people who work in the app all
day (dense, quiet, keyboard-first), not for a sales demo.

The files in `assets/` are the real thing, the same CSS and behaviour as the ERP. Copy them; don't re-create the
look from memory or with another UI kit. The details are what make it feel right: Plex's heavier Text cut on white,
input edges at exactly 3:1 contrast, status icons, a bar that gives up space in a fixed order as the window narrows.

## What's here

| File | What it is | How to use it |
|---|---|---|
| `assets/soham.css` | The design system: tokens for light, dark and night, and every component | Copy verbatim. Change only the brand tokens (see "Your brand"). |
| `assets/soham.js` | Shell behaviour: theme, menus and drawer, current screen, Back, status labels, Go-to palette, keys, help, clickable rows | Copy verbatim and load it at the end of `<body>`. Edit only the `KIND` status words and `ACRONYM`. |
| `assets/shell.html` | The page frame (bar, `.top` row, dialogs, icon sprite) with the Desktop as its body. It works when opened in a browser | The base layout of every signed-in page. |
| `assets/fonts/` | IBM Plex Sans and Mono, Latin-1 woff2, SIL OFL licence | Serve from `fonts/` next to the CSS; keep `OFL.txt` with them. |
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
- **Desktop queues**: what each role has to act on (waiting for your approval, overdue, below re-order level, due
  this week). The home page is a to-do list, not a chart dashboard: people open the app to work. Charts go in Reports.
- **Statuses** of every record type, each mapped to a kind: done-ok, ok, warn (pending), hold, test (in progress),
  bad, done-bad, done-grey (expired, obsolete), or neutral (draft, closed). Add any missing words to `KIND`.

### 2. Install the kit

Copy `soham.css`, `soham.js` and `fonts/` into the project's static files, with `fonts/` beside the CSS (the CSS
loads `fonts/…` relative to itself). Then, by stack:

- **Server-rendered** (Django, Flask or Jinja, Rails, Laravel, Express templates, PHP): `shell.html` becomes the base
  layout. The menu markup becomes a loop over the registry; user, location and environment badge come from the
  session; messages render as `<p class="flash ok|warning|error" role="status">` first in `<main>`. Add `data-post`
  to `<html>` on any response to a POST, so the reload after a restore from the browser cache never re-sends a
  form. With no static file server, inline the CSS in a `<style>` (as the ERP does) and make the font URLs absolute.
- **Static prototype** (a few .html files): put the three assets next to the pages, link Desktop to `index.html`
  and each screen to its file. soham.js finds the home page by the Desktop link's href, so it must not stay `?`.
- **React, Next.js, Vue, Svelte**: import `soham.css` once, globally, after any reset. It styles elements and
  attributes (`form[method=post] button`, `table`, `dialog`), so it has to stay global: no CSS modules, no Tailwind
  rewrite. The root layout renders the frame with the same DOM and class names. Port soham.js instead of loading it:
  the theme script stays inline in the document head; a `<Status>` component computes class, `data-i` and text from
  the same `KIND` table; menus, drawer, palette and keys become handlers in the layout; current screen, breadcrumb
  and Back are recomputed on every route change. Give saving forms `method="post"` (harmless with preventDefault) so
  their button turns primary, or use `className="btn primary"`.
- **Tailwind already in the project**: load soham.css after Tailwind's base layer and keep utility-styled components
  out of soham screens.

### 3. Build the frame

Start from `shell.html` and change content only: the brand (the mark holds 1–2 initials; its small line is location
· financial year, or whatever tells people where they are), the menus, the user card, the environment badge (only
outside production: TEST, UAT, DEMO) and the help dialog's keys. Drop what the app doesn't have: the location switch
for a single site, the Sign tool without approvals, record tools that don't apply. Page titles read
"Screen — Brand"; the breadcrumb takes the part before the dash.

### 4. Build the screens

Pick the pattern from `references/screens.md` for each screen: list, document (has a lifecycle and approvals),
record (an operational thing: customer, patient, machine), form, action page, report, index, sign-in. Compose from
those classes; a screen should need no CSS of its own. When something truly new is needed, build it from the tokens
(`var(--…)`) and the existing scale (radii 3/6/8 px, 36 px controls, `.875rem` table text) in a `<style>` on that
page.

### 5. Check it in a browser before calling it done

Open the pages (agent-browser, Playwright, or the user's browser) and confirm:

- Light, dark and night all read well; no colours outside soham.css (`grep -rnE "#[0-9a-fA-F]{3,8}\b"` over the
  templates finds none, apart from `href="#…"` anchors).
- At 1600, 1280, 1000 (drawer) and 390 px wide, the bar gives up space step by step and nothing scrolls sideways
  except a wide table inside its `.wrap`. Six functions fit at 1530 px; with more or longer ones, re-measure the
  bar's breakpoints in soham.css (the order of what drops stays the same).
- Ctrl/⌘ K opens Go to, and a form ID plus Enter opens that screen; F1 opens help; Ctrl/⌘ S saves the form;
  Alt ↑ / ↓ moves between records; Esc closes menus.
- Every status shows an icon and a word; every table has an empty-state row; numbers are right-aligned; identifiers
  are mono.
- One h1 per page, a label on every control, visible focus, the frame hidden in print preview, no console errors.

## The rules that make the look

The reasons behind the CSS. Follow them in anything you add.

- **Type.** IBM Plex Sans: body 15 px, tables 14 px, labels 13–14 px, h1 24 px and h2 17 px at weight 650. The light
  theme uses Plex's heavier Text cut (450) because Regular looks thin on white; dark themes use 400. Every
  identifier (document number, code, form ID) is Plex Mono with a slashed zero: people read them aloud and type them
  back, and an O read as 0 is an expensive mistake.
- **Colour.** Tokens only. Ink blue (`--ink`) means "you can act on this" or "you are here": links, focus, the primary
  button, the current menu entry, the current lifecycle step. Status colours mean status and nothing else.
  Everything else is greys, white sheets on a grey bench. One accent, no gradients.
- **Status** is always icon + word + colour, never colour alone. Final states (released, paid, rejected, expired)
  are solid; the rest are tinted. Write `<span class="status">PARTLY_PAID</span>` and the label does the rest.
- **Layout.** The bar, then the `.top` row (Back · department / screen · form-ID chip · record tools), then `<main>`
  at full width: tables need the width, and forms cap themselves at 80 rem. No left sidebar. The bar's fly-outs are
  the navigation, and below 1080 px the same lists become a drawer.
- **Density.** 36 px controls (44 px on touch screens), 9 × 13 px table cells, radii 3/6/8 px, hairline rules,
  almost no shadows (only menus and dialogs float). Panels only on the Desktop and index pages. Everything else is
  headings, tables and fields on one sheet, not cards inside cards.
- **Tables are the main surface.** Each sits in a `.wrap`: header on `--sheet-2`, hover tint, numbers `.num`, a
  second line in `<small>`. The first column links to the record, the whole row is clickable (`tr[data-href]`), an
  empty table says so in plain words with the next step, and long lists are capped with a note to narrow the search.
- **Forms are pages**, never modals. Label above field; the red star comes from `required`; help and errors go under
  the field, and problems that belong to no single field go in a red box on top. One primary button: a POST form's
  own submit is blue automatically, the rest are `quiet`, destructive ones `danger` (`danger solid` on the confirming
  page). The footer says what saving does and shows `Ctrl S`.
- **Records.** Title = number or name + status, actions to the right of it, one `.sub` line, a lifecycle for
  documents, 3–7 key facts as label over value, "Next steps" buttons for what is allowed now (decided on the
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
  `aria-current` on the current screen and step, visible focus, WCAG AA contrast in all three themes, 44 px targets
  on touch, reduced motion respected.
- **Print.** The frame hides itself and print is always light. Records that leave the building get a print view.

## Your brand

The navy bar and blue ink are the look the team chose; keep them unless asked. To rebrand, change only these tokens,
in all three theme blocks of soham.css: `--bar`, `--bar-fg`, `--bar-active-fg`, `--mark-bg`, `--mark-fg`, `--ink`,
`--ink-2`, `--ink-wash`, `--ink-line`, `--primary`, `--primary-2`, `--sel`, `--focus-ring`. Keep the status colours;
people learn them. Then check contrast: text and ink on `--sheet` at least 4.5:1, `--bar-fg` on `--bar` at least
4.5:1, `--edge` at least 3:1. Change the typeface only if the brand requires it: swap `--font` and `--mono` and the
`@font-face` rules, and choose one with a heavier text weight for the light theme.

## Don't

- Rebuild the styles with another kit (Bootstrap, MUI, shadcn, Tailwind utilities) or "improve" them. Copy the CSS.
- Add a sidebar, a hero header, a chart dashboard as the home page, cards inside cards, pill buttons, gradients,
  illustrations or emoji.
- Put forms in modals or confirmations in toasts. Dialogs are for help and Go to.
- Hard-code colours or fonts in a screen, or show a status by colour alone.
- Paginate with page-number widgets or infinite scroll. Cap the list and say so.

Source: the Acme Health ERP (`erp/core/templates/core/_app.css` and `base.html`), Nov 2026. Changed in the port:
generic comments, a relative font path, the Desktop styles moved into the stylesheet, the checkbox field width, and
the focal queue count using `--primary` so it keeps its contrast in dark and night.
