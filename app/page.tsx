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
    navJobs: "Jobs",

    eyebrow: "CONVOYAGE AUTOMOBILE PREMIUM",
    title: "Votre véhicule. Notre mission.",
    description:
      "EC MOVE AUTO SARL-S prépare un service de convoyage automobile par conducteur au départ du Luxembourg, pour les particuliers et les professionnels. Chaque demande est étudiée avant confirmation.",
    quote: "Demander un devis",
    discover: "Découvrir nos services",
    reassurance1Title: "Sécurité maximale",
    reassurance1Text: "Garanties vérifiées avant chaque mission",
    reassurance2Title: "Ponctualité",
    reassurance2Text: "Planning confirmé avant intervention",
    reassurance3Title: "Trajets étudiés",
    reassurance3Text: "Selon faisabilité et destination",

    servicesEyebrow: "NOS SERVICES",
    servicesTitle: "Une solution adaptée à chaque mission.",

    service1Title: "Convoyage automobile",
    service1Text:
      "Demandes de convoyage par conducteur étudiées avant toute confirmation.",

    service2Title: "Livraison de véhicules",
    service2Text:
      "Étude des demandes de prise en charge et de livraison selon les conditions de chaque trajet.",

    service3Title: "Missions sur mesure",
    service3Text:
      "Analyse des besoins spécifiques des professionnels et des particuliers.",

    aboutEyebrow: "À PROPOS",
    aboutTitle: "EC MOVE AUTO, votre partenaire de confiance.",
    aboutText:
      "Notre approche place la sécurité, la ponctualité et le professionnalisme au cœur de chaque demande. Chaque mission est étudiée en amont afin de vérifier les conditions de prise en charge.",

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
    navJobs: "Jobs",

    eyebrow: "PREMIUM VEHICLE DELIVERY",
    title: "Your vehicle. Our mission.",
    description:
      "EC MOVE AUTO SARL-S is preparing a driver-based vehicle-convoying service from Luxembourg for private and business customers. Each request is reviewed before confirmation.",
    quote: "Request a quote",
    discover: "Discover our services",
    reassurance1Title: "Maximum security",
    reassurance1Text: "Cover checked before each mission",
    reassurance2Title: "Punctuality",
    reassurance2Text: "Schedule confirmed before service",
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
    navJobs: "Jobs",

    eyebrow: "PREMIUM FAHRZEUGÜBERFÜHRUNG",
    title: "Ihr Fahrzeug. Unsere Mission.",
    description:
      "EC MOVE AUTO SARL-S bereitet einen Fahrzeugüberführungsservice mit Fahrer ab Luxemburg für Privat- und Geschäftskunden vor. Jede Anfrage wird vor einer Bestätigung geprüft.",
    quote: "Angebot anfordern",
    discover: "Unsere Leistungen entdecken",
    reassurance1Title: "Maximale Sicherheit",
    reassurance1Text: "Versicherung vor jeder Mission geprüft",
    reassurance2Title: "Pünktlichkeit",
    reassurance2Text: "Termin vor dem Auftrag bestätigt",
    reassurance3Title: "Ganz Europa",
    reassurance3Text: "Luxemburg und ganz Europa",

    servicesEyebrow: "UNSERE LEISTUNGEN",
    servicesTitle: "Die passende Lösung für jeden Auftrag.",

    service1Title: "Fahrzeugüberführung",
    service1Text:
      "Professionelle Überführung und Lieferung Ihrer Fahrzeuge mit höchster Sicherheit.",

    service2Title: "Fahrzeuglieferung",
    service2Text:
      "Abhol- und Lieferanfragen werden je nach Strecke geprüft.",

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
    navJobs: "Jobs",

    eyebrow: "PREMIUM AUTOCONVOYAGE",
    title: "Äert Gefier. Eis Missioun.",
    description:
      "EC MOVE AUTO SARL-S bereet en Autoconvoyage-Service mam Chauffer vu Lëtzebuerg aus fir Privatclienten a Betriber vir. All Ufro gëtt virun enger Bestätegung gepréift.",
    quote: "En Devis ufroen",
    discover: "Eis Servicer entdecken",
    reassurance1Title: "Maximal Sécherheet",
    reassurance1Text: "Garantien virun all Missioun iwwerpréift",
    reassurance2Title: "Pünktlechkeet",
    reassurance2Text: "Zäitplang virum Asaz confirméiert",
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
          <a href="/jobs">{t.navJobs}</a>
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

      <section className="seo-service-links" aria-labelledby="seo-services-title">
        <div className="section-title">
          <p>NOS EXPERTISES</p>
          <h2 id="seo-services-title">Nos solutions de convoyage automobile</h2>
        </div>
        <div className="seo-service-grid">
          <a href="/prestations/convoyage-automobile-luxembourg"><strong>Convoyage automobile au Luxembourg</strong><span>Découvrir le service →</span></a>
          <a href="/prestations/convoyage-vehicules-encheres"><strong>Convoyage de véhicules achetés aux enchères</strong><span>Préparer une demande →</span></a>
          <a href="/prestations/livraison-voiture-domicile"><strong>Livraison de véhicule à domicile</strong><span>Découvrir les modalités →</span></a>
          <a href="/prestations/convoyage-automobile-europe"><strong>Convoyage au Luxembourg et en Europe</strong><span>Étudier un trajet →</span></a>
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
          <a href="/jobs">Jobs / Candidature</a>
        </div>

        <p className="footer-rights">
          © {new Date().getFullYear()} EC MOVE AUTO. {t.rights}
        </p>
      </footer>
    </main>
  );
}
