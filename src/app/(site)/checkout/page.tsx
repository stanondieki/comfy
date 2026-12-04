import type { Metadata } from "next";
import { Checkout } from "@/components/Checkout";
export const metadata: Metadata = { title: "Checkout", robots: { index: false } };
export default function Page() {
  return (<><section className="phero"><div className="wrap"><div className="eyebrow">Secure checkout</div><h1>Complete your order</h1></div></section>
    <section className="sec tight"><div className="wrap"><Checkout /></div></section></>);
}
