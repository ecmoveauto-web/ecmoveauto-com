"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import FooterPhones from "@/components/FooterPhones";

export default function JobsPage() {
  const [sending, setSending] = useState(false);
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
        throw new Error(result.error || "Impossible d'envoyer votre candidature.");
      }

      form.reset();
      setSent(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue. Veuillez réessayer."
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
          <Link href="/">Accueil</Link>
          <Link href="/services">Services</Link>
          <Link href="/jobs" aria-current="page">Emploi</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="language-selector">
          <Link href="/devis" className="button button-primary">Demander un devis</Link>
        </div>
      </header>

      <section className="jobs-hero">
        <div className="jobs-hero-content">
          <p className="eyebrow">REJOIGNEZ EC MOVE AUTO</p>
          <h1>Faites avancer votre parcours avec nous.</h1>
          <p>
            Vous êtes intéressé(e) par le convoyage automobile et les métiers
            qui accompagnent la mobilité des véhicules ? Présentez-nous votre
            parcours : nous étudierons votre candidature spontanée selon nos
            besoins et les missions à venir.
          </p>
          <a href="#candidature" className="button button-primary">
            Déposer ma candidature
          </a>
        </div>
        <div className="jobs-hero-panel">
          <span className="jobs-panel-number">EC</span>
          <p>MOVE WITH CONFIDENCE</p>
          <strong>Le professionnalisme au cœur de chaque trajet.</strong>
        </div>
      </section>

      <section className="jobs-values">
        <div className="section-title">
          <p>LES PROFILS QUI NOUS INTÉRESSENT</p>
          <h2>Construisons les prochaines missions ensemble.</h2>
        </div>
        <div className="jobs-profile-grid">
          <article className="jobs-profile-card">
            <span>01</span>
            <h2>Convoyage automobile</h2>
            <p>
              Vous avez une expérience de conduite sérieuse, le sens des
              responsabilités et le goût du travail soigné.
            </p>
          </article>
          <article className="jobs-profile-card">
            <span>02</span>
            <h2>Opérations & logistique</h2>
            <p>
              Vous savez organiser, coordonner et suivre des missions avec
              méthode, fiabilité et réactivité.
            </p>
          </article>
          <article className="jobs-profile-card">
            <span>03</span>
            <h2>Partenariats & services</h2>
            <p>
              Vous souhaitez proposer une collaboration ou apporter une
              compétence utile à notre activité.
            </p>
          </article>
        </div>
        <p className="jobs-disclaimer">
          Cette page permet de déposer une candidature spontanée. Elle ne
          constitue pas l'annonce d'un poste actuellement ouvert ni une
          promesse d'embauche ou de mission.
        </p>
      </section>

      <section id="candidature" className="jobs-form-section">
        <div className="jobs-form-intro">
          <p className="eyebrow">CANDIDATURE SPONTANÉE</p>
          <h2>Présentez-vous.</h2>
          <p>
            Renseignez les informations ci-dessous. Vous pouvez joindre votre
            CV au format PDF, DOC ou DOCX. Votre candidature sera transmise à
            notre équipe à l'adresse contact@ecmoveauto.com.
          </p>
          <p className="jobs-contact-note">
            Une question avant de postuler ? Écrivez-nous à{" "}
            <a href="mailto:contact@ecmoveauto.com">contact@ecmoveauto.com</a>.
          </p>
        </div>

        <div className="jobs-form-card">
          {sent ? (
            <div className="quote-success" role="status">
              <p className="eyebrow">CANDIDATURE ENVOYÉE</p>
              <h2>Merci pour votre intérêt.</h2>
              <p>
                Votre candidature a bien été transmise à EC MOVE AUTO. Nous
                l'examinerons en fonction de nos besoins et reviendrons vers
                vous si votre profil correspond à une opportunité.
              </p>
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setSent(false)}
              >
                Envoyer une autre candidature
              </button>
            </div>
          ) : (
            <form className="jobs-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>
                  Nom et prénom *
                  <input name="nom" type="text" autoComplete="name" required maxLength={120} />
                </label>
                <label>
                  Adresse e-mail *
                  <input name="email" type="email" autoComplete="email" required maxLength={254} />
                </label>
                <label>
                  Téléphone
                  <input name="telephone" type="tel" autoComplete="tel" maxLength={40} />
                </label>
                <label>
                  Domaine souhaité
                  <select name="domaine" defaultValue="Convoyage automobile">
                    <option>Convoyage automobile</option>
                    <option>Opérations et logistique</option>
                    <option>Partenariat / prestation</option>
                    <option>Autre / candidature libre</option>
                  </select>
                </label>
              </div>

              <label className="jobs-full-width">
                Votre présentation *
                <textarea
                  name="message"
                  rows={6}
                  required
                  minLength={20}
                  maxLength={5000}
                  placeholder="Parlez-nous de votre expérience, de vos disponibilités et de ce que vous aimeriez apporter à EC MOVE AUTO."
                />
              </label>

              <label className="jobs-file-field">
                CV (facultatif, PDF, DOC ou DOCX — 5 Mo maximum)
                <input name="cv" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" />
              </label>

              <label className="checkbox-label">
                <input type="checkbox" name="consentement" required />
                <span>
                  J'accepte que les informations et documents transmis soient
                  utilisés par EC MOVE AUTO pour examiner ma candidature. J'ai
                  pris connaissance de la{" "}
                  <Link href="/confidentialite">politique de confidentialité</Link>.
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
                {sending ? "Envoi en cours..." : "Envoyer ma candidature"}
              </button>
              <p className="jobs-form-footnote">Les champs marqués d'un * sont obligatoires.</p>
            </form>
          )}
        </div>
      </section>

      <footer id="contact">
        <div>
          <strong>EC MOVE AUTO</strong>
          <p>Convoyage automobile professionnel au Luxembourg et en Europe.</p>
          <FooterPhones />
        </div>
        <div className="footer-links">
          <Link href="/jobs">Jobs / Candidature</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/mentions-legales">Mentions légales</Link>
          <Link href="/confidentialite">Confidentialité</Link>
          <Link href="/cgv">CGV</Link>
          <Link href="/faq">FAQ</Link>
        </div>
        <p className="footer-rights">© {new Date().getFullYear()} EC MOVE AUTO. Tous droits réservés.</p>
      </footer>
    </main>
  );
}
