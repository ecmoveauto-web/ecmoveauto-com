import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FooterPhones from "@/components/FooterPhones";

export const metadata: Metadata = {
  title: "Convoyage automobile au Luxembourg | EC MOVE AUTO",
  description:
    "EC MOVE AUTO prépare un service de convoyage automobile par conducteur au Luxembourg. Particuliers et professionnels : présentez votre trajet et demandez une étude personnalisée.",
  alternates: {
    canonical: "https://www.ecmoveauto.com/prestations/convoyage-automobile-luxembourg"
  },
  openGraph: {
    title: "Convoyage automobile au Luxembourg | EC MOVE AUTO",
    description:
      "Un projet de déplacement de véhicule au Luxembourg ? Découvrez le convoyage par conducteur et transmettez votre demande à EC MOVE AUTO.",
    url: "https://www.ecmoveauto.com/prestations/convoyage-automobile-luxembourg",
    type: "article"
  }
};

const questions = [
  {
    question: "Qu’est-ce que le convoyage automobile par conducteur ?",
    answer:
      "Le convoyage par conducteur consiste à déplacer un véhicule en le conduisant depuis un lieu de prise en charge jusqu’à une destination convenue. Il se distingue du transport sur camion ou sur plateau."
  },
  {
    question: "À qui s’adresse le convoyage automobile ?",
    answer:
      "Cette solution peut répondre aux besoins de particuliers et de professionnels, notamment des garages, concessionnaires et entreprises qui doivent déplacer un véhicule entre deux lieux."
  },
  {
    question: "Quelles informations transmettre pour demander un devis ?",
    answer:
      "Indiquez les lieux de départ et d’arrivée, la marque et le modèle du véhicule, son état de fonctionnement, la date souhaitée ainsi que toute contrainte d’accès ou d’horaire."
  },
  {
    question: "EC MOVE AUTO réalise-t-elle déjà des missions ?",
    answer:
      "L’activité de convoyage est en préparation et le dossier d’assurance professionnelle est en cours de finalisation. Une demande peut être transmise pour étude, mais aucune mission ne sera confirmée ni exécutée avant validation des garanties d’assurance adaptées et des conditions opérationnelles."
  },
  {
    question: "Le transport sur plateau est-il proposé ?",
    answer:
      "Non. Le démarrage est prévu autour du convoyage par conduite. Le transport sur plateau est envisagé dans un second temps et ne fait pas partie des prestations actuellement proposées."
  }
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer }
  }))
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Convoyage automobile par conducteur au Luxembourg",
  serviceType: "Convoyage automobile par conducteur",
  provider: {
    "@type": "Organization",
    name: "EC MOVE AUTO",
    url: "https://www.ecmoveauto.com"
  },
  areaServed: [
    { "@type": "Country", name: "Luxembourg" },
    { "@type": "Country", name: "France" }
  ],
  description:
    "Service de convoyage automobile par conducteur en préparation au Luxembourg. Les demandes sont étudiées individuellement et aucune mission n'est confirmée avant validation de l'assurance et des conditions opérationnelles."
};

