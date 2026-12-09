import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Devis de convoyage | EC MOVE AUTO" },
  description: "Demandez un devis pour le convoyage de votre véhicule au Luxembourg, en France ou en Europe. Votre demande sera étudiée par EC MOVE AUTO.",
  alternates: { canonical: "/devis" },
  openGraph: {
    type: "website",
    url: "https://www.ecmoveauto.com/devis",
    title: "Devis de convoyage | EC MOVE AUTO",
    description: "Décrivez votre trajet et votre véhicule pour demander un devis de convoyage automobile.",
    locale: "fr_LU",
  },
  twitter: { card: "summary_large_image", title: "Devis de convoyage | EC MOVE AUTO", description: "Demandez un devis de convoyage automobile." },
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
