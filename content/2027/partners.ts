import type { StaticImageData } from "next/image";
import type { Localized } from "../types";
import adart from "./images/partners/adart.png";
import axomSign from "./images/partners/axom-sign.png";
import caramell from "./images/partners/caramell.png";
import ekohold from "./images/partners/ekohold.png";
import ekonomAgServis from "./images/partners/ekonom-ag-servis.png";
import gbr from "./images/partners/gbr.png";
import kinoSvet from "./images/partners/kino-svet.png";
import knihovnaLouny from "./images/partners/knihovna-louny.png";
import louny from "./images/partners/louny.png";
import lunovrat from "./images/partners/lunovrat.png";
import optikaSimanek from "./images/partners/optika-simanek.png";
import pavepro from "./images/partners/pavepro.png";
import pikolaLuxor from "./images/partners/pikola-luxor.png";
import sfera from "./images/partners/sfera.png";
import sikaReality from "./images/partners/sika-reality.png";
import skaldCoffee from "./images/partners/skald-coffee.png";
import stavum from "./images/partners/stavum.png";
import stromovka from "./images/partners/stromovka.png";
import usteckyKraj from "./images/partners/ustecky-kraj.png";
import viakontrol from "./images/partners/viakontrol.png";
import wtServis from "./images/partners/wt-servis.png";
import xzone from "./images/partners/xzone.png";

type Partner = {
  name: string;
  url?: string;
  logo?: StaticImageData;
};

export const partnersIntro: Localized = {
  cs: "Bez nich by se Antikotel neobešel. Děkujeme!",
  en: "Antikotel couldn’t happen without them. Thank you!",
};

export const partnersContact: Localized = {
  cs: "Chcete Antikotel podpořit? Napište nám na",
  en: "Would you like to support Antikotel? Write to us at",
};

// A partner without a url isn't clickable, one without a logo shows its name instead.
export const partners: Partner[] = [
  { name: "Adart", url: "https://www.adart-reklama.cz/", logo: adart },
  { name: "Axom Sign", url: "https://www.axomsign.cz/", logo: axomSign },
  { name: "Caramell hotel & café", url: "https://www.caramell.cz/", logo: caramell },
  { name: "Ekohold", url: "https://www.ekohold.cz/", logo: ekohold },
  { name: "Ekonom AG servis", logo: ekonomAgServis },
  { name: "Galerie Benedikta Rejta", url: "https://www.gbr.cz/", logo: gbr },
  { name: "Kino Svět", url: "https://www.kinolouny.cz/", logo: kinoSvet },
  { name: "Město Louny", url: "https://www.mulouny.cz/", logo: louny },
  { name: "Městská knihovna Louny", url: "https://www.mkl.cz/", logo: knihovnaLouny },
  { name: "Optika Šimánek", url: "https://optikasimanek.cz/", logo: optikaSimanek },
  { name: "Pavepro", url: "https://pavepro.cz/", logo: pavepro },
  { name: "Pikola-Luxor", logo: pikolaLuxor },
  { name: "Sféra", url: "https://www.sferalouny.cz/", logo: sfera },
  { name: "Sika Reality", url: "https://www.sikareality.cz/", logo: sikaReality },
  { name: "Skáld Coffee", logo: skaldCoffee },
  { name: "Stavum", logo: stavum },
  { name: "Spolek Lunovrat", logo: lunovrat },
  { name: "Restaurace Stromovka", logo: stromovka },
  { name: "Ústecký kraj", url: "https://www.kr-ustecky.cz/", logo: usteckyKraj },
  { name: "Viakontrol", url: "https://www.viakontrol.cz/", logo: viakontrol },
  { name: "WT servis", url: "https://www.wtservis.cz/", logo: wtServis },
  { name: "Xzone", url: "https://www.xzone.cz/", logo: xzone },
];