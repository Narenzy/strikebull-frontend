import type { Metadata } from "next";

import MoreInfo from "@/components/MoreInfo/MoreInfo";

export const metadata: Metadata = {
  title: "Über unseren Club",
  description:
    "Erfahre mehr über den Strikebull MMA Club in Chur, unsere Philosophie, unser Training und die Menschen hinter dem Club.",

  alternates: {
    canonical: "/more-info",
  },

  openGraph: {
    title: "Über unseren Club | Strikebull MMA Club",
    description:
      "Lerne den Strikebull MMA Club in Chur, unsere Philosophie und unseren Trainingsansatz kennen.",
    url: "https://strikebull.ch/more-info",
    siteName: "Strikebull MMA Club",
    locale: "de_CH",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Über unseren Club | Strikebull MMA Club",
    description:
      "Lerne den Strikebull MMA Club in Chur und unsere Trainingsphilosophie kennen.",
  },
};

export default function MoreInfoPage() {
  return <MoreInfo />;
}
