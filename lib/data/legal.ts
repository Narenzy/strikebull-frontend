interface BoardMember {
  name: string;
  role: string;
}

interface LegalInfo {
  clubName: string;
  legalName: string;
  legalForm: string;

  address: {
    street: string;
    postalCode: string;
    city: string;
    canton: string;
    country: string;
  };

  email: string;
  phone: string;
  website: string;

  board: BoardMember[];
  representatives: string[];

  privacy: {
    contactPerson: string;
    email: string;
    phone: string;
  };

  uid: string;
  commercialRegister: string;
}

export const legalInfo: LegalInfo = {
  clubName: "Strikebull MMA",
  legalName: "STRIKEBULL MMA CLUB",
  legalForm: "Verein",

  address: {
    street: "Kirchgasse 50",
    postalCode: "7000",
    city: "Chur",
    canton: "Graubünden",
    country: "Schweiz",
  },

  email: "info@strikebull.ch",
  phone: "+41 79 903 25 32",
  website: "https://strikebull.ch",

  board: [
    {
      name: "Andreas Louis Imhof",
      role: "Vereinspräsident",
    },
    {
      name: "Dmytro Chernenko",
      role: "Vizepräsident und Cheftrainer",
    },
    {
      name: "Siuzanna Chernenko",
      role: "Kassierin",
    },
  ],

  representatives: [
    "Andreas Louis Imhof",
    "Dmytro Chernenko",
    "Siuzanna Chernenko",
  ],

  privacy: {
    contactPerson: "Dmytro Chernenko",
    email: "info@strikebull.ch",
    phone: "+41 79 903 25 32",
  },

  uid: "",
  commercialRegister: "",
};
