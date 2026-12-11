import Link from "next/link";
import Image from "next/image";
import { SITE, waLink } from "@/lib/config";
import { I } from "./Icons";

export function Footer() {
  return (<>
    <a className="wa-float" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">{I.wa(30)}</a>
    <footer className="ftr"><div className="wrap">
      <div className="ftr-grid">
        <div>
          <div className="brand"><Image src="/brand/logo.png" alt="" width={62} height={62} /><span><b>Comfy Covers</b><small style={{ color: "var(--gold-l)" }}>Limited</small></span></div>
          <p>Your trusted partner in premium bedding, bath linen and hospitality essentials – serving homes, hotels and institutions across Kenya.</p>
          <div className="soc">
            <a href={SITE.social.instagram} aria-label="Instagram">{I.instagram()}</a>
            <a href={SITE.social.facebook} aria-label="Facebook">{I.facebook()}</a>
            <a href={SITE.social.tiktok} aria-label="TikTok">{I.tiktok()}</a>
          </div>
        </div>
        <div><h5>Shop</h5><ul>
          <li><Link href="/shop?cat=bedding">Bedding</Link></li><li><Link href="/shop?cat=bath">Bath Linen</Link></li>
          <li><Link href="/shop?cat=hospitality">Hospitality Linen</Link></li><li><Link href="/shop?cat=amenities">Hotel Amenities</Link></li></ul></div>
        <div><h5>Company</h5><ul>
          <li><Link href="/about">About Us</Link></li><li><Link href="/hospitality">Hospitality & Bulk</Link></li>
          <li><Link href="/gallery">Gallery & Projects</Link></li><li><Link href="/faq">FAQs</Link></li><li><Link href="/contact">Contact</Link></li></ul></div>
        <div><h5>Get in touch</h5><ul>
          <li><a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a></li>
          <li><a href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
          <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li><li><a href={`mailto:${SITE.email2}`}>{SITE.email2}</a></li><li>{SITE.address}</li><li>{SITE.hours}</li></ul></div>
      </div>
      <div className="ftr-bot"><span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span><span>M-Pesa · Bank Transfer · Nationwide delivery</span></div>
    </div></footer>
  </>);
}
