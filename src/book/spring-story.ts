import type { Art, Leaf, Spread } from "./edition";
import { readManuscript, winter } from "./manuscript";

const manuscript = readManuscript("ellie-och-varens-forsvunna-nyckel.txt");

const scenes = {
  skyffeln: "Snön ligger högt runt den röda stugan. Pappa står på trappan med snöskyffeln och snö på huvudet.",
  sladen: "Fru Vinter kommer fram till grinden i en silversläde dragen av två vita harar.",
  bore: "Kung Bore sitter på en fallen björk och fryser en vattenpöl med sin stav.",
  skatan: "Skatan sitter intill sitt bo fullt av blanka föremål. Nedanför håller pappa upp sin försvunna silversked.",
  nyckeln: "Björnen räcker fram den lilla gyllene nyckeln med tre blommor och gröna gnistor.",
  omfamningen: "Fru Vår i sin ljusgröna klänning omfamnar sin mor, Fru Vinter.",
  backen: "Fru Vår rör vid björkens rötter med nyckeln. En bäck vaknar och snödroppar öppnar sig i den smältande snön.",
  farval: "Fru Vinter vinkar från silversläden medan hennes två vita harar drar den mot kullarna.",
  morgonen: "Ellie och pappa sitter på farstutrappan med två koppar i vårsolen. En snödroppe blommar under fönstret.",
};

function illustration(scene: keyof typeof scenes, treatment: Art["treatment"] = "plate"): Leaf {
  return { kind: "art", art: { id: `var-${scene}`, alt: scenes[scene], treatment } };
}

function spring(id: string, ...leaves: Spread["leaves"]): Spread {
  return { id, season: "spring", leaves };
}

export const springStory = manuscript.complete([
  winter("saga-8", { kind: "chapter", number: 8 }, illustration("skyffeln")),
  winter("var-arstidernas-nycklar", manuscript.through(5, { opening: true }), manuscript.through(12)),
  winter("var-fru-vinter", manuscript.through(18), illustration("sladen")),
  winter("var-det-lovar-vi", manuscript.through(27), manuscript.through(35)),
  winter("var-kung-bores-rad", illustration("bore"), manuscript.through(40)),
  winter("var-skatans-bo", manuscript.through(48), illustration("skatan")),
  winter("var-vagen-till-idet", manuscript.through(55), manuscript.through(65)),
  winter("var-bjornens-lilla-sol", manuscript.through(72), illustration("nyckeln")),
  winter("var-sangen", manuscript.through(78), manuscript.through(83)),
  spring("var-mor-och-dotter", manuscript.through(91), illustration("omfamningen")),
  spring("var-bjorkens-rotter", manuscript.through(98), manuscript.through(104)),
  spring("var-backen-vaknar", illustration("backen", "bleed")),
  spring("var-silversladens-avsked", manuscript.through(114), illustration("farval")),
  spring("var-den-forsta-snodroppen", manuscript.through(117), manuscript.through(121)),
  spring("var-reservnyckeln", illustration("morgonen"), manuscript.through(130)),
  spring("var-slut", manuscript.through(135, {
    centered: true,
    vignette: { id: "var-vinjett", alt: "En ensam vit snödroppe med en daggdroppe bland de sista snöfläckarna." },
  })),
]);
