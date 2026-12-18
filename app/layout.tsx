import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["600", "700"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

const title = "Calefacción y aire acondicionado en Chiloé | Ecoclima Chiloé";
const description =
  "Instalación, reparación y venta de sistemas de calefacción y aire acondicionado en Ancud y toda la provincia de Chiloé. 8 años de experiencia, tecnología R32, garantía de 1 año y sin pago anticipado.";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: site.domain, siteName: site.name, locale: "es_CL", type: "website", images: ["/trabajos/trabajo-1.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/trabajos/trabajo-1.jpg"] },
};

export const viewport: Viewport = { themeColor: "#07110d", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  name: site.name,
  url: site.domain,
  image: `${site.domain}/trabajos/trabajo-1.jpg`,
  telephone: "+56944176050",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Arturo Prat 336, 2do piso",
    addressLocality: "Ancud",
    addressRegion: "Región de Los Lagos",
    addressCountry: "CL",
  },
  areaServed: "Provincia de Chiloé",
  sameAs: [site.facebook, site.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={`${sora.variable} ${manrope.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
