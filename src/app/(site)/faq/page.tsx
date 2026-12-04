import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "FAQs", description: "Answers about delivery, M-Pesa payments, bulk orders and products at Comfy Covers." };

const G: [string, [string, string][]][] = [
  ["Delivery", [["Where do you deliver?", "We deliver across Kenya. Nairobi and environs are the fastest; other counties are dispatched by courier or bus parcel service."],
    ["How long does delivery take?", "Nairobi orders are usually delivered within 1–2 working days. Other regions typically take 2–5 working days."], ["Is delivery free?", "Delivery within Nairobi is free on orders above KES 15,000. Other orders are charged a flat zone rate shown at checkout."]]],
  ["Payments", [["How do I pay?", "Choose M-Pesa (an instant payment prompt is sent to your phone), pay manually to our Till Number, or use bank transfer."],
    ["Is checkout secure?", "Yes. M-Pesa payments are processed by Safaricom – we never see your PIN. You receive an order confirmation immediately."], ["When is my order confirmed?", "Immediately after payment is received. Bank transfer orders are confirmed once the transfer reflects."]]],
  ["Bulk & hospitality orders", [["Can I get a bulk quotation?", "Absolutely. Use our quotation form or WhatsApp us your requirements – rooms, bed sizes, quantities and towel GSM – and we'll send a customised quote."],
    ["Do you offer ongoing supply?", "Yes. Many clients arrange repeat or scheduled supply. Tell us your needs in the quotation form."], ["Is there a minimum order?", "Hospitality pricing applies at bulk quantities. Contact us and we'll advise for your product mix."]]],
  ["Products", [["What sizes do duvets and sheets come in?", "3×6, 4×6, 5×6 and 6×6 ft. Hospitality sizes can be arranged on request."], ["How do I care for my linen?", "Machine wash warm, tumble dry low. Hotel-grade items are made for commercial laundering."],
    ["Can I return an item?", "Unused items in original packaging can be returned within 7 days. Please contact us first."]]],
];

export default function FAQ() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: G.flatMap(([, q]) => q.map(([n, a]) => ({ "@type": "Question", name: n, acceptedAnswer: { "@type": "Answer", text: a } }))) };
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <section className="phero"><div className="wrap"><div className="eyebrow">FAQs</div><h1>Good to know.</h1><p className="lead">Everything about delivery, payments, bulk orders and our products.</p></div></section>
    <section className="sec"><div className="wrap"><div className="faq">
      {G.map(([h, qs]) => <div key={h}><h3>{h}</h3><div style={{ display: "grid", gap: 12, marginTop: 14 }}>{qs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div>)}
      <p className="center" style={{ marginTop: 40 }}>Still have a question? <Link className="link" href="/contact">Contact us</Link></p>
    </div></div></section>
  </>);
}
