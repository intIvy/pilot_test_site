// Faux catalog mirroring halebob.no product structure.
// SKUs and slugs match the real product URLs so the widget scraper
// keys on the same identifiers you'll see in production.

export const products = {
  "kjoler-Aoife-65AT610A-Pink-PNK": {
    slug: "kjoler-Aoife-65AT610A-Pink-PNK",
    sku: "65AT610A",
    name: "Aoife",
    color: "Pink",
    colorCode: "PNK",
    subtitle: "Dress",
    category: "Kjoler",
    categorySlug: "kjoler",
    price: "4 699 kr",
    images: [
      "https://cdn.sanity.io/images/dpb2a81f/production/8c63d6cfe6970562520a3d7b8a5aa74237912909-800x1200.jpg?q=100&auto=format",
      "https://cdn.sanity.io/images/dpb2a81f/production/7b9501ef48118b972082d76f9131c556bf8585ac-800x1200.jpg?q=100&auto=format",
      "https://cdn.sanity.io/images/dpb2a81f/production/9d41a491104e91c40439ecb880d4f8a8ba62721a-800x1200.jpg?q=100&auto=format",
      "https://cdn.sanity.io/images/dpb2a81f/production/5f76a4f4fdace3899eec923aa97f8c81db049749-799x1200.jpg?q=100&auto=format",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    accordions: {
      Egenskaper:
        "V-hals midikjole med figurnær passform. Kort ermer og skjult glidelås i siden. Modellen er 178 cm og bruker størrelse S.",
      Materialer: "95% Viskose, 5% Elastan. For: 100% Polyester.",
      "Mål":
        "Størrelse S: Bryst 88 cm, Midje 70 cm, Hofte 96 cm, Lengde fra skulder 118 cm.",
      Vaskeanvisninger: "Håndvask kaldt. Ikke blek. Henges til tørk. Stryk på lav varme.",
    },
    sizeChart: {
      headers: ["Størrelse", "Bryst (cm)", "Midje (cm)", "Hofte (cm)"],
      rows: [
        ["XS", "82", "64", "90"],
        ["S", "86", "68", "94"],
        ["M", "90", "72", "98"],
        ["L", "95", "77", "103"],
        ["XL", "101", "83", "109"],
      ],
    },
  },

  "skjort-Ambrosia-63EP420A-White-WHT": {
    slug: "skjort-Ambrosia-63EP420A-White-WHT",
    sku: "63EP420A",
    name: "Ambrosia",
    color: "White",
    colorCode: "WHT",
    subtitle: "Skirt",
    category: "Skjørt",
    categorySlug: "skjort",
    price: "2 899 kr",
    images: [
      "https://cdn.sanity.io/images/dpb2a81f/production/8c63d6cfe6970562520a3d7b8a5aa74237912909-800x1200.jpg?q=100&auto=format",
      "https://cdn.sanity.io/images/dpb2a81f/production/7b9501ef48118b972082d76f9131c556bf8585ac-800x1200.jpg?q=100&auto=format",
      "https://cdn.sanity.io/images/dpb2a81f/production/9d41a491104e91c40439ecb880d4f8a8ba62721a-800x1200.jpg?q=100&auto=format",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    accordions: {
      Egenskaper:
        "A-lineskjørt i midilengde med høyt liv. Løs passform nedover. Elastisk lin i bakre linning. Modellen er 176 cm og bruker størrelse S.",
      Materialer: "100% Lin.",
      "Mål":
        "Størrelse S: Midje 68 cm, Hofte 98 cm, Lengde 82 cm.",
      Vaskeanvisninger: "Maskinvask 30°C skånsom. Ikke tørketrommel. Stryk på middels varme.",
    },
    sizeChart: {
      headers: ["Størrelse", "Midje (cm)", "Hofte (cm)"],
      rows: [
        ["XS", "64", "94"],
        ["S", "68", "98"],
        ["M", "72", "102"],
        ["L", "77", "107"],
        ["XL", "83", "113"],
      ],
    },
  },

  "jeans-Blake-ODEN510B-Black-BLK": {
    slug: "jeans-Blake-ODEN510B-Black-BLK",
    sku: "ODEN510B",
    name: "Blake",
    color: "Black",
    colorCode: "BLK",
    subtitle: "Jeans",
    category: "Jeans",
    categorySlug: "jeans",
    price: "3 299 kr",
    images: [
      "https://cdn.sanity.io/images/dpb2a81f/production/8c63d6cfe6970562520a3d7b8a5aa74237912909-800x1200.jpg?q=100&auto=format",
      "https://cdn.sanity.io/images/dpb2a81f/production/7b9501ef48118b972082d76f9131c556bf8585ac-800x1200.jpg?q=100&auto=format",
      "https://cdn.sanity.io/images/dpb2a81f/production/9d41a491104e91c40439ecb880d4f8a8ba62721a-800x1200.jpg?q=100&auto=format",
    ],
    // Jeans use numeric waist sizing — tests your parser's size_system handling
    sizes: ["24", "25", "26", "27", "28", "29", "30", "31", "32"],
    accordions: {
      Egenskaper:
        "Skinny jeans med høyt liv og ankellengde. Figurnær passform med god stretch. Modellen er 177 cm og bruker størrelse 27.",
      Materialer: "92% Bomull, 6% Polyester, 2% Elastan.",
      "Mål":
        "Størrelse 27: Midje 68 cm, Hofte 92 cm, Innsømlengde 71 cm.",
      Vaskeanvisninger: "Vrenges før vask. Maskinvask 30°C. Ikke blek.",
    },
    sizeChart: {
      headers: ["Størrelse", "Midje (cm)", "Hofte (cm)", "Innsøm (cm)"],
      rows: [
        ["24", "60", "84", "71"],
        ["25", "62", "86", "71"],
        ["26", "65", "89", "71"],
        ["27", "68", "92", "71"],
        ["28", "71", "95", "71"],
        ["29", "74", "98", "71"],
        ["30", "77", "101", "71"],
        ["31", "80", "104", "71"],
        ["32", "83", "107", "71"],
      ],
    },
  },
};

export const menuLinks = [
  { label: "Kjoler", slug: "kjoler-Aoife-65AT610A-Pink-PNK" },
  { label: "Skjørt", slug: "skjort-Ambrosia-63EP420A-White-WHT" },
  { label: "Jeans", slug: "jeans-Blake-ODEN510B-Black-BLK" },
];
