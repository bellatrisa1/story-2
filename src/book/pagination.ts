import { contents, type Leaf, type Spread } from "./edition";

export type Anchor = { spreadId: string; leaf: number; offset?: number };
export type Page = { leaf: Leaf; anchor: Anchor };
export type View = { pages: Page[]; season: Spread["season"]; wide: boolean; firstNumber: number };

type Slice = { leaf: Leaf; offset: number };

function usableHeight(section: HTMLElement) {
  const style = getComputedStyle(section);
  return section.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
}

function prosePages(leaf: Extract<Leaf, { kind: "text" }>, section: HTMLElement): Slice[] {
  const prose = section.querySelector<HTMLElement>(".prose")!;
  const ornament = prose.firstElementChild!;
  const vignette = prose.querySelector(".vignette")!;
  const height = usableHeight(section);
  const slices: Slice[] = [];
  let paragraphs: string[] = [];
  let signed = false;
  let position = 0;
  let start = 0;

  function reset() {
    prose.replaceChildren(ornament);
    prose.classList.toggle("opening", !!leaf.opening && start === 0);
    prose.classList.toggle("finale", !!leaf.centered);
  }

  function flush() {
    slices.push({
      offset: start,
      leaf: { ...leaf, paragraphs, signed, opening: !!leaf.opening && start === 0, vignette: undefined },
    });
    start = position;
    paragraphs = [];
    signed = false;
    reset();
  }

  reset();
  for (const [index, paragraph] of leaf.paragraphs.entries()) {
    const isSignature = !!leaf.signed && index === leaf.paragraphs.length - 1;
    let remaining = paragraph;
    while (remaining) {
      const probe = document.createElement("p");
      probe.classList.toggle("signature", isSignature);
      probe.textContent = remaining;
      prose.append(probe);
      if (prose.getBoundingClientRect().height <= height) {
        paragraphs.push(remaining);
        signed = isSignature;
        position += remaining.length;
        break;
      }
      if (paragraphs.length) {
        flush();
        continue;
      }

      // Keep paragraphs whole whenever they fit a page. An oversized
      // paragraph is split at the last fitting word without altering its text.
      const breaks = Array.from(remaining.matchAll(/\s+/gu), (match) => match.index + match[0].length);
      let low = 0;
      let high = breaks.length;
      while (low < high) {
        const mid = Math.floor((low + high) / 2);
        probe.textContent = remaining.slice(0, breaks[mid]);
        if (prose.getBoundingClientRect().height <= height) low = mid + 1;
        else high = mid;
      }
      let end = breaks[low - 1];
      if (!end) {
        // A single unusually long word can itself occupy more than a page.
        const characters = Array.from(remaining);
        low = 1;
        high = characters.length;
        while (low < high) {
          const mid = Math.ceil((low + high) / 2);
          probe.textContent = characters.slice(0, mid).join("");
          if (prose.getBoundingClientRect().height <= height) low = mid;
          else high = mid - 1;
        }
        end = characters.slice(0, low).join("").length;
      }
      paragraphs.push(remaining.slice(0, end));
      signed = isSignature;
      position += end;
      remaining = remaining.slice(end);
      flush();
    }
  }

  if (leaf.vignette) {
    prose.append(vignette);
    if (paragraphs.length && prose.getBoundingClientRect().height <= height) {
      slices.push({ offset: start, leaf: { ...leaf, paragraphs, signed, opening: !!leaf.opening && start === 0 } });
      prose.replaceChildren(ornament, vignette);
      return slices;
    }
  }
  if (paragraphs.length) flush();
  if (leaf.vignette) {
    slices.push({ offset: position, leaf: { kind: "art", art: { ...leaf.vignette, treatment: "wash" } } });
  }
  // Restore the probe before the next leaf or measurement pass.
  prose.replaceChildren(ornament, vignette);
  return slices;
}

function contentsPages(section: HTMLElement): Slice[] {
  const nav = section.querySelector("nav")!;
  const list = nav.querySelector("ol")!;
  const rows = [...list.children];
  const height = usableHeight(section);
  const slices: Slice[] = [];
  let start = 0;
  list.replaceChildren();
  for (const [index, row] of rows.entries()) {
    list.append(row);
    if (index > start && nav.getBoundingClientRect().height > height) {
      slices.push({ offset: start, leaf: { kind: "contents", start, end: index } });
      start = index;
      list.replaceChildren(row);
    }
  }
  slices.push({ offset: start, leaf: { kind: "contents", start, end: contents.length } });
  list.replaceChildren(...rows);
  return slices;
}

export function paginate(spreads: Spread[], probe: HTMLElement, compact: boolean): View[] {
  const text = probe.querySelector<HTMLElement>(".paper-text")!;
  const table = probe.querySelector<HTMLElement>(".paper-contents")!;
  const views: View[] = [];
  let firstNumber = 1;
  for (const spread of spreads) {
    const wide = !compact && spread.leaves.length === 1 && spread.leaves[0].kind === "art";
    const expanded: Page[] = spread.leaves.flatMap((leaf, index) => {
      const slices = leaf.kind === "text" ? prosePages(leaf, text)
        : leaf.kind === "contents" ? contentsPages(table)
          : [{ leaf, offset: 0 }];
      return slices.map((slice) => ({
        leaf: slice.leaf,
        anchor: { spreadId: spread.id, leaf: index, offset: slice.offset },
      }));
    });
    const stride = compact ? 1 : 2;
    for (let index = 0; index < expanded.length; index += stride) {
      const pages = expanded.slice(index, index + stride);
      views.push({ pages, season: spread.season, wide, firstNumber });
      firstNumber += wide ? 2 : pages.length;
    }
  }
  return views;
}

export function locate(views: View[], anchor: Anchor) {
  let index = 0;
  for (const [viewIndex, view] of views.entries()) {
    for (const page of view.pages) {
      if (page.anchor.spreadId === anchor.spreadId && page.anchor.leaf === anchor.leaf
          && (page.anchor.offset ?? 0) <= (anchor.offset ?? 0)) index = viewIndex;
    }
  }
  return index;
}
