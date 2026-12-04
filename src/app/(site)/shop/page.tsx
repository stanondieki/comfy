import type { Metadata } from "next";
import { db } from "@/lib/db";
import { ShopBrowser } from "@/components/ShopBrowser";

export const metadata: Metadata = { title: "Shop Bedding, Towels & Hotel Linen", description: "Shop premium duvets, bedsheets, pillowcases, towels, bathrobes and hotel amenities. Pay with M-Pesa. Delivery across Kenya." };
export const dynamic = "force-dynamic";

export default async function Shop({ searchParams }: PageProps<"/shop">) {
  const { cat } = await searchParams;
  const products = await db.products();
  return (<>
    <section className="phero"><div className="wrap"><div className="eyebrow">The Collection</div><h1>Shop Comfy Covers</h1>
      <p className="lead">Premium bedding, bath linen and hospitality essentials – crafted for comfort and made to last.</p></div></section>
    <section className="sec tight"><div className="wrap"><ShopBrowser products={products} initialCat={typeof cat === "string" ? cat : undefined} /></div></section>
  </>);
}
