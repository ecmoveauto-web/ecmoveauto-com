type WalletButtonsProps = {
  googleWalletEnabled: boolean;
  appleWalletEnabled: boolean;
};

export default function WalletButtons({
  googleWalletEnabled,
  appleWalletEnabled,
}: WalletButtonsProps) {
  return (
    <div className="flex flex-col gap-3">
      <WalletButton
        enabled={googleWalletEnabled}
        href="/carte/wallet/google"
        label="Ajouter à Google Wallet"
        unavailableLabel="Google Wallet bientôt disponible"
      />
      <WalletButton
        enabled={appleWalletEnabled}
        href="/carte/wallet/apple"
        label="Ajouter à Apple Wallet"
        unavailableLabel="Apple Wallet bientôt disponible"
      />
    </div>
  );
}

type WalletButtonProps = {
  enabled: boolean;
  href: string;
  label: string;
  unavailableLabel: string;
};

function WalletButton({ enabled, href, label, unavailableLabel }: WalletButtonProps) {
  if (!enabled) {
    return (
      <span className="button button-secondary w-full cursor-not-allowed opacity-60">
        {unavailableLabel}
      </span>
    );
  }

  return (
    <a href={href} className="button button-secondary w-full">
      {label}
    </a>
  );
}
