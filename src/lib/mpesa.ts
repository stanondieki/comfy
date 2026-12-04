import "server-only";

/**
 * Safaricom Daraja (M-Pesa Express / STK Push).
 * Configure in .env.local – see .env.example. Without credentials the site runs in DEMO mode
 * (payment is simulated), so nothing real is charged while the client's Till/Paybill is confirmed.
 */
const env = () => ({
  key: process.env.MPESA_CONSUMER_KEY, secret: process.env.MPESA_CONSUMER_SECRET,
  shortcode: process.env.MPESA_SHORTCODE, passkey: process.env.MPESA_PASSKEY,
  type: process.env.MPESA_TYPE === "till" ? "CustomerBuyGoodsOnline" : "CustomerPayBillOnline",
  till: process.env.MPESA_TILL_NUMBER, // for Buy Goods the PartyB is the Till number
  base: process.env.MPESA_ENV === "production" ? "https://api.safaricom.co.ke" : "https://sandbox.safaricom.co.ke",
  callback: process.env.MPESA_CALLBACK_URL,
});
export const mpesaLive = () => { const e = env(); return !!(e.key && e.secret && e.shortcode && e.passkey && e.callback); };

export function normalizePhone(raw: string) {
  const d = raw.replace(/\D/g, "");
  if (/^0[17]\d{8}$/.test(d)) return "254" + d.slice(1);
  if (/^254[17]\d{8}$/.test(d)) return d;
  if (/^[17]\d{8}$/.test(d)) return "254" + d;
  return null;
}

export async function stkPush(opts: { phone: string; amount: number; reference: string }) {
  const e = env();
  const tok = await fetch(`${e.base}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: "Basic " + Buffer.from(`${e.key}:${e.secret}`).toString("base64") }, cache: "no-store",
  }).then((r) => r.json());
  if (!tok.access_token) throw new Error("M-Pesa auth failed");
  const ts = new Date().toISOString().replace(/\D/g, "").slice(0, 14);
  const password = Buffer.from(`${e.shortcode}${e.passkey}${ts}`).toString("base64");
  const res = await fetch(`${e.base}/mpesa/stkpush/v1/processrequest`, {
    method: "POST", headers: { Authorization: `Bearer ${tok.access_token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      BusinessShortCode: e.shortcode, Password: password, Timestamp: ts, TransactionType: e.type,
      Amount: Math.ceil(opts.amount), PartyA: opts.phone, PartyB: e.type === "CustomerBuyGoodsOnline" ? (e.till ?? e.shortcode) : e.shortcode,
      PhoneNumber: opts.phone, CallBackURL: e.callback, AccountReference: opts.reference.slice(0, 12), TransactionDesc: "Comfy Covers order",
    }),
  }).then((r) => r.json());
  if (res.ResponseCode !== "0") throw new Error(res.errorMessage ?? res.ResponseDescription ?? "STK push failed");
  return res.CheckoutRequestID as string;
}
