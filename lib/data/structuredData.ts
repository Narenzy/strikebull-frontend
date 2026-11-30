export const sportsClubSchema = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  "@id": "https://strikebull.ch/#sportsclub",

  name: "Strikebull MMA Club",

  description:
    "MMA-Training in Chur für Einsteiger und Fortgeschrittene. Professionelles Training in Mixed Martial Arts.",

  url: "https://strikebull.ch",

  image: "https://strikebull.ch/opengraph-image.png",

  telephone: "+41799032532",
  email: "info@strikebull.ch",

  address: {
    "@type": "PostalAddress",
    streetAddress: "Masanserstrasse 205",
    postalCode: "7000",
    addressLocality: "Chur",
    addressRegion: "Graubünden",
    addressCountry: "CH",
  },

  hasMap:
    "https://www.google.com/maps/search/?api=1&query=Masanserstrasse+205+7000+Chur",

  sport: "Mixed Martial Arts",
};
