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

const content = {
  FR: {
    nav: ["Accueil", "Services", "Devis", "Contact"],
    eyebrow: "DONNÉES PERSONNELLES",
    title: "Politique de confidentialité",
    intro:
      "Cette page présente les principes appliqués par EC MOVE AUTO concernant les données personnelles transmises via le site.",
    sections: [
      ["1. Responsable du traitement",
       "Le responsable du traitement des données collectées sur ce site est EC MOVE AUTO, société à responsabilité limitée simplifiée (SARL-S), dont le siège social est situé 10A, rue du Puits, L-2355 Luxembourg, Luxembourg."],
      ["2. Données collectées",
       "Lorsque vous utilisez le formulaire de demande de devis, peuvent être collectés notamment votre nom et prénom, société, adresse e-mail, numéro de téléphone, lieu de départ, destination, informations relatives au véhicule, date souhaitée et message. Lors d’une candidature, nous pouvons également recevoir vos coordonnées, votre présentation, le domaine d’activité souhaité et, si vous le joignez, votre CV."],
      ["3. Finalités",
       "Les données sont utilisées principalement pour répondre aux demandes de contact et de devis, préparer et suivre une prestation de convoyage, communiquer avec le demandeur et assurer le suivi administratif des échanges. Les informations transmises dans le cadre d’une candidature spontanée servent à examiner le profil au regard des besoins et opportunités de EC MOVE AUTO."],
      ["4. Destinataires",
       "Les informations sont destinées à EC MOVE AUTO et, lorsque cela est nécessaire au fonctionnement du service, aux prestataires techniques intervenant pour le traitement des demandes, notamment les services d'envoi d'e-mails."],
      ["5. Base juridique",
       "Le traitement des données repose notamment sur la demande de l'utilisateur lorsqu'il sollicite un devis ou un contact, ainsi que sur les obligations légales applicables lorsque celles-ci existent."],
      ["6. Conservation",
       "Les données sont conservées pendant une durée proportionnée aux finalités pour lesquelles elles sont traitées et, lorsque la réglementation l'impose, pendant les durées légales applicables."],
      ["7. Vos droits",
       "Conformément à la réglementation applicable, vous pouvez disposer de droits d'accès, de rectification, d'effacement, de limitation ou d'opposition au traitement de vos données, sous réserve des conditions prévues par la loi."],
      ["8. Contact",
       "Pour toute question relative à vos données personnelles, vous pouvez contacter EC MOVE AUTO à l'adresse digital@ecmoveauto.com ou au +352 691 398 401."],
      ["9. Cookies",
       "Le site peut utiliser des cookies ou traceurs nécessaires à son fonctionnement. Les traceurs soumis au consentement feront l'objet d'une information et d'un mécanisme de consentement adaptés."]
    ],
    back: "Retour à l'accueil",
    quote: "Demander un devis",
    footer: "Convoyage automobile premium",
    rights: "Tous droits réservés."
  },

  EN: {
    nav: ["Home", "Services", "Quote", "Contact"],
    eyebrow: "PERSONAL DATA",
    title: "Privacy Policy",
    intro:
      "This page explains the principles applied by EC MOVE AUTO regarding personal data submitted through the website.",
    sections: [
      ["1. Data controller",
       "The data controller is EC MOVE AUTO, a simplified private limited liability company (SARL-S), with its registered office at 10A, rue du Puits, L-2355 Luxembourg, Luxembourg."],
      ["2. Data collected",
       "When you use the quotation form, information may include your name, company, email address, telephone number, departure location, destination, vehicle details, requested date and message. For an application, we may also receive your contact details, profile summary, area of interest and, if attached, your CV."],
      ["3. Purposes",
       "Data is mainly used to respond to contact and quotation requests, prepare and monitor vehicle delivery services, communicate with the requester and manage related administrative follow-up. Information submitted with a spontaneous application is used to assess the profile against EC MOVE AUTO’s needs and opportunities."],
      ["4. Recipients",
       "Data is intended for EC MOVE AUTO and, when necessary for the operation of the service, technical providers involved in processing requests, including email delivery services."],
      ["5. Legal basis",
       "Processing is based in particular on the user's request for a quotation or contact, and on applicable legal obligations where relevant."],
      ["6. Retention",
       "Data is retained for a period proportionate to the purposes for which it is processed and, where required by law, for the applicable legal retention periods."],
      ["7. Your rights",
       "Under applicable regulations, you may have rights of access, rectification, erasure, restriction or objection, subject to the legal conditions applicable to each right."],
      ["8. Contact",
       "For questions regarding your personal data, contact EC MOVE AUTO at digital@ecmoveauto.com or +352 691 398 401."],
      ["9. Cookies",
       "The website may use cookies or trackers necessary for its operation. Trackers requiring consent will be subject to appropriate information and consent mechanisms."]
    ],
    back: "Back to home",
    quote: "Request a quote",
    footer: "Premium vehicle delivery",
    rights: "All rights reserved."
  },

  DE: {
    nav: ["Startseite", "Leistungen", "Angebot", "Kontakt"],
    eyebrow: "PERSONENBEZOGENE DATEN",
    title: "Datenschutzerklärung",
    intro:
      "Diese Seite erläutert die Grundsätze von EC MOVE AUTO im Umgang mit personenbezogenen Daten, die über diese Website übermittelt werden.",
    sections: [
      ["1. Verantwortlicher",
       "Verantwortlicher für die Verarbeitung ist EC MOVE AUTO, eine vereinfachte Gesellschaft mit beschränkter Haftung (SARL-S) mit Sitz in 10A, rue du Puits, L-2355 Luxemburg, Luxemburg."],
      ["2. Erhobene Daten",
       "Über das Angebotsformular können unter anderem Name, Unternehmen, E-Mail-Adresse, Telefonnummer, Abfahrtsort, Zielort, Fahrzeugangaben, gewünschtes Datum und Nachricht erhoben werden. Bei einer Bewerbung können wir außerdem Kontaktdaten, eine Profilbeschreibung, den gewünschten Tätigkeitsbereich und gegebenenfalls einen Lebenslauf erhalten."],
      ["3. Zwecke",
       "Die Daten werden insbesondere zur Bearbeitung von Kontakt- und Angebotsanfragen, zur Vorbereitung und Nachverfolgung von Fahrzeugüberführungen sowie zur Kommunikation und administrativen Nachverfolgung verwendet. Angaben aus einer Initiativbewerbung dienen dazu, das Profil im Hinblick auf den Bedarf und mögliche Chancen bei EC MOVE AUTO zu prüfen."],
      ["4. Empfänger",
       "Die Daten werden von EC MOVE AUTO verarbeitet und können soweit erforderlich an technische Dienstleister zur Bearbeitung der Anfragen, einschließlich E-Mail-Diensten, übermittelt werden."],
      ["5. Rechtsgrundlage",
       "Die Verarbeitung beruht insbesondere auf der Anfrage des Nutzers nach einem Angebot oder Kontakt sowie gegebenenfalls auf gesetzlichen Verpflichtungen."],
      ["6. Speicherung",
       "Die Daten werden nur so lange gespeichert, wie es für die jeweiligen Zwecke erforderlich und verhältnismäßig ist, sowie gegebenenfalls entsprechend den gesetzlichen Aufbewahrungsfristen."],
      ["7. Ihre Rechte",
       "Sie können nach Maßgabe der geltenden Vorschriften Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung oder Widerspruch haben."],
      ["8. Kontakt",
       "Bei Fragen zu Ihren personenbezogenen Daten können Sie EC MOVE AUTO unter digital@ecmoveauto.com oder +352 691 398 401 kontaktieren."],
      ["9. Cookies",
       "Die Website kann für den Betrieb notwendige Cookies oder Tracker verwenden. Für einwilligungspflichtige Tracker werden entsprechende Informationen und Einwilligungsmechanismen vorgesehen."]
    ],
    back: "Zur Startseite",
    quote: "Angebot anfordern",
    footer: "Premium-Fahrzeugüberführung",
    rights: "Alle Rechte vorbehalten."
  },

  LB: {
    nav: ["Accueil", "Servicer", "Devis", "Kontakt"],
    eyebrow: "PERSÉINLECH DONNÉEN",
    title: "Dateschutzpolitik",
    intro:
      "Dës Säit erkläert, wéi EC MOVE AUTO mat de perséinlechen Donnéeën ëmgeet, déi iwwer dës Websäit iwwermëttelt ginn.",
    sections: [
      ["1. Responsabel fir d'Veraarbechtung",
       "Responsabel fir d'Veraarbechtung ass EC MOVE AUTO, eng société à responsabilité limitée simplifiée (SARL-S), 10A, rue du Puits, L-2355 Luxembourg, Lëtzebuerg."],
      ["2. Donnéeën déi gesammelt ginn",
       "Iwwer den Devisformular kënnen ënner anerem Numm, Firma, E-Mail, Telefonsnummer, Depart, Destinatioun, Informatiounen iwwer d'Gefier, gewënschten Datum a Message gesammelt ginn. Bei enger Kandidatur kënne mir och Kontaktdonnéeën, eng kuerz Presentatioun, de gewënschten Aktivitéitsberäich an, wann derbäigesat, e CV kréien."],
      ["3. Zweck",
       "D'Donnéeë gi virun allem benotzt fir Kontakt- an Devisufroen ze behandelen, Autoconvoyage-Missiounen ze preparéieren an ze verfollegen an déi néideg administrativ Kommunikatioun ze maachen. Informatiounen aus enger spontaner Kandidatur déngen dozou, de Profil am Bezuch op d'Bedierfnesser a Méiglechkeete vun EC MOVE AUTO ze préiwen."],
      ["4. Empfänger",
       "D'Donnéeë si fir EC MOVE AUTO bestëmmt a kënnen, wann et fir de Fonctionnement néideg ass, un technesch Déngschtleeschter iwwermëttelt ginn, notamment E-Mail-Déngschter."],
      ["5. Rechtsgrondlag",
       "D'Veraarbechtung baséiert notamment op der Ufro vum Benotzer no engem Devis oder Kontakt an, wann néideg, op gesetzleche Verflichtungen."],
      ["6. Dauer vun der Späicherung",
       "D'Donnéeë gi fir eng raisonnabel Dauer gespäichert, déi mam Zweck vun der Veraarbechtung zesummenhänkt an, wann d'Gesetz et verlaangt, fir déi gesetzlech Dauer."],
      ["7. Är Rechter",
       "Geméiss den applicabele Regelen kënnt Dir, ënner de jeeweilege Konditiounen, Rechter op Zougang, Korrektur, Läschen, Aschränkung oder Widdersproch hunn."],
      ["8. Kontakt",
       "Fir Froen iwwer Är perséinlech Donnéeë kënnt Dir EC MOVE AUTO iwwer digital@ecmoveauto.com oder +352 691 398 401 kontaktéieren."],
      ["9. Cookies",
       "D'Websäit kann Cookies oder Tracker benotzen, déi fir de Fonctionnement néideg sinn. Tracker, déi eng Zoustëmmung erfuerderen, kréien eng passend Informatiouns- a Consent-Prozedur."]
    ],
    back: "Zréck op d'Accueil",
    quote: "En Devis ufroen",
    footer: "Premium Autoconvoyage",
    rights: "All Rechter reservéiert."
  }
};

export default function ConfidentialitePage() {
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
          <Link href="/">{t.nav[0]}</Link>
          <Link href="/services">{t.nav[1]}</Link>
          <Link href="/devis">{t.nav[2]}</Link>
          <Link href="/contact">{t.nav[3]}</Link>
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

        {t.sections.map(([title, text]) => (
          <article className="legal-section" key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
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
