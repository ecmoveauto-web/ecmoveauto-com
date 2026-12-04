export type GoogleWalletConfig = {
  issuerId: string; 338800000023258036
  classSuffix: string; ecmoveauto
  serviceAccountEmail: string; ec-move-auto-wallet@crucial-garden-516709-j7.iam.gserviceaccount.com
  privateKey: string; 

export type AppleWalletConfig = {
  passTypeIdentifier: string;
  teamIdentifier: string;
  signerCert: string;
  signerKey: string;
  wwdrCert: string;
  signerKeyPassphrase?: string;
};

function readEnv(name: string) {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

function readPem(name: string) {
  return readEnv(name)?.replace(/\\n/g, "\n");
}

export function getGoogleWalletConfig(): GoogleWalletConfig | null {
  const issuerId = readEnv("GOOGLE_WALLET_ISSUER_ID");
  const classSuffix = readEnv("GOOGLE_WALLET_CLASS_SUFFIX");
  const serviceAccountEmail = readEnv("GOOGLE_WALLET_SERVICE_ACCOUNT_EMAIL");
  const privateKey = readPem("GOOGLE_WALLET_PRIVATE_KEY");

  if (!issuerId || !classSuffix || !serviceAccountEmail || !privateKey) {
    return null;
  }

  return { issuerId, classSuffix, serviceAccountEmail, privateKey };
}

export function getAppleWalletConfig(): AppleWalletConfig | null {
  const passTypeIdentifier = readEnv("APPLE_WALLET_PASS_TYPE_IDENTIFIER");
  const teamIdentifier = readEnv("APPLE_WALLET_TEAM_IDENTIFIER");
  const signerCert = readPem("APPLE_WALLET_SIGNER_CERT");
  const signerKey = readPem("APPLE_WALLET_SIGNER_KEY");
  const wwdrCert = readPem("APPLE_WALLET_WWDR_CERT");

  if (!passTypeIdentifier || !teamIdentifier || !signerCert || !signerKey || !wwdrCert) {
    return null;
  }

  return {
    passTypeIdentifier,
    teamIdentifier,
    signerCert,
    signerKey,
    wwdrCert,
    signerKeyPassphrase: readEnv("APPLE_WALLET_SIGNER_KEY_PASSPHRASE"),
  };
}

export function isGoogleWalletConfigured() {
  return getGoogleWalletConfig() !== null;
}

export function isAppleWalletConfigured() {
  return getAppleWalletConfig() !== null;
}
