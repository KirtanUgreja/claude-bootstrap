# Charts reference

Six chart types, all in `components/charts.tsx` and `components/bits.tsx`, plus `Sparkline` in `components/ad/ui.tsx`.
Plain SVG and CSS: no chart library. Each one animates in once (bars grow, lines reveal left to right, rings sweep,
numbers roll), has a tooltip per bar or point, and carries every value in its `aria-label`.

Contents: [Choosing](#choosing) · [Metric cards](#1-metric-cards-stats) · [Columns](#2-columns-stackedbars) ·
[Area / line](#3-area--line-areachart) · [Donut](#4-donut) · [Ranked rows](#5-ranked-rows-leaders) ·
[Meter](#6-meter) · [Sparkline alone](#7-sparkline-alone) · [Colours](#colours) · [Card wrapper](#the-card-around-a-chart) ·
[Formatting](#formatting-numbers) · [Pitfalls](#pitfalls) · [Adding a chart](#adding-a-chart)

## Choosing

| The user wants to see… | Use | Not |
|---|---|---|
| One figure and whether it is going up or down | Metric card with `delta` + `spark` | A big chart for one number |
| An amount per period (month, day, shift) | `StackedBars`, one series | A line, if the periods are separate totals |
| That amount split by category (region, product) | `StackedBars`, several series + `Legend` | Side-by-side bars (not built; stacked reads better here) |
| A rate or level moving over time, or 2–3 trends compared | `AreaChart` | Columns with more than ~12 labels |
| Parts of one whole, 3–6 parts | `Donut` | A donut with 7+ parts: use `Leaders` |
| A ranking: top customers, worst margins, biggest debtors | `Leaders` | A bar chart with long names on the axis |
| Used vs capacity, achieved vs target | `Meter` | A donut for a single share |
| A tiny trend inside a row or card | `Sparkline` | A full chart |

A typical overview: 4 metric cards, then two `overview-grid` rows of two cards each (wide chart left, ranking or
donut right), then lists. See `assets/app/page.tsx`.

---

## 1. Metric cards (`Stats`)

![Metric cards](img/chart-stats.png)

```tsx
import { BadgeIndianRupee, Boxes, Percent, Wallet } from "lucide-react";
import { Stats, lakh } from "@/components/bits";

<Stats items={[
  { label: "Sales this month", Icon: BadgeIndianRupee, value: lakh(6210000), delta: -11.7, spark: [54.8, 51, 60.2, 63.4, 70.3, 62.1], note: "vs last month" },
  { label: "Orders", Icon: Boxes, value: "137", delta: -9.9, spark: [118, 104, 131, 140, 152, 137] },
  { label: "Customers owe", Icon: Wallet, value: lakh(548000), good: false, note: "₹4.6 L is overdue" },
  { label: "Average margin", Icon: Percent, value: "6.9%", delta: 0.8, note: "every customer is profitable" },
]} />
```

| Field | Type | Meaning |
|---|---|---|
| `label` | string | Short name, sentence case |
| `value` | string | Shown as written, unit included (`"₹62.1 L"`, `"1,668 kg"`, `"6.9%"`). Its digits roll up. |
| `delta` | number | Percent change. Shows a badge with an arrow, `+3.0%` / `−11.7%`. |
| `good` | boolean | Colours badge, note and sparkline. Default `delta >= 0`. Set `false` when the figure is bad (debt, late, waste), `true` when a fall is good (costs). |
| `note` | string | One line under the value: the comparison ("vs last month") or the reason ("6 rolls older than 120 days"). Turns red when `good` is false. |
| `spark` | number[] | 2+ points, oldest first. Draws the sparkline. |
| `Icon` | component | A `lucide-react` icon, 16 px. |

- Four cards in a row is the default. `className="five"` for five. Phones show two per row.
- Use a `note` instead of a delta when there is no meaningful previous value.
- A one-off card outside a row: `<ul className="stats"><Stat m={…} index={0} /></ul>`.

## 2. Columns (`StackedBars`)

![Stacked columns](img/chart-columns.png)

```tsx
import { Legend, StackedBars } from "@/components/charts";

const MONTHS = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
const REGIONS = [
  { name: "North", color: "#10b981", values: [190000, 170000, 210000, 220000, 260000, 210000] },
  { name: "West",  color: "#4c9bff", values: [210000, 190000, 230000, 240000, 250000, 230000] },
  { name: "South", color: "#f2b54a", values: [150000, 150000, 160000, 170000, 190000, 180000] },
];

<section className="card enter" style={{ "--i": 3 } as CSSProperties} aria-labelledby="h-sales">
  <header className="card-head"><h2 id="h-sales" className="card-title">Sales by region</h2><Legend series={REGIONS} /></header>
  <StackedBars name="Sales by region, ₹ lakh" labels={MONTHS} series={REGIONS} fmt={(v) => `${Math.round(v / 1e5)}`} />
</section>
```

| Prop | Type | Meaning |
|---|---|---|
| `labels` | string[] | One per column, left to right. Keep them short (`Jun`, `Day 3`, `Shift A`). |
| `series` | `{ name, color, values[] }[]` | One per stack layer, bottom first. `values[i]` belongs to `labels[i]`. One series = plain columns. |
| `fmt` | `(v) => string` | Writes the axis ticks (max, half, 0) and the tooltip total. Keep ticks short: put the unit in the card header. |
| `name` | string | What the chart shows; becomes the `aria-label` with every total. |

- Single series: `series={[{ name: "Sales", color: "var(--accent)", values }]}` and no `Legend`; put the unit in a
  `card-aside` instead.
- The axis max is rounded up with `niceCeil` (1, 2, 2.5, 5 × 10ⁿ), so gridlines land on tidy numbers.
- Up to about 12 columns. More than that, use `AreaChart` or group the periods.
- Height: 196 px by default; inside an `overview-grid` card it grows to match the card beside it.
- Zero or missing values draw nothing for that segment; a whole column of zeros is an empty slot with its label.

## 3. Area / line (`AreaChart`)

![Area chart](img/chart-area.png)

```tsx
import { AreaChart, Legend } from "@/components/charts";
import { num } from "@/components/bits";

const SERIES = [
  { name: "Orders",  color: "var(--accent)", values: [118, 104, 131, 140, 152, 137] },
  { name: "Returns", color: "#f07a6a",       values: [9, 7, 11, 8, 6, 7] },
];

<header className="card-head"><h2 className="card-title">Orders and returns</h2><Legend series={SERIES} /></header>
<AreaChart name="Orders and returns by month" labels={MONTHS} series={SERIES} fmt={num} />
```

| Prop | Type | Meaning |
|---|---|---|
| `labels`, `series`, `fmt`, `name` | as `StackedBars` | Series are separate lines, not stacked. |
| `area` | boolean, default `true` | Soft gradient fill under each line. Set `false` for 3+ overlapping series. |

- Lines are smoothed (quadratic through midpoints, no overshoot), so they never dip below a real value's neighbours.
- Hovering anywhere in a point's column shows a tooltip with every series' value. First and last tooltips align
  inward so they never leave the chart.
- Needs at least 2 labels. Draw 2–3 lines at most; beyond that, split into small cards.
- Dark mode: the fill gradient keeps its colour, the grid and labels follow the ink.

![Area chart, dark](img/chart-area-dark.png)

## 4. Donut

![Donut](img/chart-donut.png)

```tsx
import { Donut } from "@/components/charts";
import { num } from "@/components/bits";

<Donut name="Stock by colour" fmt={num} center={{ label: "kg in stock" }} slices={[
  { name: "White",        value: 820, color: "#10b981" },
  { name: "Red",          value: 410, color: "#ef4444" },
  { name: "Lemon yellow", value: 270, color: "#facc15" },
  { name: "Black",        value: 168, color: "#52525b" },
]} />
```

| Prop | Type | Meaning |
|---|---|---|
| `slices` | `{ name, value, color }[]` | Drawn clockwise from 12 o'clock in the order given. Sort largest first. |
| `fmt` | `(v) => string` | Formats legend values and the default centre total. |
| `center` | `{ label, value? }` | Text under the centre number (default "Total"); `value` overrides the total shown. |
| `name` | string | Becomes the `aria-label` with every slice and the total. |

- The legend on the right shows each value and its share, so nobody has to judge arc lengths.
- 3–6 slices. Fold the tail into an "Other" slice, or use `Leaders`.
- Small slices still show as a sliver; slices have a small gap between them.
- The legend wraps under the ring when the card is narrow.

![Donut, dark](img/chart-donut-dark.png)

## 5. Ranked rows (`Leaders`)

![Ranked rows](img/chart-leaders.png)

```tsx
import { Leaders } from "@/components/charts";
import { lakh } from "@/components/bits";

const top = customers.sort((a, b) => b.sales - a.sales).slice(0, 5);
<Leaders rows={top.map((c, i) => ({
  key: c.id,
  name: c.name,
  count: lakh(c.sales),                 // the figure on the right; its digits roll
  share: c.sales / top[0].sales,        // 0–1, bar length; usually relative to the leader
  color: ["#10b981", "#4c9bff", "#9d8df5", "#f2b54a", "#f07a6a"][i],
  aside: c.city,                        // small text on the meta line, right
  meta: <span className="badge badge-add">rate ₹{c.rate}</span>,   // optional chips on the meta line, left
}))} />
```

| Field | Type | Meaning |
|---|---|---|
| `key` | string | Stable id |
| `name` | string | Row label |
| `count` | string | Figure on the right |
| `share` | number 0–1 | Bar length. Relative to the top row for rankings, or to the total for shares. Clamped; minimum sliver 2%. |
| `color` | string | Bar and badge colour. Use meaning when there is one: red/amber/green for bad/watch/good. |
| `badge` | string or node | Default: initials of `name` in a round badge. Pass a string for other initials, or a node (an icon). |
| `meta`, `aside` | node | Optional second line: chips on the left, small text on the right. |

- Five to seven rows fit a card next to a chart.
- For "worst first" lists (lowest margin, most overdue), sort ascending and colour by tone, as in the demo's
  margin-by-customer card: red below 0, amber below 5%, green above.
- Chips for the meta line: `badge badge-add` (green) and `badge badge-del` (red) from `ad.css`.

## 6. Meter

![Meters](img/chart-meter.png)

```tsx
import { Meter } from "@/components/charts";
import { lakh, num } from "@/components/bits";

<section className="card pad">
  <header className="card-head"><h2 className="card-title">This week</h2></header>
  <Meter label="Line capacity used" value={10400} max={12500} fmt={(v) => `${num(v)} kg`} warnAt={0.8} badAt={0.95}
    note="Amber above 80%: rush orders will push others late." />
  <Meter label="Sales target" value={6210000} max={7500000} target={7000000} fmt={lakh} />
</section>
```

| Prop | Type | Meaning |
|---|---|---|
| `label` | string | What is being measured |
| `value`, `max` | number | Fill is `value / max`, clamped to 0–1 |
| `fmt` | `(v) => string` | Formats "value of max" |
| `target` | number | Draws a tick at that point on the track |
| `warnAt`, `badAt` | share 0–1 | Fill turns amber, then red, past these shares. Leave out for "more is better" meters. |
| `note` | node | One line under the bar |

- Stack several meters in one card; they space themselves.
- It is a real `role="meter"` with `aria-valuenow/min/max/text`.
- For a plain progress line without labels (e.g. rolls weighed), use `<div className="progress"><i style={{ width: "62%" }} /></div>`.

## 7. Sparkline alone

```tsx
import { Sparkline } from "@/components/ad/ui";
<Sparkline data={[8, 11, 9, 14, 12, 16]} tone="good" width={120} height={30} />
```

`tone="bad"` draws it red. It stretches to its container's width. Use it in a table cell or row for a 7-day trend.

---

## Colours

| Use | Colour |
|---|---|
| Single series, selections, primary | `var(--accent)` (emerald `#10b981` by default; follows the user's accent setting) |
| Categorical, in this order | emerald `#10b981`, blue `#4c9bff`, amber `#f2b54a`, violet `#9d8df5`, coral `#f07a6a`, slate `#64748b` |
| Bad / late / loss | `#ef4444` (light and dark) |
| Watch / due soon | `#f2b54a` or `#f08a3c` |
| Good / on time | `#10b981` |
| Things with a real colour (fabric, paint, product) | The real colour (`White` → `#cbd5e1` so it shows on white, `Black` → `#27272a`/`#52525b`) |
| Age buckets, young to old | `#34d399`, `#10b981`, `#f2b54a`, `#f08a3c`, `#ef4444` |

Do not use the categorical palette for meaning, or red for a category. Colours must read on both `#f0f0f1` (light card)
and `#242422` (dark card); the ones above do.

## The card around a chart

```tsx
<div className="overview-grid">                         {/* 1.6fr : 1fr; stacks below 740 px page width */}
  <section className="card enter" style={{ "--i": 3 } as CSSProperties} aria-labelledby="h-a">
    <header className="card-head">
      <h2 id="h-a" className="card-title">Sales by month</h2>
      <span className="card-aside">₹ lakh</span>          {/* or <Legend series={…} /> */}
    </header>
    <StackedBars … />
  </section>
  <section className="card enter" style={{ "--i": 3.5 } as CSSProperties} aria-labelledby="h-b">…</section>
</div>
```

- `card` has the padding inside `overview-grid`; outside it, add `pad` (`className="card pad"`).
- Cards in one `overview-grid` row get the same height; columns charts stretch to fill it.
- Raise `--i` by 0.5 per card so they enter one after another.

## Formatting numbers

From `components/bits.tsx` (Indian grouping by default; change the locale in one place for other markets):

| Function | Example |
|---|---|
| `rs(104462)` | `₹1,04,462` |
| `lakh(6210000)` | `₹62.1 L` |
| `crore(32500000)` | `₹3.25 Cr` |
| `num(1668.4)` | `1,668` |
| `compact(12400)` | `12.4k` |
| `pct(6.94)` | `6.9%` |

Axis ticks should be short (`62`, `1.2t`, `8k`): put the unit in the card header. Tooltips and legends carry the full
figure.

## Pitfalls

- **Wait before judging.** Charts animate for ~1.5 s after load. A screenshot taken earlier shows half-grown bars,
  a partly revealed line or zeros in the numbers; that is not a bug.
- **Do not animate SVG lines with `stroke-dasharray`** in a chart that stretches (`preserveAspectRatio="none"` +
  `vector-effect: non-scaling-stroke`): Chrome stops the line partway. `AreaChart` reveals with `clip-path` instead.
- **Tooltips at the edges.** A centred tooltip on the first or last bar sticks out and makes the page scroll sideways
  on a phone. Charts here add `tip-at-start` / `tip-at-end` to the edge items; do the same in any new chart.
- **Negative values** are not supported by `StackedBars`, `AreaChart` or `Donut`. Show losses in `Leaders` (red rows)
  or as a metric card with `good: false`.
- **Server components.** All chart components are client components (`"use client"`), so the page that uses them is
  too. Fetch data in a server component and pass it down as props if needed.
- **One unit per chart.** Two series with different units (₹ and kg) need two charts, not two axes.

## Adding a chart

When the user needs a chart these do not cover, add one to `charts.tsx` in the same style:

1. Wrap it in `<figure role="img" aria-label={…every value…}>`, and put `aria-hidden="true"` on the drawing.
2. Reuse `.chart` (196 px tall, relative) and `.chart-grid` (dashed gridlines with `data-value` ticks) for an axis.
3. Use `niceCeil` for the axis maximum.
4. Draw with SVG or positioned divs; colours from props, ink from `rgb(var(--ad-ink) / x)`.
5. Hover: `has-tip tip-top` + `data-tip` on a hit area per item; `tip-at-start` / `tip-at-end` on the edges.
6. Animate once with a CSS keyframe delayed by `calc(var(--enter-base) + 300ms)`, and switch it off under
   `@media (prefers-reduced-motion: reduce)`.
7. Put its CSS in `app.css` under `.obsidian-analytics-dashboard`, and add a section to this file.
