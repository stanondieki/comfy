import { NextResponse } from "next/server";
import { db } from "@/lib/db";

/** Polled by the checkout while an M-Pesa prompt is open. In demo mode the payment "completes" after ~6s. */
export async function GET(_: Request, ctx: RouteContext<"/api/orders/[id]">) {
  const { id } = await ctx.params;
  const o = await db.order(id);
  if (!o) return NextResponse.json({ ok: false }, { status: 404 });
  if (o.payment.state === "pending" && o.payment.demoPaidAt && Date.now() >= o.payment.demoPaidAt) {
    o.payment.state = "paid"; o.payment.receipt = "DEMO" + Math.random().toString(36).slice(2, 9).toUpperCase(); o.status = "paid";
    await db.saveOrder(o);
  }
  return NextResponse.json({ ok: true, state: o.payment.state, status: o.status, receipt: o.payment.receipt });
}
