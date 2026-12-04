export const bookTitle = "Sagor om lilla Ellie och hennes stora äventyr";
export const author = "Loona Brix";
export const subtitle = "Tio sagor om magi, kärlek och äventyr i den förtrollade skogen.";

export const afterwordTitle = "Författarens efterord";

export const contents = [
  "Ellie och den magiska bullens hemlighet",
  "Alldeles för många gäster",
  "De förlorade stjärnornas väktare",
  "Ellie och svampkungen",
  "Ellies förtrollade soppa",
  "Ellie och jakten på jultomten",
  "Den allra bästa julklappen",
  "Ellie och vårens försvunna nyckel",
  "Ellie och de sju blommornas fest",
  "Där solen aldrig somnar",
  afterwordTitle,
] as const;

export type Art = { id: string; alt: string; treatment?: "bleed" | "wash" | "plate" };
export type Leaf =
  | { kind: "title" }
  | { kind: "contents"; start?: number; end?: number }
  | { kind: "chapter"; number: number }
  | { kind: "afterword" }
  | { kind: "text"; paragraphs: string[]; opening?: boolean; centered?: boolean; signed?: boolean; vignette?: Art }
  | { kind: "art"; art: Art };
export type Spread = {
  id: string;
  season?: "winter" | "autumn" | "spring" | "summer";
  leaves: [Leaf, Leaf] | [Leaf];
};
export const artPath = (id: string) => `/art/${id}.webp`;
