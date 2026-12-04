import Link from "next/link";
import { Product, COLORS, fromPrice, CATS } from "@/lib/catalog";
import { money } from "@/lib/config";
import { ProductArt } from "./Art";

export function ProductCard({ p }: { p: Product }) {
  const from = fromPrice(p);
  const out = p.stock <= 0;
  return (
    <Link href={`/shop/${p.slug}`} className="card">
      <div className="img">
        {out ? <span className="tag" style={{ background: "#777" }}>Sold out</span> : p.por ? <span className="tag gold">Bulk</span> : p.featured ? <span className="tag">Bestseller</span> : null}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : <ProductArt type={p.art} color={p.colors[0]} />}
      </div>
      <div>
        <div className="meta">{CATS.find((c) => c.id === p.cat)?.name}</div>
        <h4>{p.name}</h4>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
          <span className="price">{from ? <><small>{p.sizes ? "From " : ""}</small>{money(from)}</> : <small>Price on request</small>}</span>
          <span className="swatches">{p.colors.slice(0, 5).map((c) => <i key={c} className="sw" title={c} style={{ background: COLORS[c] }} />)}</span>
        </div>
      </div>
    </Link>
  );
}
