import Image from "next/image";
import { Download } from "lucide-react";
import { publicCardUrl } from "@/lib/business-card";

const QR_DOWNLOAD_FILENAME = "ec-move-auto-qr-carte.png";
const displayUrl = publicCardUrl.replace(/^https?:\/\//, "");

export default function QrCodePanel() {
  return (
    <section
      aria-labelledby="qr-code-title"
      className="flex flex-col items-center gap-4 rounded-[14px] border border-[var(--border-soft)] bg-[var(--card-soft)] p-6"
    >
      <h2
        id="qr-code-title"
        className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--gold)]"
      >
        QR code de la carte
      </h2>

      <Image
        src="/carte/qr"
        alt={`QR code menant à ${displayUrl}`}
        width={192}
        height={192}
        unoptimized
        className="size-48 rounded-lg"
      />

      <p className="text-sm text-[var(--muted)]">{displayUrl}</p>

      <a
        href="/carte/qr?download=1"
        download={QR_DOWNLOAD_FILENAME}
        className="button button-secondary w-full gap-2"
      >
        <Download aria-hidden="true" className="size-4" />
        Télécharger le QR code (PNG)
      </a>
    </section>
  );
}
