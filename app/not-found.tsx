import Link from "next/link";

export default function NotFound() {
  return (
    <main className="legal-page">
      <section className="legal-content">
        <p className="eyebrow">EC MOVE AUTO</p>
        <h1>404</h1>
        <p className="legal-intro">
          Cette page n'existe pas ou n'est plus disponible.
        </p>

        <div className="legal-navigation">
          <Link href="/" className="button button-primary">
            Retour à l'accueil
          </Link>

          <Link href="/devis" className="button button-secondary">
            Demander un devis
          </Link>
        </div>
      </section>
    </main>
  );
}
