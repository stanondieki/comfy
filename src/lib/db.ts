import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { existsSync } from "fs";
import { Product, SEED_PRODUCTS } from "./catalog";
import { DATA_DIR } from "./paths";

/**
 * Tiny JSON-file data layer so the project runs with zero setup.
 * Every function here is the single seam to replace with Postgres/Supabase/etc. in production
 * (file storage is not persistent on serverless hosts like Vercel).
 */
const DIR = DATA_DIR;

async function read<T>(name: string, fallback: T): Promise<T> {
  try { return JSON.parse(await fs.readFile(path.join(DIR, name + ".json"), "utf8")) as T; }
  catch { return fallback; }
}
async function write<T>(name: string, data: T) {
  await fs.mkdir(DIR, { recursive: true });
  await fs.writeFile(path.join(DIR, name + ".json"), JSON.stringify(data, null, 2));
}

export type OrderStatus = "pending" | "paid" | "processing" | "delivered" | "cancelled";
export interface OrderItem { productId: string; name: string; size?: string; color?: string; qty: number; unit: number }
export interface Order {
  id: string; createdAt: string; status: OrderStatus;
  customer: { name: string; phone: string; email: string; city: string; address: string; notes?: string };
  zone: "nairobi" | "nationwide";
  items: OrderItem[]; subtotal: number; delivery: number; total: number;
  payment: { method: "mpesa-stk" | "mpesa-till" | "bank"; state: "unpaid" | "pending" | "paid" | "failed"; phone?: string; checkoutId?: string; receipt?: string; demoPaidAt?: number };
}
export interface Quote {
  id: string; createdAt: string; status: "new" | "contacted" | "quoted" | "won" | "lost";
  fields: Record<string, string>; fileName?: string; filePath?: string;
}
export interface Enquiry { id: string; createdAt: string; name: string; phone: string; email: string; message: string; handled?: boolean }

export const db = {
  async products(): Promise<Product[]> {
    const list = await read("products", SEED_PRODUCTS);
    return list.map((p) => {
      if (p.image) return p;
      for (const e of ["jpg", "jpeg", "webp", "png"]) if (existsSync(path.join(process.cwd(), "public", "images", "products", p.slug + "." + e))) return { ...p, image: "/images/products/" + p.slug + "." + e };
      return p;
    });
  },
  async saveProducts(p: Product[]) { await write("products", p); },
  async product(slug: string) { return (await this.products()).find((p) => p.slug === slug); },
  async orders(): Promise<Order[]> { return read("orders", []); },
  async order(id: string) { return (await this.orders()).find((o) => o.id === id); },
  async saveOrder(o: Order) {
    const all = await this.orders(); const i = all.findIndex((x) => x.id === o.id);
    if (i >= 0) all[i] = o; else all.unshift(o);
    await write("orders", all);
  },
  async quotes(): Promise<Quote[]> { return read("quotes", []); },
  async saveQuote(q: Quote) {
    const all = await this.quotes(); const i = all.findIndex((x) => x.id === q.id);
    if (i >= 0) all[i] = q; else all.unshift(q);
    await write("quotes", all);
  },
  async enquiries(): Promise<Enquiry[]> { return read("enquiries", []); },
  async saveEnquiry(e: Enquiry) {
    const all = await this.enquiries(); const i = all.findIndex((x) => x.id === e.id);
    if (i >= 0) all[i] = e; else all.unshift(e);
    await write("enquiries", all);
  },
};

export const newId = (prefix: string) =>
  `${prefix}-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
