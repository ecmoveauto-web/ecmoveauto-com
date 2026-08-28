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

    if (
      !nom ||
      !email ||
      !telephone ||
      !depart ||
      !arrivee
    ) {
      return NextResponse.json(
        { error: "Tous les champs obligatoires doivent être renseignés." },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: "EC MOVE AUTO <contact@ecmoveauto.com>",
      to: ["contact@ecmoveauto.fr"],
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

    if (error) {
      console.error("Erreur Resend :", error);

      return NextResponse.json(
        { error: "Impossible d'envoyer votre demande." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      id: data?.id,
    });
  } catch (error) {
    console.error("Erreur API devis :", error);

    return NextResponse.json(
      { error: "Une erreur est survenue." },
      { status: 500 }
    );
  }
}
