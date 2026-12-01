interface LegalInfo {
  clubName: string;
  legalName: string;
  legalForm: string;
  representative: string;

  address: {
    street: string;
    postalCode: string;
    city: string;
    canton: string;
    country: string;
  };

  email: string;
  phone: string;

  uid: string;
  commercialRegister: string;
}

export const legalInfo: LegalInfo = {
  clubName: "Strikebull MMA Club",
  legalName: "[Offizieller Name]",
  legalForm: "",
  representative: "[Vorname und Nachname]",

  address: {
    street: "[Strasse und Hausnummer]",
    postalCode: "[PLZ]",
    city: "Chur",
    canton: "Graubünden",
    country: "Schweiz",
  },

  email: "",
  phone: "",

  uid: "",
  commercialRegister: "",
};
