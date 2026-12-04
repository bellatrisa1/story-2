import type { Art, Leaf } from "./edition";
import { readManuscript, winter } from "./manuscript";

const manuscript = readManuscript("alldeles-for-manga-gaster.txt");

const scenes = {
  lunch: "Pappa och Ellie i köket med potatissoppa, bröd och lingonsylt.",
  haren: "Ellie i röd mössa sitter på huk framför en vit hare under en snöig gran.",
  troskeln: "Ellie står på tröskeln med haren och de många skogsgästerna. Pappa tittar förvånat på björnen.",
  bordet: "Pappa och skogens djur hjälps åt att bygga ett långt bord på gården.",
  duken: "Skogstomten knackar med en träsked på bordet, täckt av en vit duk med silverbroderier.",
  kalaset: "I skymningen äter Ellie, pappa och skogsgästerna vid det långa bordet, fyllt av varm mat och bröd.",
  trappan: "Ellie lutar sig mot pappas axel på farstutrappan. Det långa bordet står kvar i den månbelysta gården.",
};

function illustration(scene: keyof typeof scenes, treatment: Art["treatment"] = "plate"): Leaf {
  return { kind: "art", art: { id: `gaster-${scene}`, alt: scenes[scene], treatment } };
}

export const guestsStory = manuscript.complete([
  winter("saga-2", { kind: "chapter", number: 2 }, illustration("lunch")),
  winter("gaster-inbjudan", manuscript.through(7, { opening: true }), illustration("haren")),
  winter("gaster-ryktet", manuscript.through(16), illustration("troskeln")),
  winter("gaster-en-enda-van", manuscript.through(23), manuscript.through(28)),
  winter("gaster-ett-storre-bord", illustration("bordet"), manuscript.through(33)),
  winter("gaster-den-magiska-duken", manuscript.through(37), illustration("duken")),
  winter("gaster-kalaset", illustration("kalaset", "bleed")),
  winter("gaster-skogstomtens-ord", manuscript.through(42), manuscript.through(46)),
  winter("gaster-nasta-sondag", illustration("trappan"), manuscript.through(54, {
    vignette: { id: "gaster-vinjett", alt: "En vit hare kikar fram bakom en gran i månljuset." },
  })),
]);
