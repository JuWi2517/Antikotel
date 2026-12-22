import type { Texts } from "./cs";

export const en: Texts = {
  siteDescription:
    "A music festival for amateur bands from Louny and nearby. The last weekend of May at Stromovka in Louny, Czech Republic.",
  nav: {
    label: "Main menu",
    home: "Antikotel, home page",
    lineup: "Line-up",
    program: "Program",
    about: "About",
    bands: "For bands",
    info: "Info",
    tickets: "Tickets",
    otherLanguage: "Česká verze",
    openMenu: "Menu",
  },
  home: {
    loading: "Loading the website",
    buyTickets: "Buy tickets",
    bandCount: (bands) => `${bands} bands in three days`,
    fullLineup: "Full line-up",
    moreBands: (bands) => `and ${bands} more bands`,
    kids: "Kids program",
    kidsButton: "When it starts",
    kidsPhotos: "Photos from the kids program",
    faq: "Before you go",
  },
  lineup: {
    title: "Line-up",
  },
  program: {
    title: "Program",
    day: "Day",
  },
  tickets: {
    title: "Tickets",
  },
  about: {
    title: "About",
    photos: {
      eveningConcert: "Evening concert on the main Antikotel stage, seen from the audience",
      singer: "A singer with his arms spread wide on stage",
      bandsOnStage: "Bands and people from the audience on stage together with their hands up",
      japaneseGuests:
        "Organisers and guests from Japan holding a Japanese and a Czech flag on stage",
    },
  },
  bands: {
    title: "Info for\u00A0bands",
    intro: "For a band to properly play at Antikotel, it should meet a few important conditions:",
    rules: {
      showUp:
        "The main, in fact essential, condition is that the band shows up. Bands that don’t come won’t play.",
      local: "At least one member of the band lives in\u00A0Louny.",
      ownSongs: "The band has its own songs. The exception proves the rule.",
    },
    contact: "If you want to play at Antikotel, please write to us at",
    instruments: "Bring your own instruments, and your own guitar amps too.",
  },
  footer: {
    contact: "Contact",
    partners: "Partners",
    note: "The program may change.",
    terms: "Terms and conditions",
    privacy: "Privacy policy",
  },
};
