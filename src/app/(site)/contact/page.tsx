import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { I } from "@/components/Icons";
import { SITE, waLink } from "@/lib/config";

export const metadata: Metadata = { title: "Contact Us", description: "Call, WhatsApp or email Comfy Covers Limited. Visit us in Nairobi." };

export default function Contact() {
  const items = [[I.phone(22), "Call us", <a key="a" href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>],
    [I.wa(22), "WhatsApp", <a key="b" href={waLink()} target="_blank" rel="noopener noreferrer">Chat with us now</a>],
    [I.mail(22), "Email", <span key="c"><a href={`mailto:${SITE.email}`}>{SITE.email}</a><br /><a href={`mailto:${SITE.email2}`}>{SITE.email2}</a></span>],
    [I.pin(22), "Visit", <span key="d">{SITE.address}</span>], [I.clock(22), "Hours", <span key="e">{SITE.hours}</span>]] as const;
  return (<>
    <section className="phero"><div className="wrap"><div className="eyebrow">Contact</div><h1>We&apos;d love to hear from you.</h1>
      <p className="lead">Questions about an order, a product or a hospitality supply? Reach us the way that suits you best.</p></div></section>
    <section className="sec"><div className="wrap two-col">
      <ContactForm />
      <div className="cinfo">
        {items.map(([ico, t, v], i) => <div className="ci" key={i}><span className="ico">{ico}</span><div><b>{t}</b>{v}</div></div>)}
        <iframe className="map" title="Map" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`} />
        <div style={{ display: "flex", gap: 10 }}>
          <a className="btn ghost sm" href={SITE.social.instagram}>Instagram</a><a className="btn ghost sm" href={SITE.social.facebook}>Facebook</a><a className="btn ghost sm" href={SITE.social.tiktok}>TikTok</a></div>
      </div>
    </div></section>
  </>);
}
