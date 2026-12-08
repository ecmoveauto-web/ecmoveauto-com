"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import FooterPhones from "@/components/FooterPhones";
import { businessCard, toWhatsAppHref } from "@/lib/business-card";

const languages = [
  { code: "FR", name: "Français", flag: "🇫🇷" },
  { code: "EN", name: "English", flag: "🇬🇧" },
  { code: "DE", name: "Deutsch", flag: "🇩🇪" },
  { code: "LB", name: "Lëtzebuergesch", flag: "🇱🇺" },
] as const;

type Language = (typeof languages)[number]["code"];

const translations = {
  FR: {
    home: "Accueil",
    services: "Services",
    jobs: "Jobs",
    about: "À propos",
    contact: "Contact",
    eyebrow: "CONTACT",
    title: "Parlons de votre prochaine mission.",
    intro:
      "Une question, une demande de convoyage ou un besoin spécifique ? EC MOVE AUTO est à votre écoute.",
    phoneLabel: "Téléphone – Luxembourg",
    francePhoneLabel: "Téléphone – France",
    emailLabel: "E-mail",
    addressLabel: "Siège social",
    phone: "+352 691 398 401",
    francePhone: "+33 6 32 15 52 35",
    email: "contact@ecmoveauto.com",
    address: "10A, rue du Puits, L-2355 Luxembourg, Luxembourg",
    quote: "Demander un devis",
    hoursTitle: "Disponibilité",
    hours:
      "Nous étudions les demandes de convoyage avec réactivité et nous adaptons aux contraintes de chaque mission.",
    ctaTitle: "Votre véhicule doit être déplacé ?",
    ctaText:
      "Transmettez-nous les informations de votre mission et nous vous proposerons une solution adaptée.",
    ctaButton: "Obtenir un devis",
    footer: "Convoyage automobile premium",
    rights: "Tous droits réservés.",
  },

  EN: {
    home: "Home",
    services: "Services",
    jobs: "Jobs",
    about: "About us",
    contact: "Contact",
    eyebrow: "CONTACT",
    title: "Let's talk about your next mission.",
    intro:
      "A question, a vehicle delivery request or a specific requirement? EC MOVE AUTO is here to help.",
    phoneLabel: "Phone – Luxembourg",
    francePhoneLabel: "Phone – France",
    emailLabel: "Email",
    addressLabel: "Registered office",
    phone: "+352 691 398 401",
    francePhone: "+33 6 32 15 52 35",
    email: "contact@ecmoveauto.com",
    address: "10A, rue du Puits, L-2355 Luxembourg, Luxembourg",
    quote: "Request a quote",
    hoursTitle: "Availability",
    hours:
      "We handle vehicle delivery requests promptly and adapt to the operational requirements of each mission.",
    ctaTitle: "Need to move a vehicle?",
    ctaText:
      "Send us the details of your mission and we will propose a suitable solution.",
    ctaButton: "Get a quote",
    footer: "Premium vehicle delivery",
    rights: "All rights reserved.",
  },

  DE: {
    home: "Startseite",
    services: "Leistungen",
    jobs: "Jobs",
    about: "Über uns",
    contact: "Kontakt",
    eyebrow: "KONTAKT",
    title: "Sprechen wir über Ihren nächsten Auftrag.",
    intro:
      "Eine Frage, eine Fahrzeugüberführung oder ein besonderer Bedarf? EC MOVE AUTO ist für Sie da.",
    phoneLabel: "Telefon – Luxemburg",
    francePhoneLabel: "Telefon – Frankreich",
    emailLabel: "E-Mail",
    addressLabel: "Firmensitz",
    phone: "+352 691 398 401",
    francePhone: "+33 6 32 15 52 35",
    email: "contact@ecmoveauto.com",
    address: "10A, rue du Puits, L-2355 Luxembourg, Luxemburg",
    quote: "Angebot anfordern",
    hoursTitle: "Verfügbarkeit",
    hours:
      "Wir bearbeiten Überführungsanfragen schnell und passen uns den Anforderungen jeder Mission an.",
    ctaTitle: "Muss ein Fahrzeug bewegt werden?",
    ctaText:
      "Senden Sie uns die Einzelheiten Ihres Auftrags und wir finden die passende Lösung.",
    ctaButton: "Angebot erhalten",
    footer: "Premium-Fahrzeugüberführung",
    rights: "Alle Rechte vorbehalten.",
  },

  LB: {
    home: "Accueil",
    services: "Servicer",
    jobs: "Jobs",
    about: "Iwwer eis",
    contact: "Kontakt",
    eyebrow: "KONTAKT",
    title: "Schwätze mir iwwer Är nächst Missioun.",
    intro:
      "Eng Fro, en Autoconvoyage oder e spezielle Besoin? EC MOVE AUTO ass fir Iech do.",
    phoneLabel: "Telefon – Lëtzebuerg",
    francePhoneLabel: "Telefon – Frankräich",
    emailLabel: "E-Mail",
    addressLabel: "Sëtz vun der Gesellschaft",
    phone: "+352 691 398 401",
    francePhone: "+33 6 32 15 52 35",
    email: "contact@ecmoveauto.com",
    address: "10A, rue du Puits, L-2355 Luxembourg, Lëtzebuerg",
    quote: "En Devis ufroen",
    hoursTitle: "Disponibilitéit",
    hours:
      "Mir behandelen d'Autoconvoyage-Anfroen séier a passen eis un d'Ufuerderunge vun all Missioun un.",
    ctaTitle: "Muss Äert Gefier geréckelt ginn?",
    ctaText:
      "Schéckt eis d'Detailer vun Ärer Missioun a mir proposéieren Iech déi passend Léisung.",
    ctaButton: "En Devis kréien",
    footer: "Premium Autoconvoyage",
    rights: "All Rechter reservéiert.",
  },
};

