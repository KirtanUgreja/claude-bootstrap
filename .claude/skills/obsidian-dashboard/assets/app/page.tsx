"use client";
// Overview: metric cards, then every chart type in cards. Replace the sample data with yours.
import type { CSSProperties } from "react";
import { BadgeIndianRupee, Boxes, Percent, Wallet } from "lucide-react";
import { PageHead, Stats, lakh, num } from "@/components/bits";
import { AreaChart, Donut, Leaders, Legend, Meter, StackedBars } from "@/components/charts";

const MONTHS = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
const SALES = [5480000, 5100000, 6020000, 6340000, 7030000, 6210000];
const BY_REGION = [
  { name: "North", color: "#10b981", values: [1.9, 1.7, 2.1, 2.2, 2.6, 2.1] },
  { name: "West", color: "#4c9bff", values: [2.1, 1.9, 2.3, 2.4, 2.5, 2.3] },
  { name: "South", color: "#f2b54a", values: [1.5, 1.5, 1.6, 1.7, 1.9, 1.8] },
];
const ORDERS = [
  { name: "Orders", color: "var(--accent)", values: [118, 104, 131, 140, 152, 137] },
  { name: "Returns", color: "#f07a6a", values: [9, 7, 11, 8, 6, 7] },
];

export default function Overview() {
  return (
    <div className="page-content">
      <PageHead title="Good morning, Asha" sub="Here is how the business is doing today." />

      <Stats items={[
        { label: "Sales this month", Icon: BadgeIndianRupee, value: lakh(SALES[5]), delta: -11.7, spark: SALES, note: "vs last month" },
        { label: "Orders", Icon: Boxes, value: "137", delta: -9.9, spark: ORDERS[0].values },
        { label: "Customers owe", Icon: Wallet, value: lakh(548000), good: false, note: "₹4.6 L is overdue" },
        { label: "Average margin", Icon: Percent, value: "6.9%", delta: 0.8, note: "every customer is profitable" },
      ]} />

      <div className="overview-grid">
        <section className="card enter" style={{ "--i": 3 } as CSSProperties} aria-labelledby="h-sales">
          <header className="card-head"><h2 id="h-sales" className="card-title">Sales by region</h2><Legend series={BY_REGION} /></header>
          <StackedBars name="Sales by region, ₹ lakh" labels={MONTHS} series={BY_REGION.map((s) => ({ ...s, values: s.values.map((v) => v * 1e5) }))} fmt={(v) => `${Math.round(v / 1e5)}`} />
        </section>
        <section className="card enter" style={{ "--i": 3.5 } as CSSProperties} aria-labelledby="h-top">
          <header className="card-head"><h2 id="h-top" className="card-title">Top customers</h2><span className="card-aside">this month</span></header>
          <Leaders rows={[
            { key: "a", name: "Bharat Plastics", count: lakh(1240000), share: 1, color: "#10b981", aside: "Palanpur" },
            { key: "b", name: "Shree Ganesh Bags", count: lakh(910000), share: 0.73, color: "#4c9bff", aside: "Ahmedabad" },
            { key: "c", name: "Kisan Agro", count: lakh(640000), share: 0.52, color: "#9d8df5", aside: "Nashik" },
            { key: "d", name: "Rajdhani Bags", count: lakh(420000), share: 0.34, color: "#f2b54a", aside: "Delhi" },
          ]} />
        </section>
      </div>

      <div className="overview-grid">
        <section className="card enter" style={{ "--i": 4 } as CSSProperties} aria-labelledby="h-trend">
          <header className="card-head"><h2 id="h-trend" className="card-title">Orders and returns</h2><Legend series={ORDERS} /></header>
          <AreaChart name="Orders and returns by month" labels={MONTHS} series={ORDERS} fmt={(v) => num(v)} />
        </section>
        <section className="card enter" style={{ "--i": 4.5 } as CSSProperties} aria-labelledby="h-mix">
          <header className="card-head"><h2 id="h-mix" className="card-title">Stock by colour</h2><span className="card-aside">kg</span></header>
          <Donut name="Stock by colour" fmt={(v) => `${num(v)}`} center={{ label: "kg in stock" }} slices={[
            { name: "White", value: 820, color: "#10b981" },
            { name: "Red", value: 410, color: "#ef4444" },
            { name: "Lemon yellow", value: 270, color: "#facc15" },
            { name: "Black", value: 168, color: "#52525b" },
          ]} />
        </section>
      </div>

      <section className="card pad enter" style={{ "--i": 5, marginTop: 7 } as CSSProperties} aria-labelledby="h-cap">
        <header className="card-head"><h2 id="h-cap" className="card-title">This week</h2></header>
        <Meter label="Line capacity used" value={10400} max={12500} fmt={(v) => `${num(v)} kg`} warnAt={0.8} badAt={0.95} note="Amber above 80%: rush orders will push others late." />
        <Meter label="Sales target" value={6210000} max={7500000} target={7000000} fmt={lakh} />
      </section>
    </div>
  );
}
