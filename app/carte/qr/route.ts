import QRCode from "qrcode";
import { publicCardUrl } from "@/lib/business-card";

const QR_DOWNLOAD_FILENAME = "ec-move-auto-qr-carte.png";

export async function GET(request: Request) {
  const png = await QRCode.toBuffer(publicCardUrl, {
    type: "png",
    width: 1024,
    margin: 4,
    errorCorrectionLevel: "M",
    color: { dark: "#0B0B0D", light: "#FFFFFF" },
  });

  const headers = new Headers({
    "Content-Type": "image/png",
    "Cache-Control": "public, max-age=86400",
  });

  if (new URL(request.url).searchParams.get("download") === "1") {
    headers.set(
      "Content-Disposition",
      `attachment; filename="${QR_DOWNLOAD_FILENAME}"`,
    );
  }

  return new Response(new Uint8Array(png), { headers });
}
