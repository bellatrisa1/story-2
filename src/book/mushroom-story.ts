import type { Art, Leaf, Spread } from "./edition";
import { readManuscript } from "./manuscript";

const manuscript = readManuscript("ellie-och-svampkungen.txt");

const scenes = {
  skogen: "Ellie, pappa, Svampkungen och Skogsgubben i den gyllene höstskogen nära den röda stugan.",
  kungen: "Ellie och pappa möter Svampkungen utan krona under den gamla eken.",
  skogsgubben: "Skogsgubben med mosskägg och en snigel på axeln räcker Ellie ett gyllene garnnystan.",
  garnet: "Ellie följer det rullande garnnystanet mellan björkarna. Pappa bär båda korgarna.",
  paddan: "Paddan bär Svampkungens ekbladskrona. Pappa flätar en ny krona av höstlöv och rönnbär.",
  aterkomsten: "Svampkungen har fått tillbaka kronan och kallar svamparna till sina platser.",
  glantan: "Svampkungen visar Ellie och pappa en glänta med vanliga skogssvampar.",
  pajen: "Ellie och pappa äter svamppaj i den varma stugan medan regnet slår mot rutan.",
  balen: "Svampfolket dansar under ekens rötter och Skogsgubben nystar sitt gyllene garn.",
};

function illustration(scene: keyof typeof scenes, treatment: Art["treatment"] = "plate"): Leaf {
  return { kind: "art", art: { id: `svamp-${scene}`, alt: scenes[scene], treatment } };
}

function autumn(id: string, ...leaves: Spread["leaves"]): Spread {
  return { id, season: "autumn", leaves };
}

export const mushroomStory = manuscript.complete([
  autumn("saga-4", { kind: "chapter", number: 4 }, illustration("skogen")),
  autumn("svamp-hosten", manuscript.through(4, { opening: true }), manuscript.through(11)),
  autumn("svamp-under-eken", manuscript.through(19), illustration("kungen")),
  autumn("svamp-den-forlorade-kronan", manuscript.through(27), manuscript.through(35)),
  autumn("svamp-skogsgubben", manuscript.through(44), illustration("skogsgubben")),
  autumn("svamp-de-rastlosa-stigarna", manuscript.through(49), manuscript.through(54)),
  autumn("svamp-gyllene-garn", illustration("garnet"), manuscript.through(60)),
  autumn("svamp-hennes-majestat", manuscript.through(65), manuscript.through(72)),
  autumn("svamp-tva-kronor", illustration("paddan", "bleed")),
  autumn("svamp-kronan-atervander", manuscript.through(81), illustration("aterkomsten")),
  autumn("svamp-skogens-hemlighet", manuscript.through(86), manuscript.through(91)),
  autumn("svamp-tillbaka-hem", illustration("glantan"), manuscript.through(95)),
  autumn("svamp-vid-matbordet", manuscript.through(104), illustration("pajen")),
  autumn("svamp-festbalen", manuscript.through(105), illustration("balen")),
  autumn("svamp-slut", manuscript.through(108, {
    centered: true,
    vignette: { id: "svamp-vinjett", alt: "Paddan med sin lönnlövskrona sitter i en regnpöl." },
  })),
]);
