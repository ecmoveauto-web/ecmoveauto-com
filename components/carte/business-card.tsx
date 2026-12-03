import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import CardActions from "@/components/carte/card-actions";
import CountryContactCard from "@/components/carte/country-contact-card";
import SocialLinkButton from "@/components/carte/social-link-button";
import QrCodePanel from "@/components/carte/qr-code-panel";
import WalletButtons from "@/components/carte/wallet-buttons";
import { businessCard } from "@/lib/business-card";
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
            width={1513}
            height={260}
            priority
            className="h-auto w-64 max-w-full"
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
          {businessCard.countries.map((country) => (
            <CountryContactCard key={country.label} country={country} />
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
