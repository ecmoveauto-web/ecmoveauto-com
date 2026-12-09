import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const siteUrl = "https://www.ecmoveauto.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "https://www.ecmoveauto.com/",
  },
  title: {
    default: "EC MOVE AUTO | Convoyage automobile premium au Luxembourg",
    template: "%s | EC MOVE AUTO"
  },
  description:
    "EC MOVE AUTO SARL-S, société établie au Luxembourg, prépare un service de convoyage automobile par conducteur pour particuliers et professionnels. On déplace vos véhicules, pas vos problèmes.",
  applicationName: "EC MOVE AUTO",
  keywords: [
    "convoyage automobile Luxembourg",
    "convoyeur voiture Luxembourg",
    "société de convoyage Luxembourg",
    "livraison véhicule domicile",
    "convoyage véhicule enchères",
    "transfert véhicule professionnel"
  ],
  openGraph: {
    type: "website",
    locale: "fr_LU",
    url: siteUrl,
    siteName: "EC MOVE AUTO",
    title: "EC MOVE AUTO | Convoyage automobile premium au Luxembourg",
    description: "Convoyage automobile par conducteur : demandes étudiées pour particuliers et professionnels au Luxembourg et en Europe."
  },
  twitter: {
    card: "summary_large_image",
    title: "EC MOVE AUTO | Convoyage automobile premium",
    description: "On déplace vos véhicules, pas vos problèmes."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "EC MOVE AUTO SARL-S",
    alternateName: "EC MOVE AUTO",
    url: siteUrl,
    email: "digital@ecmoveauto.com",
    telephone: "+352 691 398 401",
    address: {
      "@type": "PostalAddress",
      streetAddress: "10A, rue du Puits",
      postalCode: "L-2355",
      addressLocality: "Luxembourg",
      addressCountry: "LU"
    }
  };

  return (
    <html lang="fr" className={`${montserrat.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
