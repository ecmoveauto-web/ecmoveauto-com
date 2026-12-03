import { SignJWT, importPKCS8 } from "jose";
import { businessCard, publicCardUrl, siteUrl } from "@/lib/business-card";
import { getGoogleWalletConfig } from "@/lib/wallet/config";

const GOOGLE_WALLET_SAVE_URL = "https://pay.google.com/gp/v/save/";
const GOOGLE_WALLET_OBJECT_SUFFIX = "carte-eric-cloup";
const LANGUAGE = "fr-FR";
const LOGO_URL = `${siteUrl}/images/logo/ecmoveauto-logo-officiel.png`;

function localized(value: string) {
  return { defaultValue: { language: LANGUAGE, value } };
}

function buildGenericObject(issuerId: string, classSuffix: string) {
  const [headquarters] = businessCard.countries;
  const { email, name } = businessCard;

  return {
    id: `${issuerId}.${GOOGLE_WALLET_OBJECT_SUFFIX}`,
    classId: `${issuerId}.${classSuffix}`,
    state: "ACTIVE",
    hexBackgroundColor: "#0B0B0D",
    logo: {
      sourceUri: { uri: LOGO_URL },
      contentDescription: localized("EC MOVE AUTO"),
    },
    cardTitle: localized("EC MOVE AUTO"),
    header: localized(name),
    subheader: localized("Convoyage automobile premium"),
    textModulesData: [
      ...businessCard.countries.map((country) => ({
        id: `telephone-${country.label.toLowerCase()}`,
        header: country.label,
        body: country.phone.display,
      })),
      { id: "email", header: "E-mail", body: email },
      {
        id: "siege-social",
        header: "Siège social",
        body: `${headquarters.street}, ${headquarters.city}`,
      },
    ],
    barcode: {
      type: "QR_CODE",
      value: publicCardUrl,
      alternateText: "ecmoveauto.com/carte",
    },
  };
}

/**
 * Builds the signed "Save to Google Wallet" link. Returns null until the
 * Google Wallet issuer, class and service account are configured.
 */
export async function createGoogleWalletSaveUrl(): Promise<string | null> {
  const config = getGoogleWalletConfig();
  if (!config) {
    return null;
  }

  const privateKey = await importPKCS8(config.privateKey, "RS256");
  const token = await new SignJWT({
    typ: "savetowallet",
    origins: [siteUrl],
    payload: {
      genericObjects: [buildGenericObject(config.issuerId, config.classSuffix)],
    },
  })
    .setProtectedHeader({ alg: "RS256", typ: "JWT" })
    .setIssuer(config.serviceAccountEmail)
    .setAudience("google")
    .setIssuedAt()
    .sign(privateKey);

  return `${GOOGLE_WALLET_SAVE_URL}${token}`;
}
