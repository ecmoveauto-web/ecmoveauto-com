"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import FooterPhones from "@/components/FooterPhones";

const languages = [
  { code: "FR", name: "Français", flag: "🇫🇷" },
  { code: "EN", name: "English", flag: "🇬🇧" },
  { code: "DE", name: "Deutsch", flag: "🇩🇪" },
  { code: "LB", name: "Lëtzebuergesch", flag: "🇱🇺" },
] as const;

type Language = (typeof languages)[number]["code"];

const translations = {
  FR: {
    eyebrow: "NOS SERVICES",
    title: "Une solution adaptée à chaque mission.",
    intro:
      "EC MOVE AUTO étudie les demandes de convoyage par conducteur pour les particuliers et les professionnels. Chaque mission reste soumise à une étude préalable et à la validation des garanties d’assurance et des conditions opérationnelles.",
    back: "Retour à l'accueil",
    quote: "Demander un devis",

    services: [
      {
        number: "01",
        title: "Convoyage automobile",
        text:
          "Demandes de déplacement de véhicules par conducteur, étudiées au cas par cas avant toute confirmation.",
      },
      {
        number: "02",
        title: "Transfert inter-sites",
        text:
          "Étude des besoins de transfert entre concessions, garages, centres logistiques ou sites d’entreprise.",
      },
      {
        number: "03",
        title: "Livraison de véhicules",
        text:
          "Étude des demandes de livraison de véhicules neufs ou d’occasion, selon le trajet et les conditions de prise en charge.",
      },
      {
        number: "04",
        title: "Missions sur mesure",
        text:
          "Organisation de convoyages adaptés à vos contraintes de lieu, de délai et de planning.",
      },
    ],

    advantagesTitle: "Pourquoi choisir EC MOVE AUTO ?",
    advantages: [
      "Professionnalisme et ponctualité",
      "Communication et suivi de mission",
      "Procédures rigoureuses de prise en charge",
      "Interventions en France, au Luxembourg et en Europe",
    ],

    bottomTitle: "Vous avez un besoin spécifique ?",
    bottomText:
      "Décrivez-nous votre mission et nous étudierons la meilleure solution.",
    bottomButton: "Obtenir un devis",
  },

  EN: {
    eyebrow: "OUR SERVICES",
    title: "A solution tailored to every mission.",
    intro:
      "EC MOVE AUTO reviews driver-based vehicle-convoying requests from private and business customers. Each mission remains subject to prior review and validation of suitable insurance and operating conditions.",
    back: "Back to home",
    quote: "Request a quote",

    services: [
      {
        number: "01",
        title: "Vehicle convoying",
        text:
          "Requests for driver-based vehicle transfers, reviewed individually before any confirmation.",
      },
      {
        number: "02",
        title: "Inter-site transfers",
        text:
          "Review of transfer requirements between dealerships, garages, logistics centres or company sites.",
      },
      {
        number: "03",
        title: "Vehicle delivery",
        text:
          "Review of new or used vehicle delivery requests, subject to route and handover conditions.",
      },
      {
        number: "04",
        title: "Tailor-made missions",
        text:
          "Convoying solutions adapted to your location, schedule and operational requirements.",
      },
    ],

    advantagesTitle: "Why choose EC MOVE AUTO?",
    advantages: [
      "Professionalism and punctuality",
      "Clear communication and mission tracking",
      "Rigorous vehicle handover procedures",
      "Operations in France, Luxembourg and Europe",
    ],

    bottomTitle: "Do you have a specific requirement?",
    bottomText:
      "Tell us about your mission and we will work out the best solution.",
    bottomButton: "Get a quote",
  },

  DE: {
    eyebrow: "UNSERE LEISTUNGEN",
    title: "Die passende Lösung für jeden Auftrag.",
    intro:
      "EC MOVE AUTO prüft Anfragen zur Fahrzeugüberführung durch einen Fahrer für Privat- und Geschäftskunden. Jeder Auftrag setzt eine vorherige Prüfung und die Bestätigung des passenden Versicherungsschutzes und der betrieblichen Voraussetzungen voraus.",
    back: "Zurück zur Startseite",
    quote: "Angebot anfordern",

    services: [
      {
        number: "01",
        title: "Fahrzeugüberführung",
        text:
          "Anfragen zur Überführung durch einen Fahrer werden vor einer Bestätigung einzeln geprüft.",
      },
      {
        number: "02",
        title: "Standortüberführungen",
        text:
          "Prüfung von Überführungsanfragen zwischen Autohäusern, Werkstätten, Logistikzentren und Unternehmensstandorten.",
      },
      {
        number: "03",
        title: "Fahrzeuglieferung",
        text:
          "Prüfung von Anfragen zur Lieferung von Neu- und Gebrauchtfahrzeugen nach Strecke und Übergabebedingungen.",
      },
      {
        number: "04",
        title: "Individuelle Aufträge",
        text:
          "Prüfung der örtlichen, zeitlichen und betrieblichen Anforderungen jeder Anfrage.",
      },
    ],

    advantagesTitle: "Warum EC MOVE AUTO?",
    advantages: [
      "Professionalität und Pünktlichkeit",
      "Klare Kommunikation und Missionsverfolgung",
      "Sorgfältige Fahrzeugübergabe",
      "Einsätze in Frankreich, Luxemburg und Europa",
    ],

    bottomTitle: "Sie haben einen besonderen Bedarf?",
    bottomText:
      "Beschreiben Sie uns Ihren Auftrag und wir finden die passende Lösung.",
    bottomButton: "Angebot erhalten",
  },

  LB: {
    eyebrow: "EIS SERVICER",
    title: "Déi richteg Léisung fir all Missioun.",
    intro:
      "EC MOVE AUTO iwwerpréift Ufroe fir Autoconvoyage mam Chauffer fir Privatclienten a Betriber. All Missioun setzt eng viregt Iwwerpréiwung an d’Validatioun vun de passende Versécherungsgarantien an operationelle Konditioune viraus.",
    back: "Zréck op d'Accueil",
    quote: "En Devis ufroen",

    services: [
      {
        number: "01",
        title: "Autoconvoyage",
        text:
          "Professionellt Iwwerféiere vu Gefierer vun enger Plaz op eng aner duerch e professionelle Chauffer.",
      },
      {
        number: "02",
        title: "Transferten tëscht Standuerter",
        text:
          "Gefierer tëscht Autoshändler, Garagen, Logistikzentren oder verschiddene Firmenstanduerter beweegen.",
      },
      {
        number: "03",
        title: "Gefierliwwerung",
        text:
          "Liwwerung vun neien oder gebrauchte Gefierer un Professioneller oder Privatclienten.",
      },
      {
        number: "04",
        title: "Moossgeschneidert Missiounen",
        text:
          "Flexibel Convoyage-Léisungen ugepasst un Är Plaz, Ären Zäitplang an Är Ufuerderungen.",
      },
    ],

    advantagesTitle: "Firwat EC MOVE AUTO?",
    advantages: [
      "Professionalitéit a Pünktlechkeet",
      "Kloer Kommunikatioun a Suivi vun der Missioun",
      "Streng Prozedure bei der Gefier-Iwwergab",
      "Asätz a Frankräich, Lëtzebuerg an Europa",
    ],

    bottomTitle: "Hutt Dir e spezielle Besoin?",
    bottomText:
      "Beschreift eis Är Missioun a mir sichen déi passend Léisung.",
    bottomButton: "En Devis kréien",
  },
};

