import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { CATS } from "@/lib/catalog";
import { ProductArt } from "@/components/Art";
import { ProductBuy } from "@/components/ProductBuy";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params; const p = await db.product(slug);
  return p ? { title: p.name, description: p.desc } : {};
}

export default async function Product({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const p = await db.product(slug); if (!p) notFound();
  const cat = CATS.find((c) => c.id === p.cat)!;
  const related = (await db.products()).filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.desc, category: cat.name,
    ...(p.sizes || p.price ? { offers: { "@type": "Offer", priceCurrency: "KES", price: p.sizes ? Math.min(...p.sizes.map((s) => s.p)) : p.price, availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" } } : {}) };
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <section className="sec tight"><div className="wrap">
      <div className="crumbs"><Link href="/shop">Shop</Link> / <Link href={`/shop?cat=${cat.id}`}>{cat.name}</Link> / {p.name}</div>
      <div className="pdp">
        <div className="gal">{/* eslint-disable-next-line @next/next/no-img-element */}
          {p.image ? <img src={p.image} alt={p.name} /> : <ProductArt type={p.art} color={p.colors[0]} />}</div>
        <div style={{ display: "grid", gap: 22 }}>
          <div><div className="eyebrow">{cat.name}</div><h1 style={{ marginTop: 14 }}>{p.name}</h1><p className="lead" style={{ marginTop: 14 }}>{p.desc}</p></div>
          <ProductBuy p={p} />
        </div>
      </div>
    </div></section>
    {related.length > 0 && <section className="sec alt"><div className="wrap"><div className="sec-head center"><div className="eyebrow">You may also love</div><h2>Complete the look</h2></div>
      <div className="grid">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div></div></section>}
  </>);
}
