"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

const languages = [
  { code: "FR", name: "Français", flag: "🇫🇷" },
  { code: "EN", name: "English", flag: "🇬🇧" },
  { code: "DE", name: "Deutsch", flag: "🇩🇪" },
  { code: "LU", name: "Lëtzebuergesch", flag: "🇱🇺" },
] as const;

type Language = (typeof languages)[number]["code"];

const copy = {
  FR: {
    eyebrow: "DEMANDE DE DEVIS", title: "Votre mission commence ici.",
    intro: "Décrivez-nous votre besoin de convoyage automobile. Nous vous recontacterons afin de vous proposer une solution adaptée.",
    details: "Vos coordonnées", mission: "Votre mission", extra: "Informations complémentaires",
    name: "Nom et prénom *", namePlaceholder: "Votre nom et prénom",
    company: "Société", companyPlaceholder: "Nom de votre société",
    email: "Adresse e-mail *", emailPlaceholder: "vous@exemple.com",
    phone: "Téléphone *", phonePlaceholder: "+352 ou +33 ...",
    departure: "Lieu de départ *", departurePlaceholder: "Ville ou adresse de départ",
    arrival: "Lieu d'arrivée *", arrivalPlaceholder: "Ville ou adresse d'arrivée",
    vehicle: "Type de véhicule", vehiclePlaceholder: "Exemple : berline, SUV...",
    date: "Date souhaitée", message: "Décrivez votre demande",
    messagePlaceholder: "Informations complémentaires, contraintes particulières, horaires...",
    consent: "J'accepte que mes informations soient utilisées pour traiter ma demande de devis. J'ai pris connaissance de la",
    privacy: "politique de confidentialité",
    required: "Les champs marqués d'un * sont obligatoires.",
    send: "Envoyer ma demande de devis", sending: "Envoi en cours...",
    genericError: "Une erreur est survenue. Veuillez réessayer.",
    sentEyebrow: "DEMANDE ENVOYÉE", sentTitle: "Merci pour votre demande.",
    sentText: "Votre demande a bien été transmise. Nous vous recontacterons prochainement.",
    again: "Envoyer une autre demande", navHome: "Accueil", navServices: "Services", navContact: "Contact",
  },
  EN: {
    eyebrow: "QUOTE REQUEST", title: "Your assignment starts here.",
    intro: "Tell us about your vehicle delivery needs. We will get back to you with a suitable solution.",
    details: "Your details", mission: "Your assignment", extra: "Additional information",
    name: "Full name *", namePlaceholder: "Your full name",
    company: "Company", companyPlaceholder: "Company name",
    email: "Email address *", emailPlaceholder: "you@example.com",
    phone: "Phone *", phonePlaceholder: "+352 or +33 ...",
    departure: "Collection location *", departurePlaceholder: "Collection city or address",
    arrival: "Delivery location *", arrivalPlaceholder: "Delivery city or address",
    vehicle: "Vehicle type", vehiclePlaceholder: "Example: saloon, SUV...",
    date: "Preferred date", message: "Tell us about your request",
    messagePlaceholder: "Additional details, specific requirements, timing...",
    consent: "I agree that my information may be used to process my quote request. I have read the",
    privacy: "privacy policy",
    required: "Fields marked with * are required.",
    send: "Send quote request", sending: "Sending...",
    genericError: "Something went wrong. Please try again.",
    sentEyebrow: "REQUEST SENT", sentTitle: "Thank you for your request.",
    sentText: "Your request has been received. We will contact you shortly.",
    again: "Send another request", navHome: "Home", navServices: "Services", navContact: "Contact",
  },
  DE: {
    eyebrow: "ANGEBOTSANFRAGE", title: "Ihr Auftrag beginnt hier.",
    intro: "Beschreiben Sie uns Ihren Bedarf an Fahrzeugüberführungen. Wir melden uns mit einer passenden Lösung bei Ihnen.",
    details: "Ihre Kontaktdaten", mission: "Ihr Auftrag", extra: "Zusätzliche Informationen",
    name: "Vor- und Nachname *", namePlaceholder: "Ihr Vor- und Nachname",
    company: "Unternehmen", companyPlaceholder: "Name Ihres Unternehmens",
    email: "E-Mail-Adresse *", emailPlaceholder: "sie@beispiel.de",
    phone: "Telefon *", phonePlaceholder: "+352 oder +33 ...",
    departure: "Abholort *", departurePlaceholder: "Stadt oder Adresse der Abholung",
    arrival: "Zielort *", arrivalPlaceholder: "Stadt oder Adresse der Lieferung",
    vehicle: "Fahrzeugtyp", vehiclePlaceholder: "Beispiel: Limousine, SUV...",
    date: "Wunschtermin", message: "Beschreiben Sie Ihre Anfrage",
    messagePlaceholder: "Weitere Angaben, besondere Anforderungen, Zeitfenster...",
    consent: "Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung meiner Angebotsanfrage verwendet werden. Ich habe die",
    privacy: "Datenschutzerklärung",
    required: "Mit * gekennzeichnete Felder sind Pflichtfelder.",
    send: "Anfrage senden", sending: "Wird gesendet...",
    genericError: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.",
    sentEyebrow: "ANFRAGE GESENDET", sentTitle: "Vielen Dank für Ihre Anfrage.",
    sentText: "Ihre Anfrage ist bei uns eingegangen. Wir melden uns in Kürze bei Ihnen.",
    again: "Weitere Anfrage senden", navHome: "Startseite", navServices: "Leistungen", navContact: "Kontakt",
  },
  LU: {
    eyebrow: "DEVIS-UFRO", title: "Är Missioun fänkt hei un.",
    intro: "Beschreift eis Äre Besoin am Beräich Autoconvoyage. Mir melle eis mat enger passender Léisung bei Iech.",
    details: "Är Kontaktdonnéeën", mission: "Är Missioun", extra: "Zousätzlech Informatiounen",
    name: "Vir- a Familljennumm *", namePlaceholder: "Äre ganzen Numm",
    company: "Firma", companyPlaceholder: "Numm vun Ärer Firma",
    email: "E-Mail-Adress *", emailPlaceholder: "dir@example.com",
    phone: "Telefon *", phonePlaceholder: "+352 oder +33 ...",
    departure: "Departplaz *", departurePlaceholder: "Uertschaft oder Adress vum Depart",
    arrival: "Destinatioun *", arrivalPlaceholder: "Uertschaft oder Adress vun der Liwwerung",
    vehicle: "Gefierstyp", vehiclePlaceholder: "Beispill: Limousine, SUV...",
    date: "Gewënschten Datum", message: "Beschreift Är Ufro",
    messagePlaceholder: "Zousätzlech Informatiounen, speziell Ufuerderungen, Auerzäiten...",
    consent: "Ech sinn domat averstanen, datt meng Donnéeë benotzt ginn, fir meng Devis-Ufro ze behandelen. Ech hunn d",
    privacy: "Dateschutzpolitik",
    required: "Felder mat engem * si obligatoresch.",
    send: "Devis ufroen", sending: "Gëtt geschéckt...",
    genericError: "Et ass e Feeler opgetrueden. Probéiert w.e.g. nach eng Kéier.",
    sentEyebrow: "UROF GESCHÉCKT", sentTitle: "Merci fir Är Ufro.",
    sentText: "Mir hunn Är Ufro kritt a melle eis geschwënn bei Iech.",
    again: "Eng nei Ufro schécken", navHome: "Accueil", navServices: "Servicer", navContact: "Kontakt",
  },
} satisfies Record<Language, Record<string, string>>;

