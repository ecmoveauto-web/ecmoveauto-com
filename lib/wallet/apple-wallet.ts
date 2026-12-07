import { readFile } from "node:fs/promises";
import path from "node:path";
import { PKPass } from "passkit-generator";
import { businessCard, publicCardUrl } from "@/lib/business-card";
import { getAppleWalletConfig } from "@/lib/wallet/config";

const PASS_IMAGE_FILES = ["icon.png", "icon@2x.png", "logo.png", "logo@2x.png"] as const;
const PASS_IMAGE_DIRECTORY = path.join(process.cwd(), "lib", "wallet", "assets", "apple");

async function readPassImages() {
  const entries = await Promise.all(
    PASS_IMAGE_FILES.map(async (fileName) => [
      fileName,
      await readFile(path.join(PASS_IMAGE_DIRECTORY, fileName)),
    ]),
  );

  return Object.fromEntries(entries) as Record<string, Buffer>;
}

/**
 * Builds and signs a .pkpass file. Returns null until the Apple Pass Type ID
 * and its signing certificates are configured.
 */
export async function createApplePass(): Promise<Buffer | null> {
  const config = getAppleWalletConfig();
  if (!config) {
    return null;
  }

  const images = await readPassImages();
  const [headquarters] = businessCard.countries;
  const { email } = businessCard;

  const pass = new PKPass(
    images,
    {
      wwdr: config.wwdrCert,
      signerCert: config.signerCert,
      signerKey: config.signerKey,
      signerKeyPassphrase: config.signerKeyPassphrase,
    },
    {
      passTypeIdentifier: config.passTypeIdentifier,
      teamIdentifier: config.teamIdentifier,
      organizationName: "EC MOVE AUTO",
      description: "Carte de visite numérique EC MOVE AUTO",
      serialNumber: "ecmoveauto-carte-eric-cloup",
      backgroundColor: "rgb(11, 11, 13)",
      foregroundColor: "rgb(245, 243, 238)",
      labelColor: "rgb(212, 175, 55)",
    },
  );

  pass.type = "generic";
  pass.setBarcodes({
    format: "PKBarcodeFormatQR",
    message: publicCardUrl,
    messageEncoding: "iso-8859-1",
    altText: "ecmoveauto.com/carte",
  });
  pass.primaryFields.push({ key: "nom", label: "EC MOVE AUTO", value: businessCard.name });
  pass.secondaryFields.push({
    key: "activite",
    label: "Activité",
    value: "Convoyage automobile premium",
  });
  pass.auxiliaryFields.push(
    ...businessCard.countries.map((country) => ({
      key: `tel-${country.label.toLowerCase()}`,
      label: country.label,
      value: country.phone.display,
    })),
  );
  pass.backFields.push(
    { key: "email", label: "E-mail", value: email },
    { key: "siege-social", label: "Siège social", value: `${headquarters.street}, ${headquarters.city}` },
    { key: "carte", label: "Carte en ligne", value: publicCardUrl },
  );

  return pass.getAsBuffer();
}
