import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      nom,
      societe,
      email,
      telephone,
      depart,
      arrivee,
      vehicule,
      date,
      message,
    } = body;

    if (!nom || !email || !telephone || !depart || !arrivee) {
      return NextResponse.json(
        {
          error:
            "Tous les champs obligatoires doivent être renseignés.",
        },
        { status: 400 }
      );
    }

    /*
     * =========================================================
     * 1. EMAIL INTERNE — EC MOVE AUTO
     * =========================================================
     */

    const internalEmail = await resend.emails.send({
      from: "EC MOVE AUTO <contact@ecmoveauto.com>",
      to: ["digital@ecmoveauto.com"],
      replyTo: email,
      subject: `Nouvelle demande de devis - ${nom}`,
      text: `
Nouvelle demande de devis EC MOVE AUTO

Nom : ${nom}
Société : ${societe || "Non renseignée"}
E-mail : ${email}
Téléphone : ${telephone}

Départ : ${depart}
Arrivée : ${arrivee}
Véhicule : ${vehicule || "Non renseigné"}
Date souhaitée : ${date || "Non renseignée"}

Message :
${message || "Aucun message complémentaire"}
      `.trim(),
    });

    if (internalEmail.error) {
      console.error(
        "Erreur envoi email interne :",
        internalEmail.error
      );

      return NextResponse.json(
        {
          error:
            "Impossible d'envoyer votre demande. Veuillez réessayer.",
        },
        { status: 500 }
      );
    }

    /*
     * =========================================================
     * 2. EMAIL DE CONFIRMATION — CLIENT
     * =========================================================
     */

    const customerEmail = await resend.emails.send({
      from: "EC MOVE AUTO <contact@ecmoveauto.com>",
      to: [email],
      replyTo: "digital@ecmoveauto.com",
      subject: "Confirmation de votre demande de devis - EC MOVE AUTO",
      text: `
Bonjour ${nom},

Nous avons bien reçu votre demande de devis auprès de EC MOVE AUTO.

Voici le récapitulatif de votre demande :

Nom : ${nom}
Société : ${societe || "Non renseignée"}
Téléphone : ${telephone}

Départ : ${depart}
Arrivée : ${arrivee}
Véhicule : ${vehicule || "Non renseigné"}
Date souhaitée : ${date || "Non renseignée"}

Message :
${message || "Aucun message complémentaire"}

Notre équipe va étudier votre demande et reviendra vers vous prochainement.

Pour toute question urgente :
+352 691 398 401
digital@ecmoveauto.com

Cordialement,

EC MOVE AUTO
Convoyage automobile premium
https://www.ecmoveauto.com
      `.trim(),
    });

    if (customerEmail.error) {
      console.error(
        "Erreur envoi confirmation client :",
        customerEmail.error
      );

      /*
       * La demande interne a bien été envoyée.
       * On ne fait donc pas échouer la demande côté site.
       */
      return NextResponse.json({
        success: true,
        confirmationSent: false,
        message:
          "Votre demande a bien été enregistrée. Une confirmation e-mail n'a pas pu être envoyée.",
      });
    }

    return NextResponse.json({
      success: true,
      confirmationSent: true,
      internalEmailId: internalEmail.data?.id,
      customerEmailId: customerEmail.data?.id,
    });
  } catch (error) {
    console.error("Erreur API devis :", error);

    return NextResponse.json(
      {
        error: "Une erreur est survenue. Veuillez réessayer.",
      },
      { status: 500 }
    );
  }
}
