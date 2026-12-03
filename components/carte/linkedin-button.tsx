import { Link as LinkIcon } from "lucide-react";
import { businessCard } from "@/lib/business-card";

export default function LinkedInButton() {
  const { linkedinUrl } = businessCard;

  if (!linkedinUrl) {
    return (
      <button
        type="button"
        disabled
        className="button button-secondary w-full gap-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <LinkIcon aria-hidden="true" className="size-4" />
        LinkedIn bientôt disponible
      </button>
    );
  }

  return (
    <a
      href={linkedinUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="button button-secondary w-full gap-2"
    >
      <LinkIcon aria-hidden="true" className="size-4" />
      LinkedIn
    </a>
  );
}
