import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import CardActions from "@/components/carte/card-actions";
import SocialLinkButton from "@/components/carte/social-link-button";
import QrCodePanel from "@/components/carte/qr-code-panel";
import WalletButtons from "@/components/carte/wallet-buttons";
import {
  businessCard,
  formatCityLine,
  toTelHref,
  toWhatsAppHref,
} from "@/lib/business-card";
import {
  isAppleWalletConfigured,
  isGoogleWalletConfigured,
} from "@/lib/wallet/config";

export default function BusinessCard() {
  const googleWalletEnabled = isGoogleWalletConfigured();
  const appleWalletEnabled = isAppleWalletConfigured();

  return (
    <article className="w-full max-w-md overflow-hidden rounded-[26px] border border-[var(--border)] bg-[radial-gradient(circle_at_85%_0%,rgba(201,158,102,0.14),transparent_45%),var(--card)] shadow-[0_24px_65px_rgba(0,0,0,0.5)]">
      <div
        aria-hidden="true"
        className="h-[3px] bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent"
      />

      <div className="flex flex-col gap-8 p-8 sm:p-10">
        <header className="flex flex-col items-center gap-5 text-center">
          <Image
            src="/images/logo/ecmoveauto-logo-officiel.png"
            alt="EC MOVE AUTO"
            width={420}
            height={210}
            priority
            className="h-auto w-40"
          />

          <div className="flex flex-col gap-2">
            <h1 className="text-balance text-3xl font-medium tracking-tight text-[var(--foreground)] sm:text-4xl">
              {businessCard.name}
            </h1>
            <p className="text-sm font-extrabold tracking-[0.24em] text-[var(--gold)]">
              {businessCard.organization}
            </p>
            <p className="text-[var(--muted)]">Convoyage automobile premium</p>
          </div>
        </header>

        <section aria-label="Coordonnées" className="flex flex-col gap-3">
          {businessCard.phones.map((phone) => (
            <div
              key={phone.international}
              className="flex items-center gap-4 rounded-[14px] border border-[var(--border-soft)] bg-[var(--card-soft)] px-5 py-4"
            >
              <Phone aria-hidden="true" className="size-5 shrink-0 text-[var(--gold)]" />

              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
                  {phone.label}
                </span>
                <a
                  href={toTelHref(phone.international)}
                  className="font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--gold-light)]"
                >
                  {phone.display}
                </a>
              </div>

              <a
                href={toWhatsAppHref(phone.international)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Écrire sur WhatsApp au ${phone.display}`}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--border)] text-[var(--gold-light)] transition-colors hover:bg-[var(--gold-soft)]"
              >
                <MessageCircle aria-hidden="true" className="size-5" />
              </a>
            </div>
          ))}

          <a
            href={`mailto:${businessCard.email}`}
            className="flex items-center gap-4 rounded-[14px] border border-[var(--border-soft)] bg-[var(--card-soft)] px-5 py-4 transition-colors hover:border-[var(--border-accent)]"
          >
            <Mail aria-hidden="true" className="size-5 shrink-0 text-[var(--gold)]" />
            <span className="min-w-0 break-all font-semibold text-[var(--foreground)]">
              {businessCard.email}
            </span>
          </a>

          {businessCard.addresses.map((address) => (
            <div
              key={address.label}
              className="flex items-start gap-4 rounded-[14px] border border-[var(--border-soft)] bg-[var(--card-soft)] px-5 py-4"
            >
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[var(--gold)]" />
              <address className="flex min-w-0 flex-1 flex-col gap-1 not-italic">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
                  {address.label}
                  <span aria-hidden="true" className="text-sm leading-none tracking-normal">
                    {address.flag}
                  </span>
                </span>
                <span className="leading-relaxed text-[var(--foreground)]">{address.street}</span>
                <span className="leading-relaxed text-[var(--foreground)]">
                  {formatCityLine(address)}
                </span>
              </address>
            </div>
          ))}
        </section>

        <div className="flex flex-col gap-3">
          <Link href="/devis" className="button button-primary w-full">
            Demander un devis
          </Link>
          <div className="grid grid-cols-2 gap-3">
            <SocialLinkButton label="LinkedIn" url={businessCard.linkedinUrl} />
            <SocialLinkButton label="Facebook" url={businessCard.facebookUrl} />
          </div>
          <CardActions />
          <WalletButtons
            googleWalletEnabled={googleWalletEnabled}
            appleWalletEnabled={appleWalletEnabled}
          />
        </div>

        <QrCodePanel />
      </div>
    </article>
  );
}
