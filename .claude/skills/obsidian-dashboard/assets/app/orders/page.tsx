"use client";
// List screen: filter tabs + search, rows that open the details panel, a table, and a small form with a message.
import { useState, type CSSProperties } from "react";
import { Plus } from "lucide-react";
import { Segmented } from "@/components/ad/ui";
import { SearchIcon } from "@/components/ad/icons";
import { Badge, Flash, PageHead, Pill, rs } from "@/components/bits";
import { useFrame } from "@/components/AppFrame";
import { Disclosure } from "@/components/DetailsPanel";

type Order = { id: string; customer: string; city: string; item: string; amount: number; status: "open" | "in-production" | "dispatched" | "complete" };
const SEED: Order[] = [
  { id: "SO-0141", customer: "Bharat Plastics", city: "Palanpur", item: "White 40 GSM · 20 rolls", amount: 104462, status: "open" },
  { id: "SO-0140", customer: "Kisan Agro", city: "Nashik", item: "UV white 30 GSM · 60 rolls", amount: 385000, status: "in-production" },
  { id: "SO-0139", customer: "Rajdhani Bags", city: "Delhi", item: "Red 60 GSM · 35 rolls", amount: 276400, status: "dispatched" },
  { id: "SO-0138", customer: "Shree Ganesh Bags", city: "Ahmedabad", item: "Black 50 GSM · 18 rolls", amount: 121700, status: "complete" },
];
const TABS = [{ id: "all", label: "All" }, { id: "open", label: "Open" }, { id: "in-production", label: "In production" }, { id: "dispatched", label: "Dispatched" }] as const;
type Tab = (typeof TABS)[number]["id"];

export default function Orders() {
  const { openDetails, shownId } = useFrame();
  const [orders, setOrders] = useState(SEED);
  const [tab, setTab] = useState<Tab>("all");
  const [q, setQ] = useState("");
  const [form, setForm] = useState({ customer: "", amount: "" });
  const [msg, setMsg] = useState<string | null>(null);
  const shown = orders.filter((o) => (tab === "all" || o.status === tab) && `${o.id} ${o.customer} ${o.item}`.toLowerCase().includes(q.toLowerCase()));

  const open = (o: Order) => openDetails({
    id: o.id,
    title: `Order ${o.id}`,
    body: <>
      <Pill value={o.status} />
      <h2 className="details-title">{o.item}</h2>
      <dl className="kv">
        <div><dt>Customer</dt><dd>{o.customer}, {o.city}</dd></div>
        <div><dt>Amount</dt><dd>{rs(o.amount)}</dd></div>
      </dl>
      <Disclosure title="Next step"><p>Weigh the rolls, then load the truck.</p></Disclosure>
    </>,
    // Wire this to your API or an LLM route. It gets the question; the item is in scope here.
    onAsk: async (question) => `About ${o.id}: "${question}". ${o.customer} owes ${rs(o.amount)}; status is ${o.status.replace("-", " ")}.`,
    askPlaceholder: "Ask about this order",
  });

  function add(e: React.FormEvent) {
    e.preventDefault();
    const amount = Number(form.amount);
    if (!form.customer.trim() || !(amount > 0)) return;
    const id = `SO-${String(142 + orders.length - SEED.length).padStart(4, "0")}`;
    setOrders([{ id, customer: form.customer.trim(), city: "—", item: "New order", amount, status: "open" }, ...orders]);
    setForm({ customer: "", amount: "" });
    setMsg(`Order ${id} created for ${form.customer.trim()}.`);
  }

  return (
    <div className="page-content">
      <PageHead title="Orders" sub="Every order and where it is. Click Details to open it on the right." />
      {msg && <Flash>{msg}</Flash>}

      <div className="toolbar enter" style={{ "--i": 2 } as CSSProperties}>
        <label className="search">
          <SearchIcon size={15} className="search-icon" />
          <span className="sr-only">Search orders</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search orders" />
        </label>
        <Segmented label="Status" options={TABS} value={tab} onChange={setTab} />
      </div>

      <ul className="pr-list enter" style={{ "--i": 2.5 } as CSSProperties} aria-label="Orders">
        {shown.map((o) => (
          <li key={o.id} className="pr-row">
            <Badge text={o.customer} size={40} />
            <div className="pr-text">
              <p className="pr-title">{o.customer} · {o.item}</p>
              <p className="pr-sub"><span className="mono">{o.id}</span> · {o.city}</p>
            </div>
            <div className="row-fig">{rs(o.amount)}</div>
            <Pill value={o.status} />
            <button type="button" className="btn-details press" aria-pressed={shownId === o.id} onClick={() => open(o)}>Details</button>
          </li>
        ))}
        {!shown.length && <li className="empty-row">No orders match.</li>}
      </ul>

      <h2 className="section-title">As a table</h2>
      <div className="table-wrap"><table className="table">
        <thead><tr><th>Order</th><th>Customer</th><th className="hide-sm">Item</th><th className="num">Amount</th><th>Status</th></tr></thead>
        <tbody>{shown.map((o) => (
          <tr key={o.id}><td className="mono">{o.id}</td><td>{o.customer}</td><td className="hide-sm">{o.item}</td><td className="num">{rs(o.amount)}</td><td><Pill value={o.status} /></td></tr>
        ))}</tbody>
        <tfoot><tr><td colSpan={2}>Total</td><td className="hide-sm" /><td className="num">{rs(shown.reduce((a, o) => a + o.amount, 0))}</td><td /></tr></tfoot>
      </table></div>

      <h2 className="section-title">New order</h2>
      <form className="card pad" onSubmit={add}>
        <div className="fields">
          <label className="field"><span className="field-label">Customer <span className="req">*</span></span>
            <input value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} required /></label>
          <label className="field"><span className="field-label">Amount (₹) <span className="req">*</span></span>
            <input inputMode="decimal" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} aria-invalid={form.amount !== "" && !(Number(form.amount) > 0)} required />
            {form.amount !== "" && !(Number(form.amount) > 0) ? <span className="field-error">Enter an amount above zero.</span> : <span className="field-hint">Before GST.</span>}</label>
        </div>
        <div className="btn-row"><button type="submit" className="btn btn-primary press"><Plus size={15} />Create order</button></div>
      </form>
    </div>
  );
}
