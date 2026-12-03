export const businessCard = {
  firstName: "Eric",
  lastName: "Cloup",
  name: "Eric Cloup",
  organization: "EC MOVE AUTO",
  email: "contact@ecmoveauto.fr",
  // Tant que l'URL est vide, le bouton reste désactivé.
  linkedinUrl: "https://www.linkedin.com/in/ericcloup/",
  facebookUrl: "https://www.facebook.com/profile.php?id=61574843233054",
  phones: [
    {
      label: "Luxembourg",
      display: "+352 691 398 401",
      international: "+352691398401",
    },
    {
      label: "France",
      display: "+33 6 32 15 52 35",
      international: "+33632155235",
    },
  ],
  addresses: [
    {
      label: "Luxembourg",
      flag: "🇱🇺",
      street: "10A, rue du Puits",
      postalCode: "L-2355",
      city: "Luxembourg",
      country: "Luxembourg",
    },
    {
      label: "France",
      flag: "🇫🇷",
      street: "59 rue de Ponthieu, Bureau 326",
      postalCode: "75008",
      city: "Paris",
      country: "France",
    },
  ],
} as const;

export const siteUrl = "https://ecmoveauto.com";
export const publicCardUrl = `${siteUrl}/carte`;

export function toTelHref(phoneNumber: string) {
  return `tel:${phoneNumber}`;
}

export function toWhatsAppHref(phoneNumber: string) {
  return `https://wa.me/${phoneNumber.replace(/\D/g, "")}`;
}

export function formatCityLine(address: {
  postalCode: string;
  city: string;
  country: string;
}) {
  const locality = [address.postalCode, address.city].filter(Boolean).join(" ");
  return address.country && address.country !== address.city
    ? `${locality}, ${address.country}`
    : locality;
}

function escapeVCardValue(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

export function buildVCard() {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeVCardValue(businessCard.lastName)};${escapeVCardValue(businessCard.firstName)};;;`,
    `FN:${escapeVCardValue(businessCard.name)}`,
    `ORG:${escapeVCardValue(businessCard.organization)}`,
    ...businessCard.phones.map(
      (phone) => `TEL;TYPE=VOICE,CELL:${phone.international}`,
    ),
    `EMAIL;TYPE=WORK,INTERNET:${escapeVCardValue(businessCard.email)}`,
    ...businessCard.addresses.map(
      (address) =>
        `ADR;TYPE=WORK:;;${escapeVCardValue(address.street)};${escapeVCardValue(address.city)};;${escapeVCardValue(address.postalCode)};${escapeVCardValue(address.country)}`,
    ),
    `URL:${publicCardUrl}`,
    "END:VCARD",
  ].join("\r\n");
}
