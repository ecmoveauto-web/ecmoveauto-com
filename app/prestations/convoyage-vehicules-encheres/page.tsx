import type { Metadata } from "next";
import ServiceLandingPage from "@/components/seo/ServiceLandingPage";

export const metadata: Metadata = {
  title: "Convoyage de véhicules achetés aux enchères | EC MOVE AUTO",
  description: "Vous avez acheté un véhicule aux enchères ? EC MOVE AUTO peut étudier votre projet de convoyage par conducteur au Luxembourg, en France ou en Europe.",
  alternates: { canonical: "https://www.ecmoveauto.com/prestations/convoyage-vehicules-encheres" },
  openGraph: { title: "Convoyage de véhicules achetés aux enchères | EC MOVE AUTO", description: "Présentez votre besoin de déplacement d’un véhicule acheté aux enchères pour une étude personnalisée.", url: "https://www.ecmoveauto.com/prestations/convoyage-vehicules-encheres", type: "article" }
};

export default function ConvoyageVehiculesEncheresPage() {
  return <ServiceLandingPage
    eyebrow="ACHATS AUX ENCHÈRES"
    title="Convoyage de véhicules achetés aux enchères"
    lead="Vous avez remporté un véhicule lors d’une vente aux enchères et devez organiser son déplacement ? EC MOVE AUTO prépare un service de convoyage par conducteur et peut étudier les informations de votre dossier."
    principleTitle="Anticiper le retrait et le déplacement du véhicule"
    principle={["Après un achat aux enchères, le déplacement du véhicule peut nécessiter une coordination avec le site de vente, le calendrier de retrait et les documents remis à l’acheteur.", "Chaque demande doit être examinée avant toute acceptation. Le convoyage par conduite ne convient pas nécessairement à tous les véhicules, notamment selon leur état, leur conformité, leur assurance et les conditions d’accès au lieu de retrait."]}
    audiences={[
      { title: "Acheteurs particuliers", text: "Vous avez acquis un véhicule et souhaitez étudier son acheminement vers votre domicile ou un autre lieu." },
      { title: "Marchands automobiles", text: "Vous recherchez une solution à étudier pour déplacer des véhicules achetés lors de ventes professionnelles." },
      { title: "Professionnels", text: "Vous devez organiser un transfert depuis un parc de vente, un dépôt ou un site de stockage." }
    ]}
    process={[
      { title: "Transmettez les informations de vente", text: "Indiquez la maison de vente, le lieu de retrait et les références utiles de votre dossier." },
      { title: "Précisez le véhicule", text: "Communiquez la marque, le modèle, l’état déclaré, le caractère roulant et les éventuelles réserves." },
      { title: "Vérifiez les conditions de retrait", text: "Indiquez les horaires, délais, autorisations d’accès et documents exigés par le vendeur." },
      { title: "Demandez une étude", text: "La mission ne pourra être confirmée qu’après vérification de la faisabilité, de l’assurance et des conditions de retrait." }
    ]}
    areaTitle="Retrait au Luxembourg, en France ou à l’étranger"
    areaText="Les ventes aux enchères peuvent se tenir dans différents pays. EC MOVE AUTO étudie les projets au départ ou à destination du Luxembourg, de la France et d’autres pays européens, sans garantir à l’avance la faisabilité d’un itinéraire."
    questions={[
      { question: "Pouvez-vous retirer un véhicule dès la fin de la vente ?", answer: "Le retrait dépend du calendrier et des règles du site de vente. L’activité étant en préparation, transmettez les informations pour étude ; aucune date de retrait ne doit être considérée comme confirmée." },
      { question: "Un véhicule non roulant peut-il être convoyé par conducteur ?", answer: "Non, le convoyage par conduite suppose un véhicule pouvant circuler en sécurité et dans le respect des règles applicables. Une solution différente pourrait être nécessaire, mais le transport sur plateau n’est pas actuellement proposé." },
      { question: "Quels documents faut-il prévoir ?", answer: "Les documents varient selon le vendeur, le pays et la situation du véhicule. Vérifiez les exigences de la maison de vente et joignez les informations utiles à votre demande." }
    ]}
  />;
}
