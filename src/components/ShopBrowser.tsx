"use client";
import { useMemo, useState } from "react";
import { CATS, CatId, Product, fromPrice } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

export function ShopBrowser({ products, initialCat }: { products: Product[]; initialCat?: string }) {
  const [cat, setCat] = useState<CatId | "all">(CATS.some((c) => c.id === initialCat) ? (initialCat as CatId) : "all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("featured");
  const list = useMemo(() => {
    let l = products.filter((p) => (cat === "all" || p.cat === cat) && (!q || (p.name + p.desc).toLowerCase().includes(q.toLowerCase())));
    if (sort === "low") l = [...l].sort((a, b) => (fromPrice(a) ?? 1e9) - (fromPrice(b) ?? 1e9));
    if (sort === "high") l = [...l].sort((a, b) => (fromPrice(b) ?? -1) - (fromPrice(a) ?? -1));
    if (sort === "featured") l = [...l].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return l;
  }, [products, cat, q, sort]);
  return (<>
    <div className="toolbar">
      <div className="pills" role="tablist">
        <button className={`pill ${cat === "all" ? "on" : ""}`} onClick={() => setCat("all")}>All</button>
        {CATS.map((c) => <button key={c.id} className={`pill ${cat === c.id ? "on" : ""}`} onClick={() => setCat(c.id)}>{c.name}</button>)}
      </div>
      <div className="tools">
        <input className="in" placeholder="Search products…" aria-label="Search products" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="in" aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
        </select>
      </div>
    </div>
    {list.length ? <div className="grid">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      : <div className="empty"><p>No products match your search.</p></div>}
  </>);
}
