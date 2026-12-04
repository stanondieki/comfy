import { db } from "@/lib/db";
import { setOrderStatus } from "@/lib/actions";
import { money } from "@/lib/config";
export const dynamic = "force-dynamic";

export default async function Orders() {
  const list = await db.orders();
  return (<><h1>Orders</h1>{!list.length && <p className="note">No orders yet.</p>}
    <div style={{ display: "grid", gap: 14 }}>{list.map((o) => <div className="panel" style={{ padding: 24 }} key={o.id}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div><b>{o.id}</b> · <span className="note">{new Date(o.createdAt).toLocaleString("en-KE")}</span><br />{o.customer.name} · {o.customer.phone}{o.customer.email && ` · ${o.customer.email}`}<br />
          <span className="note">{o.customer.address}, {o.customer.city}{o.customer.notes && ` — “${o.customer.notes}”`}</span></div>
        <div style={{ textAlign: "right" }}><b style={{ fontSize: "1.3rem", fontFamily: "var(--serif)" }}>{money(o.total)}</b><br />
          <span className={`badge ${o.payment.state}`}>{o.payment.method} · {o.payment.state}</span> {o.payment.receipt && <small>{o.payment.receipt}</small>}</div></div>
      <ul style={{ margin: "12px 0", paddingLeft: 18, fontSize: ".9rem" }}>{o.items.map((i, k) => <li key={k}>{i.name} {[i.size, i.color].filter(Boolean).join(" · ")} × {i.qty}</li>)}</ul>
      <form action={setOrderStatus} className="inline"><input type="hidden" name="id" value={o.id} />
        <select className="in" name="status" defaultValue={o.status} style={{ width: "auto" }}>{["pending", "paid", "processing", "delivered", "cancelled"].map((s) => <option key={s}>{s}</option>)}</select>
        {o.payment.state !== "paid" && <label className="note"><input type="checkbox" name="markPaid" /> mark as paid (bank / manual M-Pesa)</label>}
        <button className="btn ghost sm">Update</button></form></div>)}</div></>);
}