export default function DevisPage() {
  const [language, setLanguage] = useState<Language>("FR");
  const t = copy[language];
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    setSending(true);
    setError("");
    const formData = new FormData(form);
    const data = {
      nom: formData.get("nom"),
      societe: formData.get("societe"),
      email: formData.get("email"),
      telephone: formData.get("telephone"),
      depart: formData.get("depart"),
      arrivee: formData.get("arrivee"),
      vehicule: formData.get("vehicule"),
      date: formData.get("date"),
      message: formData.get("message"),
      consentement: formData.get("consentement") === "on",
      website: formData.get("website"),
    };

    try {
      const response = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || t.genericError);
      form.reset();
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.genericError);
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="quote-page">
      <header className="header">
        <nav aria-label="Main navigation">
          <Link href="/">{t.navHome}</Link>
          <Link href="/services">{t.navServices}</Link>
          <Link href="/contact">{t.navContact}</Link>
        </nav>
        <div className="language-selector">
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value as Language)}
            aria-label="Choisir la langue / Select language / Sprache wählen / Sprooch auswielen"
          >
            {languages.map((item) => (
              <option key={item.code} value={item.code}>{item.flag} {item.name}</option>
            ))}
          </select>
        </div>
      </header>

      <section className="quote-page-header">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
      </section>

      <section className="quote-form-section">
        {!sent ? (
          <form className="quote-form" onSubmit={handleSubmit}>
            <div className="form-section-title"><span>01</span><h2>{t.details}</h2></div>
            <div className="form-grid">
              <label>{t.name}<input type="text" name="nom" autoComplete="name" minLength={2} maxLength={120} required placeholder={t.namePlaceholder} /></label>
              <label>{t.company}<input type="text" name="societe" autoComplete="organization" maxLength={160} placeholder={t.companyPlaceholder} /></label>
              <label>{t.email}<input type="email" name="email" autoComplete="email" maxLength={254} required placeholder={t.emailPlaceholder} /></label>
              <label>{t.phone}<input type="tel" name="telephone" autoComplete="tel" minLength={7} maxLength={25} pattern="[+0-9().\\s-]{7,25}" required placeholder={t.phonePlaceholder} /></label>
            </div>

            <div className="form-section-title"><span>02</span><h2>{t.mission}</h2></div>
            <div className="form-grid">
              <label>{t.departure}<input type="text" name="depart" maxLength={250} required placeholder={t.departurePlaceholder} /></label>
              <label>{t.arrival}<input type="text" name="arrivee" maxLength={250} required placeholder={t.arrivalPlaceholder} /></label>
              <label>{t.vehicle}<input type="text" name="vehicule" maxLength={160} placeholder={t.vehiclePlaceholder} /></label>
              <label>{t.date}<input type="date" name="date" /></label>
            </div>

            <div className="form-section-title"><span>03</span><h2>{t.extra}</h2></div>
            <label className="full-width">{t.message}<textarea name="message" rows={6} maxLength={5000} placeholder={t.messagePlaceholder} /></label>

            <label className="checkbox-label">
              <input type="checkbox" name="consentement" required />
              <span>{t.consent} <Link href="/confidentialite">{t.privacy}</Link>.</span>
            </label>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="jobs-honeypot" />
            {error && <p role="alert" className="form-error">{error}</p>}
            <button type="submit" className="button button-primary" disabled={sending}>
              {sending ? t.sending : t.send}
            </button>
            <p className="jobs-form-footnote">{t.required}</p>
          </form>
        ) : (
          <div className="quote-success" role="status" aria-live="polite">
            <p className="eyebrow">{t.sentEyebrow}</p>
            <h2>{t.sentTitle}</h2>
            <p>{t.sentText}</p>
            <button type="button" className="button button-secondary" onClick={() => { setSent(false); setError(""); }}>
              {t.again}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
