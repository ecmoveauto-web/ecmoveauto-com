"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";

export default function WhatsAppButton() {
  const pathname = usePathname();

  if (pathname === "/carte") {
    return null;
  }

  const phone = "33632155235";

  const message = encodeURIComponent(
    "Bonjour, je souhaite obtenir des informations concernant un convoyage automobile."
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter EC MOVE AUTO sur WhatsApp"
      className="whatsapp-button"
    >
      <MessageCircle size={26} strokeWidth={2.2} />
      <span>
        <span aria-hidden="true">🇫🇷</span> WhatsApp France
      </span>
    </a>
  );
}
