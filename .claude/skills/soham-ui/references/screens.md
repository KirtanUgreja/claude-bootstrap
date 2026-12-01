# soham-ui screen patterns

Markup for every screen type. Each block is what goes inside `<main id="main">` of the frame in `assets/shell.html`
(plus, for records, the `.top` row's tools). Class names are the API: they are all defined in `assets/soham.css` (skinned by `assets/emerald.css`),
so a screen needs no CSS of its own. Sample data is a sales/purchase app; swap in your domain.

Contents: 1 List · 2 Document (with approvals) · 3 Record (operational) · 4 Form · 5 Action page · 6 Report ·
7 Index of links · 8 Sign-in · 9 Small parts · 10 Data and words

Every page: `<title>Screen — Brand</title>` (the breadcrumb takes the part before " — "), exactly one `<h1>`, flash
messages first in `<main>`, and the form-ID chip in `.top` (`<span class="fid-chip">SO</span>`).

---

## 1 List

A filter row, a count, one table. The first column is the record's number, in mono, linking to it; the whole row is
clickable. Numbers right-aligned. A second line of detail goes in `<small>` under the main value. Always an empty
row that says what to do next. Long lists are capped and say so: no paging widgets, no infinite scroll.

```html
<div class="head"><h1>Sales orders</h1>
  <div class="head-actions"><a class="btn primary" href="/sales-orders/new" accesskey="n"><svg class="i" aria-hidden="true"><use href="#i-plus"/></svg>New</a></div></div>
<form method="get" class="row" data-no-save>
  <span><label for="q">Customer or order no.</label><input id="q" name="q" type="search" style="width:18rem"></span>
  <span><label for="status">Status</label>
    <select id="status" name="status"><option value="">All statuses</option><option value="SUBMITTED">Submitted</option><option value="APPROVED">Approved</option></select></span>
  <button type="submit">Show</button>
</form>
<p class="muted" style="font-size:.875rem;margin:-.25rem 0 .75rem">128 orders (the first 300 show: narrow the search)</p>
<div class="wrap"><table>
  <thead><tr><th>Order no.</th><th>Date</th><th>Customer</th><th class="num">Amount</th><th>Status</th></tr></thead>
  <tbody>
    <tr data-href="/sales-orders/142"><td><a class="id" href="/sales-orders/142">SO/26-27/0142</a></td><td class="nw">28-11-2026</td>
      <td>Bluegate Retail<small>Mumbai · 6 lines</small></td><td class="num">2,41,300.00</td><td><span class="status">SUBMITTED</span></td></tr>
    <!-- when there are no rows: -->
    <tr><td colspan="5" class="muted">No orders yet. <a href="/sales-orders/new">Create the first one</a>.</td></tr>
  </tbody>
</table></div>
```

- A GET filter form is never "primary" (only POST forms are), so its button stays quiet: that is intended.
- Put the `New` button in `.head-actions` **and** in the `.top` tools (`.btn.primary`, `accesskey="n"`), as the frame does.

## 2 Document (with approvals)

For records that move through a lifecycle and get signed (orders, invoices, vouchers, requests). Title = number +
status. Under it: one `.sub` line, the lifecycle, the header fields, the lines, what you can do, who signed, and the
signing panel.

`.top` tools on a record page (show only those that apply):

```html
<div class="tools" role="toolbar" aria-label="Record tools">
  <span class="recnav"><a href="/sales-orders/141" data-key="prev" title="Previous record (Alt+↑)" aria-label="Previous record"><svg class="i" aria-hidden="true"><use href="#i-chev-l"/></svg></a><output title="Record 12/40">12/40</output><a href="/sales-orders/143" data-key="next" title="Next record (Alt+↓)" aria-label="Next record"><svg class="i" aria-hidden="true"><use href="#i-chev-r"/></svg></a></span>
  <a class="btn" href="/sales-orders/142/print" title="Print"><svg class="i" aria-hidden="true"><use href="#i-print"/></svg><span class="lbl">Print</span></a>
  <a class="btn" href="/sales-orders/142/files" title="Attachments"><svg class="i" aria-hidden="true"><use href="#i-clip"/></svg><span class="lbl">Files</span></a>
  <a class="btn" href="/sales-orders/142/history" title="Audit trail of this record"><svg class="i" aria-hidden="true"><use href="#i-history"/></svg><span class="lbl">Audit trail</span></a>
  <button type="button" class="btn" data-tb="sign" title="Go to the signing section" hidden><svg class="i" aria-hidden="true"><use href="#i-pen"/></svg><span class="lbl">Sign</span></button>
  <a class="btn primary" href="/sales-orders/new" accesskey="n" title="New (Alt+N)"><svg class="i" aria-hidden="true"><use href="#i-plus"/></svg><span class="lbl">New</span></a>
</div>
```

`<main>`:

```html
<div class="head">
  <h1>SO/26-27/0142 <span class="status">SUBMITTED</span></h1>
  <div class="head-actions">
    <a class="btn" href="/sales-orders/142/edit">Edit draft</a><!-- only while it is a draft and yours -->
    <a class="btn" href="/sales-orders/142/print"><svg class="i" aria-hidden="true"><use href="#i-print"/></svg>Print order confirmation</a>
  </div>
</div>
<p class="sub">Version 1 · awaiting stage 2 of 2 · approval round 1 · author Ravi Kumar</p>
<ol class="life" aria-label="Where this document is">
  <li class="done"><i aria-hidden="true"></i>Draft</li>
  <li class="now" aria-current="step"><i aria-hidden="true"></i>Submitted, stage 2</li>
  <li><i aria-hidden="true"></i>Approved</li>
  <li><i aria-hidden="true"></i>Closed</li>
</ol>

<div class="wrap" style="margin-top:1.25rem"><table class="kv"><tbody>
  <tr><th>Customer</th><td>Bluegate Retail, Mumbai</td></tr>
  <tr><th>Order date</th><td>28-11-2026</td></tr>
  <tr><th>Delivery by</th><td>12-12-2026</td></tr>
  <tr><th>Payment terms</th><td>30 days from invoice</td></tr>
  <tr><th>Customer PO</th><td>—</td></tr><!-- no value: an em dash, never blank -->
</tbody></table></div>

<h2>Lines</h2>
<div class="wrap"><table>
  <thead><tr><th>Item</th><th class="num">Qty</th><th>Unit</th><th class="num">Rate</th><th class="num">Amount</th></tr></thead>
  <tbody><tr><td>PK-0107<small>Carton 5-ply, 400 × 300 × 300</small></td><td class="num">2,000</td><td>pcs</td><td class="num">42.50</td><td class="num">85,000.00</td></tr></tbody>
</table></div>

<!-- what the user may do now, decided on the server; links to action pages (section 5). Destructive ones: class="danger" -->
<section class="steps" aria-labelledby="more-h"><h2 id="more-h">More actions</h2><ul class="actions">
  <li><a href="/sales-orders/142/act/deliver">Create delivery note</a></li>
  <li><a href="/sales-orders/142/act/cancel" class="danger">Cancel order</a></li>
</ul></section>

<h2>Signatures</h2>
<div class="wrap"><table>
  <thead><tr><th>Meaning</th><th>Signed by</th><th>Designation</th><th>When (IST)</th><th class="num">Stage</th></tr></thead>
  <tbody><tr><td class="meaning">Submitted</td><td class="signer">Ravi Kumar <em>for Priya Shah</em></td><td>Sales executive</td><td>28-11-2026 10:42</td><td class="num">1</td></tr>
  <!-- none yet: --><tr><td colspan="5" class="muted">Not signed yet.</td></tr></tbody>
</table></div>

<h2>Approval history</h2>
<ul class="plain"><li><span class="status">APPROVED</span> Round 1, stage 1 <span class="muted">— prices checked against the price list</span></li></ul>

<!-- the signing panel: id="sign" makes the Sign tool appear; the button takes the selected action's name -->
<section class="sign" id="sign" aria-labelledby="sign-h">
  <h2 id="sign-h"><svg class="i" aria-hidden="true"><use href="#i-pen"/></svg>Sign an action</h2>
  <p class="muted">Your password is your signature. It records your name, the date and time and the meaning of the action.</p>
  <form method="post" action="/sales-orders/142/act">
    <div class="fields">
      <div><label for="action">Action</label><select id="action" name="action"><option value="approve">Approve</option><option value="reject">Reject</option></select></div>
      <div><label for="username">User ID</label><input id="username" value="priya.shah" disabled></div>
      <div><label for="password">Password (your signature)</label><input id="password" name="password" type="password" autocomplete="current-password" required></div>
      <div class="wide"><label for="remark">Remark <span class="muted">(required to reject)</span></label><textarea id="remark" name="remark" rows="2"></textarea></div>
    </div>
    <button type="submit" data-verb><svg class="i" aria-hidden="true"><use href="#i-pen"/></svg>Sign</button>
  </form>
</section>
```

No approvals in the app? Drop the lifecycle stages you don't have, the Signatures table and the signing panel; keep
the rest. The lifecycle can be any 3–6 states (`done` before, `now` with `aria-current="step"`, plain after).

## 3 Record (operational)

For things that are not approved documents: a customer, a stock lot, a machine, a ticket, a patient. Key facts as
label-over-value, warnings as a flash, a pass/fail gate when something must be checked before the next step, next
steps as buttons, related lists side by side, then the detail tables.

```html
<div class="head">
  <h1>Bluegate Retail <span class="status">ACTIVE</span> <span class="status">ON_HOLD</span></h1>
  <div class="head-actions"><a class="btn" href="/customers/18/edit">Edit</a></div>
</div>
<dl class="facts">
  <div><dt>Code</dt><dd class="id">CUST-0018</dd></div>
  <div><dt>City</dt><dd>Mumbai</dd></div>
  <div><dt>Credit limit</dt><dd>5,00,000.00</dd></div>
  <div><dt>Outstanding</dt><dd><b class="error">5,62,800.00</b></dd></div>
  <div><dt>Since</dt><dd>04-2019</dd></div>
</dl>
<div class="flash error" role="note"><b>On hold:</b> credit limit exceeded, since 26-11-2026 14:05 (<a href="/holds/7">hold #7</a>)</div>

<!-- a gate: everything that must be true before the next step. "passes" (green) or "fails" (red) -->
<section class="gate fails" aria-labelledby="gate-h">
  <h2 id="gate-h">Ready to ship</h2>
  <ul><li>Check 2: outstanding is above the credit limit</li><li>Check 4: GST number not verified</li></ul>
</section>
<!-- <section class="gate passes" aria-labelledby="gate-h"><h2 id="gate-h">Ready to ship</h2><p>All five checks pass.</p></section> -->

<section class="steps" id="sign" aria-labelledby="steps-h"><h2 id="steps-h">Next steps</h2><ul class="actions">
  <li><a href="/customers/18/act/release-hold">Release the hold</a></li>
  <li><a href="/customers/18/act/raise-limit">Raise the credit limit</a></li>
  <li><a href="/customers/18/act/deactivate" class="danger">Deactivate</a></li>
</ul></section>

<div class="cols">
  <section><h2>Open orders</h2>
    <ul class="plain"><li><a class="id" href="/sales-orders/142">SO/26-27/0142</a> <span class="status">SUBMITTED</span></li>
      <li><a class="id" href="/sales-orders/131">SO/26-27/0131</a> <span class="status">ON_HOLD</span></li></ul></section>
  <section><h2>Contacts</h2>
    <ul class="plain"><li>Anil Desai · purchase head · 98200 00000</li></ul></section>
  <section><h2>Documents</h2>
    <ul class="plain"><li class="muted">None.</li></ul></section>
</div>

<h2>Ledger</h2>
<div class="wrap"><table>
  <thead><tr><th>When (IST)</th><th>Event</th><th class="num">Debit</th><th class="num">Credit</th><th>By</th><th>Note</th></tr></thead>
  <tbody><tr><td class="nw">28-11-2026 10:42</td><td><code>SINV</code></td><td class="num">1,24,500.00</td><td class="num"></td><td>Ravi Kumar <em>Issued</em></td><td></td></tr></tbody>
</table></div>
```

## 4 Form (create / edit)

A full page, never a modal. Fields flow in a grid, label above field. `required` puts the red star on the label by
itself; help text and errors go after the field. A POST form's own submit button is the page's primary action
automatically (the emerald gradient); everything else on the page stays quiet. Say what saving does.

```html
<div class="head"><h1>New sales order</h1></div>
<p class="sub" style="margin:-.5rem 0 1.25rem">Saved as a draft. Nothing is sent to the customer until it is approved.</p>
<!-- any error not tied to one field: --><ul class="errorlist nonfield"><li>The delivery date is before the order date.</li></ul>
<form method="post">
  <div class="fields">
    <div><label for="customer">Customer</label><select id="customer" name="customer" required><option value="">Choose…</option><option>Bluegate Retail</option></select></div>
    <div><label for="date">Order date</label><input id="date" name="date" type="date" required></div>
    <div><label for="deliver">Delivery by</label><input id="deliver" name="deliver" type="date" aria-invalid="true">
      <div class="error">Must be on or after the order date.</div></div>
    <div><label for="ref">Customer PO</label><input id="ref" name="ref"><span class="helptext">Their reference, printed on the invoice.</span></div>
    <div><input id="urgent" name="urgent" type="checkbox"><label for="urgent">Urgent</label></div>
    <div><label for="notes">Notes</label><textarea id="notes" name="notes"></textarea></div><!-- a textarea spans the row -->
  </div>
  <h2>Lines</h2>
  <div class="wrap"><table>
    <thead><tr><th>Item</th><th>Qty</th><th>Unit</th><th>Rate</th></tr></thead>
    <tbody><tr><td><select name="l-0-item"><option>PK-0107 · Carton 5-ply</option></select></td><td><input name="l-0-qty" inputmode="decimal"></td><td><input name="l-0-uom" value="pcs" readonly></td><td><input name="l-0-rate" inputmode="decimal"></td></tr></tbody>
  </table></div>
  <div class="form-foot"><button type="submit">Save draft</button><span class="muted"><kbd>Ctrl S</kbd> saves</span></div>
</form>
```

- Editing something already approved: warn before the save, in words: `<p class="flash warning">Saving sends this order back to draft: it is approved again before it can be delivered.</p>`
- A second button that must not look primary: `class="quiet"`; destructive: `class="danger"`.
- Wider field: `<div class="wide">`. Labels never as placeholders.

## 5 Action page (a confirmed or signed action)

One page per consequential action (approve, cancel, release, post): what it is for, the fields it needs, and a
button that names it. Destructive actions get a solid red button.

```html
<div class="head"><h1>Cancel order</h1></div>
<p class="sub" style="margin:-.5rem 0 1.25rem">For SO/26-27/0142</p>
<section class="sign" style="margin-top:0">
<form method="post">
  <div class="fields">
    <div><label for="reason">Reason</label><select id="reason" name="reason" required><option value="">Choose…</option><option>Customer withdrew</option></select></div>
    <div><label for="password">Password (your signature)</label><input id="password" name="password" type="password" autocomplete="current-password" required></div>
    <div class="wide"><label for="remark">Remark</label><textarea id="remark" name="remark" rows="2"></textarea></div>
  </div>
  <p class="flash warning" style="font-weight:400">Two people sign this action: you, then the second signer at this terminal.</p><!-- only when true -->
  <div class="form-foot"><button type="submit" class="danger solid"><svg class="i" aria-hidden="true"><use href="#i-pen"/></svg>Cancel order</button>
    <span class="muted">Your password is your signature: it records your name, the date and time and the meaning “Cancel order”.</span></div>
</form>
</section>
```

Apps without signatures: same page without the password field; the button still names the action.

## 6 Report

Code next to the title, filters in a row, Run. After a run: the row count, print and export, the table, a footer
line saying what the numbers include.

```html
<div class="head"><h1>Sales register <span class="muted">SR01</span></h1></div>
<form method="get" class="row">
  <span><label for="from">From</label><input id="from" name="from" type="date"></span>
  <span><label for="to">To</label><input id="to" name="to" type="date"></span>
  <span><label for="cust">Customer</label><select id="cust" name="customer"><option value="">All customers</option></select></span>
  <input type="hidden" name="run" value="1">
  <button type="submit">Run</button>
</form>
<div class="no-print" style="display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;margin:0 0 .75rem">
  <span class="muted" style="font-size:.875rem;margin-right:auto">212 rows</span>
  <a class="btn" href="?run=1&amp;output=print">Print view</a><a class="btn" href="?run=1&amp;output=xlsx">Excel</a><a class="btn" href="?run=1&amp;output=csv">CSV</a>
</div>
<div class="wrap"><table>
  <thead><tr><th>Invoice</th><th>Date</th><th>Customer</th><th class="num">Taxable</th><th class="num">Tax</th><th class="num">Total</th></tr></thead>
  <tbody><tr><td class="id">SINV/26-27/0412</td><td>02-10-2026</td><td>Bluegate Retail</td><td class="num">1,05,508.47</td><td class="num">18,991.53</td><td class="num">1,24,500.00</td></tr>
  <tr><td colspan="6" class="muted">No rows for these filters.</td></tr></tbody>
</table></div>
<p class="muted" style="font-size:.8125rem">Posted invoices only; cancelled invoices are excluded. Amounts in INR.</p>
```

## 7 Index of links (all reports, all masters)

Panels in a grid, one per department, each a list of code + title.

```html
<div class="head"><h1>Reports</h1></div>
<div class="tiles">
  <section class="panel"><header><h2>Sales</h2><span class="count">2</span></header>
    <ul class="links"><li><a href="/reports/SR01"><code>SR01</code>Sales register</a></li><li><a href="/reports/SR02"><code>SR02</code>Outstanding receivables</a></li></ul></section>
  <section class="panel"><header><h2>Stores</h2><span class="count">2</span></header>
    <ul class="links"><li><a href="/reports/ST01"><code>ST01</code>Stock balance</a></li><li><a href="/reports/ST02"><code>ST02</code>Stock ledger</a></li></ul></section>
</div>
```

"All screens" (form ID LOV) is the same registry as a table per main function: Form ID · Screen · Department, with a
filter box above it.

## 8 Sign-in

No bar. The page body is a centred card, then a one-line footer, then the theme switch (copy the `.theme` group
from the frame's bar). Keep the frame's `<head>` (theme script, CSS), its icon sprite, and `<script src="soham.js">`
at the end.

```html
<body>
<!-- the icon sprite from the frame (the theme switch needs its sun, half circle and moon) -->
<div class="bare">
  <main id="main">
    <section class="logon" aria-labelledby="logon-title">
      <div class="brand"><span class="mark" aria-hidden="true">A</span><span><b>Acme</b><small>Head office</small></span><span class="env" title="Not the live system">TEST</span></div>
      <h1 id="logon-title">Sign in</h1>
      <p class="muted" style="font-size:.875rem;margin-bottom:1.25rem">Use your user ID. Your password is also your electronic signature.</p>
      <!-- after a failed attempt: --><p class="flash error" role="alert">That user ID and password do not match.</p>
      <form method="post">
        <div class="fields">
          <div><label for="username">User ID</label><input id="username" name="username" autocomplete="username" required autofocus></div>
          <div><label for="password">Password</label><input id="password" name="password" type="password" autocomplete="current-password" required></div>
        </div>
        <button type="submit">Sign in</button>
      </form>
    </section>
    <p class="logon-foot">Five wrong passwords lock the account · sessions end after 15 minutes idle</p>
    <div class="logon-theme"><!-- the .theme group from the bar --></div>
  </main>
</div>
<script src="soham.js"></script>
</body>
```

Demo or test builds may show the demo logins beside the card: wrap the card, footer and theme in a `<div>`, put it
and a `<section class="demo">` (h2, a muted line "Click a row to fill in the form.", a `.wrap` table of User ID /
Password / Role, the main login's row `class="main"` with `<span class="main-tag">Main</span>`, the user ID as
`<button type="button" class="pick">`) inside `<div class="with-demo">`, and fill the form from a row click.

## 9 Small parts

| Part | Markup | Notes |
|---|---|---|
| Status | `<span class="status">APPROVED</span>` | soham.js adds icon, colour and sentence case. Raw enum words are fine (`PARTLY_PAID`). Preset: `class="status s-hold" data-i="pause"`. Kinds: `s-done-ok` `s-ok` `s-warn` `s-hold` `s-test` (in progress) `s-bad` `s-done-bad` `s-done-grey`, none = neutral. Icons: check x lock flask pause clock expired dash. |
| Count | `<span class="count">3</span>`, `<span class="count hot">3</span>` | Beside panel titles; `hot` for "needs you". |
| Flash | `<p class="flash ok" role="status">Order SO/26-27/0142 saved.</p>` | `ok` · `warning` · `error`. First thing in `<main>`. |
| Buttons | `<button>` · `<a class="btn">` · `class="btn primary"` · `class="quiet"` · `class="danger"` · `class="danger solid"` | One primary per page. Icon first: `<svg class="i" aria-hidden="true"><use href="#i-plus"/></svg>New`. |
| Identifier | `<a class="id" href="…">SO/26-27/0142</a>`, `<td class="id">`, `<code>` | Mono, slashed zero, never wraps. |
| Number | `<td class="num">1,24,500.00</td>`, `<th class="num">` | Right-aligned, tabular figures. |
| Second line | `<td>Bluegate Retail<small>Mumbai</small></td>` | Muted, under the main value. |
| Muted / error text | `class="muted"`, `class="error"`, `<b class="error">` | `<em>` is muted too (not italic). |
| Keys | `<kbd>Ctrl S</kbd>` | In hints and the help dialog. |
| Back link | `<p><a href="/sales-orders">‹ Sales orders</a></p>` as main's first paragraph | soham.js turns it into the Back button's fallback. |
| Panel | `<section class="panel"><header><h2>…</h2><span class="count">…</span><div class="aside">…</div></header><div class="wrap scroll"><table>…</table></div></section>` | Desktop queues and indexes only. `.body` for non-table content. |
| Plain list | `<ul class="plain"><li>…</li></ul>` | Ruled rows, no bullets. |
| Columns | `<div class="cols"><section><h2>…</h2>…</section>…</div>` | Side by side, wraps under 18rem. |
| Segmented | `<div class="seg" role="group" aria-label="…"><button type="button" aria-pressed="true">A</button><button type="button" aria-pressed="false">B</button></div>` | Two exclusive choices. |
| Hidden label | `<label class="vh" for="q">Search</label>` | Every control has a label. |

## 10 Data and words

- **Dates** `dd-mm-yyyy` (`28-11-2026`), date-times `dd-mm-yyyy HH:MM`, the time zone named once in the column head
  (`When (IST)`). Use the organisation's convention if it has another, but one convention everywhere.
- **Quantities and money**: thousands separators in the locale's style (`1,24,500.00` in India, `124,500.00`
  elsewhere), no trailing zeros on quantities (`2,000`, not `2000.000000`), currency named in the column head or footer.
- **No value**: `—`. **Identifiers**: mono, exactly as stored.
- **Words**: sentence case everywhere ("Sales orders", "Save draft"). Buttons say what happens ("Create delivery
  note", "Sign and reprint", "Generate PR for the suggested quantities"), never "Submit" or "OK". Empty states say
  what is true and what to do ("Nothing waits for you.", "No orders yet. Create the first one."). Consequences are
  stated before the click, in a muted line or a warning flash.