export default function ConvoyageAutomobileLuxembourgPage() {
  return (
    <main className="seo-landing-page">
      <header className="header">
        <div className="logo">
          <Link href="/" aria-label="EC MOVE AUTO - Accueil">
            <Image
              src="/images/logo/ecmoveauto-logo-officiel.png"
              alt="EC MOVE AUTO – Convoyage automobile premium"
              width={260}
              height={130}
              priority
            />
          </Link>
        </div>
        <nav aria-label="Navigation principale">
          <Link href="/">Accueil</Link>
          <Link href="/services">Services</Link>
          <Link href="/jobs">Emploi</Link>
          <Link href="/devis">Devis</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="language-selector">
          <span>LU · FR</span>
        </div>
      </header>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="seo-hero">
        <div className="seo-hero-content">
          <p className="eyebrow">EC MOVE AUTO · LUXEMBOURG</p>
          <h1>Convoyage automobile au Luxembourg</h1>
          <p className="seo-lead">
            Vous avez besoin de déplacer une voiture d’un point A à un point B ?
            EC MOVE AUTO prépare un service de convoyage automobile par conducteur,
            pensé pour les particuliers et les professionnels.
          </p>
          <p className="seo-status">
            Activité en préparation · Demandes de devis ouvertes à l’étude
          </p>
          <div className="hero-buttons">
            <Link href="/devis" className="button button-primary">
              Demander une étude de devis
            </Link>
            <Link href="/faq" className="button button-secondary">
              Consulter la FAQ
            </Link>
          </div>
        </div>
        <div className="seo-hero-mark" aria-hidden="true">
          <span>EC</span>
          <strong>MOVE AUTO</strong>
          <small>ON DÉPLACE VOS VÉHICULES, PAS VOS PROBLÈMES.</small>
        </div>
      </section>

      <section className="seo-section seo-intro-section" id="principe">
        <div className="seo-section-heading">
          <p className="eyebrow">LE PRINCIPE</p>
          <h2>Le convoyage automobile, simplement</h2>
        </div>
        <div className="seo-copy">
          <p>
            Le convoyage automobile par conducteur consiste à prendre en charge
            un véhicule à l’adresse convenue, puis à le conduire jusqu’à sa
            destination. Le véhicule effectue donc le trajet sur ses propres
            roues, avec un conducteur chargé de son déplacement.
          </p>
          <p>
            Cette solution est différente du transport sur plateau ou par
            camion porte-voitures. Chez EC MOVE AUTO, le convoyage par conduite
            constitue l’activité envisagée au démarrage. Le transport sur
            plateau pourra être étudié dans un second temps.
          </p>
        </div>
      </section>

      <section className="seo-section seo-audience">
        <div className="seo-section-heading">
          <p className="eyebrow">À QUI S’ADRESSE CE SERVICE ?</p>
          <h2>Pour les particuliers et les professionnels</h2>
          <p>Chaque demande est étudiée selon le véhicule, le trajet et les conditions de prise en charge.</p>
        </div>
        <div className="seo-feature-grid">
          <article className="seo-feature-card">
            <span className="seo-feature-index">01</span>
            <h3>Particuliers</h3>
            <p>Vous souhaitez faire déplacer un véhicule entre deux adresses ou organiser un transfert lié à un achat ou à un changement de lieu.</p>
          </article>
          <article className="seo-feature-card">
            <span className="seo-feature-index">02</span>
            <h3>Garages et concessionnaires</h3>
            <p>Vous avez un besoin ponctuel de déplacement de véhicule entre un établissement, un atelier ou un autre site.</p>
          </article>
          <article className="seo-feature-card">
            <span className="seo-feature-index">03</span>
            <h3>Entreprises et professionnels</h3>
            <p>Vous souhaitez faire étudier un transfert de véhicule ou un besoin de mobilité lié à votre activité.</p>
          </article>
        </div>
      </section>

      <section className="seo-section seo-process">
        <div className="seo-section-heading">
          <p className="eyebrow">VOTRE DEMANDE</p>
          <h2>Comment préparer votre demande de convoyage ?</h2>
        </div>
        <ol className="seo-steps">
          <li><span>01</span><div><h3>Décrivez le trajet</h3><p>Précisez le lieu de départ, la destination et la date souhaitée.</p></div></li>
          <li><span>02</span><div><h3>Présentez le véhicule</h3><p>Indiquez la marque, le modèle, l’état de fonctionnement et les particularités utiles.</p></div></li>
          <li><span>03</span><div><h3>Transmettez votre demande</h3><p>Envoyez les informations via le formulaire de devis pour permettre une première étude.</p></div></li>
          <li><span>04</span><div><h3>Attendez la confirmation</h3><p>Une éventuelle mission ne pourra être confirmée qu’après validation des garanties d’assurance adaptées et des conditions opérationnelles.</p></div></li>
        </ol>
      </section>

      <section className="seo-section seo-area">
        <div>
          <p className="eyebrow">ZONE GÉOGRAPHIQUE</p>
          <h2>Un projet au Luxembourg ou au départ du Luxembourg ?</h2>
        </div>
        <div className="seo-copy">
          <p>
            EC MOVE AUTO est établie au Luxembourg et prépare une activité
            tournée vers le Luxembourg, la France et les déplacements en Europe.
            Chaque itinéraire doit être examiné individuellement : la destination,
            les documents nécessaires, les conditions réglementaires et la
            disponibilité peuvent influencer sa faisabilité.
          </p>
          <p>
            La présence d’une destination dans cette zone géographique ne vaut
            pas confirmation de prise en charge. Seule une réponse explicite
            après étude permettrait de confirmer une mission.
          </p>
        </div>
      </section>

      <section className="seo-section seo-faq">
        <div className="seo-section-heading">
          <p className="eyebrow">QUESTIONS FRÉQUENTES</p>
          <h2>Tout savoir sur le convoyage automobile</h2>
        </div>
        <div className="seo-question-list">
          {questions.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
        <p className="seo-more-faq"><Link href="/faq">Voir toutes les questions fréquentes →</Link></p>
      </section>

      <section className="seo-final-cta">
        <p className="eyebrow">VOTRE PROJET</p>
        <h2>Vous avez un véhicule à déplacer ?</h2>
        <p>Transmettez les informations de votre trajet. EC MOVE AUTO pourra étudier votre demande et vous répondre sur sa faisabilité.</p>
        <Link href="/devis" className="button button-primary">Présenter ma demande</Link>
      </section>

      <footer className="seo-footer" id="contact">
        <div>
          <strong>EC MOVE AUTO</strong>
          <p>On déplace vos véhicules, pas vos problèmes.</p>
          <FooterPhones />
        </div>
        <div className="footer-links">
          <Link href="/services">Services</Link>
          <Link href="/devis">Demander un devis</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/mentions-legales">Mentions légales</Link>
          <Link href="/confidentialite">Confidentialité</Link>
        </div>
        <p className="footer-rights">© {new Date().getFullYear()} EC MOVE AUTO. Tous droits réservés.</p>
      </footer>
    </main>
  );
}
