"use client";

import Image from "next/image";
import { useState } from "react";
import { Clock, Map as MapIcon, ShieldCheck } from "lucide-react";
import FooterPhones from "@/components/FooterPhones";

const languages = [
  { code: "FR", name: "Français", flag: "🇫🇷" },
  { code: "EN", name: "English", flag: "🇬🇧" },
  { code: "DE", name: "Deutsch", flag: "🇩🇪" },
  { code: "LB", name: "Lëtzebuergesch", flag: "🇱🇺" },
];

const translations = {
  FR: {
    navHome: "Accueil",
    navServices: "Services",
    navAbout: "À propos",
    navContact: "Contact",

    eyebrow: "CONVOYAGE AUTOMOBILE PREMIUM",
    title: "Votre véhicule. Notre mission.",
    description:
      "EC MOVE AUTO assure le convoyage de vos véhicules avec professionnalisme, sécurité et flexibilité, au Luxembourg et à travers l'Europe.",
    quote: "Demander un devis",
    discover: "Découvrir nos services",
    reassurance1Title: "Sécurité maximale",
    reassurance1Text: "Transport assuré et protégé",
    reassurance2Title: "Ponctualité",
    reassurance2Text: "Respect des délais garantis",
    reassurance3Title: "Europe entière",
    reassurance3Text: "Luxembourg et toute l'Europe",

    servicesEyebrow: "NOS SERVICES",
    servicesTitle: "Une solution adaptée à chaque mission.",

    service1Title: "Convoyage automobile",
    service1Text:
      "Transport et livraison de véhicules par conducteur professionnel, en toute sécurité.",

    service2Title: "Livraison de véhicules",
    service2Text:
      "Prise en charge de vos véhicules pour une livraison fiable, flexible et ponctuelle.",

    service3Title: "Missions sur mesure",
    service3Text:
      "Des solutions personnalisées pour répondre aux besoins spécifiques des professionnels et particuliers.",

    aboutEyebrow: "À PROPOS",
    aboutTitle: "EC MOVE AUTO, votre partenaire de confiance.",
    aboutText:
      "Nous plaçons la sécurité, la ponctualité et le professionnalisme au cœur de chaque mission. Notre objectif est simple : assurer le déplacement de votre véhicule avec la plus grande attention.",

    quoteEyebrow: "UN PROJET ?",
    quoteTitle: "Parlons de votre prochaine mission.",
    quoteButton: "Demander un devis",

    footer:
      "Convoyage automobile professionnel au Luxembourg et à travers l'Europe.",
    rights: "Tous droits réservés.",
  },

  EN: {
    navHome: "Home",
    navServices: "Services",
    navAbout: "About us",
    navContact: "Contact",

    eyebrow: "PREMIUM VEHICLE DELIVERY",
    title: "Your vehicle. Our mission.",
    description:
      "EC MOVE AUTO provides professional, secure and flexible vehicle delivery services in Luxembourg and throughout Europe.",
    quote: "Request a quote",
    discover: "Discover our services",
    reassurance1Title: "Maximum security",
    reassurance1Text: "Insured and protected transport",
    reassurance2Title: "Punctuality",
    reassurance2Text: "Guaranteed delivery deadlines",
    reassurance3Title: "All of Europe",
    reassurance3Text: "Luxembourg and across Europe",

    servicesEyebrow: "OUR SERVICES",
    servicesTitle: "A solution tailored to every mission.",

    service1Title: "Vehicle transport",
    service1Text:
      "Professional vehicle transport and delivery with safety and reliability at every stage.",

    service2Title: "Vehicle delivery",
    service2Text:
      "Reliable, flexible and punctual vehicle collection and delivery services.",

    service3Title: "Tailor-made missions",
    service3Text:
      "Personalised solutions adapted to the specific needs of professionals and private customers.",

    aboutEyebrow: "ABOUT US",
    aboutTitle: "EC MOVE AUTO, your trusted partner.",
    aboutText:
      "Safety, punctuality and professionalism are at the heart of every mission. Our goal is simple: moving your vehicle with the greatest attention.",

    quoteEyebrow: "A PROJECT?",
    quoteTitle: "Let's talk about your next mission.",
    quoteButton: "Request a quote",

    footer:
      "Professional vehicle transport in Luxembourg and throughout Europe.",
    rights: "All rights reserved.",
  },

  DE: {
    navHome: "Startseite",
    navServices: "Leistungen",
    navAbout: "Über uns",
    navContact: "Kontakt",

    eyebrow: "PREMIUM FAHRZEUGÜBERFÜHRUNG",
    title: "Ihr Fahrzeug. Unsere Mission.",
    description:
      "EC MOVE AUTO übernimmt die professionelle, sichere und flexible Überführung Ihrer Fahrzeuge in Luxemburg und ganz Europa.",
    quote: "Angebot anfordern",
    discover: "Unsere Leistungen entdecken",
    reassurance1Title: "Maximale Sicherheit",
    reassurance1Text: "Versichert und geschützt transportiert",
    reassurance2Title: "Pünktlichkeit",
    reassurance2Text: "Garantiert eingehaltene Termine",
    reassurance3Title: "Ganz Europa",
    reassurance3Text: "Luxemburg und ganz Europa",

    servicesEyebrow: "UNSERE LEISTUNGEN",
    servicesTitle: "Die passende Lösung für jeden Auftrag.",

    service1Title: "Fahrzeugüberführung",
    service1Text:
      "Professionelle Überführung und Lieferung Ihrer Fahrzeuge mit höchster Sicherheit.",

    service2Title: "Fahrzeuglieferung",
    service2Text:
      "Zuverlässige, flexible und pünktliche Abholung und Lieferung Ihrer Fahrzeuge.",

    service3Title: "Individuelle Aufträge",
    service3Text:
      "Maßgeschneiderte Lösungen für die spezifischen Anforderungen von Unternehmen und Privatkunden.",

    aboutEyebrow: "ÜBER UNS",
    aboutTitle: "EC MOVE AUTO, Ihr zuverlässiger Partner.",
    aboutText:
      "Sicherheit, Pünktlichkeit und Professionalität stehen im Mittelpunkt jeder Mission. Unser Ziel ist einfach: Ihr Fahrzeug mit größter Sorgfalt zu bewegen.",

    quoteEyebrow: "EIN PROJEKT?",
    quoteTitle: "Sprechen wir über Ihren nächsten Auftrag.",
    quoteButton: "Angebot anfordern",

    footer:
      "Professionelle Fahrzeugüberführung in Luxemburg und ganz Europa.",
    rights: "Alle Rechte vorbehalten.",
  },

  LB: {
    navHome: "Accueil",
    navServices: "Servicer",
    navAbout: "Iwwer eis",
    navContact: "Kontakt",

    eyebrow: "PREMIUM AUTOCONVOYAGE",
    title: "Äert Gefier. Eis Missioun.",
    description:
      "EC MOVE AUTO iwwerhëlt de professionellen, sécheren a flexibele Convoyage vun Äre Gefierer zu Lëtzebuerg an a ganz Europa.",
    quote: "En Devis ufroen",
    discover: "Eis Servicer entdecken",
    reassurance1Title: "Maximal Sécherheet",
    reassurance1Text: "Transport gesécheert a geschützt",
    reassurance2Title: "Pünktlechkeet",
    reassurance2Text: "Garantéiert Terminen",
    reassurance3Title: "Ganz Europa",
    reassurance3Text: "Lëtzebuerg an ganz Europa",

    servicesEyebrow: "EIS SERVICER",
    servicesTitle: "Déi richteg Léisung fir all Missioun.",

    service1Title: "Autoconvoyage",
    service1Text:
      "Professionellen Transport an Iwwerféierung vun Ärem Gefier a voller Sécherheet.",

    service2Title: "Gefierliwwerung",
    service2Text:
      "Zouverlässeg, flexibel a pünktlech Ofhuelung a Liwwerung vun Äre Gefierer.",

    service3Title: "Moossgeschneidert Missiounen",
    service3Text:
      "Personaliséiert Léisunge fir déi spezifesch Besoine vu Professionellen a Privatpersounen.",

    aboutEyebrow: "IWWER EIS",
    aboutTitle: "EC MOVE AUTO, Äre vertrauenswürdege Partner.",
    aboutText:
      "Sécherheet, Pünktlechkeet a Professionalitéit stinn am Mëttelpunkt vun all Missioun. Eist Zil ass einfach: Äert Gefier mat gréisster Opmierksamkeet ze beweegen.",

    quoteEyebrow: "E PROJET?",
    quoteTitle: "Schwätze mir iwwer Är nächst Missioun.",
    quoteButton: "En Devis ufroen",

    footer:
      "Professionellen Autoconvoyage zu Lëtzebuerg an a ganz Europa.",
    rights: "All Rechter reservéiert.",
  },
};

