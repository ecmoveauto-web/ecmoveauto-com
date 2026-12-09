import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Services de convoyage | EC MOVE AUTO" },
  description: "Découvrez les services de convoyage automobile d'EC MOVE AUTO pour particuliers et professionnels au Luxembourg et en Europe.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "https://www.ecmoveauto.com/services",
    title: "Services de convoyage | EC MOVE AUTO",
    description: "Nos solutions de convoyage automobile pour particuliers et professionnels.",
    locale: "fr_LU",
  },
  twitter: { card: "summary_large_image", title: "Services de convoyage | EC MOVE AUTO", description: "Découvrez nos services de convoyage automobile." },
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
