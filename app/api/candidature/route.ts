import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const resend = new Resend(process.env.RESEND_API_KEY);
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

function clean(value: FormDataEntryValue | null, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    // Honeypot anti-spam: bots often fill hidden fields.
    if (clean(formData.get("website"), 200)) {
      return NextResponse.json({ success: true });
    }

    const nom = clean(formData.get("nom"), 120);
    const email = clean(formData.get("email"), 254);
    const telephone = clean(formData.get("telephone"), 40);
    const domaine = clean(formData.get("domaine"), 120);
    const message = clean(formData.get("message"), 5000);
    const consentement = formData.get("consentement") === "on";

    if (!nom || !email || !message || message.length < 20 || !consentement) {
      return NextResponse.json(
        { error: "Merci de renseigner les champs obligatoires et d'accepter le traitement de votre candidature." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "L'adresse e-mail semble invalide." }, { status: 400 });
    }

    const attachments: { filename: string; content: string }[] = [];
    const cv = formData.get("cv");

    if (cv instanceof File && cv.size > 0) {
      if (cv.size > MAX_FILE_SIZE) {
        return NextResponse.json({ error: "Le CV ne doit pas dépasser 5 Mo." }, { status: 400 });
      }
      if (!ALLOWED_TYPES.has(cv.type)) {
        return NextResponse.json({ error: "Format de CV non accepté. Utilisez PDF, DOC ou DOCX." }, { status: 400 });
      }

      const safeName = cv.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120) || "cv";
      const content = Buffer.from(await cv.arrayBuffer()).toString("base64");
      attachments.push({ filename: safeName, content });
    }

    const result = await resend.emails.send({
      from: "EC MOVE AUTO <contact@ecmoveauto.com>",
      to: ["contact@ecmoveauto.com"],
      replyTo: email,
      subject: `Candidature spontanée - ${nom}`,
      text: [
        "Nouvelle candidature reçue depuis le site EC MOVE AUTO",
        "",
        `Nom : ${nom}`,
        `E-mail : ${email}`,
        `Téléphone : ${telephone || "Non renseigné"}`,
        `Domaine : ${domaine || "Candidature libre"}`,
        "",
        "Présentation :",
        message,
        "",
        "Consentement au traitement de la candidature : donné via le formulaire.",
      ].join("\n"),
      ...(attachments.length ? { attachments } : {}),
    });

    if (result.error) {
      console.error("Erreur Resend candidature :", result.error);
      return NextResponse.json(
        { error: "L'envoi a échoué. Merci de réessayer ou d'écrire à contact@ecmoveauto.com." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur API candidature :", error);
    return NextResponse.json(
      { error: "Une erreur est survenue pendant l'envoi. Merci de réessayer." },
      { status: 500 }
    );
  }
}
