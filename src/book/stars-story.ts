import type { Art, Leaf } from "./edition";
import { readManuscript, winter } from "./manuscript";

const manuscript = readManuscript("de-forlorade-stjarnornas-vaktare.txt");

const scenes = {
  stugan: "Den röda stugan vid den snötäckta skogen under vinterns längsta natt.",
  trappan: "Ellie och pappa går uppför den knarrande trappan mot ett blått ljus.",
  vinden: "En genomskinlig väktare med silvermoln kring huvudet svävar på vinden med en tom lykta.",
  lyktan: "Pappa snickrar en björklykta och Ellie pryder den med små stjärnor.",
  stenen: "En tomte visar Ellie stenen med den silvervita lågan utanför det öppna fönstret.",
  undret: "Björklyktan flammar upp, gyllene stjärnbilder lyser på väggarna och väktaren strålar.",
  hemstjarnan: "Väktaren flyger med lyktan ovanför stugan, där en ny silverstjärna lyser.",
};

function illustration(scene: keyof typeof scenes, treatment: Art["treatment"] = "plate"): Leaf {
  return { kind: "art", art: { id: `stjarnor-${scene}`, alt: scenes[scene], treatment } };
}

export const starsStory = manuscript.complete([
  winter("saga-3", { kind: "chapter", number: 3 }, illustration("stugan")),
  winter("stjarnor-langsta-natten", manuscript.through(10, { opening: true }), illustration("trappan")),
  winter("stjarnor-pa-vinden", manuscript.through(20), illustration("vinden")),
  winter("stjarnor-det-forlorade-ljuset", manuscript.through(26), manuscript.through(30)),
  winter("stjarnor-bjorklyktan", illustration("lyktan"), manuscript.through(35)),
  winter("stjarnor-silvermanen", manuscript.through(43), illustration("stenen")),
  winter("stjarnor-undret", illustration("undret", "bleed")),
  winter("stjarnor-en-onskan", manuscript.through(49), manuscript.through(55)),
  winter("stjarnor-vagen-hem", illustration("hemstjarnan"), manuscript.through(62)),
  winter("stjarnor-slut", manuscript.through(65, {
    centered: true,
    vignette: { id: "stjarnor-vinjett", alt: "En liten björklykta med bärnstensfärgat glas och en silvervit låga." },
  })),
]);
