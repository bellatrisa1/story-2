import type { Art, Leaf } from "./edition";
import { readManuscript, winter } from "./manuscript";

const manuscript = readManuscript("den-allra-basta-julklappen.txt");

const scenes = {
  verkstaden: "Ellie kikar in i pappas verkstad. Julklappen ligger dold under ett linnetyg.",
  haren: "Den vita haren ger Ellie sin finaste morot i den snötäckta skogen.",
  skrinet: "Trollet ger Ellie ett snidat furuskrin. Den lilla röda blomman lyser vid eldstaden.",
  kalaset: "Skogens vänner firar jul i stugan. Ekorrarna sjunger och ugglan håller vingarna för öronen.",
  teckningarna: "Ellie ger pappa skrinet med sina teckningar, en gyllene nöt, en silverfjäder och en rönnkvist.",
  trahuset: "Ellie lyfter av linnetyget och upptäcker det lilla röda trähuset med snidade figurer.",
  leksaksstjarnan: "Stjärnornas väktare tänder ett gyllene ljus i leksakshusets fönster och en stjärna ovanför skorstenen.",
  norrskenet: "Pappa håller Ellie i famnen på farstutrappan medan gröna och gyllene band rör sig över vinterhimlen.",
  somnen: "Pappa bäddar varsamt ner Ellie. En stjärna lyser utanför fönstret.",
};

function illustration(scene: keyof typeof scenes, treatment: Art["treatment"] = "plate"): Leaf {
  return { kind: "art", art: { id: `julklapp-${scene}`, alt: scenes[scene], treatment } };
}

export const giftStory = manuscript.complete([
  winter("saga-7", { kind: "chapter", number: 7 }, illustration("verkstaden")),
  winter("julklapp-tva-hemligheter", manuscript.through(6, { opening: true }), manuscript.through(12)),
  winter("julklapp-harens-gava", manuscript.through(19), illustration("haren")),
  winter("julklapp-trollets-skrin", illustration("skrinet"), manuscript.through(29)),
  winter("julklapp-julaftonskvall", manuscript.through(37), illustration("kalaset")),
  winter("julklapp-det-roda-bandet", manuscript.through(46), manuscript.through(55)),
  winter("julklapp-minnena", illustration("teckningarna"), manuscript.through(63)),
  winter("julklapp-trahuset", manuscript.through(72), illustration("trahuset")),
  winter("julklapp-en-lysande-stjarna", manuscript.through(81), illustration("leksaksstjarnan")),
  winter("julklapp-pa-farstutrappan", manuscript.through(89), manuscript.through(99)),
  winter("julklapp-norrskenet", illustration("norrskenet", "bleed")),
  winter("julklapp-tva-stjarnor", manuscript.through(105), illustration("somnen")),
  winter("julklapp-slut", manuscript.through(108, {
    centered: true,
    vignette: { id: "julklapp-vinjett", alt: "Ett litet rött trähus med gyllene fönster och en stjärna ovanför skorstenen." },
  })),
]);
