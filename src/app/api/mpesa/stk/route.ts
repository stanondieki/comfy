import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { mpesaLive, normalizePhone, stkPush } from "@/lib/mpesa";

export async function POST(req: Request) {
  const { orderId, phone } = await req.json().catch(() => ({}));
  const order = orderId ? await db.order(orderId) : undefined;
  const msisdn = normalizePhone(String(phone ?? ""));
  if (!order) return NextResponse.json({ ok: false, error: "Order not found." }, { status: 404 });
  if (!msisdn) return NextResponse.json({ ok: false, error: "Enter a valid Safaricom number, e.g. 0712 345 678." }, { status: 400 });
  try {
    if (mpesaLive()) order.payment.checkoutId = await stkPush({ phone: msisdn, amount: order.total, reference: order.id });
    else order.payment.demoPaidAt = Date.now() + 6000; // DEMO: simulate the customer entering their PIN
    order.payment = { ...order.payment, method: "mpesa-stk", state: "pending", phone: msisdn };
    await db.saveOrder(order);
    return NextResponse.json({ ok: true, demo: !mpesaLive() });
  } catch (e) {
    return NextResponse.json({ ok: false, error: e instanceof Error ? e.message : "Could not start M-Pesa payment." }, { status: 502 });
  }
}
