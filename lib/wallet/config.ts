export type GoogleWalletConfig = {
  issuerId: string; 338800000023258036
  classSuffix: string; ecmoveauto
  serviceAccountEmail: string; ec-move-auto-wallet@crucial-garden-516709-j7.iam.gserviceaccount.com
  privateKey: string; -----BEGIN PRIVATE KEY-----\nMIIEvwIBADANBgkqhkiG9w0BAQEFAASCBKkwggSlAgEAAoIBAQDera5Vc4ZAREbX\n7XkfY7MbTrRhUQreka2wQPgZ8DxMP/ztJ4dN7yUOahK7fXDFUhMRHd3HwjV2dSNq\n8KnzukjXUoT1/UlEKgf/uiucoqpWIJZ8ha73xw0gxProbBi+OobcnHOtLjcMHB8W\nqSvgTE1/uzOsyncKNTY/gVpYOzYoyd0LrEEAN0zoshXIBwiZAa5lgiXFCru+dSHi\nLs2So2496uSGPWoNTxFmfbyMaQcix5WfIcWPHkIwGEeN494WwQW6vEZU/dt3WJdr\nDy+/qztXOpc3E+0KwImgXk+D3QwcrshKardUifTz+BlJKjaR09t018gzsYZCbOIB\n0mRXAhlfAgMBAAECggEALqhtsvH121lzDqNvkaguSzZ+jTWR9XjIz/mNAsJXoBJ4\nSKjTrPzC4vZO3oI2MuIzpI6Bfe2vjhaVST8MHUmXIabkvTZJN8Mm0eqMYNGkp09E\nuOq58qj+kzMy76hWtuVEhM0zX8IjPqJV0UW5L9JNGsp61WXG85iauUu9RmeBvaHK\nKjoC6+4p//LjlgbSpUG872tes3Ud5BskX7blDKcv1xldYynaNQ6jiHLfi2QbvUuz\nuMjDyxdKYfuOOz4JKML8HM5Opwkb/zY5wGtgo2Lq8LmXSZJqaeAJZs5/QN3LuWNL\nEdEeOYhObW1o2NG58YP87FCBUY+FD8+b1h9VOkjEQQKBgQD/eg5xLz7S3hx6kisO\nhFrJR87zyzukR7oSencvUalKRuCi5lfVbnDz+lKjPBxCigt9ADToeGcLG0f8IKyg\nN89wy/RuPP6lyjMsUzmzRn8Gea1SHhDlUC/gk1DU7DnRcjS/x0GZz0WvMPUtzg92\nk3PrVAIzsbl4jqehuzJuk4YBWQKBgQDfIm3EXu6sCeWN63e95qKHbyAHRNSCmTzN\nuuB37t7pwexrTLDCWj9E4yNE5SYVCCc8G3LbE/lBy7LV2gJKDFq1rEsZGBNvr6Pf\nJlqmLmMMAe6olxQbaPB/Kfzix2rq5BA1m1Fh7T7BSuGxkp7pZPKSiW4LyB/AKVr+\nsj7OlYMhdwKBgQD7XDsTb7mvPWvlySTl7qFogueDBQYUd6IDBk132C/pbd0dSedH\njpdB5ZwjEUR4z1vITEjCJZy01822qutN5DuMro87W3Xs5wn8ZZJS6lyWoWc/cWeM\nR54jpq4UIKwuf+CYhFLuI3pbiZ7hx2l9cEzQUGKuPAHRNQKH5SgUlb92WQKBgQCo\nPYdSFtoScWvZ8/7W+nz1bP5TPLyWs/+6hvsUstD0o7kktjBYej9WK4S+P6DVHs6m\nbXPOZ2L7DyGKSNSNDH+gl4YQJ60P+viuGnci8brQpOxTxYXtnNQorXn1a7Lb5JWs\nNa3JDl7Q0ysU/p4/EFQt1N1amMwH0abAf5kHnoe+xQKBgQDNqQrtQEO9fnMIzgFJ\nCc/gvZEuyQARxD4SeYUF1eRRCJDYLf726wHY+5WKnH8xzarwehFF7QK+y3e1zjyH\ncHOFMh+L+Fjus42u/xorXCBL1ugKds64lQ6a/Xu1euTMeMHZMJmZ+8w3n8/JpS8p\n2M5c1CeaMDAa81IzbSdAnyMMsQ==\n-----END PRIVATE KEY-----\n
};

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
