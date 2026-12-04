import type { Art, Leaf } from "./edition";
import { readManuscript, winter } from "./manuscript";

const manuscript = readManuscript("ellies-fortrollade-soppa.txt");

const scenes = {
  koket: "Ellie i ett stort randigt förkläde berättar om restaurangen för pappa, som sitter med kaffet vid fönstret.",
  gavorna: "Skogens djur kommer med mat till den gemensamma lunchen, och trollet ställer fram en lerkruka med bergsalt.",
  nordanvinden: "Nordanvindens ande står i dörren med sin tomma silverskål medan pappa drar fram en stol.",
  kastrullen: "Lila ånga stiger ur kastrullen. Pappa smakar på soppan och trollet skjuter undan sin tallrik.",
  tillagningen: "Ellie och pappa lagar grönsakssoppa och äppelpaj. Tomten tittar fram vid spisen.",
  glassen: "Nordanvindens ande blåser frost över silverskålen. Ellie och pappa ser hur glassen med lingon tar form.",
  lunchen: "Efter lunchen ger det gamla trollet Ellie en snidad träsked.",
  kvallen: "Ellie räknar kottar och nötter vid köksbordet. Pappa sitter bredvid staplar av odiskade skålar.",
  hemmet: "Nordanvinden lägger varsamt snö på granarna utanför den röda stugans lysande fönster.",
};

function illustration(scene: keyof typeof scenes, treatment: Art["treatment"] = "plate"): Leaf {
  return { kind: "art", art: { id: `soppa-${scene}`, alt: scenes[scene], treatment } };
}

export const soupStory = manuscript.complete([
  winter("saga-5", { kind: "chapter", number: 5 }, illustration("koket")),
  winter("soppa-en-egen-restaurang", manuscript.through(4, { opening: true }), manuscript.through(14)),
  winter("soppa-gasternas-gavor", manuscript.through(23), illustration("gavorna")),
  winter("soppa-en-tom-skal", manuscript.through(31), manuscript.through(38)),
  winter("soppa-en-stol-till", manuscript.through(41), illustration("nordanvinden")),
  winter("soppa-forunderligt", illustration("kastrullen"), manuscript.through(51)),
  winter("soppa-var-for-sig", manuscript.through(56), illustration("tillagningen")),
  winter("soppa-efterratt", manuscript.through(61), manuscript.through(64)),
  winter("soppa-glassen", illustration("glassen", "bleed")),
  winter("soppa-den-snidade-skeden", manuscript.through(72), illustration("lunchen")),
  winter("soppa-restaurangagaren", illustration("kvallen"), manuscript.through(81)),
  winter("soppa-slut", illustration("hemmet"), manuscript.through(85, {
    centered: true,
    vignette: { id: "soppa-vinjett", alt: "Den snidade rönnskeden ligger bredvid en tallkotte och två hasselnötter." },
  })),
]);
