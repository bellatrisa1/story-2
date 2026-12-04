import type { Art, Leaf, Spread } from "./edition";
import { readManuscript } from "./manuscript";

const manuscript = readManuscript("dar-solen-aldrig-somnar.txt");

const scenes = {
  kvallen: "Ellie dinglar med fötterna på träbänken medan pappa läser på trappan till den röda stugan.",
  matsacken: "Pappa packar matsäcken i korgen. Ellie tar med sig sin leksakshare, filten och den lilla lyktan.",
  tomten: "En tomte i randigt nattlinne borstar tänderna med en grankvist vid stigen.",
  baten: "Kapten Ellie pekar ut kursen från roddbåten medan pappa ror ut på den stilla sjön.",
  grodan: "En liten groda i ekollonmössa sitter på ett näckrosblad och tar emot en jordgubbe.",
  nacken: "Näcken spelar fiol på stenen vid vattnet medan Ellie och pappa lyssnar från sin picknickfilt.",
  himlen: "Ellie sitter tätt intill pappa vid sjön. Västerhimlen glöder gyllene och en rosa strimma av gryning syns i öster.",
  hemvagen: "Ellie sitter på pappas axlar på stigen genom den ljusa morgonskogen.",
  hemma: "Ellie och pappa är tillbaka vid den röda stugan. Silverbjällran hänger över dörren och träskorna står på trappan.",
  sagoboken: "Morgonvinden vänder ett blad i en gammal sagobok bland ormbunkarna.",
};

function illustration(scene: keyof typeof scenes, treatment: Art["treatment"] = "plate"): Leaf {
  return { kind: "art", art: { id: `solen-${scene}`, alt: scenes[scene], treatment } };
}

function summer(id: string, ...leaves: Spread["leaves"]): Spread {
  return { id, season: "summer", leaves };
}

export const sunStory = manuscript.complete([
  summer("saga-10", { kind: "chapter", number: 10 }, illustration("kvallen")),
  summer("solen-bortom-horisonten", manuscript.through(8, { opening: true }), manuscript.through(19)),
  summer("solen-matsacken", manuscript.through(27), illustration("matsacken")),
  summer("solen-tomtens-godnatt", illustration("tomten"), manuscript.through(36)),
  summer("solen-kapten-ellie", manuscript.through(46), illustration("baten")),
  summer("solen-sjons-tillsyningsman", manuscript.through(55), illustration("grodan")),
  summer("solen-en-jordgubbe", manuscript.through(63), manuscript.through(70)),
  summer("solen-nackens-fiol", illustration("nacken"), manuscript.through(79)),
  summer("solen-sommarens-oar", manuscript.through(88), manuscript.through(96)),
  summer("solen-den-ljusa-natten", illustration("himlen", "bleed")),
  summer("solen-fyra-arstider", manuscript.through(103), manuscript.through(108)),
  summer("solen-hemvagen", manuscript.through(116), illustration("hemvagen")),
  summer("solen-traskorna-pa-trappan", manuscript.through(124), illustration("hemma")),
  summer("solen-fram-till-nasta", manuscript.through(128), manuscript.through(133)),
  summer("solen-sagoboken", manuscript.through(137), illustration("sagoboken")),
  summer("solen-bara-borjan", manuscript.through(139, {
    centered: true,
    vignette: { id: "solen-vinjett", alt: "En liten röd stuga mellan träd på uppslagna blad i en sagobok." },
  })),
]);
