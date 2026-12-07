import { createGoogleWalletSaveUrl } from "@/lib/wallet/google-wallet";

export async function GET() {
  const saveUrl = await createGoogleWalletSaveUrl();

  if (!saveUrl) {
    return new Response("Google Wallet n'est pas encore configuré.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  return Response.redirect(saveUrl, 302);
}
