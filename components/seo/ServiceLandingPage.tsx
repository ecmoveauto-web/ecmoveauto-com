import Image from "next/image";
import Link from "next/link";
import FooterPhones from "@/components/FooterPhones";

type LandingProps = {
  eyebrow: string;
  title: string;
  lead: string;
  principleTitle: string;
  principle: string[];
  audiences: { title: string; text: string }[];
  process: { title: string; text: string }[];
  areaTitle: string;
  areaText: string;
  questions: { question: string; answer: string }[];
};

const buildFaqSchema = (questions: LandingProps["questions"]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer }
  }))
});

export default function ServiceLandingPage(props: LandingProps) {
  return (
    <main className="seo-landing-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(props.questions)) }} />
      <header className="header">
        <div className="logo"><Link href="/" aria-label="EC MOVE AUTO - Accueil"><Image src="/images/logo/ecmoveauto-logo-officiel.png" alt="EC MOVE AUTO" width={260} height={130} priority /></Link></div>
        <nav aria-label="Navigation principale">
          <Link href="/">Accueil</Link><Link href="/services">Services</Link>
          <Link href="/jobs">Emploi</Link><Link href="/devis">Devis</Link><Link href="/contact">Contact</Link>
        </nav>
        <div className="language-selector"><span>LU · FR</span></div>
      </header>

      <section className="seo-hero">
        <div className="seo-hero-content">
          <p className="eyebrow">EC MOVE AUTO · {props.eyebrow}</p>
          <h1>{props.title}</h1>
          <p className="seo-lead">{props.lead}</p>
          <p className="seo-status">Activité en préparation · Demandes ouvertes à l’étude</p>
          <div className="hero-buttons">
            <Link href="/devis" className="button button-primary">Demander une étude de devis</Link>
            <Link href="/faq" className="button button-secondary">Consulter la FAQ</Link>
          </div>
        </div>
        <div className="seo-hero-mark" aria-hidden="true">
          <span>EC</span><strong>MOVE AUTO</strong>
          <small>ON DÉPLACE VOS VÉHICULES, PAS VOS PROBLÈMES.</small>
        </div>
      </section>

      <section className="seo-section seo-intro-section">
        <div className="seo-section-heading"><p className="eyebrow">LE PRINCIPE</p><h2>{props.principleTitle}</h2></div>
        <div className="seo-copy">{props.principle.map((p) => <p key={p}>{p}</p>)}</div>
      </section>

      <section className="seo-section seo-audience">
        <div className="seo-section-heading"><p className="eyebrow">À QUI S’ADRESSE CE BESOIN ?</p><h2>Pour les particuliers et les professionnels</h2><p>Chaque demande est étudiée individuellement. Aucune mission n’est confirmée avant validation de l’assurance et des conditions opérationnelles.</p></div>
        <div className="seo-feature-grid">{props.audiences.map((a, i) => <article className="seo-feature-card" key={a.title}><span className="seo-feature-index">{String(i+1).padStart(2,"0")}</span><h3>{a.title}</h3><p>{a.text}</p></article>)}</div>
      </section>

      <section className="seo-section seo-process">
        <div className="seo-section-heading"><p className="eyebrow">VOTRE DEMANDE</p><h2>Comment présenter votre projet ?</h2></div>
        <ol className="seo-steps">{props.process.map((s,i)=><li key={s.title}><span>{String(i+1).padStart(2,"0")}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}</ol>
      </section>

      <section className="seo-section seo-area"><div><p className="eyebrow">ZONE GÉOGRAPHIQUE</p><h2>{props.areaTitle}</h2></div><div className="seo-copy"><p>{props.areaText}</p><p>Une destination mentionnée ne vaut pas confirmation de prise en charge. La faisabilité dépend notamment de l’itinéraire, des documents requis, des règles applicables, de l’assurance et de la disponibilité.</p></div></section>

      <section className="seo-section seo-faq"><div className="seo-section-heading"><p className="eyebrow">QUESTIONS FRÉQUENTES</p><h2>Les réponses à vos questions</h2></div><div className="seo-question-list">{props.questions.map(q=><details key={q.question}><summary>{q.question}</summary><p>{q.answer}</p></details>)}</div><p className="seo-more-faq"><Link href="/faq">Voir toutes les questions fréquentes →</Link></p></section>

      <section className="seo-final-cta"><p className="eyebrow">VOTRE PROJET</p><h2>Vous avez un véhicule à déplacer ?</h2><p>Présentez-nous votre besoin. EC MOVE AUTO pourra étudier votre demande et vous répondre sur sa faisabilité, sans engagement de prise en charge.</p><Link href="/devis" className="button button-primary">Présenter ma demande</Link></section>
      <footer className="seo-footer"><div><strong>EC MOVE AUTO</strong><p>On déplace vos véhicules, pas vos problèmes.</p><FooterPhones /></div><div className="footer-links"><Link href="/services">Services</Link><Link href="/devis">Demander un devis</Link><Link href="/jobs">Emploi</Link><Link href="/faq">FAQ</Link><Link href="/mentions-legales">Mentions légales</Link><Link href="/confidentialite">Confidentialité</Link></div><p className="footer-rights">© {new Date().getFullYear()} EC MOVE AUTO. Tous droits réservés.</p></footer>
    </main>
  );
}