export default function Home() {
  const [language, setLanguage] = useState("FR");
  const t = translations[language as keyof typeof translations];

  return (
    <main>
      <header className="header">
        <a href="#accueil" className="logo">
          <Image
            src="/images/logo/ecmoveauto-logo-officiel.png"
            alt="EC MOVE AUTO"
            width={260}
            height={130}
            priority
          />
        </a>

        <nav>
          <a href="#accueil">{t.navHome}</a>
          <a href="#services">{t.navServices}</a>
          <a href="#apropos">{t.navAbout}</a>
          <a href="#contact">{t.navContact}</a>
        </nav>

        <div className="language-selector">
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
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

      <section id="accueil" className="hero">
        <Image
          src="/images/hero/voiture-premium-sans-bandeau.webp"
          alt="Véhicule premium EC MOVE AUTO"
          fill
          priority
          className="hero-background"
          sizes="100vw"
        />

        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow">{t.eyebrow}</p>

          <h1>{t.title}</h1>

          <p className="hero-text">{t.description}</p>
          <p className="brand-tagline">On déplace vos véhicules, pas vos problèmes.</p>

          <div className="hero-buttons">
            <a href="/devis" className="button button-primary">
              {t.quote}
            </a>

            <a href="#services" className="button button-secondary">
              {t.discover}
            </a>
          </div>

          <ul className="hero-reassurance">
            <li>
              <ShieldCheck aria-hidden="true" size={24} />
              <div>
                <strong>{t.reassurance1Title}</strong>
                <span>{t.reassurance1Text}</span>
              </div>
            </li>
            <li>
              <Clock aria-hidden="true" size={24} />
              <div>
                <strong>{t.reassurance2Title}</strong>
                <span>{t.reassurance2Text}</span>
              </div>
            </li>
            <li>
              <MapIcon aria-hidden="true" size={24} />
              <div>
                <strong>{t.reassurance3Title}</strong>
                <span>{t.reassurance3Text}</span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section id="services" className="services">
        <div className="section-title">
          <p>{t.servicesEyebrow}</p>
          <h2>{t.servicesTitle}</h2>
        </div>

        <div className="service-grid">
          <article className="service-card">
            <span>01</span>
            <h3>{t.service1Title}</h3>
            <p>{t.service1Text}</p>
          </article>

          <article className="service-card">
            <span>02</span>
            <h3>{t.service2Title}</h3>
            <p>{t.service2Text}</p>
          </article>

          <article className="service-card">
            <span>03</span>
            <h3>{t.service3Title}</h3>
            <p>{t.service3Text}</p>
          </article>
        </div>
      </section>

      <section id="apropos" className="about">
        <p className="eyebrow">{t.aboutEyebrow}</p>
        <h2>{t.aboutTitle}</h2>
        <p>{t.aboutText}</p>
      </section>

      <section className="quote">
        <div>
          <p className="eyebrow">{t.quoteEyebrow}</p>
          <h2>{t.quoteTitle}</h2>
        </div>

        <a href="/devis" className="button button-primary">
          {t.quoteButton}
        </a>
      </section>

      <footer id="contact">
        <div className="footer-brand">
          <strong>EC MOVE AUTO</strong>
          <p>{t.footer}</p>
          <FooterPhones />
        </div>

        <div className="footer-links">
          <a href="/mentions-legales">Mentions légales</a>
          <a href="/confidentialite">Confidentialité</a>
          <a href="/cgv">CGV</a>
          <a href="/faq">FAQ</a>
        </div>

        <p className="footer-rights">
          © {new Date().getFullYear()} EC MOVE AUTO. {t.rights}
        </p>
      </footer>
    </main>
  );
}
