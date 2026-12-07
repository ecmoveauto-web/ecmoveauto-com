import type { Metadata } from "next";
import Link from "next/link";
import FooterPhones from "@/components/FooterPhones";
import { getServiceLanding, serviceLandings } from "@/lib/service-landings";

const siteUrl = "https://www.ecmoveauto.com";

export function generateStaticParams() {
  return serviceLandings.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceLanding(slug);
  if (!service) return { title: "Service introuvable | EC MOVE AUTO" };
  return {
    title: `${service.title} | EC MOVE AUTO`,
    description: service.description,
    alternates: { canonical: `${siteUrl}/prestations/${service.slug}` },
    openGraph: { title: service.title, description: service.description, url: `${siteUrl}/prestations/${service.slug}`, siteName: "EC MOVE AUTO", locale: "fr_LU", type: "website" }
  };
}

export default async function ServiceLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceLanding(slug);
  if (!service) {
    return <main className="service-landing"><div className="service-landing-wrap"><h1>Page introuvable</h1><Link className="button button-primary" href="/services">Voir les services</Link></div></main>;
  }
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: "EC MOVE AUTO SARL-S",
      url: siteUrl,
      address: {
        "@type": "PostalAddress",
        streetAddress: "10A, rue du Puits",
        postalCode: "L-2355",
        addressLocality: "Luxembourg",
        addressCountry: "LU"
      }
    },
    areaServed: ["Luxembourg", "France", "Europe"],
    url: `${siteUrl}/prestations/${service.slug}`
  };
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.questions.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer }
    }))
  };

  return (
    <main className="service-landing">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <header className="header">
        <Link href="/" className="logo"><span className="service-brand-mark">EC</span></Link>
        <nav>
          <Link href="/">Accueil</Link>
          <Link href="/services">Services</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link href="/devis" className="button button-primary">Demander un devis</Link>
      </header>

      <section className="service-landing-hero">
        <p className="eyebrow">EC MOVE AUTO · CONVOYAGE AUTOMOBILE PREMIUM</p>
        <h1>{service.title}</h1>
        <p className="service-landing-intro">{service.intro}</p>
        <div className="service-landing-actions">
          <Link href="/devis" className="button button-primary">Demander une étude / un devis</Link>
          <Link href="/contact" className="button button-secondary">Nous contacter</Link>
        </div>
        <p className="service-landing-tagline">On déplace vos véhicules, pas vos problèmes.</p>
      </section>

      <section className="service-landing-content">
        {service.sections.map((section, index) => (
          <article className="service-landing-section" key={section.title}>
            <span className="service-landing-number">0{index + 1}</span>
            <div><h2>{section.title}</h2><p>{section.body}</p></div>
          </article>
        ))}
      </section>

      <section className="service-landing-steps">
        <p className="eyebrow">PRÉPARER VOTRE DEMANDE</p>
        <h2>Les informations à nous transmettre</h2>
        <ol>{service.steps.map((step) => <li key={step}>{step}</li>)}</ol>
      </section>

      <section className="service-landing-faq">
        <p className="eyebrow">QUESTIONS FRÉQUENTES</p>
        <h2>À savoir avant votre demande</h2>
        {service.questions.map((item) => (
          <article key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></article>
        ))}
      </section>

      <section className="service-landing-cta">
        <div><p className="eyebrow">EC MOVE AUTO SARL-S · LUXEMBOURG</p><h2>Parlons de votre besoin de convoyage.</h2><p>Transmettez votre trajet et les informations du véhicule. Votre demande sera étudiée avant toute confirmation.</p></div>
        <Link href="/devis" className="button button-primary">Décrire mon trajet</Link>
      </section>

      <footer>
        <div><strong>EC MOVE AUTO SARL-S</strong><p>10A, rue du Puits, L-2355 Luxembourg</p><p>On déplace vos véhicules, pas vos problèmes.</p><FooterPhones /></div>
        <div className="footer-links"><Link href="/services">Services</Link><Link href="/faq">FAQ</Link><Link href="/mentions-legales">Mentions légales</Link><Link href="/confidentialite">Confidentialité</Link><Link href="/cgv">CGV</Link></div>
        <p className="footer-rights">© {new Date().getFullYear()} EC MOVE AUTO. Tous droits réservés.</p>
      </footer>
    </main>
  );
}
