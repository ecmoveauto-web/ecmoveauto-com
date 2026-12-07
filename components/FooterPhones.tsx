import { businessCard, toTelHref } from "@/lib/business-card";

export default function FooterPhones() {
  return (
    <ul className="footer-phones">
      {businessCard.countries.map((country) => (
        <li key={country.label}>
          <span aria-hidden="true">{country.flag}</span> {country.label} :{" "}
          <a href={toTelHref(country.phone.international)}>
            {country.phone.display}
          </a>
        </li>
      ))}
    </ul>
  );
}
