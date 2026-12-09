import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Conditions de vente | EC MOVE AUTO" },
  description: "Consultez les conditions générales de vente applicables aux demandes et prestations de convoyage automobile proposées par EC MOVE AUTO.",
  alternates: { canonical: "/cgv" },
  openGraph: {
    type: "website",
    url: "https://www.ecmoveauto.com/cgv",
    title: "Conditions de vente | EC MOVE AUTO",
    description: "Conditions générales applicables aux prestations de convoyage automobile.",
    locale: "fr_LU",
  },
  robots: { index: true, follow: true },
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
