"use client";
import { useState } from "react";
import Link from "next/link";
import { Product, COLORS, unitPrice } from "@/lib/catalog";
import { money, waLink, SITE } from "@/lib/config";
import { useCart } from "./Cart";

export function ProductBuy({ p }: { p: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState(p.sizes?.[0]?.l);
  const [color, setColor] = useState(p.colors[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const unit = unitPrice(p, size);
  const out = p.stock <= 0;
  const desc = `${p.name}${size ? ` – ${size}` : ""}${color ? ` – ${color}` : ""}`;

  return (
    <div className="pdp-info">
      <div>
        {unit ? <div className="big-price">{money(unit)}</div> : <div className="big-price" style={{ fontSize: "1.6rem" }}>Price on request</div>}
        <div className={`stock ${out ? "out" : p.stock < 10 ? "low" : ""}`}>{out ? "Currently out of stock" : p.stock < 10 ? `Only ${p.stock} left` : "In stock"}</div>
      </div>
      {p.sizes && <div><span className="opt-l">Size / Grade — {size}</span><div className="opts">
        {p.sizes.map((s) => <button key={s.l} className={`opt ${size === s.l ? "on" : ""}`} onClick={() => setSize(s.l)}>{s.l}</button>)}</div></div>}
      {p.colors.length > 1 && <div><span className="opt-l">Colour — {color}</span><div className="csw">
        {p.colors.map((c) => <button key={c} className={color === c ? "on" : ""} onClick={() => setColor(c)}><i style={{ background: COLORS[c] }} />{c}</button>)}</div></div>}
      {unit ? (
        <div className="buy">
          <div className="qty"><button aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span><button aria-label="Increase" onClick={() => setQty(qty + 1)}>+</button></div>
          <button className="btn primary" disabled={out} onClick={() => {
            add({ productId: p.id, slug: p.slug, name: p.name, art: p.art, image: p.image, size, color: p.colors.length > 1 ? color : p.colors[0], unit, qty });
            setAdded(true); setTimeout(() => setAdded(false), 1800);
          }}>{added ? "Added ✓" : "Add to Cart"}</button>
          <a className="btn wa" href={waLink(`Hello Comfy Covers, I'd like to order: ${desc} × ${qty}`)} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
        </div>
      ) : (
        <div className="buy">
          <Link className="btn primary" href={`/hospitality?product=${encodeURIComponent(desc)}#quote`}>Request a Quotation</Link>
          <a className="btn wa" href={waLink(`Hello Comfy Covers, please quote: ${desc}`)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
        </div>
      )}
      <ul className="specs">{p.specs.map((s) => <li key={s}>{s}</li>)}</ul>
      <p className="note">Pay securely with M-Pesa or bank transfer · Delivery across Kenya · Questions? Call {SITE.phone}</p>
    </div>
  );
}
