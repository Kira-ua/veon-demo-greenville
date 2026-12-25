// Client channels and shared notes. Facts: veon/client.json.
export const note = {
  section: "Розділ у розробці",
  external: "Перехід з'явиться в повній версії",
};

const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const offices = {
  lviv: {
    city: "Львів", tel: "+38 (032) 23-23-800", telHref: "tel:+380322323800", mail: "office@greenville.ua",
    address: "вул. Княгині Ольги, 100Б", map: map("Львів, вулиця Княгині Ольги, 100Б"),
  },
  warsaw: {
    city: "Варшава", tel: "+48 (22) 39-43-453", telHref: "tel:+48223943453", mail: "office@greenville-group.pl",
    address: "вул. Проста, 67, пов. 16", map: map("Warszawa, ul. Prosta 67"),
  },
};

export const nav = [
  { href: "#energy", label: "Енергетика" },
  { href: "#deals", label: "Угоди" },
  { href: "#cycle", label: "Як працюємо" },
  { href: "#housing", label: "Нерухомість" },
  { href: "#contacts", label: "Контакти" },
];

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/group-of-companies-greenville/" },
  { label: "Facebook", href: "https://www.facebook.com/greenville.ua/" },
  { label: "Instagram", href: "https://www.instagram.com/greenville_lviv/" },
  { label: "YouTube", href: "https://www.youtube.com/@greenville_ua" },
  { label: "TikTok", href: "https://www.tiktok.com/@greenville_lviv" },
];

/** Keeps one- and two-letter words with the next word and figures with their unit. */
export const nb = (s: string) =>
  s.replace(/(^|[\s(«])([А-Яа-яІіЇїЄєҐґ]{1,2}) (?=\S)/g, "$1$2\u00A0").replace(/(\d) (?=\S)/g, "$1\u00A0").replace(/, (?=\d)/g, ",\u00A0").replace(/(Усі(?: житлові)?) (секції) (?=\S)/g, (m) => m.replace(/ /g, "\u00A0")).replace(/ —/g, "\u00A0—");
