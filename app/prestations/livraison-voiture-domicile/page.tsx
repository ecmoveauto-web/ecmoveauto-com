import type { Metadata } from "next";
import ServiceLandingPage from "@/components/seo/ServiceLandingPage";

export const metadata: Metadata = {
  title: "Livraison de voiture à domicile | EC MOVE AUTO Luxembourg",
  description: "Projet de livraison de véhicule à domicile au Luxembourg ou en France ? Présentez votre besoin à EC MOVE AUTO pour une étude personnalisée.",
  alternates: { canonical: "https://www.ecmoveauto.com/prestations/livraison-voiture-domicile" },
  openGraph: { title: "Livraison de voiture à domicile | EC MOVE AUTO", description: "Présentez votre projet de livraison de véhicule à domicile pour une étude personnalisée.", url: "https://www.ecmoveauto.com/prestations/livraison-voiture-domicile", type: "article" }
};

export default function LivraisonVoitureDomicilePage() {
  return <ServiceLandingPage
    eyebrow="LIVRAISON DE VÉHICULE"
    title="Projet de livraison de voiture à domicile"
    lead="Vous souhaitez organiser la remise ou le déplacement d’un véhicule jusqu’à une adresse précise ? EC MOVE AUTO prépare une offre de convoyage par conducteur et peut étudier votre besoin."
    principleTitle="Une livraison organisée autour de votre besoin"
    principle={["Une livraison par convoyage consiste à conduire le véhicule depuis un lieu de prise en charge jusqu’à l’adresse convenue, sous réserve que le véhicule soit adapté à la circulation et que les conditions de la mission soient réunies.", "La livraison à domicile est une demande qui peut être présentée pour étude. Elle ne constitue pas une prestation confirmée tant que l’activité, l’assurance et les conditions opérationnelles ne sont pas validées."]}
    audiences={[
      { title: "Particuliers", text: "Vous envisagez de faire acheminer un véhicule vers votre domicile après un achat, un changement d’adresse ou une autre opération." },
      { title: "Vendeurs et distributeurs", text: "Vous souhaitez étudier une remise de véhicule à une adresse convenue avec votre client." },
      { title: "Professionnels de l’automobile", text: "Vous avez un besoin de transfert entre un parc, un garage, une concession ou le domicile d’un client." }
    ]}
    process={[
      { title: "Indiquez les adresses", text: "Précisez le lieu de départ et l’adresse de livraison souhaitée." },
      { title: "Décrivez le véhicule", text: "Ajoutez la marque, le modèle, l’état de fonctionnement et les particularités utiles." },
      { title: "Précisez les modalités", text: "Indiquez la date souhaitée, les disponibilités et les contraintes de remise des clés." },
      { title: "Attendez l’étude", text: "La faisabilité et toute éventuelle confirmation restent soumises aux garanties d’assurance et aux conditions opérationnelles." }
    ]}
    areaTitle="Une demande au Luxembourg, en France ou en Europe"
    areaText="EC MOVE AUTO est établie au Luxembourg et prépare une activité tournée vers le Luxembourg, la France et les déplacements en Europe. Le lieu de livraison doit être étudié selon le trajet et les conditions applicables."
    questions={[
      { question: "La livraison à domicile est-elle déjà disponible ?", answer: "L’activité est en préparation. Vous pouvez transmettre une demande pour étude, mais aucune livraison ne sera confirmée avant validation des garanties d’assurance adaptées et des conditions opérationnelles." },
      { question: "Le véhicule doit-il pouvoir rouler ?", answer: "Le convoyage par conducteur suppose notamment que le véhicule puisse circuler dans des conditions compatibles avec la mission. Décrivez précisément son état dans votre demande." },
      { question: "Puis-je demander une livraison depuis un autre pays ?", answer: "Vous pouvez soumettre un trajet transfrontalier pour étude. Sa faisabilité dépend de la destination, des documents requis, des règles applicables et de la disponibilité." }
    ]}
  />;
}
