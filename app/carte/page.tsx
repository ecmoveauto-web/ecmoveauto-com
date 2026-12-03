import type { Metadata } from "next";
import BusinessCard from "@/components/carte/business-card";

export const metadata: Metadata = {
  title: "Eric Cloup | EC MOVE AUTO – Carte de visite numérique",
  description:
    "Carte de visite numérique d'Eric Cloup, EC MOVE AUTO : téléphones, e-mail, adresse, téléchargement du contact et partage.",
};

export default function CartePage() {
  return (
    <main className="carte-theme flex min-h-screen items-center justify-center bg-[var(--background)] px-5 pt-12 pb-28">
      <BusinessCard />
    </main>
  );
}
