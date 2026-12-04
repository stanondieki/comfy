import { NextResponse } from "next/server";
import { db, newId, Order } from "@/lib/db";
import { unitPrice } from "@/lib/catalog";
import { SITE } from "@/lib/config";
import { sendEmail, BUSINESS_EMAIL, esc, shell } from "@/lib/notify";
import { money } from "@/lib/config";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b?.items?.length || !b.customer) return NextResponse.json({ ok: false, error: "Your cart is empty." }, { status: 400 });
  const c = b.customer;
  if (!c.name || !c.phone || !c.address || !c.city) return NextResponse.json({ ok: false, error: "Please complete your delivery details." }, { status: 400 });

  // Prices are ALWAYS recomputed on the server from the catalogue – never trusted from the browser.
  const products = await db.products();
  const items: Order["items"] = [];
  for (const it of b.items as { productId: string; size?: string; color?: string; qty: number }[]) {
    const p = products.find((x) => x.id === it.productId);
    const unit = p ? unitPrice(p, it.size) : null;
    const qty = Math.max(1, Math.min(500, Math.floor(Number(it.qty) || 1)));
    if (p?.sizes?.length && !p.sizes.some((x) => x.l === it.size)) return NextResponse.json({ ok: false, error: `Please re-select the size for "${p.name}".` }, { status: 400 });
    if (!p || unit == null) return NextResponse.json({ ok: false, error: "An item in your cart is no longer available." }, { status: 400 });
    if (p.stock < qty) return NextResponse.json({ ok: false, error: `Sorry, only ${p.stock} of "${p.name}" left.` }, { status: 400 });
    items.push({ productId: p.id, name: p.name, size: it.size, color: it.color, qty, unit });
  }
  const subtotal = items.reduce((a, i) => a + i.unit * i.qty, 0);
  const zone = b.zone === "nationwide" ? "nationwide" : "nairobi";
  const delivery = subtotal >= SITE.delivery.freeOver && zone === "nairobi" ? 0 : SITE.delivery[zone];
  const method = ["mpesa-stk", "mpesa-till", "bank"].includes(b.method) ? b.method : "mpesa-stk";
  const order: Order = {
    id: newId("CC"), createdAt: new Date().toISOString(), status: "pending",
    customer: { name: String(c.name).slice(0, 100), phone: String(c.phone).slice(0, 30), email: String(c.email ?? "").slice(0, 120), city: String(c.city).slice(0, 80), address: String(c.address).slice(0, 300), notes: String(c.notes ?? "").slice(0, 500) },
    zone, items, subtotal, delivery, total: subtotal + delivery, payment: { method, state: "unpaid" },
  };
  await db.saveOrder(order);

  const lines = items.map((i) => `<tr><td>${esc(i.name)} <small>${esc([i.size, i.color].filter(Boolean).join(" · "))}</small></td><td>× ${i.qty}</td><td align="right">${money(i.unit * i.qty)}</td></tr>`).join("");
  const html = shell(`Order ${order.id}`, `<table width="100%">${lines}<tr><td colspan="2">Delivery</td><td align="right">${money(delivery)}</td></tr><tr><td colspan="2"><b>Total</b></td><td align="right"><b>${money(order.total)}</b></td></tr></table><p>Payment: ${method}</p>`);
  await sendEmail(BUSINESS_EMAIL(), `New order ${order.id} – ${money(order.total)}`, html + `<p>${esc(order.customer.name)} · ${esc(order.customer.phone)} · ${esc(order.customer.address)}, ${esc(order.customer.city)}</p>`);
  if (order.customer.email) await sendEmail(order.customer.email, `Order confirmation ${order.id}`, html);
  return NextResponse.json({ ok: true, id: order.id, total: order.total });
}
