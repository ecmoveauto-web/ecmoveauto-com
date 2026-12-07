export type ServiceLanding = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: { title: string; body: string }[];
  steps: string[];
  questions: { question: string; answer: string }[];
};

export const serviceLandings: ServiceLanding[] = [
  {
    slug: "convoyage-automobile-luxembourg",
    title: "Convoyage automobile au Luxembourg",
    description: "EC MOVE AUTO prépare un service de convoyage automobile par conducteur professionnel au Luxembourg, pour particuliers et professionnels. Demandez une étude de votre trajet.",
    intro: "EC MOVE AUTO SARL-S, société établie au Luxembourg, prépare un service de convoyage automobile destiné aux particuliers et aux professionnels. Le principe : organiser le déplacement d'un véhicule par la route, avec un conducteur dédié, entre le lieu de prise en charge et la destination convenue.",
    sections: [
      { title: "Un convoyage organisé avec méthode", body: "Chaque demande doit préciser le véhicule, les lieux de départ et d'arrivée, la date souhaitée et les contraintes particulières. Ces éléments permettent d'étudier la faisabilité et de définir les modalités de prise en charge et de restitution." },
      { title: "Pour les particuliers et les professionnels", body: "Le service s'adresse notamment aux particuliers, garages, concessionnaires, marchands automobiles et entreprises ayant besoin de déplacer un véhicule. Les demandes ponctuelles comme les besoins récurrents peuvent être étudiés." },
      { title: "Une demande ne vaut pas confirmation", body: "L'activité est en phase de préparation. Aucune mission ne sera confirmée ni exécutée avant la validation des garanties d'assurance adaptées au convoyage et au véhicule confié, ainsi que des conditions opérationnelles. Le formulaire permet de transmettre un besoin pour étude, sans réserver automatiquement un créneau." }
    ],
    steps: ["Indiquez les lieux précis de prise en charge et de livraison.", "Précisez la marque, le modèle et l'état de fonctionnement du véhicule.", "Ajoutez la date souhaitée et les contraintes d'accès ou d'horaires.", "EC MOVE AUTO pourra examiner la demande et revenir vers vous sur sa faisabilité."],
    questions: [
      { question: "Le véhicule est-il conduit ou transporté sur plateau ?", answer: "Cette page concerne le convoyage par conduite. Le transport sur plateau est envisagé dans un second temps et ne fait pas partie des prestations actuellement proposées." },
      { question: "Puis-je demander un trajet international ?", answer: "Vous pouvez transmettre une demande avec un départ et une arrivée dans des pays différents. Chaque itinéraire doit être étudié selon la destination, les règles applicables, les documents nécessaires et la disponibilité." }
    ]
  },
  {
    slug: "convoyage-vehicules-encheres",
    title: "Convoyage de véhicules achetés aux enchères",
    description: "Vous avez acheté un véhicule aux enchères ? Transmettez à EC MOVE AUTO les informations nécessaires pour étudier une demande de convoyage par conducteur depuis le Luxembourg ou ailleurs.",
    intro: "Vous avez acheté un véhicule lors d'une vente aux enchères et souhaitez organiser son déplacement ? EC MOVE AUTO vous permet de transmettre les informations nécessaires afin d'étudier une demande de convoyage par conducteur.",
    sections: [
      { title: "Les informations utiles", body: "Indiquez la maison de vente ou le lieu de stockage, l'adresse exacte du véhicule, la destination, la marque et le modèle, ainsi que les conditions de retrait communiquées par l'organisateur." },
      { title: "Anticiper le retrait", body: "Précisez les horaires d'ouverture, les délais imposés, les modalités de remise des clés et documents, les éventuels frais ou formalités de sortie et toute restriction d'accès au site." },
      { title: "Étude préalable obligatoire", body: "La faisabilité dépend notamment de l'état roulant du véhicule, de son aptitude à circuler, des documents disponibles, de l'itinéraire et des conditions de la vente. Aucune mission ne sera confirmée avant validation de l'assurance adaptée et des conditions opérationnelles. Le transport sur plateau n'est pas proposé actuellement." }
    ],
    steps: ["Référence de vente et coordonnées du site d'enlèvement.", "Marque, modèle et état de fonctionnement du véhicule.", "Adresse de destination et date limite de retrait.", "Conditions de remise des clés, documents et autorisations de sortie."],
    questions: [
      { question: "Pouvez-vous retirer un véhicule non roulant ?", answer: "La faisabilité d'un véhicule non roulant ne peut pas être présumée. Le service prévu au démarrage concerne le convoyage par conduite ; les demandes nécessitant un plateau ne peuvent pas être acceptées actuellement." },
      { question: "Dois-je fournir les documents de vente ?", answer: "Les documents et autorisations nécessaires à la remise du véhicule doivent être disponibles. Leur liste exacte doit être confirmée avec le vendeur et lors de l'étude de la demande." }
    ]
  },
  {
    slug: "livraison-voiture-domicile",
    title: "Livraison de véhicule à domicile",
    description: "Étudiez une demande de livraison de véhicule à domicile avec EC MOVE AUTO : prise en charge, trajet et remise du véhicule selon les conditions convenues.",
    intro: "Vous souhaitez faire déplacer un véhicule vers votre domicile ou vers une autre adresse ? EC MOVE AUTO vous permet de décrire votre besoin afin d'étudier les modalités d'un convoyage par conducteur et d'une remise à destination.",
    sections: [
      { title: "Une livraison préparée à l'avance", body: "La demande doit préciser l'adresse de prise en charge, l'adresse de livraison, le véhicule concerné, la date souhaitée et les contraintes éventuelles d'accès. Les modalités de remise des clés et du véhicule sont définies avant toute mission." },
      { title: "Particuliers et professionnels", body: "Ce besoin peut concerner un particulier qui souhaite faire déplacer son véhicule, mais aussi un garage, un concessionnaire ou une entreprise organisant la remise d'un véhicule à un client ou à un collaborateur." },
      { title: "Conditions de réalisation", body: "Chaque trajet est étudié individuellement. Aucune prestation ne sera confirmée ni exécutée avant validation des garanties d'assurance adaptées au véhicule confié et des conditions opérationnelles. Une demande de devis ne constitue pas une réservation." }
    ],
    steps: ["Indiquez le lieu où le véhicule doit être récupéré.", "Précisez l'adresse de livraison et les possibilités de stationnement.", "Décrivez le véhicule et son état de fonctionnement.", "Proposez une date ; elle devra être confirmée après étude de la demande."],
    questions: [
      { question: "Puis-je faire livrer un véhicule acheté auprès d'un professionnel ?", answer: "Vous pouvez transmettre une demande en indiquant le vendeur, le lieu où le véhicule est disponible et l'adresse de livraison. La faisabilité sera étudiée avec les conditions de remise." },
      { question: "La date proposée est-elle automatiquement réservée ?", answer: "Non. Le formulaire recueille une date souhaitée mais ne réserve pas de créneau. Toute mission doit faire l'objet d'une confirmation expresse." }
    ]
  },
  {
    slug: "convoyage-automobile-europe",
    title: "Convoyage automobile au Luxembourg, en France et en Europe",
    description: "EC MOVE AUTO étudie les demandes de convoyage automobile entre le Luxembourg, la France et d'autres destinations européennes, selon l'itinéraire et les conditions applicables.",
    intro: "Pour un déplacement de véhicule entre deux villes ou deux pays, EC MOVE AUTO vous invite à transmettre les détails du trajet. Les demandes au départ ou à destination du Luxembourg, de la France et d'autres pays européens sont examinées au cas par cas.",
    sections: [
      { title: "Des trajets étudiés individuellement", body: "La distance, les pays traversés, les règles applicables, les documents du véhicule, les conditions d'accès et les délais souhaités influencent la faisabilité. Aucun itinéraire n'est considéré comme accepté avant confirmation." },
      { title: "Un interlocuteur pour votre demande", body: "Particuliers et professionnels peuvent présenter un besoin ponctuel ou récurrent. Pour les entreprises disposant de plusieurs sites, indiquez les volumes, les destinations et la fréquence envisagée." },
      { title: "Une activité encadrée", body: "L'activité de convoyage par conduite est celle prévue au démarrage. La mission ne pourra être confirmée qu'après validation des garanties d'assurance nécessaires et des conditions opérationnelles et réglementaires du trajet. Le transport sur plateau est envisagé ultérieurement et n'est pas proposé actuellement." }
    ],
    steps: ["Précisez le pays et l'adresse de départ.", "Indiquez le pays et l'adresse de destination.", "Décrivez le véhicule, ses documents et son état de fonctionnement.", "Ajoutez la date souhaitée et toute contrainte liée au trajet."],
    questions: [
      { question: "Intervenez-vous automatiquement dans tous les pays européens ?", answer: "Non. Vous pouvez soumettre une demande, mais chaque pays et chaque itinéraire doivent être étudiés au regard des règles applicables, des documents requis, de l'assurance et de la disponibilité." },
      { question: "Le transport sur plateau est-il disponible ?", answer: "Non, pas actuellement. Le transport sur plateau est envisagé dans un second temps. Les pages et demandes actuelles concernent le convoyage par conduite, sous réserve de validation des garanties et conditions nécessaires." }
    ]
  }
];

export function getServiceLanding(slug: string) {
  return serviceLandings.find((service) => service.slug === slug);
}
