import { NextResponse } from "next/server";
import { Resend } from "resend";
import { checkRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const resend = new Resend(process.env.RESEND_API_KEY);
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_REQUEST_SIZE = 6 * 1024 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: FormDataEntryValue | null, maxLength: number): string {
  return typeof value === "string"
    ? value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLength)
    : "";
}

function hasExpectedFileSignature(bytes: Uint8Array, extension: string): boolean {
  if (extension === ".pdf") {
    return bytes.length >= 5 &&
      bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 &&
      bytes[3] === 0x46 && bytes[4] === 0x2d;
  }

  if (extension === ".doc") {
    const signature = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1];
    return signature.every((value, index) => bytes[index] === value);
  }

  if (extension === ".docx") {
    return bytes.length >= 4 &&
      bytes[0] === 0x50 && bytes[1] === 0x4b &&
      bytes[2] === 0x03 && bytes[3] === 0x04;
  }

  return false;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_REQUEST_SIZE) {
    return NextResponse.json({ error: "Le formulaire et le CV dépassent la taille autorisée." }, { status: 413 });
  }

  const rate = await checkRateLimit(request, "candidature", 3, 900);
  if ("unavailable" in rate) {
    return NextResponse.json(
      { error: "Le service est temporairement indisponible. Merci de réessayer ultérieurement." },
      { status: 503 }
    );
  }
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Trop de candidatures ont été envoyées. Merci de réessayer plus tard." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfter) } }
    );
  }

  try {
    const formData = await request.formData();

    // Honeypot anti-spam. Do not reveal that the hidden field was detected.
    if (clean(formData.get("website"), 200)) {
      return NextResponse.json({ success: true });
    }

    const nom = clean(formData.get("nom"), 120);
    const email = clean(formData.get("email"), 254).toLowerCase();
    const telephone = clean(formData.get("telephone"), 40);
    const domaine = clean(formData.get("domaine"), 120);
    const message = clean(formData.get("message"), 5000);
    const consentement = formData.get("consentement") === "on";

    if (nom.length < 2 || !EMAIL_RE.test(email) || !message ||
        message.length < 20 || !consentement) {
      return NextResponse.json(
        { error: "Merci de vérifier les champs obligatoires et votre accord de traitement de la candidature." },
        { status: 400 }
      );
    }

    if (telephone && !/^\+?[0-9().\s-]{7,25}$/.test(telephone)) {
      return NextResponse.json({ error: "Le numéro de téléphone semble invalide." }, { status: 400 });
    }

    const attachments: { filename: string; content: string }[] = [];
    const cv = formData.get("cv");

    if (cv !== null && !(cv instanceof File)) {
      return NextResponse.json({ error: "Le fichier transmis est invalide." }, { status: 400 });
    }

    if (cv instanceof File && cv.size > 0) {
      if (cv.size > MAX_FILE_SIZE) {
        return NextResponse.json({ error: "Le CV ne doit pas dépasser 5 Mo." }, { status: 400 });
      }

      const originalName = cv.name || "";
      const extension = originalName.toLowerCase().match(/\.(pdf|doc|docx)$/)?.[0] || "";
      if (!extension) {
        return NextResponse.json({ error: "Format de CV non accepté. Utilisez PDF, DOC ou DOCX." }, { status: 400 });
      }

      const allowedMimeTypes: Record<string, string[]> = {
        ".pdf": ["application/pdf", "application/octet-stream"],
        ".doc": ["application/msword", "application/octet-stream"],
        ".docx": [
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "application/zip",
          "application/octet-stream",
        ],
      };
      if (!allowedMimeTypes[extension].includes(cv.type)) {
        return NextResponse.json({ error: "Le type du fichier ne correspond pas à un CV PDF, DOC ou DOCX." }, { status: 400 });
      }

      const bytes = new Uint8Array(await cv.arrayBuffer());
      if (!hasExpectedFileSignature(bytes, extension)) {
        return NextResponse.json({ error: "Le contenu du CV ne correspond pas au format annoncé." }, { status: 400 });
      }

      const safeName = originalName
        .normalize("NFKC")
        .replace(/[^a-zA-Z0-9._-]/g, "_")
        .slice(0, 120) || `cv${extension}`;
      attachments.push({
        filename: safeName,
        content: Buffer.from(bytes).toString("base64"),
      });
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
      console.error("Échec de l'envoi d'une candidature via le prestataire e-mail.");
      return NextResponse.json(
        { error: "L'envoi a échoué. Merci de réessayer ou d'écrire à contact@ecmoveauto.com." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    console.error("Erreur interne lors du traitement d'une candidature.");
    return NextResponse.json(
      { error: "Une erreur est survenue pendant l'envoi. Merci de réessayer." },
      { status: 500 }
    );
  }
}
