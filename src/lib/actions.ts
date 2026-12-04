"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { promises as fs } from "fs";
import path from "path";
import { db, Order, Quote } from "./db";
import { adminPassword, endSession, isAdmin, startSession } from "./auth";
import { ArtType, CatId, Product, slugify } from "./catalog";
import { DATA_DIR } from "./paths";

async function guard() { if (!(await isAdmin())) redirect("/admin/login"); }

export async function login(_: unknown, fd: FormData) {
  if (String(fd.get("password")) !== adminPassword()) return { error: "Incorrect password." };
  await startSession(); redirect("/admin");
}
export async function logout() { await endSession(); redirect("/admin/login"); }

export async function saveProduct(fd: FormData) {
  await guard();
  const all = await db.products();
  const id = String(fd.get("id") || "") || "p" + Date.now().toString(36);
  const existing = all.find((p) => p.id === id);
  const name = String(fd.get("name")).trim();
  const sizes = String(fd.get("sizes") ?? "").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const [label, price] = l.split("|").map((s) => s.trim()); return { l: label, p: Number(price) || 0 };
  });
  let image = existing?.image;
  const f = fd.get("image");
  if (f instanceof File && f.size > 0 && f.size < 6 * 1024 * 1024) {
    const ext = path.extname(f.name).toLowerCase();
    if ([".jpg", ".jpeg", ".png", ".webp"].includes(ext)) {
      const dir = path.join(DATA_DIR, "uploads", "products"); await fs.mkdir(dir, { recursive: true });
      const fn = `${id}-${Date.now()}${ext}`; await fs.writeFile(path.join(dir, fn), Buffer.from(await f.arrayBuffer()));
      image = `/api/files/product/${fn}`;
    }
  }
  if (fd.get("removeImage")) image = undefined;
  const por = !!fd.get("por");
  const prod: Product = {
    id, name, slug: existing?.slug ?? slugify(name) + (all.some((p) => p.slug === slugify(name)) ? "-" + id.slice(-3) : ""),
    cat: String(fd.get("cat")) as CatId, art: String(fd.get("art")) as ArtType, desc: String(fd.get("desc")), 
    specs: String(fd.get("specs")).split("\n").map((s) => s.trim()).filter(Boolean),
    colors: String(fd.get("colors")).split(",").map((s) => s.trim()).filter(Boolean),
    sizes: sizes.length ? sizes : undefined, price: sizes.length ? undefined : Number(fd.get("price")) || undefined,
    por, stock: Math.max(0, Number(fd.get("stock")) || 0), featured: !!fd.get("featured"), image,
  };
  await db.saveProducts(existing ? all.map((p) => (p.id === id ? prod : p)) : [prod, ...all]);
  revalidatePath("/", "layout"); redirect("/admin/products");
}
export async function deleteProduct(fd: FormData) {
  await guard(); const id = String(fd.get("id"));
  await db.saveProducts((await db.products()).filter((p) => p.id !== id)); revalidatePath("/", "layout"); redirect("/admin/products");
}
export async function quickStock(fd: FormData) {
  await guard(); const id = String(fd.get("id"));
  await db.saveProducts((await db.products()).map((p) => p.id === id ? { ...p, stock: Math.max(0, Number(fd.get("stock")) || 0) } : p));
  revalidatePath("/", "layout");
}
export async function setOrderStatus(fd: FormData) {
  await guard(); const o = await db.order(String(fd.get("id"))); if (!o) return;
  o.status = String(fd.get("status")) as Order["status"];
  if (fd.get("markPaid")) { o.payment.state = "paid"; if (o.status === "pending") o.status = "paid"; }
  await db.saveOrder(o); revalidatePath("/admin/orders");
}
export async function setQuoteStatus(fd: FormData) {
  await guard(); const q = (await db.quotes()).find((x) => x.id === String(fd.get("id"))); if (!q) return;
  q.status = String(fd.get("status")) as Quote["status"]; await db.saveQuote(q); revalidatePath("/admin/quotes");
}
export async function handleEnquiry(fd: FormData) {
  await guard(); const e = (await db.enquiries()).find((x) => x.id === String(fd.get("id"))); if (!e) return;
  e.handled = !e.handled; await db.saveEnquiry(e); revalidatePath("/admin/enquiries");
}
