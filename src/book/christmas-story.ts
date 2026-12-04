import type { Art, Leaf } from "./edition";
import { readManuscript, winter } from "./manuscript";

const manuscript = readManuscript("ellie-och-jakten-pa-jultomten.txt");

const scenes = {
  stjarnan: "Jultomten går genom den snötäckta skogen med sin julklappssäck under julnattens första stjärna.",
  strumporna: "Ellie frågar om jultomten medan pappa hänger upp julstrumporna vid spisen.",
  ugglan: "Ellie lyssnar på den gamla ugglan under en snöig gran.",
  fallan: "Ellie spänner röda band med silverbjällror mellan stolarna och lägger ut ett spår av pepparkakor.",
  pepparkakan: "Pappa håller en halväten pepparkaka. Ett rött band hänger från toffeln och silverbjällrorna har fastnat på hans axel.",
  asken: "Ellie lägger sitt pepparkakshjärta, en tallkotte och en teckning i en liten träask. Pappa har ett rött band redo.",
  farstun: "Jultomten betraktar Ellies teckning på farstutrappan. Bredvid julklappen står en skål gröt med en klick smör.",
  bjallran: "Ellie håller silverbjällran intill bröstet medan pappa läser jultomtens lapp.",
};

function illustration(scene: keyof typeof scenes, treatment: Art["treatment"] = "plate"): Leaf {
  return { kind: "art", art: { id: `jul-${scene}`, alt: scenes[scene], treatment } };
}

export const christmasStory = manuscript.complete([
  winter("saga-6", { kind: "chapter", number: 6 }, illustration("stjarnan")),
  winter("jul-forsta-stjarnan", manuscript.through(4, { opening: true }), manuscript.through(12)),
  winter("jul-julstrumporna", illustration("strumporna"), manuscript.through(18)),
  winter("jul-ugglans-rad", manuscript.through(27), illustration("ugglan")),
  winter("jul-pepparkakssparet", illustration("fallan"), manuscript.through(39)),
  winter("jul-tre-silvertoner", manuscript.through(44), manuscript.through(51)),
  winter("jul-den-halva-pepparkakan", manuscript.through(60), illustration("pepparkakan")),
  winter("jul-en-annan-plan", manuscript.through(67), illustration("asken")),
  winter("jul-en-klapp-till-tomten", manuscript.through(74), manuscript.through(79)),
  winter("jul-pa-farstutrappan", illustration("farstun", "bleed")),
  winter("jul-lappen", manuscript.through(84), illustration("bjallran")),
  winter("jul-egna-pepparkakor", manuscript.through(89), manuscript.through(95)),
  winter("jul-slut", manuscript.through(102, {
    centered: true,
    vignette: { id: "jul-slut", alt: "En ensam silverbjällra i ett rött band under dörrens överkant." },
  })),
]);
