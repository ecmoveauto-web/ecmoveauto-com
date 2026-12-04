"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import FooterPhones from "@/components/FooterPhones";
import FaqList, { type FaqItem } from "@/components/faq/faq-list";

const languages = [
  { code: "FR", name: "Français", flag: "🇫🇷" },
  { code: "EN", name: "English", flag: "🇬🇧" },
  { code: "DE", name: "Deutsch", flag: "🇩🇪" },
  { code: "LB", name: "Lëtzebuergesch", flag: "🇱🇺" },
] as const;

type Language = (typeof languages)[number]["code"];

const content: Record<
  Language,
  {
    home: string;
    services: string;
    quote: string;
    contact: string;
    eyebrow: string;
    title: string;
    intro: string;
    items: FaqItem[];
    back: string;
    quoteButton: string;
    footer: string;
    rights: string;
  }
> = {
  FR: {
    home: "Accueil", services: "Services", quote: "Devis", contact: "Contact",
    eyebrow: "AIDE", title: "Foire aux questions",
    intro: "Retrouvez ici les réponses aux questions les plus fréquentes sur EC MOVE AUTO et ses services de convoyage.",
    items: [],
    back: "Retour à l'accueil", quoteButton: "Demander un devis",
    footer: "Convoyage automobile premium", rights: "Tous droits réservés."
  },
  EN: {
    home: "Home", services: "Services", quote: "Quote", contact: "Contact",
    eyebrow: "HELP", title: "Frequently asked questions",
    intro: "Find here the answers to the most frequently asked questions about EC MOVE AUTO and its vehicle convoy services.",
    items: [],
    back: "Back to home", quoteButton: "Request a quote",
    footer: "Premium vehicle delivery", rights: "All rights reserved."
  },
  DE: {
    home: "Startseite", services: "Leistungen", quote: "Angebot", contact: "Kontakt",
    eyebrow: "HILFE", title: "Häufig gestellte Fragen",
    intro: "Hier finden Sie Antworten auf die häufigsten Fragen zu EC MOVE AUTO und unseren Fahrzeugüberführungen.",
    items: [],
    back: "Zur Startseite", quoteButton: "Angebot anfordern",
    footer: "Premium-Fahrzeugüberführung", rights: "Alle Rechte vorbehalten."
  },
  LB: {
    home: "Accueil", services: "Servicer", quote: "Devis", contact: "Kontakt",
    eyebrow: "HËLLEF", title: "Oft gestallte Froen",
    intro: "Hei fannt Dir Äntwerten op déi heefegst Froen zu EC MOVE AUTO an eise Autoconvoyage-Servicer.",
    items: [],
    back: "Zréck op d'Accueil", quoteButton: "En Devis ufroen",
    footer: "Premium Autoconvoyage", rights: "All Rechter reservéiert."
  }
};

export default function FaqPage() {
  const [language, setLanguage] = useState<Language>("FR");
  const t = content[language];

  return (
    <main className="legal-page">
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
          <Link href="/devis">{t.quote}</Link>
          <Link href="/contact">{t.contact}</Link>
        </nav>

        <div className="language-selector">
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value as Language)}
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

      <section className="legal-content">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>

        <FaqList items={t.items} />

        <div className="legal-navigation">
          <Link href="/" className="button button-secondary">
            {t.back}
          </Link>
          <Link href="/devis" className="button button-primary">
            {t.quoteButton}
          </Link>
        </div>
      </section>

      <footer>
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
        </div>

        <p className="footer-rights">
          © {new Date().getFullYear()} EC MOVE AUTO. {t.rights}
        </p>
      </footer>
    </main>
  );
}
