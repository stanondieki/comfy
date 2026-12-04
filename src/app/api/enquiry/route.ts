import { NextResponse } from "next/server";
import { db, newId } from "@/lib/db";
import { sendEmail, BUSINESS_EMAIL, esc, shell } from "@/lib/notify";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || b.website) return NextResponse.json({ ok: true });
  const name = String(b.name ?? "").slice(0, 100), phone = String(b.phone ?? "").slice(0, 30), email = String(b.email ?? "").slice(0, 120), message = String(b.message ?? "").slice(0, 3000);
  if (!name || !message || (!phone && !email)) return NextResponse.json({ ok: false, error: "Please add your name, a way to reach you and a message." }, { status: 400 });
  const id = newId("E");
  await db.saveEnquiry({ id, createdAt: new Date().toISOString(), name, phone, email, message });
  await sendEmail(BUSINESS_EMAIL(), `New enquiry from ${name}`, shell("New enquiry", `<p><b>${esc(name)}</b> · ${esc(phone)} · ${esc(email)}</p><p>${esc(message)}</p>`));
  return NextResponse.json({ ok: true });
}
