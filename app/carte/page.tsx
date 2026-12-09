import type { Metadata } from "next";
import BusinessCard from "@/components/carte/business-card";

const pageUrl = "https://www.ecmoveauto.com/carte";

export const metadata: Metadata = {
  title: "Eric Cloup | EC MOVE AUTO – Carte de visite numérique",
  description:
    "Carte de visite numérique d'Eric Cloup, EC MOVE AUTO : téléphones, e-mail, adresse, téléchargement du contact et partage.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "website",
    locale: "fr_LU",
    url: pageUrl,
    siteName: "EC MOVE AUTO",
    title: "Eric Cloup | EC MOVE AUTO – Carte de visite numérique",
    description:
      "Carte de visite numérique d'Eric Cloup, EC MOVE AUTO : téléphones, e-mail, adresse, téléchargement du contact et partage.",
  },
};

export default function CartePage() {
  return (
    <main className="carte-theme flex min-h-screen items-center justify-center bg-[var(--background)] px-5 pt-12 pb-28">
      <BusinessCard />
    </main>
  );
}
