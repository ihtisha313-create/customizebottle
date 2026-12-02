import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Noto_Nastaliq_Urdu } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WaterAtmosphere from "@/components/WaterAtmosphere";
import { LocaleProvider } from "@/components/LocaleProvider";
import { siteConfig } from "@/lib/site";
import "./globals.css";
import "./phase2.css";
import "./phase3.css";
import "./homepage.css";
import "./water-theme.css";
import "./bilingual.css";
import "./responsive.css";
import "./design-system.css";
import "./home-editorial.css";
import "./inner-editorial.css";
import "./launch-polish.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const urdu = Noto_Nastaliq_Urdu({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-urdu", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: { default: "ZarVera | Custom-Branded Bottled Water for Businesses", template: "%s | ZarVera" },
  description: "Customized drinking-water bottles for hotels, restaurants, hospitals, wedding halls, events and businesses across Pakistan. Minimum order starts at 500 bottles.",
  applicationName: "ZarVera",
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: siteConfig.domain },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: siteConfig.domain,
    siteName: "ZarVera",
    title: "Your Brand. On Every Bottle. | ZarVera",
    description: "Custom-branded bottled-water solutions for businesses across Pakistan.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ZarVera custom-branded bottled-water solutions" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "ZarVera | Your Brand. On Every Bottle.",
    description: "Custom-branded bottled-water solutions for businesses.",
    images: ["/opengraph-image"]
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0369A1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    logo: siteConfig.domain + "/zarvera-logo.svg",
    slogan: siteConfig.tagline,
    url: siteConfig.domain,
    description: "Customized drinking-water bottles for businesses.",
    telephone: siteConfig.whatsappDisplay,
    areaServed: { "@type": "Country", name: "Pakistan" },
    address: { "@type": "PostalAddress", addressLocality: "Peshawar", addressRegion: "Khyber Pakhtunkhwa", addressCountry: "PK" }
  };

  return (
    <html lang="en" className={inter.variable + " " + manrope.variable + " " + urdu.variable}>
      <body>
        <LocaleProvider>
          <WaterAtmosphere />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
          <a className="skip-to-content" href="#main-content">Skip to content</a>
          <Header />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </LocaleProvider>
      </body>
    </html>
  );
}
