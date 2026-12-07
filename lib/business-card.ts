export const businessCard = {
  firstName: "Eric",
  lastName: "Cloup",
  name: "Eric Cloup",
  organization: "EC MOVE AUTO SARL-S",
  email: "digital@ecmoveauto.com",
  // Tant que l'URL est vide, le bouton reste désactivé.
  linkedinUrl: "https://www.linkedin.com/in/ericcloup/",
  facebookUrl: "https://www.facebook.com/profile.php?id=61574843233054",
  countries: [
    {
      label: "Luxembourg",
      flag: "🇱🇺",
      phone: {
        display: "+352 691 398 401",
        international: "+352691398401",
      },
      street: "10A, rue du Puits",
      postalCode: "L-2355",
      city: "Luxembourg",
      country: "Luxembourg",
    },
    {
      label: "France",
      flag: "🇫🇷",
      phone: {
        display: "+33 6 32 15 52 35",
        international: "+33632155235",
      },
      street: "59 rue de Ponthieu, Bureau 326",
      postalCode: "75008",
      city: "Paris",
      country: "France",
    },
  ],
} as const;

export const siteUrl = "https://www.ecmoveauto.com";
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
    ...businessCard.countries.map(
      (country) => `TEL;TYPE=VOICE,CELL:${country.phone.international}`,
    ),
    `EMAIL;TYPE=WORK,INTERNET:${escapeVCardValue(businessCard.email)}`,
    ...businessCard.countries.map(
      (country) =>
        `ADR;TYPE=WORK:;;${escapeVCardValue(country.street)};${escapeVCardValue(country.city)};;${escapeVCardValue(country.postalCode)};${escapeVCardValue(country.country)}`,
    ),
    `URL:${publicCardUrl}`,
    "END:VCARD",
  ].join("\r\n");
}
