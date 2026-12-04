import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { db, newId } from "@/lib/db";
import { DATA_DIR } from "@/lib/paths";
import { sendEmail, BUSINESS_EMAIL, esc, shell } from "@/lib/notify";

export async function POST(req: Request) {
  const fd = await req.formData();
  const fields: Record<string, string> = {};
  for (const [k, v] of fd.entries()) {
    if (typeof v === "string") fields[k] = fields[k] ? `${fields[k]}, ${v.slice(0, 2000)}` : v.slice(0, 2000);
  }
  if (fields.website) return NextResponse.json({ ok: true }); // honeypot
  if (!fields.contact || !fields.phone || !fields.org) return NextResponse.json({ ok: false, error: "Please complete the required fields." }, { status: 400 });

  const id = newId("Q");
  let fileName: string | undefined, filePath: string | undefined;
  const file = fd.get("file");
  if (file instanceof File && file.size > 0) {
    if (file.size > 8 * 1024 * 1024) return NextResponse.json({ ok: false, error: "File is too large (max 8 MB)." }, { status: 400 });
    const ext = path.extname(file.name).toLowerCase().replace(/[^.a-z0-9]/g, "").slice(0, 6);
    if (![".pdf", ".xlsx", ".xls", ".csv", ".doc", ".docx", ".png", ".jpg", ".jpeg"].includes(ext)) return NextResponse.json({ ok: false, error: "Unsupported file type." }, { status: 400 });
    const dir = path.join(DATA_DIR, "uploads"); await fs.mkdir(dir, { recursive: true });
    filePath = `${id}${ext}`; fileName = file.name.slice(0, 120);
    await fs.writeFile(path.join(dir, filePath), Buffer.from(await file.arrayBuffer()));
  }
  delete fields.website;
  await db.saveQuote({ id, createdAt: new Date().toISOString(), status: "new", fields, fileName, filePath });

  const rows = Object.entries(fields).map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#6F6064;text-transform:capitalize">${esc(k)}</td><td>${esc(v)}</td></tr>`).join("");
  await sendEmail(BUSINESS_EMAIL(), `New quotation request ${id} – ${fields.org}`,
    shell("New quotation request", `<p>Reference <b>${id}</b>${fileName ? ` · attachment: ${esc(fileName)} (see admin)` : ""}</p><table>${rows}</table>`));
  if (fields.email) await sendEmail(fields.email, "We've received your quotation request",
    shell("Thank you", `<p>Dear ${esc(fields.contact)},</p><p>We have received your request (ref <b>${id}</b>). Our team will respond with a customised quotation shortly.</p><p>— Comfy Covers Limited</p>`));
  return NextResponse.json({ ok: true, id });
}
