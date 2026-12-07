import type { Metadata } from "next";
import ServiceLandingPage from "@/components/seo/ServiceLandingPage";

export const metadata: Metadata = {
  title: "Convoyage automobile Luxembourg, France et Europe | EC MOVE AUTO",
  description: "Projet de convoyage automobile entre le Luxembourg, la France et l’Europe ? EC MOVE AUTO étudie les demandes de transfert par conducteur.",
  alternates: { canonical: "https://www.ecmoveauto.com/prestations/convoyage-automobile-europe" },
  openGraph: { title: "Convoyage automobile en Europe | EC MOVE AUTO", description: "Présentez votre projet de convoyage transfrontalier pour une étude personnalisée.", url: "https://www.ecmoveauto.com/prestations/convoyage-automobile-europe", type: "article" }
};

export default function ConvoyageAutomobileEuropePage() {
  return <ServiceLandingPage
    eyebrow="LUXEMBOURG · FRANCE · EUROPE"
    title="Projet de convoyage automobile en Europe"
    lead="Vous envisagez de déplacer un véhicule entre le Luxembourg, la France ou un autre pays européen ? EC MOVE AUTO prépare son activité de convoyage par conducteur et peut étudier votre itinéraire."
    principleTitle="Un trajet transfrontalier à étudier au cas par cas"
    principle={["Un convoyage international consiste à prendre en charge un véhicule dans un pays et à le conduire vers une destination située dans un autre pays. L’itinéraire, les conditions d’accès, les documents et les règles applicables doivent être examinés avant toute mission.", "La présence de plusieurs pays dans la zone envisagée ne signifie pas que chaque trajet est disponible. L’acceptation dépendra notamment des garanties d’assurance, de la situation administrative du véhicule, de la disponibilité et des conditions opérationnelles."]}
    audiences={[
      { title: "Particuliers", text: "Vous souhaitez étudier le déplacement d’un véhicule lors d’un achat, d’un déménagement ou d’un changement de lieu." },
      { title: "Garages et concessionnaires", text: "Vous avez besoin d’examiner un transfert entre établissements situés dans différents pays." },
      { title: "Entreprises et marchands", text: "Vous recherchez une solution à étudier pour la mobilité de véhicules dans le cadre de votre activité." }
    ]}
    process={[
      { title: "Définissez les pays et les adresses", text: "Précisez le point de départ, la destination et les éventuelles étapes." },
      { title: "Identifiez le véhicule", text: "Indiquez sa marque, son modèle, son état, son immatriculation et sa situation administrative." },
      { title: "Signalez les contraintes", text: "Précisez les délais, les documents disponibles et les conditions de remise du véhicule." },
      { title: "Soumettez l’itinéraire", text: "Chaque demande est étudiée avant toute confirmation, sous réserve de l’assurance et des conditions applicables." }
    ]}
    areaTitle="Une activité envisagée depuis le Luxembourg"
    areaText="EC MOVE AUTO est établie au Luxembourg et prépare une activité tournée vers le Luxembourg, la France et certains déplacements en Europe. Les pays, les trajets et les conditions de prise en charge devront être validés individuellement."
    questions={[
      { question: "Quels pays européens sont couverts ?", answer: "Aucune liste exhaustive de pays desservis n’est confirmée à ce stade. Vous pouvez indiquer votre itinéraire pour une étude de faisabilité." },
      { question: "Les formalités sont-elles identiques dans tous les pays ?", answer: "Non, les exigences peuvent varier selon les pays et la situation du véhicule. Les documents et règles applicables doivent être vérifiés avant toute mission." },
      { question: "Puis-je réserver immédiatement une date ?", answer: "Le formulaire permet de proposer une date, mais ne réserve pas automatiquement un créneau. Toute mission nécessitera une confirmation explicite après étude." }
    ]}
  />;
}
