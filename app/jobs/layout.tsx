import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jobs et candidatures spontanées",
  description:
    "Rejoignez EC MOVE AUTO : déposez une candidature spontanée dans le convoyage automobile, les opérations logistiques ou les partenariats.",
  alternates: {
    canonical: "https://www.ecmoveauto.com/jobs",
  },
};

export default function JobsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
