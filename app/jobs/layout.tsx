import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Jobs | Candidatures EC MOVE AUTO" },
  description: "Rejoignez EC MOVE AUTO : présentez votre profil pour de futures missions de convoyage automobile au Luxembourg.",
  alternates: { canonical: "/jobs" },
  openGraph: {
    type: "website",
    url: "https://www.ecmoveauto.com/jobs",
    title: "Jobs | Candidatures EC MOVE AUTO",
    description: "Présentez votre profil pour de futures missions de convoyage automobile au Luxembourg.",
    locale: "fr_LU",
  },
  twitter: { card: "summary_large_image", title: "Jobs | EC MOVE AUTO", description: "Candidatures spontanées pour de futures missions de convoyage automobile." },
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
