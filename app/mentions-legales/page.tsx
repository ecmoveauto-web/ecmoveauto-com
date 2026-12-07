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
    navHome: "Accueil",
    navServices: "Services",
    navQuote: "Devis",
    navContact: "Contact",

    eyebrow: "INFORMATIONS LÉGALES",
    title: "Mentions légales",
    intro: "Le présent site internet est édité par EC MOVE AUTO.",

    sections: [
      {
        title: "1. Éditeur du site",
        content: (
          <>
            <strong>EC MOVE AUTO</strong>
            <br />
            Société à responsabilité limitée simplifiée (SARL-S)
            <br />
            Capital social : 100 €
            <br />
            Siège social : 10A, rue du Puits, L-2355 Luxembourg, Luxembourg
            <br />
            RCS Luxembourg : B314392
            <br />
            Autorisation d’établissement : 10200054 / 0
            <br />Numéro de TVA : en cours d’attribution
            <br />
            <br />
            <strong>Gérant :</strong> Eric Cloup
            <br />
            <br />
            <strong>Téléphone :</strong>{" "}
            <a href="tel:+352691398401">+352 691 398 401</a>
            <br />
            <strong>E-mail :</strong>{" "}
            <a href="mailto:contact@ecmoveauto.com">
              contact@ecmoveauto.com
            </a>
          </>
        ),
      },
      {
        title: "2. Activité",
        content: (
          <>
            EC MOVE AUTO exerce notamment une activité de convoyage de
            véhicules automobiles par conduite personnelle desdits véhicules,
            ainsi que des activités liées à l'importation et à l'exportation
            de véhicules automobiles.
          </>
        ),
      },
      {
        title: "3. Directeur de la publication",
        content: (
          <>
            Le directeur de la publication est <strong>Eric Cloup</strong>,
            Gérant de EC MOVE AUTO.
          </>
        ),
      },
      {
        title: "4. Hébergement",
        content: (
          <>
            Le site est hébergé par <strong>Vercel Inc.</strong>
            <br />
            Adresse : 440 N Barranca Avenue #4133, Covina, CA 91723,
            États-Unis.
            <br />
            Contact :{" "}
            <a href="https://vercel.com/contact" target="_blank" rel="noopener noreferrer">
              vercel.com/contact
            </a>.
          </>
        ),
      },
      {
        title: "5. Propriété intellectuelle",
        content: (
          <>
            L'ensemble des éléments présents sur ce site, notamment les
            textes, photographies, illustrations, graphismes, logos, éléments
            visuels, structure et code, est protégé par les dispositions
            applicables en matière de propriété intellectuelle.
            <br />
            <br />
            Toute reproduction, représentation, modification ou exploitation,
            totale ou partielle, sans autorisation préalable, est susceptible
            de constituer une contrefaçon.
          </>
        ),
      },
      {
        title: "6. Responsabilité",
        content: (
          <>
            EC MOVE AUTO s'efforce de maintenir les informations publiées sur
            ce site à jour et exactes. Toutefois, aucune garantie n'est donnée
            quant à l'exhaustivité ou à l'absence d'erreur des informations
            diffusées.
          </>
        ),
      },
      {
        title: "7. Données personnelles",
        content: (
          <>
            Les données transmises via les formulaires du site sont utilisées
            pour traiter les demandes de contact et de devis.
            <br />
            <br />
            Pour connaître les modalités détaillées de traitement de vos
            données et l'exercice de vos droits, consultez notre{" "}
            <Link href="/confidentialite">
              politique de confidentialité
            </Link>
            .
          </>
        ),
      },
      {
        title: "8. Cookies et traceurs",
        content: (
          <>
            Le site peut utiliser des cookies ou autres traceurs nécessaires à
            son fonctionnement. Lorsque des traceurs soumis au consentement
            sont utilisés, les modalités de consentement et de refus sont
            présentées à l'utilisateur conformément à la réglementation
            applicable.
          </>
        ),
      },
      {
        title: "9. Contact",
        content: (
          <>
            Pour toute question concernant le site ou son contenu :
            <br />
            <br />
            <strong>EC MOVE AUTO</strong>
            <br />
            <a href="tel:+352691398401">+352 691 398 401</a>
            <br />
            <a href="mailto:contact@ecmoveauto.com">
              contact@ecmoveauto.com
            </a>
          </>
        ),
      },
    ],

    back: "Retour à l'accueil",
    quote: "Demander un devis",
    footer: "Convoyage automobile premium",
    rights: "Tous droits réservés.",
  },

  EN: {
    navHome: "Home",
    navServices: "Services",
    navQuote: "Quote",
    navContact: "Contact",

    eyebrow: "LEGAL INFORMATION",
    title: "Legal notice",
    intro: "This website is published by EC MOVE AUTO.",

    sections: [
      {
        title: "1. Website publisher",
        content: (
          <>
            <strong>EC MOVE AUTO</strong>
            <br />
            Simplified private limited liability company (SARL-S)
            <br />
            Share capital: €100
            <br />
            Registered office: 10A, rue du Puits, L-2355 Luxembourg, Luxembourg
            <br />
            Luxembourg Trade and Companies Register (RCS): B314392
            <br />
            Niederlassungsgenehmigung: 10200054 / 0
            <br />Umsatzsteuer-Identifikationsnummer: wird beantragt
            <br />
            <br />
            <strong>Managing director:</strong> Eric Cloup
            <br />
            <br />
            <strong>Phone:</strong>{" "}
            <a href="tel:+352691398401">+352 691 398 401</a>
            <br />
            <strong>Email:</strong>{" "}
            <a href="mailto:contact@ecmoveauto.com">
              contact@ecmoveauto.com
            </a>
          </>
        ),
      },
      {
        title: "2. Business activity",
        content: (
          <>
            EC MOVE AUTO mainly carries out vehicle convoying by personally
            driving the vehicles, as well as activities related to the import
            and export of motor vehicles.
          </>
        ),
      },
      {
        title: "3. Publication director",
        content: (
          <>
            The publication director is <strong>Eric Cloup</strong>, Managing director
            of EC MOVE AUTO.
          </>
        ),
      },
      {
        title: "4. Hosting",
        content: (
          <>
            The website is hosted by <strong>Vercel Inc.</strong>
            <br />
            Address: 440 N Barranca Avenue #4133, Covina, CA 91723,
            United States.
            <br />
            Contact:{" "}
            <a href="https://vercel.com/contact" target="_blank" rel="noopener noreferrer">
              vercel.com/contact
            </a>.
          </>
        ),
      },
      {
        title: "5. Intellectual property",
        content: (
          <>
            All elements on this website, including texts, photographs,
            illustrations, graphics, logos, visual elements, structure and
            code, are protected by applicable intellectual property laws.
            <br />
            <br />
            Any reproduction, representation, modification or use, in whole or
            in part, without prior authorisation may constitute infringement.
          </>
        ),
      },
      {
        title: "6. Liability",
        content: (
          <>
            EC MOVE AUTO endeavours to keep the information published on this
            website accurate and up to date. However, no guarantee is given as
            to its completeness or the absence of errors.
          </>
        ),
      },
      {
        title: "7. Personal data",
        content: (
          <>
            Data submitted through the website forms is used to process contact
            and quotation requests.
            <br />
            <br />
            For detailed information about data processing and the exercise of
            your rights, please consult our{" "}
            <Link href="/confidentialite">privacy policy</Link>.
          </>
        ),
      },
      {
        title: "8. Cookies and trackers",
        content: (
          <>
            The website may use cookies or other trackers that are necessary
            for its operation. Where consent is required, users are informed
            of the relevant consent and refusal options in accordance with
            applicable regulations.
          </>
        ),
      },
      {
        title: "9. Contact",
        content: (
          <>
            For any question regarding the website or its content:
            <br />
            <br />
            <strong>EC MOVE AUTO</strong>
            <br />
            <a href="tel:+352691398401">+352 691 398 401</a>
            <br />
            <a href="mailto:contact@ecmoveauto.com">
              contact@ecmoveauto.com
            </a>
          </>
        ),
      },
    ],

    back: "Back to home",
    quote: "Request a quote",
    footer: "Premium vehicle delivery",
    rights: "All rights reserved.",
  },

  DE: {
    navHome: "Startseite",
    navServices: "Leistungen",
    navQuote: "Angebot",
    navContact: "Kontakt",

    eyebrow: "RECHTLICHE INFORMATIONEN",
    title: "Impressum",
    intro: "Diese Website wird von EC MOVE AUTO betrieben.",

    sections: [
      {
        title: "1. Anbieter der Website",
        content: (
          <>
            <strong>EC MOVE AUTO</strong>
            <br />
            Vereinfachte Gesellschaft mit beschränkter Haftung (SARL-S)
            <br />
            Stammkapital: 100 €
            <br />
            Sitz: 10A, rue du Puits, L-2355 Luxembourg, Luxemburg
            <br />
            Handels- und Gesellschaftsregister Luxemburg (RCS): B314392
            <br />
            Niederlassungsgenehmigung: 10200054 / 0
            <br />Umsatzsteuer-Identifikationsnummer: wird beantragt
            <br />
            <br />
            <strong>Geschäftsführer:</strong> Eric Cloup
            <br />
            <br />
            <strong>Telefon:</strong>{" "}
            <a href="tel:+352691398401">+352 691 398 401</a>
            <br />
            <strong>E-Mail:</strong>{" "}
            <a href="mailto:contact@ecmoveauto.com">
              contact@ecmoveauto.com
            </a>
          </>
        ),
      },
      {
        title: "2. Geschäftstätigkeit",
        content: (
          <>
            EC MOVE AUTO übt insbesondere die Überführung von Fahrzeugen durch
            persönliches Fahren der jeweiligen Fahrzeuge sowie Tätigkeiten im
            Zusammenhang mit dem Import und Export von Kraftfahrzeugen aus.
          </>
        ),
      },
      {
        title: "3. Verantwortlicher für die Veröffentlichung",
        content: (
          <>
            Verantwortlicher für die Veröffentlichung ist{" "}
            <strong>Eric Cloup</strong>, Geschäftsführer von EC MOVE AUTO.
          </>
        ),
      },
      {
        title: "4. Hosting",
        content: (
          <>
            Die Website wird von <strong>Vercel Inc.</strong> gehostet.
            <br />
            Anschrift: 440 N Barranca Avenue #4133, Covina, CA 91723,
            Vereinigte Staaten.
            <br />
            Kontakt:{" "}
            <a href="https://vercel.com/contact" target="_blank" rel="noopener noreferrer">
              vercel.com/contact
            </a>.
          </>
        ),
      },
      {
        title: "5. Geistiges Eigentum",
        content: (
          <>
            Sämtliche Elemente dieser Website, insbesondere Texte,
            Fotografien, Illustrationen, Grafiken, Logos, visuelle Elemente,
            Struktur und Code, sind durch die geltenden Bestimmungen zum
            geistigen Eigentum geschützt.
            <br />
            <br />
            Jede vollständige oder teilweise Vervielfältigung, Darstellung,
            Änderung oder Nutzung ohne vorherige Genehmigung kann eine
            Rechtsverletzung darstellen.
          </>
        ),
      },
      {
        title: "6. Haftung",
        content: (
          <>
            EC MOVE AUTO bemüht sich, die auf dieser Website veröffentlichten
            Informationen aktuell und korrekt zu halten. Es wird jedoch keine
            Garantie für deren Vollständigkeit oder Fehlerfreiheit übernommen.
          </>
        ),
      },
      {
        title: "7. Personenbezogene Daten",
        content: (
          <>
            Die über die Formulare der Website übermittelten Daten werden zur
            Bearbeitung von Kontakt- und Angebotsanfragen verwendet.
            <br />
            <br />
            Weitere Informationen zur Datenverarbeitung und zur Ausübung Ihrer
            Rechte finden Sie in unserer{" "}
            <Link href="/confidentialite">
              Datenschutzerklärung
            </Link>
            .
          </>
        ),
      },
      {
        title: "8. Cookies und Tracker",
        content: (
          <>
            Die Website kann Cookies oder andere für ihren Betrieb notwendige
            Tracker verwenden. Soweit eine Einwilligung erforderlich ist,
            werden die Nutzer gemäß den geltenden Vorschriften über Zustimmung
            und Ablehnung informiert.
          </>
        ),
      },
      {
        title: "9. Kontakt",
        content: (
          <>
            Bei Fragen zur Website oder ihren Inhalten:
            <br />
            <br />
            <strong>EC MOVE AUTO</strong>
            <br />
            <a href="tel:+352691398401">+352 691 398 401</a>
            <br />
            <a href="mailto:contact@ecmoveauto.com">
              contact@ecmoveauto.com
            </a>
          </>
        ),
      },
    ],

    back: "Zur Startseite",
    quote: "Angebot anfordern",
    footer: "Premium-Fahrzeugüberführung",
    rights: "Alle Rechte vorbehalten.",
  },

  LB: {
    navHome: "Accueil",
    navServices: "Servicer",
    navQuote: "Devis",
    navContact: "Kontakt",

    eyebrow: "RECHTLECH INFORMATIOUNEN",
    title: "Legalinformatiounen",
    intro: "Dës Websäit gëtt vun EC MOVE AUTO publizéiert.",

    sections: [
      {
        title: "1. Editeur vun der Websäit",
        content: (
          <>
            <strong>EC MOVE AUTO</strong>
            <br />
            Société à responsabilité limitée simplifiée (SARL-S)
            <br />
            Kapital: 100 €
            <br />
            Sëtz: 10A, rue du Puits, L-2355 Luxembourg, Lëtzebuerg
            <br />
            RCS Luxemburg: B314392
            <br />
            Niederlassungsgenehmigung: 10200054 / 0
            <br />Umsatzsteuer-Identifikationsnummer: wird beantragt
            <br />
            <br />
            <strong>Managing director:</strong> Eric Cloup
            <br />
            <br />
            <strong>Telefon:</strong>{" "}
            <a href="tel:+352691398401">+352 691 398 401</a>
            <br />
            <strong>E-Mail:</strong>{" "}
            <a href="mailto:contact@ecmoveauto.com">
              contact@ecmoveauto.com
            </a>
          </>
        ),
      },
      {
        title: "2. Aktivitéit",
        content: (
          <>
            EC MOVE AUTO mécht ënner anerem Autoconvoyage duerch perséinlecht
            Fuere vun de betraffene Gefierer, souwéi Aktivitéiten am Zesummenhang
            mam Import an Export vun Autoen.
          </>
        ),
      },
      {
        title: "3. Responsabel fir d'Publikatioun",
        content: (
          <>
            Responsabel fir d'Publikatioun ass <strong>Eric Cloup</strong>,
            Gérant vun EC MOVE AUTO.
          </>
        ),
      },
      {
        title: "4. Hosting",
        content: (
          <>
            D'Websäit gëtt vun <strong>Vercel Inc.</strong> gehost.
            <br />
            Adress: 440 N Barranca Avenue #4133, Covina, CA 91723,
            Vereenegt Staaten.
            <br />
            Kontakt:{" "}
            <a href="https://vercel.com/contact" target="_blank" rel="noopener noreferrer">
              vercel.com/contact
            </a>.
          </>
        ),
      },
      {
        title: "5. Intellektuell Propriétéit",
        content: (
          <>
            All Elementer vun dëser Websäit, notamment Texter,
            Fotoen, Illustratiounen, Grafiken, Logoen, visuell Elementer,
            Struktur a Code, sinn duerch déi applicabel Bestëmmungen iwwer
            intellektuell Propriétéit geschützt.
            <br />
            <br />
            All Reproduktioun, Representatioun, Ännerung oder Notzung,
            ganz oder deelweis, ouni virleefeg Autorisatioun kann eng
            Verstouss géint d'Rechter duerstellen.
          </>
        ),
      },
      {
        title: "6. Responsabilitéit",
        content: (
          <>
            EC MOVE AUTO beméit sech, d'Informatiounen op dëser Websäit
            aktuell a korrekt ze halen. Et gëtt awer keng Garantie fir
            Vollstännegkeet oder Feelerfräiheet.
          </>
        ),
      },
      {
        title: "7. Perséinlech Donnéeën",
        content: (
          <>
            Donnéeën, déi iwwer d'Formulairë vun der Websäit geschéckt ginn,
            ginn benotzt fir Kontakt- an Devisufroen ze behandelen.
            <br />
            <br />
            Fir méi Informatiounen iwwert d'Veraarbechtung vun Ären Donnéeën
            an Är Rechter kuckt eis{" "}
            <Link href="/confidentialite">
              Dateschutzpolitik
            </Link>
            .
          </>
        ),
      },
      {
        title: "8. Cookies an Tracker",
        content: (
          <>
            D'Websäit kann Cookies oder aner Tracker benotzen, déi fir hire
            Fonctionnement néideg sinn. Wann eng Zoustëmmung erfuerderlech ass,
            ginn d'Benotzer iwwer d'Méiglechkeete fir Zoustëmmung oder Refus
            informéiert.
          </>
        ),
      },
      {
        title: "9. Kontakt",
        content: (
          <>
            Fir all Fro iwwert d'Websäit oder hiren Inhalt:
            <br />
            <br />
            <strong>EC MOVE AUTO</strong>
            <br />
            <a href="tel:+352691398401">+352 691 398 401</a>
            <br />
            <a href="mailto:contact@ecmoveauto.com">
              contact@ecmoveauto.com
            </a>
          </>
        ),
      },
    ],

    back: "Zréck op d'Accueil",
    quote: "En Devis ufroen",
    footer: "Premium Autoconvoyage",
    rights: "All Rechter reservéiert.",
  },
};

export default function MentionsLegalesPage() {
  const [language, setLanguage] = useState<Language>("FR");
  const t = translations[language];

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
          <Link href="/">{t.navHome}</Link>
          <Link href="/services">{t.navServices}</Link>
          <Link href="/jobs">{language === "FR" ? "Emploi" : language === "EN" ? "Jobs" : language === "DE" ? "Karriere" : "Aarbecht"}</Link>
          <Link href="/devis">{t.navQuote}</Link>
          <Link href="/contact">{t.navContact}</Link>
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

      <section className="legal-content">
        <p className="eyebrow">{t.eyebrow}</p>

        <h1>{t.title}</h1>

        <p className="legal-intro">{t.intro}</p>

        {t.sections.map((section) => (
          <article className="legal-section" key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.content}</p>
          </article>
        ))}

        <div className="legal-navigation">
          <Link href="/" className="button button-secondary">
            {t.back}
          </Link>

          <Link href="/devis" className="button button-primary">
            {t.quote}
          </Link>
        </div>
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
        </div>

        <p className="footer-rights">
          © {new Date().getFullYear()} EC MOVE AUTO. {t.rights}
        </p>
      </footer>
    </main>
  );
}
