export const cs = {
  siteDescription:
    "Hudební festival amatérských kapel z Loun a okolí. Poslední květnový víkend v lounské Stromovce.",
  nav: {
    label: "Hlavní menu",
    home: "Antikotel, úvodní stránka",
    lineup: "Line-up",
    program: "Program",
    about: "O festivalu",
    bands: "Pro kapely",
    info: "Info",
    tickets: "Vstupenky",
    otherLanguage: "English version",
    openMenu: "Menu",
  },
  home: {
    loading: "Načítání webu",
    buyTickets: "Koupit vstupenky",
    bandCount: (bands: number) => `${bands} kapel ve třech dnech`,
    fullLineup: "Celý line-up",
    moreBands: (bands: number) => `a dalších ${bands} kapel`,
    kids: "Dětský program",
    kidsButton: "Kdy to začíná",
    kidsPhotos: "Fotky z dětského programu",
    faq: "Než vyrazíš",
  },
  lineup: {
    title: "Line-up",
  },
  program: {
    title: "Program",
    day: "Den",
  },
  tickets: {
    title: "Vstupné",
  },
  about: {
    title: "O festivalu",
    photos: {
      eveningConcert: "Večerní koncert na hlavní stagi Antikotelu, pohled z publika",
      singer: "Zpěvák s rozpaženýma rukama na pódiu",
      bandsOnStage: "Kapely a lidé z publika společně na pódiu se zdviženýma rukama",
      japaneseGuests: "Pořadatelé a hosté z Japonska drží na pódiu japonskou a českou vlajku",
    },
  },
  bands: {
    title: "Informace pro\u00A0kapely",
    intro:
      "Aby kapela mohla regulerně hrát na Antikotli, měla by splňovat následujících několik důležitých podmínek:",
    rules: {
      showUp:
        "Hlavní, resp. zásadní podmínkou je, aby kapela přišla. Kapely, co\u00A0nepřijdou, nebudou hrát.",
      local: "Alespoň jeden člen kapely bydlí v\u00A0Lounech.",
      ownSongs: "Kapela má svůj vlastní repertoár. Výjimka potvrzuje pravidlo.",
    },
    contact: "Chcete-li si zahrát na Antikotli, napište nám prosím na",
    instruments: "Nástroje si vezměte vlastní, komba kytarový berte taky svoje.",
  },
  footer: {
    contact: "Kontakt",
    partners: "Partneři",
    note: "Změna programu vyhrazena.",
    terms: "Obchodní podmínky",
    privacy: "Ochrana osobních údajů",
  },
};

export type Texts = typeof cs;
