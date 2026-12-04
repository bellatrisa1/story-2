import type { Art, Leaf } from "./edition";
import { readManuscript, winter } from "./manuscript";

const manuscript = readManuscript("ellie-och-den-magiska-bullen.txt");

const scenes = {
  cottage: "Den lilla röda stugan lyser mellan höga, snötäckta granar.",
  baking: "Ellie står på en pall vid köksbordet medan pappa förbereder baket.",
  flour: "Med mjöl i håret speglar sig pappa i skeden medan Ellie skrattar.",
  squirrel: "Ekorren med grön halsduk håller en gyllene nöt på fönsterbrädan.",
  sunbun: "Ellie och pappa formar en rund bulle med solstrålar av deg.",
  journey: "Ellie och pappa går med bullen mellan de snötäckta granarna.",
  troll: "Ellie räcker fram bullen till trollet vid grottans öppning.",
  firebird: "En gyllene eldfågel tänder brasan. En röd blomma växer fram vid trollets fötter.",
  home: "Ellie och pappa närmar sig stugans gyllene fönster i den blå skymningen.",
  evening: "Pappa dricker te i fåtöljen. Ellie håller upp sin silversked och ekorren syns utanför.",
  flower: "En scharlakansröd blomma intill eldstaden.",
};

function illustration(id: keyof typeof scenes, treatment: Art["treatment"] = "bleed"): Leaf {
  return { kind: "art", art: { id, alt: scenes[id], treatment } };
}

export const firstStory = manuscript.complete([
  winter("saga-1", { kind: "chapter", number: 1 }, illustration("cottage", "plate")),
  winter("stugan", manuscript.through(4, { opening: true }), illustration("baking")),
  winter("bagarmastaren", manuscript.through(10), manuscript.through(15)),
  winter("mjolmolnet", illustration("flour", "plate"), manuscript.through(21)),
  winter("ekorren", manuscript.through(29), illustration("squirrel", "plate")),
  winter("solbullen", illustration("sunbun", "wash"), manuscript.through(32)),
  winter("vinterstigen", manuscript.through(34), illustration("journey", "wash")),
  winter("trollet", illustration("troll", "plate"), manuscript.through(45)),
  winter("eldfageln", illustration("firebird")),
  winter("varmen", manuscript.through(49), manuscript.through(51)),
  winter("hemma", illustration("home", "plate"), manuscript.through(54)),
  winter("tekoppen", manuscript.through(61), illustration("evening", "plate")),
  winter("slut", manuscript.through(63, { centered: true, vignette: { id: "flower", alt: scenes.flower } })),
]);
