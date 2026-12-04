"use client";
import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import Link from "next/link";
import type { ArtType } from "@/lib/catalog";
import { ProductArt } from "./Art";
import { money, SITE } from "@/lib/config";
import { I } from "./Icons";

export interface CartLine { key: string; productId: string; slug: string; name: string; art: ArtType; image?: string; size?: string; color?: string; unit: number; qty: number }
interface Ctx {
  lines: CartLine[]; count: number; subtotal: number; open: boolean; setOpen: (v: boolean) => void;
  add: (l: Omit<CartLine, "key">) => void; setQty: (key: string, q: number) => void; remove: (key: string) => void; clear: () => void; ready: boolean;
}
const C = createContext<Ctx | null>(null);
export const useCart = () => { const c = useContext(C); if (!c) throw new Error("CartProvider missing"); return c; };

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  // Reading localStorage must happen after hydration, so this one-time setState-in-effect is intentional.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { try { setLines(JSON.parse(localStorage.getItem("cc_cart") ?? "[]")); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) localStorage.setItem("cc_cart", JSON.stringify(lines)); }, [lines, ready]);

  const add = useCallback((l: Omit<CartLine, "key">) => {
    const key = [l.productId, l.size, l.color].join("|");
    setLines((p) => p.some((x) => x.key === key) ? p.map((x) => x.key === key ? { ...x, qty: x.qty + l.qty } : x) : [...p, { ...l, key }]);
    setOpen(true);
  }, []);
  const setQty = useCallback((key: string, q: number) => setLines((p) => p.map((x) => x.key === key ? { ...x, qty: Math.max(1, q) } : x)), []);
  const remove = useCallback((key: string) => setLines((p) => p.filter((x) => x.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);
  const v = useMemo(() => ({
    lines, open, setOpen, add, setQty, remove, clear, ready,
    count: lines.reduce((a, l) => a + l.qty, 0), subtotal: lines.reduce((a, l) => a + l.qty * l.unit, 0),
  }), [lines, open, add, setQty, remove, clear, ready]);
  return <C.Provider value={v}>{children}<CartDrawer /></C.Provider>;
}

export function Thumb({ l }: { l: Pick<CartLine, "art" | "image" | "color" | "name"> }) {
  // eslint-disable-next-line @next/next/no-img-element
  return l.image ? <img src={l.image} alt={l.name} /> : <ProductArt type={l.art} color={l.color} />;
}

function CartDrawer() {
  const { lines, open, setOpen, setQty, remove, subtotal } = useCart();
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false); addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [setOpen]);
  const toFree = SITE.delivery.freeOver - subtotal;
  return (<>
    <div className={`scrim ${open ? "on" : ""}`} onClick={() => setOpen(false)} />
    <aside className={`drawer ${open ? "on" : ""}`} aria-label="Shopping cart" aria-hidden={!open}>
      <header><h3>Your Cart</h3><button onClick={() => setOpen(false)} aria-label="Close cart">{I.close(22)}</button></header>
      <div className="lines">
        {lines.length === 0 ? (
          <div className="empty"><span style={{ color: "var(--gold)" }}>{I.bag(44)}</span><p>Your cart is empty.</p>
            <Link className="btn ghost sm" href="/shop" onClick={() => setOpen(false)}>Browse the collection</Link></div>
        ) : lines.map((l) => (
          <div className="line" key={l.key}>
            <div className="th"><Thumb l={l} /></div>
            <div><h5>{l.name}</h5><small>{[l.size, l.color].filter(Boolean).join(" · ")}</small>
              <div className="qty" style={{ marginTop: 8 }}><button aria-label="Decrease" onClick={() => setQty(l.key, l.qty - 1)}>−</button><span>{l.qty}</span><button aria-label="Increase" onClick={() => setQty(l.key, l.qty + 1)}>+</button></div>
              <div><button className="rm" onClick={() => remove(l.key)}>Remove</button></div></div>
            <div className="price">{money(l.unit * l.qty)}</div>
          </div>))}
      </div>
      {lines.length > 0 && <footer>
        {toFree > 0 ? <p className="note">Add {money(toFree)} more for free Nairobi delivery.</p> : <p className="note" style={{ color: "#2d7a4b" }}>You qualify for free Nairobi delivery.</p>}
        <div className="row total"><span>Subtotal</span><span>{money(subtotal)}</span></div>
        <Link href="/checkout" className="btn primary" onClick={() => setOpen(false)}>Secure Checkout</Link>
        <p className="note center" style={{ textAlign: "center" }}>Pay with M-Pesa or bank transfer</p>
      </footer>}
    </aside>
  </>);
}
