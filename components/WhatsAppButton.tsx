"use client";

import { MessageCircle, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { businessCard, toWhatsAppHref } from "@/lib/business-card";

const WHATSAPP_MESSAGE = encodeURIComponent(
  "Bonjour, je souhaite obtenir des informations concernant un convoyage automobile.",
);

const contactLabels: Record<string, string> = {
  Luxembourg: "Contacter notre équipe au Luxembourg",
  France: "Contacter notre équipe en France",
};

export default function WhatsAppButton() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  if (pathname === "/carte") {
    return null;
  }

  return (
    <>
      {isOpen && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Choisir un contact WhatsApp"
          className="whatsapp-panel"
        >
          <div className="whatsapp-panel-header">
            <p className="whatsapp-panel-title">Nos contacts WhatsApp</p>
            <button
              type="button"
              className="whatsapp-panel-close"
              aria-label="Fermer les contacts WhatsApp"
              onClick={() => setIsOpen(false)}
            >
              <X size={18} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          <ul className="whatsapp-panel-list">
            {businessCard.countries.map((country) => (
              <li key={country.label}>
                <a
                  href={`${toWhatsAppHref(country.phone.international)}?text=${WHATSAPP_MESSAGE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-panel-option"
                  onClick={() => setIsOpen(false)}
                >
                  <span aria-hidden="true" className="whatsapp-panel-flag">
                    {country.flag}
                  </span>
                  <span className="whatsapp-panel-text">
                    <strong>{contactLabels[country.label]}</strong>
                    <small>{country.phone.display}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        type="button"
        className="whatsapp-button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label="Ouvrir les contacts WhatsApp"
        onClick={() => setIsOpen((open) => !open)}
      >
        <MessageCircle size={26} strokeWidth={2.2} aria-hidden="true" />
        <span>WhatsApp</span>
      </button>
    </>
  );
}
