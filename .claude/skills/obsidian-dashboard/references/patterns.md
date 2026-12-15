# Screen patterns and class reference

Contents: [Overview](#overview-screen) · [List + details panel](#list-screen-with-the-details-panel) ·
[Form with live figures](#form-with-live-figures) · [Ranked / to-do rows](#row-lists) · [Table](#table) ·
[Chat / assistant](#chat--assistant-page) · [Settings](#settings) · [Empty, loading, errors](#empty-loading-and-errors) ·
[Class reference](#class-reference) · [Tokens](#tokens) · [Motion](#motion) · [Accessibility](#accessibility-already-handled)

All examples assume the imports from `components/bits.tsx`, `components/charts.tsx`, `components/ad/ui.tsx` and
`useFrame` from `components/AppFrame.tsx`, and `type CSSProperties` from React for the `--i` style.

## Overview screen

![Overview](img/overview.png)

The first screen after login: a greeting, 4 metric cards, 2 rows of 2 chart cards, then lists of what needs
attention. Full working file: `assets/app/page.tsx`.

```tsx
<div className="page-content">
  <PageHead title={`Good morning, ${firstName}`} sub={`Here is how ${company} is doing today · ${today}`}>
    <button className="btn btn-primary press">New order</button>
  </PageHead>
  <Stats items={kpis} />
  <div className="overview-grid">{/* wide chart card */}{/* ranking or donut card */}</div>
  <div className="overview-grid">{/* … */}</div>
  <section className="block enter" style={{ "--i": 5 } as CSSProperties} aria-labelledby="h-todo">
    <div className="block-head">
      <h2 id="h-todo" className="block-title"><Bell size={15} /> Needs you today · {items.length}</h2>
      <Link href="/orders" className="link-more">All orders <ArrowRight size={14} /></Link>
    </div>
    <ul className="pr-list">{/* rows, see Row lists */}</ul>
  </section>
</div>
```

- Greeting by time of day (`< 12` morning, `< 17` afternoon, else evening) and today's date in the subtitle.
- Order the metric cards by what the owner checks first: money in, stock/work, money owed, margin/quality.
- A `block` is a titled section without a card background: use it for lists under the charts.

## List screen with the details panel

![List with panel](img/orders-panel.png)

Search + status tabs, rows that open the right-hand panel, optional table and form. Full file: `assets/app/orders/page.tsx`.

```tsx
const { openDetails, shownId } = useFrame();

const open = (o: Order) => openDetails({
  id: o.id,                                   // same id = just re-show; new id = cross-fade to it
  title: `Order ${o.id}`,
  body: <>
    <Pill value={o.status} />
    <h2 className="details-title">{o.item}</h2>
    <dl className="kv">
      <div><dt>Customer</dt><dd>{o.customer}</dd></div>
      <div><dt>Amount</dt><dd>{rs(o.amount)}</dd></div>
    </dl>
    <Disclosure title="Next step"><p>Weigh the rolls, then load the truck.</p></Disclosure>
  </>,
  onAsk: async (q) => (await fetch("/api/ask", { method: "POST", body: JSON.stringify({ q, id: o.id }) })).text(),
  askPlaceholder: "Ask about this order",
});

<div className="toolbar enter" style={{ "--i": 2 } as CSSProperties}>
  <label className="search">
    <SearchIcon size={15} className="search-icon" />
    <span className="sr-only">Search orders</span>
    <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search orders" />
  </label>
  <Segmented label="Status" options={TABS} value={tab} onChange={setTab} />
</div>

<ul className="pr-list">
  {rows.map((o) => (
    <li key={o.id} className="pr-row">
      <Badge text={o.customer} size={40} />
      <div className="pr-text">
        <p className="pr-title">{o.customer} · {o.item}</p>
        <p className="pr-sub"><span className="mono">{o.id}</span> · {o.city}</p>
      </div>
      <div className="row-fig">{rs(o.amount)}</div>
      <Pill value={o.status} />
      <button className="btn-details press" aria-pressed={shownId === o.id} onClick={() => open(o)}>Details</button>
    </li>
  ))}
</ul>
```

- The panel body is free content. Good parts: a `Pill`, a `details-title`, a `kv` list of facts, `Disclosure`
  sections, a `link-more` to the next step.
- `onAsk` gets the question; the row is in scope in the closure. Return a string or a promise. Leave it out to hide
  the ask box. A "thinking" shimmer shows while it waits.
- The panel starts hidden on every load; the header gets a "Show details" button once something was opened.
- Tabs: `Segmented` options are `{ id, label }`, `as const` so `id` is a union type.

## Form with live figures

A two-column form: inputs on the left, a sticky card of figures that update as the user types on the right, primary
button at the bottom of that card. Stacks to one column below 860 px.

```tsx
<form onSubmit={submit} className="split">
  <section className="card enter" style={{ "--i": 2 } as CSSProperties} aria-label="Order details">
    <div className="fields">
      <label className="field">
        <span className="field-label">Customer <span className="req">*</span></span>
        <select value={f.customer} onChange={…} required>…</select>
        <span className="field-hint">Transporter on file: VRL Logistics</span>
      </label>
      <label className="field">
        <span className="field-label">Rate (₹ per kg) <span className="req">*</span></span>
        <input inputMode="decimal" value={f.rate} onChange={…} aria-invalid={!rateOk} required />
        {!rateOk && <span className="field-error">Enter a rate above zero.</span>}
      </label>
    </div>
    <Segmented label="Order basis" options={[{ id: "rolls", label: "By roll count" }, { id: "kg", label: "By weight" }]} value={f.basis} onChange={…} />
    <h2 className="section-title">Recipe</h2>
    <div className="table-wrap"><table className="table">…</table></div>
    <p className="note">Why this matters, in one line.</p>
  </section>

  <aside className="card enter" style={{ "--i": 2.5 } as CSSProperties} aria-labelledby="calc-h">
    <h2 id="calc-h" className="card-title">Live figures</h2>
    <div className="big"><Digits value={kg(perRoll)} /> <small>per roll</small></div>
    <dl className="kv wide">
      <div><dt>Order value</dt><dd><b>{rs(total)}</b></dd></div>
      <div><dt>Margin</dt><dd className={margin < 0 ? "loss" : "gain"}>{rs(margin)}/kg</dd></div>
    </dl>
    {margin < 0 && <Flash kind="error">Below cost. Raise the rate.</Flash>}
    <div className="btn-row"><button type="submit" className="btn btn-primary press" disabled={!valid}>Create order</button></div>
  </aside>
</form>
```

- `fields` is a 2-column grid (1 column on phones). Selects get a drawn chevron; inputs and selects share a height.
- Show "—" for a figure while the input is blank or mid-typing, never `NaN` or a false error.
- `kv wide` lets long values wrap and draws a hairline between facts.
- `gain` / `loss` colour a figure green / red; always keep the sign or word too.

## Row lists

Two row styles from `ad.css`:

| Class | Looks like | Use for |
|---|---|---|
| `pr-list` > `pr-row` | Flat rows, hover tint, badge + text + figure + pill + button | Lists on an overview or list screen |
| `review-list` > `review-row` | Each row its own soft card | Work queues: leads, bills, jobs. Add `fresh` (accent ring, new), `late` (red edge), `rush-row` (violet ring) |

Inside a row: `pr-text` (or `review-main`) with `pr-title` + `pr-sub` (or `review-meta`), `row-fig` (right-aligned
figure with an optional `<small>` under it), `row-acts` (buttons and pills, pushed right), `specs` with `tag` chips.
An alert row: `<span className="status-dot" data-kind="bad"><Wallet size={16} /></span>` as the leading icon
(`data-kind`: `open` blue, `ok` green, `bad` red, `review` amber, `merged` green).

Keep columns straight: a status `Pill` in a `pr-row` gets one shared width from `app.css`, so `row-fig` before it lines up.
When buttons in `row-acts` have different words per row, give them one `min-width` too.

## Table

```tsx
<div className="table-wrap"><table className="table">
  <thead><tr><th>Order</th><th>Customer</th><th className="hide-sm">Item</th><th className="num">Amount</th><th>Status</th></tr></thead>
  <tbody>{rows.map((o) => <tr key={o.id}><td className="mono">{o.id}</td>…<td className="num">{rs(o.amount)}</td><td><Pill value={o.status} /></td></tr>)}</tbody>
  <tfoot><tr><td colSpan={2}>Total</td><td className="hide-sm" /><td className="num">{rs(total)}</td><td /></tr></tfoot>
</table></div>
```

- `num` right-aligns with tabular figures; `mono` for IDs, barcodes, codes.
- `hide-sm` hides a column below 620 px page width; hide the least important ones so the rest fit.
- The wrapper scrolls sideways inside itself if still too wide; the page never does.
- Empty: `<tr className="muted-row"><td colSpan={n}>Nothing loaded yet. Scan the first roll.</td></tr>`.

## Chat / assistant page

```tsx
<div className="chips">{SAMPLES.map((s) => <button key={s} className="btn press" onClick={() => ask(s)}>{s}</button>)}</div>
<ul className="chat" aria-live="polite">
  {msgs.map((m, i) => <li key={i} className={m.role /* "q" | "a" */}>{m.note && <small>{m.note}</small>}{m.text}</li>)}
  {busy && <li className="a muted"><span className="shimmer">Working it out…</span></li>}
</ul>
<form className="composer ask-composer" data-has-value={!!q.trim()} onSubmit={…}>
  <label htmlFor="q" className="sr-only">Your question</label>
  <input id="q" className="composer-input" value={q} onChange={…} placeholder="e.g. How much stock is older than 90 days?" />
  <div className="composer-row"><span className="chip"><Sparkles size={15} />Ask</span>
    <button type="submit" className="send press" aria-label="Ask" disabled={!q.trim()}><ArrowUpIcon size={15} /></button></div>
</form>
```

Answer from the user's own data on the server; keep keys server-side. `small` above an answer says where it came from.

## Settings

`assets/app/settings/page.tsx`: cards in a `settings-stack`, each `setting-row` = title + detail on the left, a
`switch` or `swatches` on the right. Destructive settings (reset, delete) use a two-step button: first click shows
"Yes, reset everything" (`btn btn-danger`) and Cancel.

## Empty, loading and errors

- **Loading:** client pages that wait for local data return `null` until ready; the entrance animation covers the gap.
  For slow fetches, show the page head and a `note` "Loading orders…"; no spinners.
- **Empty list:** `<li className="empty-row">No orders yet. <Link className="link-more" href="/quote">Make a quotation</Link></li>`.
- **Blocked step:** `<Flash kind="warning">No rolls are ready to load yet. <Link href="/weigh">Weigh rolls</Link> first.</Flash>`
  plus a primary button that fixes it.
- **Action result:** `<Flash>` (ok), `<Flash kind="warning">` (done, but look), `<Flash kind="error">` (not done).
  Say what happened and to what: "Bill SINV-0408 made from the challan. A copy went to the customer."

## Class reference

Everything is scoped under `.obsidian-analytics-dashboard` (the `AppFrame` root).

| Area | Classes |
|---|---|
| Page | `page-content`, `page-head`, `page-title`, `page-sub`, `head-actions`, `section-title`, `note`, `block`, `block-head`, `block-title`, `link-more` |
| Cards | `card`, `card pad`, `card-head`, `card-title`, `card-aside`, `overview-grid`, `split` (form + sticky figures), `facts` (dl strip of small fact tiles), `big` |
| Metrics | `stats`, `stats five`, `stat`, `stat-label`, `stat-icon`, `stat-row`, `stat-value`, `stat-note`, `delta[data-good]`, `spark` |
| Charts | `chart`, `chart-grid`, `chart-cols`, `bar-wrap`, `bar`, `bar-seg`, `chart-label`, `legend`, `area-chart`, `donut`, `meter`, `leaders`, `leader`, `share`, `share-fill`, `progress` |
| Buttons | `btn`, `btn btn-primary`, `btn btn-quiet`, `btn btn-danger`, `btn-details` (+`aria-pressed`), `icon-btn`, `press` (scale on click), `btn-row`, `chips`, `kbd` |
| Forms | `fields`, `field`, `field-label`, `field-hint`, `field-error`, `req`, `check`, `search`, `search-icon`, `toolbar`, `seg` (via `Segmented`), `switch`, `swatches`, `swatch` |
| Lists | `pr-list`, `pr-row`, `pr-text`, `pr-title`, `pr-sub`, `review-list`, `review-row` (+`fresh`, `late`, `rush-row`), `review-main`, `review-meta`, `row-fig`, `row-acts`, `specs`, `tag`, `badge badge-add`, `badge badge-del`, `status-dot[data-kind]`, `empty-row` |
| Table | `table-wrap`, `table`, `num`, `mono`, `hide-sm`, `muted-row` |
| Status | `pill app-pill[data-tone]` (via `Pill`), `flash ok|warning|error` (via `Flash`), `gain`, `loss`, `muted` |
| Panel | `details`, `details-title`, `kv`, `kv wide`, `acc` (via `Disclosure`), `thread`, `msg-user`, `msg-assistant`, `composer`, `shimmer` |
| Chat | `chat`, `chat li.q`, `chat li.a`, `ask-composer`, `composer-input`, `composer-row`, `chip`, `send` |
| Tooltips | `has-tip` + `data-tip`, with `tip-top`, `tip-below`, `tip-right`, `tip-end`, `tip-at-start`, `tip-at-end` |
| Motion | `enter` + `--i`, `swap-in`, `sr-only` |

## Tokens

From `ad.css` (do not edit there; override in `app.css` under `.obsidian-analytics-dashboard`):

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ad-ink` | `24 24 27` | `255 255 255` | Every text, border and fill is `rgb(var(--ad-ink) / alpha)` |
| `--text`, `--text-2`, `--text-3` | ink 92 / 62 / 42 % | same | Body, secondary, faint |
| `--fill-1`, `--fill-2` | ink 5.5 / 8 % | same | Card and track fills |
| `--accent` | set by `AppFrame` | same | Primary, selections, single-series charts |
| `--ad-surface` | `#fff` | `#1a1a18` | Raised surfaces (bubbles, menus) |
| `--duration-quick / fast / slow` | 150 / 250 / 400 ms | | Transitions |
| `--ease-out-strong`, `--ease-smooth-out` | | | Entrances and panel moves |
| `--rail-w-compact`, `--rail-w-open`, `--details-w` | 54 / 180 / 360 px | | Frame sizes |

Added in `app.css`: `--ok`, `--warn`, `--danger`, `--info`, `--hold` (status colours, with dark variants) and
`--mono-font`.

## Motion

- Page entrance: `enter` blocks fade up 300 ms, `--i × 90 ms` apart; slower on first load while the frame lands.
- Numbers: `Digits` rolls each digit like a slot reel after its card lands (`delay`), and spins from the old to the
  new value when it changes later.
- Charts: bars grow from the bottom, lines reveal left to right, donut segments sweep, meters and share bars fill.
- Panel: slides in; switching items cross-fades (`out` → `pre` → `in`).
- Sidebar: one pill slides to the active item; labels slide out when expanded.
- All of it stops under `prefers-reduced-motion: reduce`.

Do not add motion libraries or other entrance effects; one consistent motion language is part of the look.

## Accessibility (already handled)

- Rail links have `aria-label` + `aria-current="page"`; tooltips repeat the label on hover and focus.
- Panel: `aside` labelled by its title, `inert` while hidden, Escape closes it and returns focus.
- `Segmented` is a `radiogroup` with arrow-key support; `Switch` is `role="switch"`.
- Charts: `figure role="img"` with every value in `aria-label`; meters are `role="meter"`.
- Status never by colour alone (`Pill` has an icon and a word). Flash messages use `role="status"` / `role="alert"`.
- Keep it that way: label every icon-only button, keep text at least 12 px, give every input a visible label.
