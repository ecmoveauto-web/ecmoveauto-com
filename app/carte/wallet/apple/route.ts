import { createApplePass } from "@/lib/wallet/apple-wallet";

export const runtime = "nodejs";

export async function GET() {
  const pass = await createApplePass();

  if (!pass) {
    return new Response("Apple Wallet n'est pas encore configuré.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  return new Response(new Uint8Array(pass), {
    headers: {
      "Content-Type": "application/vnd.apple.pkpass",
      "Content-Disposition": 'attachment; filename="ec-move-auto-carte.pkpass"',
      "Cache-Control": "no-store",
    },
  });
}
