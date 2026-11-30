import type { Metadata } from "next";

import MoreInfo from "@/components/MoreInfo/MoreInfo";

export const metadata: Metadata = {
  title: "Über unseren MMA Club in Chur",

  description:
    "Erfahre mehr über den Strikebull MMA Club in Chur, unsere Trainingsphilosophie, unsere Trainer und die Menschen hinter dem Club.",

  alternates: {
    canonical: "/more-info",
  },

  openGraph: {
    title: "Über unseren MMA Club in Chur | Strikebull MMA Club",

    description:
      "Lerne den Strikebull MMA Club in Chur, unser Team und unsere Trainingsphilosophie kennen.",

    url: "/more-info",
    siteName: "Strikebull MMA Club",
    locale: "de_CH",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Über unseren MMA Club in Chur | Strikebull MMA Club",

    description: "Lerne unser Team und unsere Trainingsphilosophie kennen.",
  },
};

export default function MoreInfoPage() {
  return <MoreInfo />;
}
