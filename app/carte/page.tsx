import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Download,
  Facebook,
  Globe,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Carte de visite | Eric Cloup – EC MOVE AUTO",
  description:
    "Carte de visite numérique d’Eric Cloup, Founder & CEO d’EC MOVE AUTO SARL-S. Convoyage automobile premium au Luxembourg et en Europe.",
  openGraph: {
    title: "Eric Cloup | EC MOVE AUTO",
    description: "On déplace vos véhicules, pas vos problèmes.",
    url: "https://www.ecmoveauto.com/carte",
    siteName: "EC MOVE AUTO",
    type: "profile",
  },
};

const contact = {
  firstName: "Eric",
  lastName: "Cloup",
  fullName: "Eric Cloup",
  role: "Founder & CEO",
  company: "EC MOVE AUTO SARL-S",
  email: "ecmoveauto@gmail.com",
  phones: [
    { country: "LU", flag: "🇱🇺", number: "+352691398401", display: "+352 691 398 401" },
    { country: "FR", flag: "🇫🇷", number: "+33632155235", display: "+33 6 32 15 52 35" },
  ],
  website: "https://www.ecmoveauto.com",
  linkedin: "https://www.linkedin.com/in/ericcloup",
  facebook: "https://www.facebook.com/profile.php?id=61574843233054",
};

function buildVCard() {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${contact.lastName};${contact.firstName};;;`,
    `FN:${contact.fullName}`,
    `ORG:${contact.company}`,
    `TITLE:${contact.role}`,
    ...contact.phones.map((phone) => `TEL;TYPE=CELL,VOICE:${phone.number}`),
    `EMAIL;TYPE=WORK:${contact.email}`,
    `URL:${contact.website}`,
    `X-SOCIALPROFILE;TYPE=linkedin:${contact.linkedin}`,
    `X-SOCIALPROFILE;TYPE=facebook:${contact.facebook}`,
    "END:VCARD",
  ].join("\r\n");
}

export default function DigitalBusinessCardPage() {
  const vcard = buildVCard();
  const vcardData = `data:text/vcard;charset=utf-8,${encodeURIComponent(vcard)}`;

  return (
    <main className="min-h-screen bg-[#070B12] px-4 py-8 text-white sm:py-12">
      <div className="mx-auto flex w-full max-w-md flex-col">
        <div className="overflow-hidden rounded-[2rem] border border-[#C5A35B]/35 bg-[#101A2B] shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
          <div className="relative flex min-h-44 items-center justify-center overflow-hidden border-b border-white/10 bg-[#071323] px-8 py-8">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(197,163,91,0.16),transparent_65%)]" />
            <Image
              src="/images/logo/ecmoveauto-logo-officiel.png"
              alt="Logo EC MOVE AUTO"
              width={520}
              height={260}
              priority
              className="relative z-10 h-auto max-h-36 w-full object-contain"
            />
          </div>

          <div className="px-6 pb-7 pt-7 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D2B36D]">
              Carte de visite digitale
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">
              Eric Cloup
            </h1>
            <p className="mt-2 text-lg font-medium text-[#E3C77F]">
              Founder & CEO
            </p>
            <p className="mt-1 text-sm tracking-wide text-white/65">
              EC MOVE AUTO SARL-S
            </p>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/75">
              Convoyage automobile premium · Livraison et transfert de véhicules
              pour professionnels, au Luxembourg et en Europe.
            </p>

            <div className="mt-7 grid gap-3">
              {contact.phones.map((phone) => (
                <a
                  key={phone.country}
                  href={`tel:${phone.number}`}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition hover:border-[#D2B36D]/60 hover:bg-white/[0.08]"
                >
                  <Phone className="h-5 w-5 text-[#D2B36D]" />
                  <span className="text-sm">{phone.flag} {phone.country}</span>
                  <span className="ml-auto text-sm font-medium">{phone.display}</span>
                </a>
              ))}
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition hover:border-[#D2B36D]/60 hover:bg-white/[0.08]"
              >
                <Mail className="h-5 w-5 text-[#D2B36D]" />
                <span className="break-all text-sm">{contact.email}</span>
              </a>
              <a
                href={contact.website}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition hover:border-[#D2B36D]/60 hover:bg-white/[0.08]"
              >
                <Globe className="h-5 w-5 text-[#D2B36D]" />
                <span className="text-sm">ecmoveauto.com</span>
                <ArrowUpRight className="ml-auto h-4 w-4 text-white/45" />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition hover:border-[#D2B36D]/60 hover:bg-white/[0.08]"
              >
                <Linkedin className="h-5 w-5 text-[#D2B36D]" />
                <span className="text-sm">Profil LinkedIn</span>
                <ArrowUpRight className="ml-auto h-4 w-4 text-white/45" />
              </a>
              <a
                href={contact.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition hover:border-[#D2B36D]/60 hover:bg-white/[0.08]"
              >
                <Facebook className="h-5 w-5 text-[#D2B36D]" />
                <span className="text-sm">Page Facebook</span>
                <ArrowUpRight className="ml-auto h-4 w-4 text-white/45" />
              </a>
            </div>

            <div className="mt-7">
              <a
                href={vcardData}
                download="eric-cloup-ec-move-auto.vcf"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D2B36D] px-4 py-3 text-center text-sm font-semibold text-[#10131A] transition hover:bg-[#E3C77F]"
              >
                <Download className="h-4 w-4" />
                Enregistrer dans mes contacts
              </a>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.035] p-5 text-center">
              <p className="text-sm font-semibold text-white">
                Partager ma carte
              </p>
              <p className="mt-1 text-xs leading-5 text-white/55">
                Scannez ce QR code pour ouvrir directement ma carte de visite.
              </p>
              <a
                href="https://www.ecmoveauto.com/carte"
                aria-label="Ouvrir la carte de visite EC MOVE AUTO"
                className="mx-auto mt-4 inline-flex rounded-xl bg-white p-3"
              >
                <Image
                  src="/images/carte/carte-qr.png"
                  alt="QR code de la carte de visite EC MOVE AUTO"
                  width={220}
                  height={220}
                  className="h-44 w-44 sm:h-52 sm:w-52"
                />
              </a>
              <p className="mt-3 text-xs text-[#E3C77F]">
                www.ecmoveauto.com/carte
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5 text-center">
              <p className="text-sm font-medium tracking-wide text-[#E3C77F]">
                On déplace vos véhicules, pas vos problèmes.
              </p>
              <p className="mt-2 text-xs text-white/40">
                Luxembourg · France · Europe
              </p>
            </div>
          </div>
        </div>

        <a
          href="/"
          className="mt-6 inline-flex items-center justify-center gap-2 text-sm text-white/55 transition hover:text-white"
        >
          <BriefcaseBusiness className="h-4 w-4" />
          Découvrir EC MOVE AUTO
        </a>
      </div>
    </main>
  );
}