export default function ServicesPage() {
  const [language, setLanguage] = useState<Language>("FR");
  const t = translations[language];

  return (
    <main className="services-page">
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
          <Link href="/#accueil">{language === "FR" ? "Accueil" : language === "EN" ? "Home" : language === "DE" ? "Startseite" : "Accueil"}</Link>
          <Link href="/services">{t.eyebrow}</Link>
          <Link href="/jobs">{language === "FR" ? "Emploi" : language === "EN" ? "Jobs" : language === "DE" ? "Karriere" : "Aarbecht"}</Link>
          <Link href="/#apropos">{language === "FR" ? "À propos" : language === "EN" ? "About us" : language === "DE" ? "Über uns" : "Iwwer eis"}</Link>
          <Link href="/#contact">{language === "FR" ? "Contact" : language === "EN" ? "Contact" : "Kontakt"}</Link>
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

      <section className="services-hero">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="services-intro">{t.intro}</p>

          <div className="hero-buttons">
            <Link href="/" className="button button-secondary">
              {t.back}
            </Link>

            <Link href="/devis" className="button button-primary">
              {t.quote}
            </Link>
          </div>
        </div>

        <div className="services-visual">
          <div className="services-visual-glow" />
          <span>EC MOVE AUTO</span>
          <p>CONVOYAGE • LIVRAISON • MOBILITÉ</p>
        </div>
      </section>

      <section className="service-list">
        {t.services.map((service) => (
          <article className="service-detail-card" key={service.number}>
            <div className="service-detail-number">{service.number}</div>

            <div>
              <h2>{service.title}</h2>
              <p>{service.text}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="seo-service-links">
        <div className="section-title">
          <p>CONVOYAGE AUTOMOBILE AU LUXEMBOURG</p>
          <h2>Nos prestations détaillées</h2>
        </div>
        <div className="seo-service-grid">
          <Link href="/prestations/convoyage-automobile-luxembourg"><strong>Convoyage automobile au Luxembourg</strong><span>En savoir plus →</span></Link>
          <Link href="/prestations/convoyage-vehicules-encheres"><strong>Convoyage de véhicules achetés aux enchères</strong><span>Préparer une demande →</span></Link>
          <Link href="/prestations/livraison-voiture-domicile"><strong>Livraison de véhicule à domicile</strong><span>En savoir plus →</span></Link>
          <Link href="/prestations/convoyage-automobile-europe"><strong>Convoyage au Luxembourg et en Europe</strong><span>Étudier un trajet →</span></Link>
        </div>
      </section>

      <section className="advantages">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2>{t.advantagesTitle}</h2>

        <div className="advantages-grid">
          {t.advantages.map((advantage) => (
            <div className="advantage-card" key={advantage}>
              <span>✓</span>
              <p>{advantage}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="services-cta">
        <div>
          <p className="eyebrow">EC MOVE AUTO</p>
          <h2>{t.bottomTitle}</h2>
          <p>{t.bottomText}</p>
        </div>

        <Link href="/devis" className="button button-primary">
          {t.bottomButton}
        </Link>
      </section>

      <footer id="contact">
        <div>
          <strong>EC MOVE AUTO</strong>
          <p>Convoyage automobile premium</p>
          <FooterPhones />
        </div>

        <div className="footer-links">
          <Link href="/mentions-legales">Mentions légales</Link>
          <Link href="/confidentialite">Confidentialité</Link>
          <Link href="/cgv">CGV</Link>
          <Link href="/faq">FAQ</Link>
        </div>

        <p className="footer-rights">
          © {new Date().getFullYear()} EC MOVE AUTO. {language === "FR" ? "Tous droits réservés." : language === "EN" ? "All rights reserved." : language === "DE" ? "Alle Rechte vorbehalten." : "All Rechter reservéiert."}
        </p>
      </footer>
    </main>
  );
}
