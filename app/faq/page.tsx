"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import FooterPhones from "@/components/FooterPhones";
import FaqList, { type FaqGroup } from "@/components/faq/faq-list";

const languages = [
  { code: "FR", name: "Français", flag: "🇫🇷" },
  { code: "EN", name: "English", flag: "🇬🇧" },
  { code: "DE", name: "Deutsch", flag: "🇩🇪" },
  { code: "LB", name: "Lëtzebuergesch", flag: "🇱🇺" },
] as const;

type Language = (typeof languages)[number]["code"];

const content: Record<Language, {
  home: string; services: string; quote: string; contact: string;
  eyebrow: string; title: string; intro: string; groups: FaqGroup[];
  back: string; quoteButton: string; footer: string; rights: string;
}> = {
  FR: {
    home: "Accueil", services: "Services", quote: "Devis", contact: "Contact",
    eyebrow: "AIDE", title: "Foire aux questions",
    intro: "EC MOVE AUTO prépare son activité de convoyage automobile. Vous pouvez dès à présent nous transmettre une demande de devis ou proposer une date ; toute mission ne pourra être confirmée qu'après validation des garanties d'assurance et des conditions opérationnelles.",
    groups: [
      { title: "Comprendre le convoyage automobile", items: [
        { question: "Qu'est-ce que le convoyage automobile ?", answer: "Le convoyage consiste à déplacer un véhicule d'un lieu de départ vers une destination convenue en le conduisant. Un convoyeur prend en charge le véhicule et effectue le trajet par la route." },
        { question: "Quelle différence entre convoyage et transport sur plateau ?", answer: "Dans le cadre du convoyage par conduite, le véhicule est conduit directement. Le transport sur plateau est une prestation différente : il nécessite un véhicule porte-voitures ou un ensemble adapté. Le convoyage par conduite constitue l'activité prévue au démarrage. Le transport sur plateau est envisagé dans un second temps et ne fait pas partie des prestations actuellement proposées." },
        { question: "À qui s'adressent les services d'EC MOVE AUTO ?", answer: "Les demandes peuvent émaner de particuliers comme de professionnels : garages, concessionnaires, entreprises ou autres acteurs ayant besoin de déplacer un véhicule." },
        { question: "Quels types de véhicules peuvent être convoyés ?", answer: "Indiquez la marque, le modèle, le type de motorisation et toute particularité du véhicule dans votre demande. La faisabilité est étudiée au cas par cas, notamment selon son état, son fonctionnement, ses dimensions et les conditions de la mission." },
      ]},
      { title: "Zones d'intervention et destinations", items: [
        { question: "Dans quelles régions EC MOVE AUTO intervient-elle ?", answer: "Le site présente une activité tournée vers le Luxembourg, la France et les déplacements en Europe. Chaque itinéraire doit toutefois être étudié et confirmé avant acceptation de la mission." },
        { question: "Puis-je demander un convoyage entre deux pays ?", answer: "Oui, vous pouvez transmettre une demande avec un départ et une arrivée situés dans deux pays différents. La possibilité d'effectuer le trajet dépend de la destination, des conditions réglementaires, des documents nécessaires et de la disponibilité." },
        { question: "Proposez-vous des transferts entre plusieurs sites d'une même entreprise ?", answer: "Les transferts inter-sites figurent parmi les besoins auxquels EC MOVE AUTO souhaite répondre, par exemple entre concessions, garages ou sites d'entreprise. Décrivez les lieux, le volume et la fréquence souhaitée afin que la demande puisse être étudiée." },
      ]},
      { title: "Préparer et organiser une mission", items: [
        { question: "Comment demander un devis ?", answer: "Utilisez le formulaire de demande de devis du site. Renseignez vos coordonnées, le lieu de départ, le lieu d'arrivée, le type de véhicule, la date souhaitée et toute information utile. Vous pouvez également contacter EC MOVE AUTO par téléphone ou par e-mail." },
        { question: "Quelles informations dois-je fournir ?", answer: "Pour étudier correctement la mission, indiquez au minimum les adresses ou villes de départ et d'arrivée, la marque et le modèle du véhicule, son état de fonctionnement, la date souhaitée ainsi que les contraintes d'accès ou d'horaires." },
        { question: "Quels documents et éléments doivent être remis ?", answer: "Les documents du véhicule, les clés et les informations nécessaires à sa prise en charge doivent être disponibles au moment convenu. Les éléments exacts à fournir sont confirmés lors de la préparation de la mission." },
        { question: "Comment se déroule la prise en charge et la restitution ?", answer: "Les modalités sont convenues avant le départ. Selon la mission, la prise en charge et la restitution peuvent être documentées par des photographies, un état des lieux et un relevé kilométrique, conformément aux conditions convenues." },
        { question: "Puis-je demander une date ou un horaire précis ?", answer: "Vous pouvez soit demander un devis, soit proposer une date et un horaire dans votre demande. Le formulaire actuel permet de transmettre une date souhaitée, mais ne réserve pas automatiquement un créneau : celui-ci doit être confirmé par EC MOVE AUTO. Aucune mission ne sera acceptée avant la validation des garanties d'assurance nécessaires." },
        { question: "Que se passe-t-il si un imprévu retarde la mission ?", answer: "Les délais dépendent de l'itinéraire, des conditions de circulation et des informations disponibles au moment de la commande. En cas d'événement susceptible d'affecter la mission, EC MOVE AUTO informe le client dans la mesure du possible." },
      ]},
      { title: "Tarifs, devis et paiement", items: [
        { question: "Comment le prix d'un convoyage est-il calculé ?", answer: "Le tarif peut notamment dépendre de la distance, du véhicule, de l'itinéraire, des délais, des contraintes de prise en charge et des éventuelles prestations complémentaires. Le prix applicable est celui indiqué dans le devis accepté." },
        { question: "Le devis est-il sans engagement ?", answer: "La demande de devis permet d'étudier votre besoin. La mission est engagée lorsque les conditions du devis ou de l'ordre de mission sont acceptées par les parties." },
        { question: "Comment le règlement s'effectue-t-il ?", answer: "Les moyens et échéances de paiement applicables sont indiqués sur le devis ou la facture, ou dans les conditions particulières de la mission." },
        { question: "Puis-je modifier ou annuler une mission ?", answer: "Contactez EC MOVE AUTO dès que possible. Les conditions de modification ou d'annulation, lorsqu'elles s'appliquent, sont celles précisées dans le devis ou l'ordre de mission." },
      ]},
      { title: "Sécurité, responsabilité et garanties", items: [
        { question: "Un état du véhicule est-il réalisé avant et après le convoyage ?", answer: "La prise en charge et la restitution peuvent être documentées par des photographies, des observations sur l'état du véhicule et un relevé kilométrique. Les modalités sont définies pour chaque mission." },
        { question: "Mon véhicule est-il assuré pendant le convoyage ?", answer: "Le dossier d'assurance professionnelle est actuellement en cours de finalisation. En conséquence, aucune mission ne sera confirmée ni exécutée avant que les garanties adaptées à l'activité et au véhicule confié aient été validées. Une simple responsabilité civile professionnelle ne signifie pas automatiquement que les dommages au véhicule confié sont couverts. Les conditions de couverture seront précisées avant toute prise en charge." },
        { question: "Que dois-je faire si je constate un dommage à la restitution ?", answer: "Signalez immédiatement toute réserve au moment de la restitution et demandez qu'elle soit consignée avec les éléments utiles, notamment des photographies et les observations contradictoires. Les démarches ultérieures dépendront des conditions de la mission et des garanties applicables." },
        { question: "Les effets personnels peuvent-ils rester dans le véhicule ?", answer: "Il est préférable de retirer les effets personnels et objets de valeur avant la prise en charge. Signalez au préalable tout élément qui devrait exceptionnellement rester dans le véhicule ; son acceptation doit être confirmée." },
      ]},
      { title: "Professionnels et demandes régulières", items: [
        { question: "EC MOVE AUTO travaille-t-elle avec les garages et concessionnaires ?", answer: "Les services sont également destinés aux professionnels, notamment pour des transferts entre sites, des livraisons ou des besoins ponctuels de convoyage. Les demandes récurrentes peuvent être étudiées selon les volumes et l'organisation souhaitée." },
        { question: "Est-il possible d'organiser plusieurs convoyages ?", answer: "Oui, vous pouvez décrire un besoin ponctuel ou récurrent dans votre demande. Précisez le nombre de véhicules, les trajets, la fréquence et les contraintes de planning afin d'étudier une organisation adaptée." },
      ]},
      { title: "Contact", items: [
        { question: "Comment contacter EC MOVE AUTO ?", answer: "Vous pouvez utiliser le formulaire de contact ou de devis du site, écrire à contact@ecmoveauto.com ou appeler le numéro correspondant à votre pays depuis les coordonnées affichées sur le site." },
        { question: "Comment obtenir une réponse à une demande spécifique ?", answer: "Transmettez les détails de votre besoin via le formulaire ou par téléphone. Une réponse personnalisée pourra être apportée après examen de l'itinéraire, du véhicule, de la date et des conditions de réalisation." },
      ]},
    ],
    back: "Retour à l'accueil", quoteButton: "Demander un devis",
    footer: "Convoyage automobile professionnel", rights: "Tous droits réservés."
  },
  EN: {
    home: "Home", services: "Services", quote: "Quote", contact: "Contact",
    eyebrow: "HELP", title: "Frequently asked questions",
    intro: "EC MOVE AUTO is preparing its vehicle convoying service. You may submit a quote request or suggest a date; no mission can be confirmed until the required insurance cover and operating conditions have been validated.",
    groups: [
      { title: "Understanding vehicle convoying", items: [
        { question: "What is vehicle convoying?", answer: "Vehicle convoying means moving a vehicle from an agreed collection point to a destination by driving it on the road." },
        { question: "What is the difference between convoying and transport on a trailer?", answer: "Driving convoying is the service planned for the initial launch. Transport on a car carrier or trailer is being considered for a later stage and is not currently offered." },
        { question: "Who can use EC MOVE AUTO services?", answer: "Requests may come from private customers and professionals, including garages, dealerships and businesses." },
        { question: "Which vehicles can be driven?", answer: "Please provide the make, model, engine type and any relevant details. Feasibility is assessed individually based on the vehicle's condition, operability and mission requirements." },
      ]},
      { title: "Service areas and destinations", items: [
        { question: "Where does EC MOVE AUTO operate?", answer: "EC MOVE AUTO is preparing its vehicle convoying activity, with a focus on Luxembourg, France and European routes. Each route will need to be reviewed before a mission can be accepted." },
        { question: "Can I request a cross-border journey?", answer: "You may submit a request with collection and delivery points in different countries. Feasibility depends on the destination, applicable rules, required documents and availability." },
        { question: "Do you provide transfers between company sites?", answer: "Inter-site transfers are among the needs EC MOVE AUTO aims to support, such as movements between dealerships, garages or company locations. Please describe locations, volume and frequency." },
      ]},
      { title: "Planning a mission", items: [
        { question: "How do I request a quote?", answer: "Use the quote form and provide your contact details, collection and delivery locations, vehicle type, preferred date and any useful information. You may also contact EC MOVE AUTO by phone or email." },
        { question: "What information should I provide?", answer: "Please provide the collection and delivery towns or addresses, vehicle make and model, operating condition, preferred date, and any access or timing constraints." },
        { question: "Which documents and items are required?", answer: "Vehicle documents, keys and information needed for handover should be available at the agreed time. The exact requirements will be confirmed when the mission is prepared." },
        { question: "How do collection and handover work?", answer: "The arrangements are agreed before departure. Depending on the mission, handover may be documented with photographs, a condition report and mileage readings." },
        { question: "Can I request a specific date or time?", answer: "You may request a quotation or suggest a preferred date and time. The current form collects a preferred date but does not automatically reserve a slot; EC MOVE AUTO must confirm it. No mission will be accepted until the required insurance cover has been validated." },
        { question: "What happens if an unexpected event causes a delay?", answer: "Timing depends on the route, traffic and information available when the order is placed. EC MOVE AUTO will inform the customer as far as possible of events likely to affect the mission." },
      ]},
      { title: "Pricing, quotations and payment", items: [
        { question: "How is the convoying price calculated?", answer: "Pricing may depend on distance, vehicle type, route, timing, handover constraints and additional services. The applicable price is the one stated in the accepted quotation." },
        { question: "Does requesting a quote commit me to the service?", answer: "A quote request allows your needs to be reviewed. The mission proceeds once the quotation or mission order conditions have been accepted." },
        { question: "How do I pay?", answer: "Payment methods and due dates are stated in the quotation, invoice or mission-specific terms." },
        { question: "Can I change or cancel a mission?", answer: "Please contact EC MOVE AUTO as soon as possible. Any applicable cancellation or amendment terms are those stated in the quotation or mission order." },
      ]},
      { title: "Safety, liability and cover", items: [
        { question: "Is the vehicle condition recorded?", answer: "Collection and handover may be documented with photographs, condition observations and mileage readings. Arrangements are set for each mission." },
        { question: "Is my vehicle insured during convoying?", answer: "EC MOVE AUTO's professional insurance arrangements are currently being finalised. No mission will be confirmed or carried out until suitable cover for the activity and the vehicle entrusted has been validated. Professional liability insurance alone does not automatically mean that damage to a vehicle in custody is covered. The applicable cover will be specified before any vehicle is accepted." },
        { question: "What should I do if I notice damage at handover?", answer: "Raise the issue immediately at handover and ask for it to be recorded with relevant evidence, such as photographs and observations. Further steps depend on the mission terms and applicable cover." },
        { question: "Can personal belongings be left in the vehicle?", answer: "We recommend removing personal belongings and valuables before collection. Any item that must exceptionally remain should be disclosed in advance and expressly agreed." },
      ]},
      { title: "Business customers", items: [
        { question: "Does EC MOVE AUTO work with garages and dealerships?", answer: "Services are also intended for professionals, including inter-site transfers, deliveries and occasional convoying needs. Recurring requirements can be reviewed according to volume and organisation." },
        { question: "Can I arrange several vehicle movements?", answer: "You may describe a one-off or recurring requirement. Please specify vehicle numbers, routes, frequency and scheduling constraints." },
      ]},
      { title: "Contact", items: [
        { question: "How can I contact EC MOVE AUTO?", answer: "Use the website contact or quote form, email contact@ecmoveauto.com, or call the country-specific number displayed on the website." },
        { question: "How can I get an answer to a specific request?", answer: "Send the details through the form or by phone. A tailored response can be provided after reviewing the route, vehicle, date and operating conditions." },
      ]},
    ],
    back: "Back to home", quoteButton: "Request a quote",
    footer: "Professional vehicle convoying", rights: "All rights reserved."
  },
  DE: {
    home: "Startseite", services: "Leistungen", quote: "Angebot", contact: "Kontakt",
    eyebrow: "HILFE", title: "Häufig gestellte Fragen",
    intro: "EC MOVE AUTO bereitet seinen Fahrzeugüberführungsservice vor. Sie können bereits eine Angebotsanfrage senden oder einen Wunschtermin vorschlagen. Ein Auftrag kann erst bestätigt werden, wenn der erforderliche Versicherungsschutz und die betrieblichen Bedingungen geprüft und freigegeben wurden.",
    groups: [
      { title: "Fahrzeugüberführung verstehen", items: [
        { question: "Was bedeutet Fahrzeugüberführung?", answer: "Bei einer Fahrzeugüberführung wird ein Fahrzeug von einem vereinbarten Abholort zum Zielort gefahren." },
        { question: "Was ist der Unterschied zwischen Überführung und Transport auf einem Anhänger?", answer: "Bei der Überführung durch Fahren wird das Fahrzeug direkt gefahren. Die Fahrzeugüberführung durch Fahren ist als anfängliche Dienstleistung vorgesehen. Der Transport auf einem Autotransporter oder Anhänger wird für eine spätere Phase geprüft und derzeit nicht angeboten." },
        { question: "Wer kann die Dienstleistungen von EC MOVE AUTO nutzen?", answer: "Anfragen können von Privatkunden und Unternehmen kommen, insbesondere von Werkstätten, Autohäusern und anderen Betrieben." },
        { question: "Welche Fahrzeuge können überführt werden?", answer: "Bitte nennen Sie Marke, Modell, Antriebsart und Besonderheiten. Die Durchführbarkeit wird je nach Zustand, Fahrbereitschaft und Auftragsbedingungen geprüft." },
      ]},
      { title: "Einsatzgebiete und Ziele", items: [
        { question: "In welchen Regionen ist EC MOVE AUTO tätig?", answer: "Die Website beschreibt Dienstleistungen mit Schwerpunkt Luxemburg, Frankreich und Fahrten in Europa. Jede Strecke muss vor Annahme des Auftrags geprüft und bestätigt werden." },
        { question: "Kann ich eine grenzüberschreitende Überführung anfragen?", answer: "Sie können eine Anfrage mit Abhol- und Zielort in verschiedenen Ländern stellen. Die Durchführung hängt vom Ziel, den geltenden Vorschriften, den erforderlichen Unterlagen und der Verfügbarkeit ab." },
        { question: "Sind Transfers zwischen mehreren Unternehmensstandorten möglich?", answer: "Standortüberführungen gehören zu den Anforderungen, die EC MOVE AUTO unterstützen möchte, etwa zwischen Autohäusern, Werkstätten oder Unternehmensstandorten. Bitte nennen Sie Orte, Umfang und Häufigkeit." },
      ]},
      { title: "Einen Auftrag vorbereiten", items: [
        { question: "Wie fordere ich ein Angebot an?", answer: "Nutzen Sie das Anfrageformular und geben Sie Kontaktdaten, Abhol- und Zielort, Fahrzeugtyp, Wunschtermin und weitere wichtige Informationen an. Sie können EC MOVE AUTO auch telefonisch oder per E-Mail kontaktieren." },
        { question: "Welche Angaben werden benötigt?", answer: "Bitte nennen Sie Abhol- und Zielort, Marke und Modell, Fahrbereitschaft, Wunschtermin sowie besondere Zufahrts- oder Zeitbedingungen." },
        { question: "Welche Unterlagen und Gegenstände müssen bereitliegen?", answer: "Fahrzeugunterlagen, Schlüssel und die für die Übergabe erforderlichen Informationen sollten zum vereinbarten Zeitpunkt verfügbar sein. Die genauen Anforderungen werden bei der Auftragsvorbereitung bestätigt." },
        { question: "Wie erfolgen Abholung und Übergabe?", answer: "Die Abläufe werden vor Fahrtbeginn vereinbart. Je nach Auftrag können Fotos, Zustandsprotokoll und Kilometerstand dokumentiert werden." },
        { question: "Kann ich einen bestimmten Termin oder eine Uhrzeit wünschen?", answer: "Sie können ein Angebot anfragen oder einen Wunschtermin angeben. Das aktuelle Formular erfasst einen Wunschtermin, reserviert aber keinen Termin automatisch. EC MOVE AUTO muss diesen bestätigen. Aufträge werden erst angenommen, wenn der erforderliche Versicherungsschutz bestätigt wurde." },
        { question: "Was passiert bei einer unvorhergesehenen Verzögerung?", answer: "Die Dauer hängt von Strecke, Verkehr und den bei Auftragserteilung verfügbaren Informationen ab. EC MOVE AUTO informiert den Kunden soweit möglich über Ereignisse, die den Auftrag beeinflussen." },
      ]},
      { title: "Preise, Angebote und Zahlung", items: [
        { question: "Wie wird der Preis berechnet?", answer: "Der Preis kann von Entfernung, Fahrzeug, Strecke, Zeitvorgaben, Übergabebedingungen und Zusatzleistungen abhängen. Maßgeblich ist der im angenommenen Angebot genannte Preis." },
        { question: "Verpflichtet mich eine Angebotsanfrage?", answer: "Mit der Anfrage wird zunächst Ihr Bedarf geprüft. Der Auftrag kommt zustande, wenn die Bedingungen des Angebots oder Auftrags angenommen wurden." },
        { question: "Wie erfolgt die Zahlung?", answer: "Zahlungsarten und Fälligkeiten stehen im Angebot, auf der Rechnung oder in den besonderen Auftragsbedingungen." },
        { question: "Kann ich einen Auftrag ändern oder stornieren?", answer: "Bitte kontaktieren Sie EC MOVE AUTO so früh wie möglich. Es gelten die gegebenenfalls im Angebot oder Auftrag festgelegten Änderungs- und Stornierungsbedingungen." },
      ]},
      { title: "Sicherheit, Haftung und Versicherung", items: [
        { question: "Wird der Fahrzeugzustand dokumentiert?", answer: "Abholung und Übergabe können durch Fotos, Zustandsangaben und Kilometerstand dokumentiert werden. Die Einzelheiten werden je Auftrag vereinbart." },
        { question: "Ist mein Fahrzeug während der Überführung versichert?", answer: "Die berufliche Versicherung von EC MOVE AUTO befindet sich derzeit in der abschließenden Klärung. Es wird kein Auftrag bestätigt oder ausgeführt, bevor ein geeigneter Schutz für die Tätigkeit und das anvertraute Fahrzeug bestätigt wurde. Eine allgemeine Berufshaftpflicht deckt nicht automatisch Schäden am überlassenen Fahrzeug. Der konkrete Versicherungsschutz wird vor jeder Fahrzeugübernahme festgelegt." },
        { question: "Was soll ich tun, wenn ich bei der Übergabe einen Schaden feststelle?", answer: "Melden Sie den Schaden sofort bei der Übergabe und lassen Sie ihn mit geeigneten Nachweisen, etwa Fotos und Zustandsangaben, dokumentieren. Das weitere Vorgehen richtet sich nach den Auftragsbedingungen und dem geltenden Versicherungsschutz." },
        { question: "Dürfen persönliche Gegenstände im Fahrzeug bleiben?", answer: "Wir empfehlen, persönliche Gegenstände und Wertsachen vor der Abholung zu entfernen. Gegenstände, die ausnahmsweise im Fahrzeug bleiben müssen, sind vorher anzugeben und ausdrücklich zu vereinbaren." },
      ]},
      { title: "Geschäftskunden", items: [
        { question: "Arbeitet EC MOVE AUTO mit Werkstätten und Autohäusern?", answer: "Die Dienstleistungen richten sich auch an Unternehmen, etwa für Standorttransfers, Fahrzeuglieferungen und gelegentliche Überführungen. Regelmäßige Anforderungen können je nach Umfang und Organisation geprüft werden." },
        { question: "Können mehrere Fahrzeugüberführungen organisiert werden?", answer: "Sie können einen einmaligen oder regelmäßigen Bedarf beschreiben. Bitte nennen Sie Anzahl der Fahrzeuge, Strecken, Häufigkeit und zeitliche Anforderungen." },
      ]},
      { title: "Kontakt", items: [
        { question: "Wie kann ich EC MOVE AUTO kontaktieren?", answer: "Nutzen Sie das Kontakt- oder Angebotsformular, schreiben Sie an contact@ecmoveauto.com oder rufen Sie die auf der Website angegebene Telefonnummer für Ihr Land an." },
        { question: "Wie erhalte ich eine Antwort auf eine besondere Anfrage?", answer: "Übermitteln Sie die Einzelheiten über das Formular oder telefonisch. Nach Prüfung von Strecke, Fahrzeug, Termin und Bedingungen kann eine individuelle Antwort erfolgen." },
      ]},
    ],
    back: "Zur Startseite", quoteButton: "Angebot anfordern",
    footer: "Professionelle Fahrzeugüberführung", rights: "Alle Rechte vorbehalten."
  },
  LB: {
    home: "Accueil", services: "Servicer", quote: "Devis", contact: "Kontakt",
    eyebrow: "HËLLEF", title: "Oft gestallte Froen",
    intro: "EC MOVE AUTO preparéiert säin Autoconvoyage-Service. Dir kënnt schonn eng Devisufro schécken oder e Wonschdatum virschloen. Eng Missioun gëtt eréischt confirméiert, nodeems déi néideg Versécherungsgarantien an déi operationell Bedéngunge validéiert goufen.",
    groups: [
      { title: "Autoconvoyage verstoen", items: [
        { question: "Wat ass Autoconvoyage?", answer: "Beim Autoconvoyage gëtt e Gefier vun engem ofgemaachten Ausgangspunkt bis bei d'Destinatioun gefuer." },
        { question: "Wat ass den Ënnerscheed tëscht Autoconvoyage an Transport op engem Unhänger?", answer: "Beim Convoyage gëtt de Gefier selwer gefuer. Den Autoconvoyage duerch Fuere ass als éischt Leeschtung geplangt. Den Transport op engem Plateau oder Unhänger gëtt fir eng spéider Etapp iwwerpréift a gëtt aktuell net ugebueden." },
        { question: "Wien kann d'Déngschter vun EC MOVE AUTO notzen?", answer: "Ufroë kënne vu Privatleit a Professioneller kommen, dorënner Garagen, Autoshändler a Betriber." },
        { question: "Wéi eng Gefierer kënnen iwwergefouert ginn?", answer: "Gitt w.e.g. Mark, Modell, Motoriséierung a Besonneschkeeten un. D'Méiglechkeet gëtt jee no Zoustand, Fuerbereetschaft an Ufuerderunge gepréift." },
      ]},
      { title: "Asazgebidder an Destinatiounen", items: [
        { question: "A wéi enge Regioune schafft EC MOVE AUTO?", answer: "EC MOVE AUTO bereet den Autoconvoyage vir, mat Schwéierpunkt op Lëtzebuerg, Frankräich an Europa. All Streck muss virun enger méiglecher Akzeptanz gepréift ginn." },
        { question: "Kann ech eng grenziwwerschreidend Iwwerféierung ufroen?", answer: "Dir kënnt eng Ufro mat Ausgangs- an Destinatiounsplaz a verschiddene Länner schécken. D'Méiglechkeet hänkt vun der Destinatioun, de Regelen, den Dokumenter an der Disponibilitéit of." },
        { question: "Sinn Transferten tëscht verschiddene Betribsstanduerter méiglech?", answer: "Transferten tëscht Standuerter gehéieren zu de Besoinen, déi EC MOVE AUTO ënnerstëtze wëllt, zum Beispill tëscht Autoshändler, Garagen oder Betribssitten. Gitt w.e.g. Plazen, Quantitéit a Frequenz un." },
      ]},
      { title: "Eng Missioun virbereeden", items: [
        { question: "Wéi froen ech en Devis un?", answer: "Benotzt de Formulaire um Site a gitt Är Kontaktdonnéeën, Ausgangs- an Destinatiounsplaz, Gefierstyp, gewënschten Datum an nëtzlech Informatiounen un. Dir kënnt EC MOVE AUTO och per Telefon oder E-Mail kontaktéieren." },
        { question: "Wéi eng Informatioune soll ech uginn?", answer: "Gitt w.e.g. Ausgangs- an Destinatiounsplaz, Mark a Modell, Fuerbereetschaft, gewënschten Datum a speziell Zougangs- oder Zäitbedéngungen un." },
        { question: "Wéi eng Dokumenter an Elementer musse prett sinn?", answer: "D'Gefierdokumenter, d'Schlësselen an d'Informatioune fir d'Iwwergab solle beim ofgemaachten Zäitpunkt disponibel sinn. Déi genee Ufuerderunge ginn bei der Virbereedung confirméiert." },
        { question: "Wéi lafen d'Iwwerhuelung an d'Iwwergab of?", answer: "D'Prozedur gëtt virum Depart ofgemaach. Je no Missioun kënnen Fotoen, e Rapport iwwer den Zoustand an de Kilometerstand dokumentéiert ginn." },
        { question: "Kann ech e bestëmmten Datum oder eng Auerzäit ufroen?", answer: "Dir kënnt en Devis ufroen oder e gewënschten Datum an eng Auerzäit uginn. Den aktuelle Formulaire sammelt de Wonschdatum, reservéiert awer net automatesch e Rendez-vous. EC MOVE AUTO muss dësen confirméieren. Eng Missioun gëtt eréischt ugeholl, wann déi néideg Versécherungsgarantien validéiert sinn." },
        { question: "Wat geschitt bei enger onerwaarter Verspéidung?", answer: "D'Dauer hänkt vun der Streck, dem Verkéier an den Informatiounen beim Optrag of. EC MOVE AUTO informéiert de Client sou wäit wéi méiglech iwwer Evenementer, déi d'Missioun beaflossen." },
      ]},
      { title: "Präisser, Devis a Bezuelung", items: [
        { question: "Wéi gëtt de Präis berechent?", answer: "De Präis kann vun der Distanz, dem Gefier, der Streck, den Délaien, den Iwwergabebedéngungen an zousätzleche Leeschtungen ofhänken. Entscheedend ass de Präis am akzeptéierten Devis." },
        { question: "Verflicht mech eng Devisufro?", answer: "Mat der Ufro gëtt Äre Besoin fir d'éischt gepréift. D'Missioun kënnt eréischt zustan, wann den Devis oder den Optrag akzeptéiert gouf." },
        { question: "Wéi gëtt bezuelt?", answer: "D'Bezuelungsmethoden an d'Deadline stinn am Devis, op der Rechnung oder an de spezielle Konditioune vun der Missioun." },
        { question: "Kann ech eng Missioun änneren oder annuléieren?", answer: "Kontaktéiert EC MOVE AUTO sou séier wéi méiglech. Et gëllen d'Konditioune fir Ännerung oder Annulatioun, déi am Devis oder Optrag festgehale sinn." },
      ]},
      { title: "Sécherheet, Responsabilitéit a Versécherung", items: [
        { question: "Gëtt den Zoustand vum Gefier dokumentéiert?", answer: "D'Iwwerhuelung an d'Iwwergab kënnen duerch Fotoen, Bemierkungen zum Zoustand an de Kilometerstand dokumentéiert ginn. D'Detailer ginn jee no Missioun ofgemaach." },
        { question: "Ass mäi Gefier wärend dem Convoyage verséchert?", answer: "D'berufflech Versécherung vun EC MOVE AUTO gëtt aktuell finaliséiert. Keng Missioun gëtt confirméiert oder duerchgefouert, ier eng passend Ofdeckung fir d'Aktivitéit an dat uvertraut Gefier validéiert ass. Eng allgemeng berufflech Responsabilitéitsversécherung deckt net automatesch Schied um iwwerloossene Gefier. Déi genee Garantien ginn virun all Iwwerhuelung festgeluecht." },
        { question: "Wat maachen ech, wann ech bei der Iwwergab e Schued feststellen?", answer: "Mellt de Schued direkt bei der Iwwergab a loosst en dokumentéieren, zum Beispill mat Fotoen a Bemierkungen zum Zoustand. Déi nächst Schrëtt hänke vun de Missiounskonditiounen an dem applicabele Schutz of." },
        { question: "Dierfe perséinlech Saachen am Gefier bleiwen?", answer: "Mir recommandéieren, perséinlech Saachen a Wäertgéigestänn virun der Iwwerhuelung erauszehuelen. Saachen, déi aussergewéinlech am Gefier musse bleiwen, mussen am Viraus uginn an ausdrécklech ofgemaach ginn." },
      ]},
      { title: "Professioneller", items: [
        { question: "Schafft EC MOVE AUTO mat Garagen an Autoshändler?", answer: "D'Déngschter riichte sech och u Betriber, zum Beispill fir Transferten tëscht Standuerter, Liwwerungen an eenzel Convoyage-Missiounen. Regelméisseg Besoine kënnen no Ëmfang an Organisatioun gepréift ginn." },
        { question: "Kënne verschidde Gefierer iwwergefouert ginn?", answer: "Dir kënnt eng eemoleg oder reegelméisseg Ufro beschreiwen. Gitt w.e.g. d'Zuel vun de Gefierer, d'Strecken, d'Frequenz an d'Zäitbedéngungen un." },
      ]},
      { title: "Kontakt", items: [
        { question: "Wéi kann ech EC MOVE AUTO kontaktéieren?", answer: "Benotzt de Kontakt- oder Devisformulaire, schreift un contact@ecmoveauto.com oder rufft d'Telefonsnummer fir Äert Land un, déi um Site steet." },
        { question: "Wéi kréien ech eng Äntwert op eng speziell Ufro?", answer: "Schéckt d'Detailer iwwer de Formulaire oder per Telefon. No der Iwwerpréiwung vun der Streck, dem Gefier, dem Datum an de Konditioune kënne mir eng individuell Äntwert ginn." },
      ]},
    ],
    back: "Zréck op d'Accueil", quoteButton: "En Devis ufroen",
    footer: "Professionellen Autoconvoyage", rights: "All Rechter reservéiert."
  },
};

