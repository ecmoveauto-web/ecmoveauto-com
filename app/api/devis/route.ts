import { NextResponse } from "next/server";
import { Resend } from "resend";
import { checkRateLimit } from "@/lib/rate-limit";

const resend = new Resend(process.env.RESEND_API_KEY);
const MAX_BODY_BYTES = 32 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9().\s-]{7,25}$/;

function field(value: unknown, maxLength: number): string {
  return typeof value === "string"
    ? value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLength)
    : "";
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "La demande est trop volumineuse." }, { status: 413 });
  }

  let body: unknown;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "La demande est trop volumineuse." }, { status: 413 });
    }
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Format de demande invalide." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Format de demande invalide." }, { status: 400 });
  }

  const data = body as Record<string, unknown>;

  // Quietly discard automated submissions caught by the hidden honeypot.
  if (field(data.website, 200)) {
    return NextResponse.json({ success: true });
  }

  const nom = field(data.nom, 120);
  const societe = field(data.societe, 160);
  const email = field(data.email, 254).toLowerCase();
  const telephone = field(data.telephone, 40);
  const depart = field(data.depart, 250);
  const arrivee = field(data.arrivee, 250);
  const vehicule = field(data.vehicule, 160);
  const date = field(data.date, 10);
  const message = field(data.message, 5000);
  const consentement = data.consentement === true;

  if (nom.length < 2 || !EMAIL_RE.test(email) || !PHONE_RE.test(telephone) ||
      depart.length < 2 || arrivee.length < 2 || !consentement) {
    return NextResponse.json(
      { error: "Vérifiez les champs obligatoires et votre accord de traitement des données." },
      { status: 400 }
    );
  }

  const parsedDate = date ? new Date(`${date}T00:00:00.000Z`) : null;
  if (date && (
    !/^\\d{4}-\\d{2}-\\d{2}$/.test(date) ||
    !parsedDate ||
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== date
  )) {
    return NextResponse.json({ error: "La date souhaitée est invalide." }, { status: 400 });
  }

  const rate = await checkRateLimit(request, "devis", 5, 600);
  if ("unavailable" in rate) {
    return NextResponse.json(
      { error: "Le service est temporairement indisponible. Merci de réessayer ultérieurement." },
      { status: 503 }
    );
  }
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Trop de demandes ont été envoyées. Merci de réessayer plus tard." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfter) } }
    );
  }

  try {
    const internalEmail = await resend.emails.send({
      from: "EC MOVE AUTO <contact@ecmoveauto.com>",
      to: ["digital@ecmoveauto.com"],
      replyTo: email,
      subject: `Nouvelle demande de devis - ${nom}`,
      text: [
        "Nouvelle demande de devis EC MOVE AUTO",
        "",
        `Nom : ${nom}`,
        `Société : ${societe || "Non renseignée"}`,
        `E-mail : ${email}`,
        `Téléphone : ${telephone}`,
        "",
        `Départ : ${depart}`,
        `Arrivée : ${arrivee}`,
        `Véhicule : ${vehicule || "Non renseigné"}`,
        `Date souhaitée : ${date || "Non renseignée"}`,
        "",
        "Message :",
        message || "Aucun message complémentaire",
      ].join("\n"),
    });

    if (internalEmail.error) {
      console.error("Échec de l'envoi interne du devis.");
      return NextResponse.json(
        { error: "Impossible d'envoyer votre demande. Veuillez réessayer." },
        { status: 502 }
      );
    }

    const customerEmail = await resend.emails.send({
      from: "EC MOVE AUTO <contact@ecmoveauto.com>",
      to: [email],
      replyTo: "digital@ecmoveauto.com",
      subject: "Confirmation de votre demande de devis - EC MOVE AUTO",
      text: [
        `Bonjour ${nom},`,
        "",
        "Nous avons bien reçu votre demande de devis auprès de EC MOVE AUTO.",
        "",
        `Société : ${societe || "Non renseignée"}`,
        `Téléphone : ${telephone}`,
        `Départ : ${depart}`,
        `Arrivée : ${arrivee}`,
        `Véhicule : ${vehicule || "Non renseigné"}`,
        `Date souhaitée : ${date || "Non renseignée"}`,
        "",
        "Notre équipe va étudier votre demande et reviendra vers vous prochainement.",
        "",
        "+352 691 398 401",
        "digital@ecmoveauto.com",
        "",
        "Cordialement,",
        "EC MOVE AUTO",
        "https://www.ecmoveauto.com",
      ].join("\n"),
    });

    if (customerEmail.error) {
      console.error("Échec de l'envoi de la confirmation du devis.");
      return NextResponse.json({
        success: true,
        confirmationSent: false,
        message: "Votre demande a bien été transmise. La confirmation e-mail n'a pas pu être envoyée.",
      });
    }

    return NextResponse.json({ success: true, confirmationSent: true });
  } catch {
    console.error("Erreur interne lors du traitement d'une demande de devis.");
    return NextResponse.json(
      { error: "Une erreur est survenue. Veuillez réessayer." },
      { status: 500 }
    );
  }
}
