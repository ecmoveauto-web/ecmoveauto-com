"use client";

import { FormEvent, useState } from "react";

export default function DevisPage() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSending(true);
    setError("");

    const form = event.currentTarget;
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
    };

    try {
      const response = await fetch("/api/devis", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Impossible d'envoyer votre demande."
        );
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
    <main className="quote-page">
      <section className="quote-page-header">
        <p className="eyebrow">DEMANDE DE DEVIS</p>

        <h1>Votre mission commence ici.</h1>

        <p>
          Décrivez-nous votre besoin de convoyage automobile. Nous vous
          recontacterons afin de vous proposer une solution adaptée.
        </p>
      </section>

      <section className="quote-form-section">
        {!sent ? (
          <form className="quote-form" onSubmit={handleSubmit}>
            <div className="form-section-title">
              <span>01</span>
              <h2>Vos coordonnées</h2>
            </div>

            <div className="form-grid">
              <label>
                Nom et prénom *
                <input
                  type="text"
                  name="nom"
                  placeholder="Votre nom et prénom"
                  required
                />
              </label>

              <label>
                Société
                <input
                  type="text"
                  name="societe"
                  placeholder="Nom de votre société"
                />
              </label>

              <label>
                Adresse e-mail *
                <input
                  type="email"
                  name="email"
                  placeholder="vous@exemple.com"
                  required
                />
              </label>

              <label>
                Téléphone *
                <input
                  type="tel"
                  name="telephone"
                  placeholder="+33 ..."
                  required
                />
              </label>
            </div>

            <div className="form-section-title">
              <span>02</span>
              <h2>Votre mission</h2>
            </div>

            <div className="form-grid">
              <label>
                Lieu de départ *
                <input
                  type="text"
                  name="depart"
                  placeholder="Ville ou adresse de départ"
                  required
                />
              </label>

              <label>
                Lieu d'arrivée *
                <input
                  type="text"
                  name="arrivee"
                  placeholder="Ville ou adresse d'arrivée"
                  required
                />
              </label>

              <label>
                Type de véhicule
                <input
                  type="text"
                  name="vehicule"
                  placeholder="Exemple : Berline, SUV..."
                />
              </label>

              <label>
                Date souhaitée
                <input type="date" name="date" />
              </label>
            </div>

            <div className="form-section-title">
              <span>03</span>
              <h2>Informations complémentaires</h2>
            </div>

            <label className="full-width">
              Décrivez votre demande
              <textarea
                name="message"
                rows={6}
                placeholder="Informations complémentaires, contraintes particulières, horaires..."
              />
            </label>

            <label className="checkbox-label">
              <input type="checkbox" name="consentement" required />
              <span>
                J'accepte que mes informations soient utilisées uniquement
                pour traiter ma demande de devis.
              </span>
            </label>

            {error && (
              <p role="alert" className="form-error">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="button button-primary"
              disabled={sending}
            >
              {sending
                ? "Envoi en cours..."
                : "Envoyer ma demande de devis"}
            </button>
          </form>
        ) : (
          <div className="quote-success">
            <p className="eyebrow">DEMANDE ENVOYÉE</p>
            <h2>Merci pour votre demande.</h2>
            <p>
              Votre demande de devis a bien été envoyée. Nous vous
              recontacterons prochainement.
            </p>

            <button
              type="button"
              className="button button-secondary"
              onClick={() => {
                setSent(false);
                setError("");
              }}
            >
              Envoyer une autre demande
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
