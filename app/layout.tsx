import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EC MOVE AUTO | Convoyage automobile premium",
  description:
    "EC MOVE AUTO – Convoyage automobile professionnel au Luxembourg et à travers l'Europe.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${montserrat.variable} antialiased`}
    >
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
