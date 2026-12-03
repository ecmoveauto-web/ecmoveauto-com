import { MapPin, MessageCircle, Phone } from "lucide-react";
import {
  businessCard,
  formatCityLine,
  toTelHref,
  toWhatsAppHref,
} from "@/lib/business-card";

type Country = (typeof businessCard.countries)[number];

const iconButtonClassName =
  "grid size-10 shrink-0 place-items-center rounded-full border border-[var(--border)] text-[var(--gold-light)] transition-colors hover:bg-[var(--gold-soft)] sm:size-11";

export default function CountryContactCard({ country }: { country: Country }) {
  const { label, flag, phone, street } = country;

  return (
    <div className="flex flex-col gap-4 rounded-[18px] border border-[var(--border-soft)] bg-[var(--card-soft)] p-5">
      <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
        {label}
        <span aria-hidden="true" className="text-sm leading-none tracking-normal">
          {flag}
        </span>
      </h2>

      <div className="flex items-center gap-2">
        <a
          href={toTelHref(phone.international)}
          className="min-w-0 flex-1 text-lg font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--gold-light)]"
        >
          {phone.display}
        </a>
        <a
          href={toTelHref(phone.international)}
          aria-label={`Appeler ${label} au ${phone.display}`}
          className={iconButtonClassName}
        >
          <Phone aria-hidden="true" className="size-5" />
        </a>
        <a
          href={toWhatsAppHref(phone.international)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Écrire sur WhatsApp au ${phone.display}`}
          className={iconButtonClassName}
        >
          <MessageCircle aria-hidden="true" className="size-5" />
        </a>
      </div>

      <address className="flex items-start gap-3 border-t border-[var(--border-soft)] pt-4 not-italic">
        <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[var(--gold)]" />
        <span className="flex min-w-0 flex-col gap-1 leading-relaxed text-[var(--foreground)]">
          <span>{street}</span>
          <span>{formatCityLine(country)}</span>
        </span>
      </address>
    </div>
  );
}
