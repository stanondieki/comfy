import { CartProvider } from "@/components/Cart";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/config";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  const ld = {
    "@context": "https://schema.org", "@type": "HomeGoodsStore", name: SITE.name, url: SITE.url,
    image: `${SITE.url}/brand/logo.png`, telephone: SITE.phone, email: SITE.email,
    address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
    priceRange: "KES", areaServed: "Kenya",
  };
  return (
    <CartProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Header />
      <main>{children}</main>
      <Footer />
    </CartProvider>
  );
}
