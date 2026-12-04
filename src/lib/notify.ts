import "server-only";
import { SITE } from "./config";

/** Sends email through Resend if RESEND_API_KEY is set; otherwise logs it (dev). Swap for any provider. */
export async function sendEmail(to: string | string[], subject: string, html: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) { console.log(`[email:dev] to=${[to].flat().join(",")} subject="${subject}"`); return false; }
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.EMAIL_FROM ?? `${SITE.short} <onboarding@resend.dev>`, to, subject, html }),
    });
    return r.ok;
  } catch (e) { console.error("email failed", e); return false; }
}
export const BUSINESS_EMAIL = () => process.env.BUSINESS_EMAIL ?? SITE.email;
export const esc = (s: unknown) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));
export const shell = (title: string, body: string) =>
  `<div style="font-family:Georgia,serif;max-width:600px;margin:auto;border:1px solid #e4d9c2"><div style="background:#4A0A16;color:#fff;padding:22px 28px"><b style="font-size:22px">Comfy Covers</b></div><div style="padding:28px;color:#2B1A1E"><h2 style="color:#6E1020;margin-top:0">${esc(title)}</h2>${body}</div></div>`;
