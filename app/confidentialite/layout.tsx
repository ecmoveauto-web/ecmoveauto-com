import type { Metadata } from "next";
import type { ReactNode } from "react";

const pageUrl = "https://www.ecmoveauto.com/confidentialite";

export const metadata: Metadata = {
  title: {
    absolute: "Politique de confidentialité | EC MOVE AUTO",
  },
  description:
    "Consultez la politique de confidentialité d'EC MOVE AUTO : informations sur les données personnelles collectées, leur utilisation, leur conservation et vos droits.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "website",
    locale: "fr_LU",
    url: pageUrl,
    siteName: "EC MOVE AUTO",
    title: "Politique de confidentialité | EC MOVE AUTO",
    description:
      "Consultez la politique de confidentialité d'EC MOVE AUTO : informations sur les données personnelles collectées, leur utilisation, leur conservation et vos droits.",
  },
};

export default function ConfidentialiteLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <>{children}</>;
}
