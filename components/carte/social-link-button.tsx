import { Link as LinkIcon } from "lucide-react";

type SocialLinkButtonProps = {
  label: string;
  url: string;
};

export default function SocialLinkButton({ label, url }: SocialLinkButtonProps) {
  if (!url) {
    return (
      <button
        type="button"
        disabled
        className="button button-secondary w-full gap-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <LinkIcon aria-hidden="true" className="size-4" />
        {label} bientôt disponible
      </button>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="button button-secondary w-full gap-2"
    >
      <LinkIcon aria-hidden="true" className="size-4" />
      {label}
    </a>
  );
}
