import type { Art, Leaf, Spread } from "./edition";
import { readManuscript } from "./manuscript";

const manuscript = readManuscript("ellie-och-de-sju-blommornas-fest.txt");

const scenes = {
  tartan: "Ellie har sin lilla korg redo medan pappa förbereder jordgubbstårtan i stugan.",
  blomman: "Ellie hittar blomman med sju kronblad och en gyllene droppe under björken.",
  trollet: "Tre smultronplantor har vuxit upp i trollets skägg. Pappa sträcker sig efter ett bär.",
  humlan: "Hovmusikern, en liten humla med fiol, flyger fram till Ellie och pappa.",
  drottningen: "Sommarängens drottning sitter på en tron av vita liljor i sitt slott av gräs och kronblad.",
  ringdansen: "Ellie och pappa dansar med blomsterälvorna medan humlan dirigerar orkestern.",
  planteringen: "Ellie planterar den sjufärgade blomman vid björkens rötter och drottningen sjunger.",
  grodan: "Paddan med lönnlövskronan visar hur man hoppar i ringen vid midsommarstången.",
  trappan: "Ellie vilar huvudet mot pappas axel på trappan i den ljusa sommarskymningen.",
  ormbunken: "Ormbunksblomman lyser gyllene bland bladen i midnattsskogen.",
};

function illustration(scene: keyof typeof scenes, treatment: Art["treatment"] = "plate"): Leaf {
  return { kind: "art", art: { id: `midsommar-${scene}`, alt: scenes[scene], treatment } };
}

function summer(id: string, ...leaves: Spread["leaves"]): Spread {
  return { id, season: "summer", leaves };
}

export const midsummerStory = manuscript.complete([
  summer("saga-9", { kind: "chapter", number: 9 }, illustration("tartan")),
  summer("midsommar-den-ljusa-natten", manuscript.through(5, { opening: true }), manuscript.through(13)),
  summer("midsommar-sju-kronblad", manuscript.through(23), illustration("blomman")),
  summer("midsommar-blommor-overallt", manuscript.through(31), manuscript.through(38)),
  summer("midsommar-smultron-i-skagget", illustration("trollet"), manuscript.through(44)),
  summer("midsommar-hovmusikern", manuscript.through(51), illustration("humlan")),
  summer("midsommar-slottet", manuscript.through(60), illustration("drottningen")),
  summer("midsommar-inbjudan", manuscript.through(67), manuscript.through(76)),
  summer("midsommar-ringdansen", illustration("ringdansen", "bleed")),
  summer("midsommar-sommarvisan", manuscript.through(83), illustration("planteringen")),
  summer("midsommar-kring-stangen", manuscript.through(86), manuscript.through(91)),
  summer("midsommar-paddans-grodhopp", manuscript.through(95), illustration("grodan")),
  summer("midsommar-sommarskymningen", illustration("trappan"), manuscript.through(104)),
  summer("midsommar-ormbunksblomman", manuscript.through(109), illustration("ormbunken")),
  summer("midsommar-slut", manuscript.through(112, {
    centered: true,
    vignette: { id: "midsommar-vinjett", alt: "En torkad prästkrage i pappas skjortficka, med en liten gyllene gnista." },
  })),
]);
