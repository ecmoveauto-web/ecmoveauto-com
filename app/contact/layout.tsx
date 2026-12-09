import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Contact | EC MOVE AUTO Luxembourg" },
  description: "Contactez EC MOVE AUTO au Luxembourg ou en France pour toute question sur le convoyage automobile et vos demandes de renseignements.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "https://www.ecmoveauto.com/contact",
    title: "Contact | EC MOVE AUTO Luxembourg",
    description: "Les coordonnées d'EC MOVE AUTO au Luxembourg et en France.",
    locale: "fr_LU",
  },
  twitter: { card: "summary_large_image", title: "Contact | EC MOVE AUTO", description: "Contactez EC MOVE AUTO au Luxembourg et en France." },
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