export default function FaqPage() {
  const [language, setLanguage] = useState<Language>("FR");
  const t = content[language];
  const faqSchema = {"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.groups.flatMap((group)=>group.items.map((item)=>({"@type":"Question",name:item.question,acceptedAnswer:{"@type":"Answer",text:item.answer}})))};

  return (
    <main className="faq-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <header className="header">
        <div className="logo">
          <Link href="/">
            <Image src="/images/logo/ecmoveauto-logo-officiel.png" alt="EC MOVE AUTO" width={260} height={130} priority />
          </Link>
        </div>
        <nav>
          <Link href="/">{t.home}</Link>
          <Link href="/services">{t.services}</Link>
          <Link href="/jobs">{language === "FR" ? "Emploi" : language === "EN" ? "Jobs" : language === "DE" ? "Karriere" : "Aarbecht"}</Link>
          <Link href="/devis">{t.quote}</Link>
          <Link href="/contact">{t.contact}</Link>
        </nav>
        <div className="language-selector">
          <select value={language} onChange={(event) => setLanguage(event.target.value as Language)} aria-label="Choisir la langue">
            {languages.map((item) => <option key={item.code} value={item.code}>{item.flag} {item.name}</option>)}
          </select>
        </div>
      </header>
      <section className="faq-content">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p className="faq-intro">{t.intro}</p>
        <FaqList groups={t.groups} />
        <div className="legal-navigation">
          <Link href="/" className="button button-secondary">{t.back}</Link>
          <Link href="/devis" className="button button-primary">{t.quoteButton}</Link>
        </div>
      </section>
      <footer id="contact">
        <div><strong>EC MOVE AUTO</strong><p>{t.footer}</p><FooterPhones /></div>
        <div className="footer-links">
          <Link href="/mentions-legales">Mentions légales</Link>
          <Link href="/confidentialite">Confidentialité</Link>
          <Link href="/cgv">CGV</Link>
          <Link href="/faq">FAQ</Link>
        </div>
        <p className="footer-rights">© {new Date().getFullYear()} EC MOVE AUTO. {t.rights}</p>
      </footer>
    </main>
  );
}
