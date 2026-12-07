"use client";

import { Download, Share2 } from "lucide-react";
import { useState } from "react";
import { buildVCard, businessCard } from "@/lib/business-card";

const VCARD_FILENAME = "eric-cloup-ec-move-auto.vcf";

export default function CardActions() {
  const [message, setMessage] = useState("");

  function downloadContact() {
    const blob = new Blob([buildVCard()], {
      type: "text/vcard;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = VCARD_FILENAME;
    document.body.append(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage("Contact téléchargé.");
  }

  async function shareCard() {
    const pageUrl = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: `${businessCard.name} | ${businessCard.organization}`,
          text: "Carte de visite numérique EC MOVE AUTO",
          url: pageUrl,
        });
        setMessage("Carte partagée.");
        return;
      }

      await navigator.clipboard.writeText(pageUrl);
      setMessage("Lien de la carte copié.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      setMessage("Le partage n'est pas disponible sur cet appareil.");
    }
  }

  return (
    <>
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={downloadContact}
          className="button button-secondary w-full gap-2"
        >
          <Download aria-hidden="true" className="size-4" />
          Enregistrer dans mes contacts
        </button>

        <button
          type="button"
          onClick={shareCard}
          className="button button-secondary w-full gap-2"
        >
          <Share2 aria-hidden="true" className="size-4" />
          Partager
        </button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className="min-h-6 text-center text-sm text-[var(--muted)]"
      >
        {message}
      </p>
    </>
  );
}
