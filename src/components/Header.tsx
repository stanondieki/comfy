"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "./Cart";
import { I } from "./Icons";
import { SITE } from "@/lib/config";

const NAV = [
  ["/", "Home"], ["/shop", "Shop"], ["/hospitality", "Hospitality & Bulk"],
  ["/about", "About"], ["/gallery", "Gallery"], ["/contact", "Contact"], ["/faq", "FAQs"],
] as const;

export function Header() {
  const path = usePathname();
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  return (<>
    <div className="topbar"><div className="wrap">
      <span>Free Nairobi delivery on orders over KES {SITE.delivery.freeOver.toLocaleString()}</span>
      <span><a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a> &nbsp;·&nbsp; <a href={`mailto:${SITE.email}`}>{SITE.email}</a></span>
    </div></div>
    <header className="hdr"><div className="wrap">
      <Link href="/" className="brand" aria-label="Comfy Covers home">
        <Image src="/brand/logo.png" alt="" width={62} height={62} priority />
        <span><b>Comfy Covers</b><small>Beddings · Bath Linen · Hospitality</small></span>
      </Link>
      <nav className={`nav ${menu ? "open" : ""}`} aria-label="Main" onClick={() => setMenu(false)}>
        {NAV.map(([h, l]) => <Link key={h} href={h} className={(h === "/" ? path === "/" : path.startsWith(h)) ? "on" : ""}>{l}</Link>)}
      </nav>
      <div className="hdr-actions">
        <Link href="/hospitality#quote" className="btn primary sm hdr-cta">Request Quote</Link>
        <button className="cart-btn" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}>{I.bag()}{count > 0 && <span>{count}</span>}</button>
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu} style={{ zIndex: 70 }}>{menu ? I.close() : I.menu()}</button>
      </div>
    </div></header>
  </>);
}
