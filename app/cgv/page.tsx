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
    home: "Accueil", services: "Services", quote: "Devis", contact: "Contact",
    eyebrow: "CONDITIONS COMMERCIALES", title: "Conditions générales de vente",
    sections: [
      ["1. Objet", "Les présentes conditions définissent les principales conditions applicables aux prestations de convoyage automobile proposées par EC MOVE AUTO."],
      ["2. Prestations", "EC MOVE AUTO réalise notamment des prestations de convoyage, de transfert et de livraison de véhicules selon les informations figurant dans le devis ou l'ordre de mission accepté."],
      ["3. Devis et commande", "Toute prestation fait l'objet d'une demande et, lorsque nécessaire, d'un devis précisant les conditions de la mission. L'acceptation du devis ou de l'ordre de mission vaut accord sur les conditions prévues."],
      ["4. Tarifs", "Les tarifs sont établis en fonction notamment de la distance, du véhicule, des contraintes de la mission, des délais et des prestations complémentaires éventuelles. Les tarifs applicables sont ceux indiqués dans le devis accepté."],
      ["5. Obligations du client", "Le client doit fournir des informations exactes et utiles à la réalisation de la mission et signaler toute particularité concernant le véhicule, son accès ou sa remise."],
      ["6. Prise en charge et restitution", "La prise en charge et la restitution du véhicule peuvent être documentées par des photographies, états des lieux, relevés kilométriques et informations nécessaires au suivi de la mission."],
      ["7. Délais et imprévus", "Les délais sont déterminés selon les informations disponibles au moment de la commande. EC MOVE AUTO informe le client, dans la mesure du possible, de tout événement susceptible d'affecter la mission."],
      ["8. Paiement", "Les modalités et échéances de paiement sont celles figurant sur le devis, la facture ou les conditions particulières de la mission. Tout retard de paiement peut entraîner l'application des dispositions légales et contractuelles applicables."],
      ["9. Responsabilité", "La responsabilité d'EC MOVE AUTO est appréciée conformément aux dispositions légales applicables et aux garanties d'assurance souscrites pour l'activité concernée."],
      ["10. Annulation", "Les conditions d'annulation ou de modification d'une mission sont précisées dans le devis ou l'ordre de mission lorsqu'elles sont applicables."],
      ["11. Données personnelles", "Les données personnelles sont traitées conformément à la politique de confidentialité disponible sur le site."],
      ["12. Droit applicable", "Les présentes conditions sont soumises au droit luxembourgeois, sous réserve des dispositions impératives applicables."]
    ],
    back: "Retour à l'accueil", quoteButton: "Demander un devis",
    footer: "Convoyage automobile premium", rights: "Tous droits réservés."
  },

  EN: {
    home: "Home", services: "Services", quote: "Quote", contact: "Contact",
    eyebrow: "COMMERCIAL TERMS", title: "Terms and Conditions of Sale",
    sections: [
      ["1. Purpose", "These terms define the main conditions applicable to vehicle delivery and convoying services provided by EC MOVE AUTO."],
      ["2. Services", "EC MOVE AUTO provides vehicle convoying, transfer and delivery services according to the quotation or mission order accepted by the customer."],
      ["3. Quotations and orders", "Each service is subject to a request and, where appropriate, a quotation specifying the mission conditions. Acceptance of the quotation or mission order confirms agreement to those conditions."],
      ["4. Prices", "Prices may depend on distance, vehicle type, mission constraints, deadlines and any additional services. The applicable price is the one stated in the accepted quotation."],
      ["5. Customer obligations", "The customer must provide accurate information necessary to perform the mission and disclose any relevant vehicle, access or handover particularities."],
      ["6. Collection and delivery", "Vehicle collection and delivery may be documented by photographs, condition reports, mileage readings and other information required for mission tracking."],
      ["7. Delays and unforeseen events", "Timeframes depend on the information available when the service is ordered. EC MOVE AUTO will inform the customer, as far as reasonably possible, of events likely to affect the mission."],
      ["8. Payment", "Payment terms and due dates are those stated on the quotation, invoice or mission-specific conditions. Late payment may trigger applicable legal and contractual measures."],
      ["9. Liability", "EC MOVE AUTO's liability is determined in accordance with applicable law and the insurance cover subscribed for the relevant activity."],
      ["10. Cancellation", "Cancellation or modification conditions are specified in the quotation or mission order where applicable."],
      ["11. Personal data", "Personal data is processed in accordance with the privacy policy available on the website."],
      ["12. Governing law", "These terms are governed by Luxembourg law, subject to any mandatory provisions that may apply."]
    ],
    back: "Back to home", quoteButton: "Request a quote",
    footer: "Premium vehicle delivery", rights: "All rights reserved."
  },

  DE: {
    home: "Startseite", services: "Leistungen", quote: "Angebot", contact: "Kontakt",
    eyebrow: "GESCHÄFTSBEDINGUNGEN", title: "Allgemeine Verkaufsbedingungen",
    sections: [
      ["1. Gegenstand", "Diese Bedingungen legen die wesentlichen Bedingungen für die von EC MOVE AUTO angebotenen Fahrzeugüberführungsleistungen fest."],
      ["2. Leistungen", "EC MOVE AUTO erbringt Fahrzeugüberführungen, Transfers und Lieferungen entsprechend dem angenommenen Angebot oder Auftrag."],
      ["3. Angebot und Auftrag", "Jede Leistung basiert auf einer Anfrage und gegebenenfalls einem Angebot mit den Bedingungen der Mission. Die Annahme bestätigt die Zustimmung zu diesen Bedingungen."],
      ["4. Preise", "Die Preise können insbesondere von Entfernung, Fahrzeug, Anforderungen, Fristen und Zusatzleistungen abhängen. Maßgeblich ist der im angenommenen Angebot genannte Preis."],
      ["5. Pflichten des Kunden", "Der Kunde muss alle für die Mission erforderlichen Informationen korrekt angeben und Besonderheiten des Fahrzeugs oder der Übergabe mitteilen."],
      ["6. Übernahme und Rückgabe", "Übernahme und Rückgabe können durch Fotos, Zustandsberichte, Kilometerstände und weitere Informationen dokumentiert werden."],
      ["7. Fristen und unvorhersehbare Ereignisse", "Fristen richten sich nach den bei der Bestellung verfügbaren Informationen. EC MOVE AUTO informiert den Kunden soweit möglich über Ereignisse, die die Mission beeinflussen können."],
      ["8. Zahlung", "Zahlungsbedingungen und Fristen ergeben sich aus Angebot, Rechnung oder den besonderen Bedingungen des Auftrags."],
      ["9. Haftung", "Die Haftung von EC MOVE AUTO richtet sich nach dem geltenden Recht und den für die betreffende Tätigkeit abgeschlossenen Versicherungen."],
      ["10. Stornierung", "Bedingungen für Stornierung oder Änderung einer Mission werden gegebenenfalls im Angebot oder Auftrag angegeben."],
      ["11. Personenbezogene Daten", "Personenbezogene Daten werden gemäß der auf der Website verfügbaren Datenschutzerklärung verarbeitet."],
      ["12. Anwendbares Recht", "Diese Bedingungen unterliegen luxemburgischem Recht, vorbehaltlich zwingender gesetzlicher Vorschriften."]
    ],
    back: "Zur Startseite", quoteButton: "Angebot anfordern",
    footer: "Premium-Fahrzeugüberführung", rights: "Alle Rechte vorbehalten."
  },

  LB: {
    home: "Accueil", services: "Servicer", quote: "Devis", contact: "Kontakt",
    eyebrow: "GESCHÄFTSBEDINGUNGEN", title: "Allgemeng Verkafsbedingungen",
    sections: [
      ["1. Zweck", "Dës Bedéngungen definéieren déi wichtegst Konditioune fir d'Autoconvoyage- a Liwwerleeschtunge vun EC MOVE AUTO."],
      ["2. Servicer", "EC MOVE AUTO bitt Autoconvoyage, Transferten a Liwwerunge vu Gefierer no dem ugehollene Devis oder Missiounsoptrag un."],
      ["3. Devis an Optrag", "All Leeschtung baséiert op enger Ufro an, wann néideg, op engem Devis mat de Konditioune vun der Missioun. D'Akzeptatioun bedeit d'Zoustëmmung zu dëse Konditiounen."],
      ["4. Präisser", "D'Präisser kënnen ënner anerem vun der Distanz, dem Gefier, den Ufuerderungen, den Délaien an zousätzleche Leeschtungen ofhänken. Entscheedend ass de Präis am ugehollene Devis."],
      ["5. Flichte vum Client", "De Client muss all néideg Informatioune korrekt uginn an all Besonderheet vum Gefier oder vun der Iwwergab matdeelen."],
      ["6. Iwwerhuelung a Liwwerung", "D'Iwwerhuelung an d'Liwwerung kënnen duerch Fotoen, Zoustandsrapporten, Kilometerstänn an aner Informatioun dokumentéiert ginn."],
      ["7. Délaien an onerwaart Evenementer", "D'Délaie baséieren op den Informatiounen, déi beim Optrag disponibel sinn. EC MOVE AUTO informéiert de Client sou wäit wéi méiglech iwwer Evenementer, déi d'Missioun beaflosse kënnen."],
      ["8. Bezuelung", "Bezuelungsbedéngungen an Terminer stinn am Devis, op der Rechnung oder an de spezifesche Konditioune vun der Missioun."],
      ["9. Responsabilitéit", "D'Responsabilitéit vun EC MOVE AUTO bestëmmt sech no dem applicabele Recht an de Versécherungen, déi fir déi betraffe Aktivitéit ofgeschloss goufen."],
      ["10. Annulatioun", "Konditioune fir eng Annulatioun oder Ännerung vun enger Missioun ginn, wann néideg, am Devis oder am Optrag festgehalen."],
      ["11. Perséinlech Donnéeën", "Perséinlech Donnéeë ginn no der Dateschutzpolitik vun der Websäit behandelt."],
      ["12. Applicabel Recht", "Dës Konditioune ënnerleien dem lëtzebuergesche Recht, ënner Virbehalt vun den obligatoresche gesetzleche Bestëmmungen."]
    ],
    back: "Zréck op d'Accueil", quoteButton: "En Devis ufroen",
    footer: "Premium Autoconvoyage", rights: "All Rechter reservéiert."
  }
};

export default function CgvPage() {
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
          <Link href="/jobs">{language === "FR" ? "Emploi" : language === "EN" ? "Jobs" : language === "DE" ? "Karriere" : "Aarbecht"}</Link>
          <Link href="/devis">{t.quote}</Link>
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

      <section className="legal-content">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>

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
            {t.quoteButton}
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
