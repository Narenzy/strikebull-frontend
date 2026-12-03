import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Roboto } from "next/font/google";
import { Toaster } from "sonner";

import "modern-normalize/modern-normalize.css";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://strikebull.ch"),

  title: {
    default: "Strikebull MMA Club Chur – MMA & Kampfsport",
    template: "%s | Strikebull MMA Club",
  },

  description:
    "MMA-Training in Chur für Einsteiger und Fortgeschrittene. Entdecke den Strikebull MMA Club und melde dich für ein kostenloses Probetraining an.",

  applicationName: "Strikebull MMA Club",

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "Strikebull MMA Club Chur – MMA & Kampfsport",

    description:
      "MMA-Training in Chur für Einsteiger und Fortgeschrittene. Jetzt kostenloses Probetraining buchen.",

    siteName: "Strikebull MMA Club",
    locale: "de_CH",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Strikebull MMA Club Chur – MMA & Kampfsport",

    description:
      "MMA-Training in Chur. Jetzt kostenloses Probetraining buchen.",
  },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="de-CH" className={`${inter.variable} ${roboto.variable}`}>
      <body>
        {children}

        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
