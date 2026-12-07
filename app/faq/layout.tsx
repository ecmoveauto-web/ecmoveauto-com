import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "FAQ – Convoyage automobile au Luxembourg",
  description:
    "Toutes les réponses sur le convoyage automobile au Luxembourg : fonctionnement, devis, préparation des missions, assurance et services pour particuliers et professionnels.",
  alternates: {
    canonical: "https://www.ecmoveauto.com/faq"
  },
  openGraph: {
    title: "FAQ – Convoyage automobile au Luxembourg | EC MOVE AUTO",
    description:
      "Questions fréquentes sur le convoyage automobile, les demandes de devis, la préparation des missions et les garanties.",
    url: "https://www.ecmoveauto.com/faq",
    type: "website"
  }
};

export default function FaqLayout({ children }: { children: ReactNode }) {
  return children;
}