export default function ContactPage() {
  const [language, setLanguage] = useState<Language>("FR");
  const t = translations[language];

  return (
    <main className="contact-page">
      <header className="header">
        <div className="logo">
          <Link href="/">
            <Image
              src="/images/logo/ecmoveauto-logo-officiel.png"
              alt="EC MOVE AUTO"
              width={260}
              height={130}
              priority
            />
          </Link>
        </div>

        <nav>
          <Link href="/">{t.home}</Link>
          <Link href="/services">{t.services}</Link>
          <Link href="/jobs">{t.jobs}</Link>
          <Link href="/#apropos">{t.about}</Link>
          <Link href="/contact">{t.contact}</Link>
        </nav>

        <div className="language-selector">
          <select
            value={language}
            onChange={(event) =>
              setLanguage(event.target.value as Language)
            }
            aria-label="Choisir la langue"
          >
            {languages.map((item) => (
              <option key={item.code} value={item.code}>
                {item.flag} {item.name}
              </option>
            ))}
          </select>
        </div>
      </header>

      <section className="contact-hero">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>

          <div className="hero-buttons">
            <Link href="/devis" className="button button-primary">
              {t.quote}
            </Link>

            {businessCard.countries.map((country) => (
              <a
                key={country.label}
                href={toWhatsAppHref(country.phone.international)}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-secondary whatsapp-contact-button"
              >
                <span>
                  <span aria-hidden="true">{country.flag}</span> WhatsApp{" "}
                  {country.label}
                </span>
                <small>{country.phone.display}</small>
              </a>
            ))}
          </div>
        </div>

        <div className="contact-logo-card">
          <Image
            src="/images/logo/ecmoveauto-logo-officiel.png"
            alt="EC MOVE AUTO"
            width={420}
            height={210}
          />
        </div>
      </section>

      <section className="contact-information">
        <div className="contact-card contact-card-country">
          <span>01</span>
          <p className="contact-country-label">🇱🇺 Luxembourg</p>
          <h2>{t.phoneLabel}</h2>
          <a href="tel:+352691398401">{t.phone}</a>
        </div>

        <div className="contact-card contact-card-country contact-card-france">
          <span>02</span>
          <p className="contact-country-label">🇫🇷 France</p>
          <h2>{t.francePhoneLabel}</h2>
          <a href="tel:+33632155235">{t.francePhone}</a>
        </div>

        <div className="contact-card contact-card-general">
          <span>03</span>
          <h2>{t.emailLabel}</h2>
          <a href={`mailto:${t.email}`}>{t.email}</a>
        </div>

        <div className="contact-card contact-card-general">
          <span>04</span>
          <h2>{t.addressLabel}</h2>
          <p>{t.address}</p>
        </div>
      </section>

      <section className="contact-availability">
        <p className="eyebrow">{t.hoursTitle}</p>
        <h2>{t.hours}</h2>
      </section>

      <section className="contact-cta">
        <div>
          <p className="eyebrow">EC MOVE AUTO</p>
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaText}</p>
        </div>

        <Link href="/devis" className="button button-primary">
          {t.ctaButton}
        </Link>
      </section>

      <footer id="contact">
        <div>
          <strong>EC MOVE AUTO</strong>
          <p>{t.footer}</p>
          <FooterPhones />
        </div>

        <div className="footer-links">
          <Link href="/mentions-legales">Mentions légales</Link>
          <Link href="/confidentialite">Confidentialité</Link>
          <Link href="/cgv">CGV</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/jobs">Jobs / Candidature</Link>
        </div>

        <p className="footer-rights">
          © {new Date().getFullYear()} EC MOVE AUTO. {t.rights}
        </p>
      </footer>
    </main>
  );
}
