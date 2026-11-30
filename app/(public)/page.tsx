import type { Metadata } from "next";

import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Programs from "@/components/Programs/Programs";
import Benefits from "@/components/Benefits/Benefits";
import Team from "@/components/Team/Team";
import Classes from "@/components/Classes/Classes";
import Pricing from "@/components/Pricing/Pricing";
import FreeTrial from "@/components/FreeTrial/FreeTrial";
import Contacts from "@/components/Contacts/Contacts";
import { sportsClubSchema } from "@/lib/data/structuredData";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Strikebull MMA Club Chur – MMA & Kampfsport",
    description:
      "MMA-Training in Chur für Einsteiger und Fortgeschrittene. Jetzt kostenloses Probetraining buchen.",
    url: "https://strikebull.ch",
    siteName: "Strikebull MMA Club",
    locale: "de_CH",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(sportsClubSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <About />
      <Programs />
      <Benefits />
      <Team />
      <Classes />
      <FreeTrial />
      <Pricing />
      <Contacts />
    </>
  );
}
