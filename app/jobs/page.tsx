"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import FooterPhones from "@/components/FooterPhones";

export default function JobsPage() {
  const [language, setLanguage] = useState<"FR" | "EN" | "DE" | "LB">("FR");
  const [sending, setSending] = useState(false);
  const tr = (fr: string, en: string, de: string, lb: string) => ({FR:fr,EN:en,DE:de,LB:lb}[language]);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setError("");

    try {
      const formData = new FormData(form);
      const response = await fetch("/api/candidature", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(tr("Impossible d'envoyer votre candidature. Réessayez.","We couldn't send your application. Please try again.","Ihre Bewerbung konnte nicht gesendet werden. Bitte versuchen Sie es erneut.","Är Bewerbung konnt net geschéckt ginn. Probéiert w.e.g. nach eng Kéier."));
      }

      form.reset();
      setSent(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : tr("Une erreur est survenue. Veuillez réessayer.","Something went wrong. Please try again.","Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.","Et ass e Feeler opgetrueden. Probéiert w.e.g. nach eng Kéier.")
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="jobs-page">
      <header className="header">
        <div className="logo">
          <Link href="/" aria-label="EC MOVE AUTO - Accueil">
            <Image
              src="/images/logo/ecmoveauto-logo-officiel.png"
              alt="EC MOVE AUTO"
              width={260}
              height={130}
              priority
            />
          </Link>
        </div>
        <nav aria-label="Navigation principale">
          <Link href="/">{tr("Accueil","Home","Startseite","Accueil")}</Link>
          <Link href="/services">{tr("Services","Services","Leistungen","Servicer")}</Link>
          <Link href="/jobs" aria-current="page">{tr("Jobs","Jobs","Jobs","Jobs")}</Link>
          <Link href="/contact">{tr("Contact","Contact","Kontakt","Kontakt")}</Link>
        </nav>
        <div className="language-selector">
          <select value={language} onChange={(event) => setLanguage(event.target.value as "FR" | "EN" | "DE" | "LB")} aria-label="Choisir la langue">
            <option value="FR">🇫🇷 Français</option><option value="EN">🇬🇧 English</option><option value="DE">🇩🇪 Deutsch</option><option value="LB">🇱🇺 Lëtzebuergesch</option>
          </select>
        </div>
      </header>

      <section className="jobs-hero">
        <div className="jobs-hero-content">
          <p className="eyebrow">{tr("REJOIGNEZ EC MOVE AUTO","JOIN EC MOVE AUTO","WERDEN SIE TEIL VON EC MOVE AUTO","GITT DEEL VUN EC MOVE AUTO")}</p>
          <h1>{tr("Faites avancer votre parcours avec nous.","Move your career forward with us.","Gestalten Sie Ihren beruflichen Weg mit uns.","Entwéckelt Äre beruffleche Wee mat eis.")}</h1>
          <p>
            {tr("Vous êtes intéressé(e) par le convoyage automobile et les métiers qui accompagnent la mobilité des véhicules ? Présentez-nous votre parcours : nous étudierons votre candidature spontanée selon nos besoins et les missions à venir.","Interested in vehicle delivery and the work that keeps vehicles moving? Tell us about your background. We review unsolicited applications according to our needs and upcoming assignments.","Interessieren Sie sich für Fahrzeugüberführungen und die damit verbundenen Tätigkeiten? Erzählen Sie uns von Ihrem Werdegang. Wir prüfen Initiativbewerbungen entsprechend unserem Bedarf und zukünftigen Aufträgen.","Interesséiert Dir Iech fir den Autoconvoyage an déi berufflech Aktivitéiten ronderëm d'Gefiermobilitéit? Erzielt eis vun Ärem Parcours. Mir kucken eis spontan Bewerbungen no eise Besoinen an de kommende Missiounen un.")}
          </p>
          <a href="#candidature" className="button button-primary">
            {tr("Déposer ma candidature","Submit an application","Bewerbung einreichen","Bewerbung schécken")}
          </a>
        </div>
        <div className="jobs-hero-panel">
          <span className="jobs-panel-number">EC</span>
          <p>{tr("AVANCEZ EN CONFIANCE","MOVE WITH CONFIDENCE","MIT VERTRAUEN UNTERWEGS","ME MAT VERTRAUE WEIDER")}</p>
          <strong>{tr("Le professionnalisme au cœur de chaque trajet.","Professionalism at the heart of every journey.","Professionalität im Mittelpunkt jeder Fahrt.","Professionalismus am Häerz vun all Fahrt.")}</strong>
        </div>
      </section>

      <section className="jobs-values">
        <div className="section-title">
          <p>{tr("LES PROFILS QUI NOUS INTÉRESSENT","WHO WE ARE LOOKING FOR","WEN WIR SUCHEN","D’PROFILLER DÉI EIS INTERESSÉIEREN")}</p>
          <h2>{tr("Construisons les prochaines missions ensemble.","Let’s prepare for the next assignments together.","Gestalten wir gemeinsam die nächsten Aufträge.","Loosst eis déi nächst Missiounen zesumme virbereeden.")}</h2>
        </div>
        <div className="jobs-profile-grid">
          <article className="jobs-profile-card">
            <span>01</span>
            <h2>{tr("Convoyage automobile","Vehicle delivery","Fahrzeugüberführung","Autoconvoyage")}</h2>
            <p>
              {tr("Vous avez une expérience de conduite sérieuse, le sens des responsabilités et le goût du travail soigné.","You have a solid driving record, a strong sense of responsibility and take pride in careful work.","Sie verfügen über sichere Fahrpraxis, Verantwortungsbewusstsein und arbeiten sorgfältig.","Dir hutt eng sécher Fuererfarung, Verantwortungsbewosstsinn a schafft suergfälteg.")}
            </p>
          </article>
          <article className="jobs-profile-card">
            <span>02</span>
            <h2>{tr("Opérations & logistique","Operations & logistics","Betrieb & Logistik","Operatiounen & Logistik")}</h2>
            <p>
              {tr("Vous savez organiser, coordonner et suivre des missions avec méthode, fiabilité et réactivité.","You can organise, coordinate and track assignments methodically, reliably and responsively.","Sie können Aufträge strukturiert, zuverlässig und reaktionsschnell organisieren und koordinieren.","Dir kënnt Missiounen organiséieren, koordinéieren a verlässlich suivéieren.")}
            </p>
          </article>
          <article className="jobs-profile-card">
            <span>03</span>
            <h2>{tr("Partenariats & services","Partnerships & services","Partnerschaften & Dienstleistungen","Partnerschaften & Servicer")}</h2>
            <p>
              {tr("Vous souhaitez proposer une collaboration ou apporter une compétence utile à notre activité.","You would like to collaborate or contribute skills that support our business.","Sie möchten eine Zusammenarbeit vorschlagen oder nützliche Kompetenzen einbringen.","Dir wëllt eng Zesummenaarbecht proposéieren oder nëtzlech Kompetenzen abréngen.")}
            </p>
          </article>
        </div>
        <p className="jobs-disclaimer">
          {tr("Cette page permet de déposer une candidature spontanée. Elle ne constitue pas l'annonce d'un poste actuellement ouvert ni une promesse d'embauche ou de mission.","This page is for unsolicited applications. It is not an advertisement for a currently open position or a promise of employment or assignments.","Diese Seite dient der Übermittlung von Initiativbewerbungen. Sie ist keine Anzeige für eine aktuell offene Stelle und kein Beschäftigungs- oder Auftragsversprechen.","Dës Säit ass fir spontan Bewerbungen. Si ass keng Annonce fir eng aktuell fräi Plaz a keng Garantie fir eng Astellung oder Missioun.")}
        </p>
      </section>

      <section id="candidature" className="jobs-form-section">
        <div className="jobs-form-intro">
          <p className="eyebrow">{tr("CANDIDATURE SPONTANÉE","UNSOLICITED APPLICATION","INITIATIVBEWERBUNG","SPONTAN BEWERBUNG")}</p>
          <h2>{tr("Présentez-vous.","Tell us about yourself.","Stellen Sie sich vor.","Stellt Iech vir.")}</h2>
          <p>
            {tr("Renseignez les informations ci-dessous. Vous pouvez joindre votre CV au format PDF, DOC ou DOCX. Votre candidature sera transmise à notre équipe à l'adresse contact@ecmoveauto.com.","Complete the information below. You may attach your CV in PDF, DOC or DOCX format. Your application will be sent to our team at contact@ecmoveauto.com.","Füllen Sie die folgenden Angaben aus. Sie können Ihren Lebenslauf als PDF, DOC oder DOCX beifügen. Ihre Bewerbung wird an unser Team unter contact@ecmoveauto.com übermittelt.","Fëllt déi folgend Informatiounen aus. Dir kënnt Äre CV als PDF, DOC oder DOCX bäifügen. Är Bewerbung gëtt un eist Team op contact@ecmoveauto.com geschéckt.")}
          </p>
          <p className="jobs-contact-note">
            {tr("Une question avant de postuler ? Écrivez-nous à","Have a question before applying? Email us at","Noch eine Frage vor Ihrer Bewerbung? Schreiben Sie uns an","Hutt Dir eng Fro virun der Bewerbung? Schreift eis op")}{" "}
            <a href="mailto:contact@ecmoveauto.com">contact@ecmoveauto.com</a>.
          </p>
        </div>

        <div className="jobs-form-card">
          {sent ? (
            <div className="quote-success" role="status">
              <p className="eyebrow">{tr("CANDIDATURE ENVOYÉE","APPLICATION SENT","BEWERBUNG GESENDET","BEWERBUNG GESCHÉCKT")}</p>
              <h2>{tr("Merci pour votre intérêt.","Thank you for your interest.","Vielen Dank für Ihr Interesse.","Merci fir Ären Interessi.")}</h2>
              <p>
                {tr("Votre candidature a bien été transmise à EC MOVE AUTO. Nous l'examinerons en fonction de nos besoins et reviendrons vers vous si votre profil correspond à une opportunité.","Your application has been sent to EC MOVE AUTO. We will review it based on our needs and contact you if your profile matches an opportunity.","Ihre Bewerbung wurde an EC MOVE AUTO übermittelt. Wir prüfen sie entsprechend unserem Bedarf und melden uns, wenn Ihr Profil zu einer Möglichkeit passt.","Är Bewerbung gouf un EC MOVE AUTO geschéckt. Mir préiwen se no eise Besoinen a melle eis, wann Äre Profil zu enger Méiglechkeet passt.")}
              </p>
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setSent(false)}
              >
                {tr("Envoyer une autre candidature","Send another application","Weitere Bewerbung senden","Eng weider Bewerbung schécken")}
              </button>
            </div>
          ) : (
            <form className="jobs-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>
                  {tr("Nom et prénom *","Full name *","Vor- und Nachname *","Vir- a Familljennumm *")}
                  <input name="nom" type="text" autoComplete="name" required maxLength={120} />
                </label>
                <label>
                  {tr("Adresse e-mail *","Email address *","E-Mail-Adresse *","E-Mail-Adress *")}
                  <input name="email" type="email" autoComplete="email" required maxLength={254} />
                </label>
                <label>
                  {tr("Téléphone","Phone","Telefon","Telefon")}
                  <input name="telephone" type="tel" autoComplete="tel" maxLength={40} />
                </label>
                <label>
                  {tr("Domaine souhaité","Preferred area","Gewünschter Bereich","Gewënschte Beräich")}
                  <select name="domaine" defaultValue="Convoyage automobile">
                    <option>{tr("Convoyage automobile","Vehicle delivery","Fahrzeugüberführung","Autoconvoyage")}</option>
                    <option>{tr("Opérations et logistique","Operations and logistics","Betrieb und Logistik","Operatiounen a Logistik")}</option>
                    <option>{tr("Partenariat / prestation","Partnership / services","Partnerschaft / Dienstleistung","Partnerschaft / Prestatioun")}</option>
                    <option>{tr("Autre / candidature libre","Other / open application","Sonstiges / Initiativbewerbung","Aneres / spontan Bewerbung")}</option>
                  </select>
                </label>
              </div>

              <label className="jobs-full-width">
                {tr("Votre présentation *","Your introduction *","Ihre Vorstellung *","Är Presentatioun *")}
                <textarea
                  name="message"
                  rows={6}
                  required
                  minLength={20}
                  maxLength={5000}
                  placeholder={language === "EN" ? "Tell us about your experience and availability." : language === "DE" ? "Berichten Sie uns über Ihre Erfahrung und Verfügbarkeit." : language === "LB" ? "Erzielt eis vun Ärer Erfahrung an Disponibilitéit." : "Parlez-nous de votre expérience et de vos disponibilités."}
                />
              </label>

              <label className="jobs-file-field">
                {tr("CV (facultatif, PDF, DOC ou DOCX — 5 Mo maximum)","CV (optional, PDF, DOC or DOCX — max 5 MB)","Lebenslauf (optional, PDF, DOC oder DOCX — max. 5 MB)","CV (optional, PDF, DOC oder DOCX — max. 5 MB)")}
                <input name="cv" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" />
              </label>

              <label className="checkbox-label">
                <input type="checkbox" name="consentement" required />
                <span>
                  {tr(
                    "J'accepte l'utilisation des informations et documents transmis pour l'examen de ma candidature et confirme avoir lu la politique suivante :",
                    "I agree that the information and documents I provide may be used to review my application and confirm that I have read the following policy:",
                    "Ich bin damit einverstanden, dass meine Angaben und Unterlagen zur Prüfung meiner Bewerbung verwendet werden, und bestätige, dass ich die folgende Erklärung gelesen habe:",
                    "Ech sinn domat averstanen, datt meng Informatiounen an Dokumenter fir d'Préiwe vu menger Bewerbung benotzt ginn, an ech bestätegen, datt ech déi folgend Erklärung gelies hunn:"
                  )}{" "}
                  <Link href="/confidentialite">{tr("Politique de confidentialité","Privacy Policy","Datenschutzerklärung","Dateschutzpolitik")}</Link>.
                </span>
              </label>

              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="jobs-honeypot"
              />

              {error && <p className="form-error" role="alert">{error}</p>}

              <button type="submit" className="button button-primary" disabled={sending}>
                {sending ? tr("Envoi en cours...","Sending...","Wird gesendet...","Gëtt geschéckt...") : tr("Envoyer ma candidature","Send my application","Bewerbung senden","Bewerbung schécken")}
              </button>
              <p className="jobs-form-footnote">{tr("Les champs marqués d'un * sont obligatoires.","Fields marked with * are required.","Mit * gekennzeichnete Felder sind Pflichtfelder.","Felder mat engem * si obligatoresch.")}</p>
            </form>
          )}
        </div>
      </section>

      <footer id="contact">
        <div>
          <strong>EC MOVE AUTO</strong>
          <p>{tr("Convoyage automobile","Vehicle delivery","Fahrzeugüberführung","Autoconvoyage")} professionnel au Luxembourg et en Europe.</p>
          <FooterPhones />
        </div>
        <div className="footer-links">
          <Link href="/jobs">{tr("Jobs / Candidature","Jobs / Apply","Jobs / Bewerbung","Jobs / Bewerbung")}</Link>
          <Link href="/contact">{tr("Contact","Contact","Kontakt","Kontakt")}</Link>
          <Link href="/mentions-legales">{tr("Mentions légales","Legal notice","Impressum","Informatiounen iwwer d'Gesetz")}</Link>
          <Link href="/confidentialite">{tr("Confidentialité","Privacy","Datenschutz","Dateschutz")}</Link>
          <Link href="/cgv">{tr("CGV","Terms","AGB","Verkafsbedingungen")}</Link>
          <Link href="/faq">FAQ</Link>
        </div>
        <p className="footer-rights">© {new Date().getFullYear()} EC MOVE AUTO. Tous droits réservés.</p>
      </footer>
    </main>
  );
}
