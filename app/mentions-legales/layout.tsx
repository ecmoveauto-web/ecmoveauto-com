import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Mentions légales | EC MOVE AUTO" },
  description: "Consultez les informations légales relatives à l'éditeur et à l'hébergement du site EC MOVE AUTO, société établie au Luxembourg.",
  alternates: { canonical: "/mentions-legales" },
  openGraph: {
    type: "website",
    url: "https://www.ecmoveauto.com/mentions-legales",
    title: "Mentions légales | EC MOVE AUTO",
    description: "Informations légales relatives au site EC MOVE AUTO.",
    locale: "fr_LU",
  },
  robots: { index: true, follow: true },
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
