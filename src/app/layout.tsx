import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SITE } from "@/lib/config";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Comfy Covers | Premium Bedding, Bath Linen & Hospitality Supplies Kenya", template: "%s | Comfy Covers" },
  description: "Comfy Covers Limited – premium duvets, bedsheets, towels and bathrobes for homes, plus hotel linen, amenities and bulk supply for hotels, Airbnbs, guest houses and institutions across Kenya.",
  keywords: ["bedding Kenya", "hotel linen Nairobi", "duvets Kenya", "hotel towels bulk", "hospitality supplies Kenya", "Comfy Covers"],
  openGraph: { title: "Comfy Covers – Comfort. Quality. Elegance.", description: "Premium bedding, bath linen and hospitality essentials in Kenya.", type: "website", locale: "en_KE", siteName: SITE.name },
  icons: { icon: "/brand/logo.png" },
};
export const viewport: Viewport = { themeColor: "#4A0A16", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>{children}</body>
    </html>
  );
}
