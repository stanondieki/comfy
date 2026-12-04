import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { sendEmail, BUSINESS_EMAIL } from "@/lib/notify";

/** Safaricom posts the payment result here (set MPESA_CALLBACK_URL to https://your-domain/api/mpesa/callback). */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const cb = body?.Body?.stkCallback;
  if (!cb) return NextResponse.json({ ResultCode: 0, ResultDesc: "ignored" });
  const orders = await db.orders();
  const o = orders.find((x) => x.payment.checkoutId === cb.CheckoutRequestID);
  if (o) {
    if (cb.ResultCode === 0) {
      const items: { Name: string; Value: string | number }[] = cb.CallbackMetadata?.Item ?? [];
      o.payment.receipt = String(items.find((i) => i.Name === "MpesaReceiptNumber")?.Value ?? "");
      o.payment.state = "paid"; o.status = "paid";
      await sendEmail(BUSINESS_EMAIL(), `Payment received – ${o.id}`, `<p>M-Pesa receipt ${o.payment.receipt} for order ${o.id}.</p>`);
    } else o.payment.state = "failed";
    await db.saveOrder(o);
  }
  return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
}
