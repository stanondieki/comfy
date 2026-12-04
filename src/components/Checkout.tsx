"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart, Thumb } from "./Cart";
import { money, SITE } from "@/lib/config";

type Method = "mpesa-stk" | "mpesa-till" | "bank";

export function Checkout() {
  const { lines, subtotal, clear, ready } = useCart();
  const router = useRouter();
  const [zone, setZone] = useState<"nairobi" | "nationwide">("nairobi");
  const [method, setMethod] = useState<Method>("mpesa-stk");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(false);
  const [err, setErr] = useState("");
  const delivery = subtotal >= SITE.delivery.freeOver && zone === "nairobi" ? 0 : SITE.delivery[zone];
  const total = subtotal + delivery;

  if (ready && lines.length === 0) return <div className="empty wrap"><p>Your cart is empty.</p><Link className="btn primary" href="/shop">Continue shopping</Link></div>;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setBusy(true);
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    try {
      const o = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        items: lines.map((l) => ({ productId: l.productId, size: l.size, color: l.color, qty: l.qty })), zone, method,
        customer: { name: f.name, phone: f.phone, email: f.email, city: f.city, address: f.address, notes: f.notes } }) }).then((r) => r.json());
      if (!o.ok) throw new Error(o.error);
      if (method === "mpesa-stk") {
        const s = await fetch("/api/mpesa/stk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderId: o.id, phone: phone || f.phone }) }).then((r) => r.json());
        if (!s.ok) { router.push(`/order/${o.id}`); clear(); return; } // order saved; customer can retry payment from the order page
        setWait(true);
        for (let i = 0; i < 40; i++) {
          await new Promise((r) => setTimeout(r, 3000));
          const st = await fetch(`/api/orders/${o.id}`).then((r) => r.json());
          if (st.state === "paid" || st.state === "failed") break;
        }
      }
      clear(); router.push(`/order/${o.id}`);
    } catch (x) { setErr(x instanceof Error ? x.message : "Something went wrong."); setBusy(false); setWait(false); }
  }

  return (<>
    {wait && <div className="overlay"><div className="modal"><div className="spin" />
      <h3>Check your phone</h3><p>An M-Pesa prompt for <b>{money(total)}</b> has been sent. Enter your PIN to complete payment.</p>
      <p className="note">Please keep this page open. This usually takes under a minute.</p></div></div>}
    <form className="two-col" onSubmit={submit}>
      <div className="form">
        <div className="panel form">
          <h3>Delivery details</h3>
          <div className="cols"><div className="f"><label htmlFor="name">Full name *</label><input className="in" id="name" name="name" required autoComplete="name" /></div>
            <div className="f"><label htmlFor="phone">Phone *</label><input className="in" id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="0712 345 678" /></div></div>
          <div className="f"><label htmlFor="email">Email (for your confirmation)</label><input className="in" id="email" name="email" type="email" autoComplete="email" /></div>
          <div className="cols"><div className="f"><label htmlFor="city">Town / city *</label><input className="in" id="city" name="city" required /></div>
            <div className="f"><label htmlFor="zone">Delivery zone</label><select className="in" id="zone" value={zone} onChange={(e) => setZone(e.target.value as "nairobi" | "nationwide")}>
              <option value="nairobi">Nairobi &amp; environs – {money(SITE.delivery.nairobi)}</option><option value="nationwide">Rest of Kenya – {money(SITE.delivery.nationwide)}</option></select></div></div>
          <div className="f"><label htmlFor="address">Address / landmark *</label><textarea className="in" id="address" name="address" rows={2} required /></div>
          <div className="f"><label htmlFor="notes">Order notes</label><textarea className="in" id="notes" name="notes" rows={2} /></div>
        </div>
        <div className="panel form">
          <h3>Payment</h3>
          <div className="pay">
            <label className="payopt"><input type="radio" name="m" checked={method === "mpesa-stk"} onChange={() => setMethod("mpesa-stk")} />
              <span><b>M-Pesa – instant prompt</b><small>We send a payment request to your phone. Enter your PIN – done.</small></span></label>
            {method === "mpesa-stk" && <div className="f" style={{ paddingLeft: 4 }}><label htmlFor="mp">M-Pesa number</label><input className="in" id="mp" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Same as phone above if blank" inputMode="tel" /></div>}
            <label className="payopt"><input type="radio" name="m" checked={method === "mpesa-till"} onChange={() => setMethod("mpesa-till")} />
              <span><b>M-Pesa – Till Number</b><small>Pay manually to Till <b>{SITE.mpesaTill}</b> and quote your order number.</small></span></label>
            <label className="payopt"><input type="radio" name="m" checked={method === "bank"} onChange={() => setMethod("bank")} />
              <span><b>Bank transfer</b><small>{SITE.bank.bank} · {SITE.bank.account}. Details shown after you place the order.</small></span></label>
          </div>
        </div>
        {err && <div className="alert err" role="alert">{err}</div>}
      </div>
      <aside className="summary">
        <h3>Order summary</h3>
        {lines.map((l) => <div className="line" key={l.key} style={{ gridTemplateColumns: "56px 1fr auto", padding: "10px 0" }}>
          <div className="th" style={{ width: 56, height: 56 }}><Thumb l={l} /></div>
          <div><h5>{l.name}</h5><small>{[l.size, l.color].filter(Boolean).join(" · ")} × {l.qty}</small></div><div className="price">{money(l.unit * l.qty)}</div></div>)}
        <div className="row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
        <div className="row"><span>Delivery</span><span>{delivery ? money(delivery) : "Free"}</span></div>
        <div className="row total"><span>Total</span><span>{money(total)}</span></div>
        <button className="btn primary" disabled={busy}>{busy ? "Processing…" : method === "mpesa-stk" ? `Pay ${money(total)} with M-Pesa` : "Place Order"}</button>
        <p className="note">🔒 You will receive an order confirmation by email once your order is placed.</p>
      </aside>
    </form>
  </>);
}
