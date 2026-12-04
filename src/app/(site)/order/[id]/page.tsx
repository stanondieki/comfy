import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { SITE, money, waLink } from "@/lib/config";

export const metadata: Metadata = { title: "Order confirmation", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function OrderPage({ params }: PageProps<"/order/[id]">) {
  const { id } = await params; const o = await db.order(id); if (!o) notFound();
  const paid = o.payment.state === "paid";
  return (<section className="sec tight"><div className="wrap" style={{ maxWidth: 760 }}>
    <div className="panel" style={{ display: "grid", gap: 18 }}>
      <div className="eyebrow">Order {o.id}</div>
      <h1 style={{ fontSize: "2.6rem", color: "var(--burg)" }}>{paid ? "Thank you – payment received" : "Thank you – order placed"}</h1>
      <p className="lead">{paid ? <>M-Pesa receipt <b>{o.payment.receipt}</b>. We&apos;re preparing your order{o.customer.email ? " and have emailed your confirmation" : ""}.</>
        : "We have received your order. Please complete payment using the details below so we can dispatch it."}</p>
      {!paid && o.payment.method === "mpesa-till" && <div className="alert info">Pay <b>{money(o.total)}</b> to M-Pesa <b>Till {SITE.mpesaTill}</b>. Use <b>{o.id}</b> as your reference, then send us the confirmation message.</div>}
      {!paid && o.payment.method === "bank" && <div className="alert info">Transfer <b>{money(o.total)}</b> to <b>{SITE.bank.bank}</b> · {SITE.bank.account} · {SITE.bank.branch}. Use <b>{o.id}</b> as the reference.</div>}
      {!paid && o.payment.method === "mpesa-stk" && <div className="alert info">We couldn&apos;t confirm your M-Pesa payment yet. If you didn&apos;t receive a prompt, pay manually to Till <b>{SITE.mpesaTill}</b> with reference <b>{o.id}</b>, or contact us.</div>}
      <table className="t" style={{ fontSize: ".92rem" }}><tbody>
        {o.items.map((i, k) => <tr key={k}><td>{i.name}<br /><small style={{ color: "var(--muted)" }}>{[i.size, i.color].filter(Boolean).join(" · ")}</small></td><td>× {i.qty}</td><td align="right">{money(i.unit * i.qty)}</td></tr>)}
        <tr><td colSpan={2}>Delivery</td><td align="right">{o.delivery ? money(o.delivery) : "Free"}</td></tr>
        <tr><td colSpan={2}><b>Total</b></td><td align="right"><b>{money(o.total)}</b></td></tr></tbody></table>
      <p className="note">Delivering to {o.customer.name}, {o.customer.address}, {o.customer.city}</p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <a className="btn wa" href={waLink(`Hello Comfy Covers, my order is ${o.id} (${money(o.total)}).`)} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
        <Link className="btn ghost" href="/shop">Continue shopping</Link></div>
    </div></div></section>);
}
