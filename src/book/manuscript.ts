import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Leaf, Spread } from "./edition";

type TextOptions = Omit<Extract<Leaf, { kind: "text" }>, "kind" | "paragraphs">;

export function readManuscript(filename: string) {
  const path = join(process.cwd(), "src/book/manuscripts", filename);
  const paragraphs = readFileSync(path, "utf8").trimEnd().split(/\r?\n\r?\n/);
  let offset = 0;

  return {
    through(end: number, options?: TextOptions): Leaf {
      if (end <= offset || end > paragraphs.length) {
        throw new Error(`Ogiltigt sidbryt i ${filename}`);
      }
      const page = paragraphs.slice(offset, end);
      offset = end;
      return { kind: "text", paragraphs: page, ...options };
    },
    complete(spreads: Spread[]) {
      if (offset !== paragraphs.length) {
        throw new Error(`Hela manuskriptet måste sättas: ${filename}`);
      }
      return spreads;
    },
  };
}

export function winter(id: string, ...leaves: Spread["leaves"]): Spread {
  return { id, season: "winter", leaves };
}
