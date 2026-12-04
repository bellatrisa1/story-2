"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type TouchEvent } from "react";
import { artPath, bookTitle, contents, type Spread } from "./edition";
import { Cover } from "./cover";
import { Paper } from "./paper";
import { locate, paginate, type Anchor, type View } from "./pagination";

const compactQuery = "(max-width: 720px)";
const storageKey = "ellie-book-progress-v1";

function subscribeToWidth(callback: () => void) {
  const query = window.matchMedia(compactQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

const openAt: Anchor = { spreadId: "inledning", leaf: 0 };
const contentsAt: Anchor = { spreadId: "inledning", leaf: 1 };

export function Book({ spreads }: { spreads: Spread[] }) {
  const compact = useSyncExternalStore(subscribeToWidth, () => window.matchMedia(compactQuery).matches, () => false);
  const [position, setPosition] = useState<Anchor | null>(null);
  const [bookmark, setBookmark] = useState<Anchor | null>(null);
  const [views, setViews] = useState<View[]>([]);
  const [direction, setDirection] = useState<"opening" | "forward" | "backward">("opening");
  const stage = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLDivElement>(null);
  const coverHadFocus = useRef(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const opened = position !== null;
  const index = position ? locate(views, position) : 0;
  const current = opened ? views[index] : undefined;
  const chapterStarts = useMemo(() => {
    const starts = new Map<number, Anchor>();
    for (const spread of spreads) {
      spread.leaves.forEach((leaf, index) => {
        if (leaf.kind === "chapter" || leaf.kind === "afterword") {
          const number = leaf.kind === "chapter" ? leaf.number : contents.length;
          starts.set(number, { spreadId: spread.id, leaf: index });
        }
      });
    }
    return starts;
  }, [spreads]);
  const chapters = useMemo(() => new Set(chapterStarts.keys()), [chapterStarts]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null") as Anchor | null;
      const spread = spreads.find((entry) => entry.id === saved?.spreadId);
      if (saved && spread?.leaves[saved.leaf] && saved.spreadId !== openAt.spreadId) setBookmark(saved);
    } catch { /* Storage is optional. */ }
  }, [spreads]);

  useLayoutEffect(() => {
    const available = stage.current;
    const measuring = probe.current;
    if (!opened || !available || !measuring) return;
    let active = true;
    const reflow = () => {
      if (active && available.clientWidth && available.clientHeight) {
        setViews(paginate(spreads, measuring, compact));
      }
    };
    reflow();
    const observer = new ResizeObserver(reflow);
    observer.observe(available);
    void document.fonts.ready.then(reflow);
    document.fonts.addEventListener("loadingdone", reflow);
    return () => {
      active = false;
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", reflow);
    };
  }, [opened, compact, spreads]);

  useEffect(() => {
    if (position) {
      stage.current?.focus({ preventScroll: true });
    } else if (coverHadFocus.current) {
      document.querySelector<HTMLButtonElement>(".gold-button")?.focus({ preventScroll: true });
    }
  }, [position]);

  useEffect(() => {
    if (!opened) return;
    for (const neighbor of [views[index - 1], views[index + 1]]) {
      for (const { leaf } of neighbor?.pages ?? []) {
        const art = leaf.kind === "art" ? leaf.art : leaf.kind === "text" ? leaf.vignette : undefined;
        if (art) new window.Image().src = artPath(art.id);
      }
    }
  }, [opened, index, views]);

  function go(next: Anchor) {
    setDirection(!opened ? "opening" : locate(views, next) < index ? "backward" : "forward");
    coverHadFocus.current = true;
    setPosition(next);
    if (next.spreadId !== openAt.spreadId) {
      setBookmark(next);
      try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Storage is optional. */ }
    }
  }

  function turn(step: -1 | 1) {
    const next = views[index + step];
    if (next) go(next.pages[0].anchor);
  }

  useEffect(() => {
    if (!position) return;
    function keys(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (event.key === "Escape") setPosition(null);
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        turn(event.key === "ArrowLeft" ? -1 : 1);
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  });

  function touchStart(event: TouchEvent) {
    const first = event.touches[0];
    touch.current = event.touches.length === 1 ? { x: first.clientX, y: first.clientY } : null;
  }

  function touchEnd(event: TouchEvent) {
    const began = touch.current;
    touch.current = null;
    if (!began || event.touches.length || window.getSelection()?.toString()) return;
    const point = event.changedTouches[0];
    if (!point) return;
    const dx = point.clientX - began.x;
    const dy = point.clientY - began.y;
    if (Math.abs(dx) >= 55 && Math.abs(dx) >= 1.6 * Math.abs(dy)) turn(dx < 0 ? 1 : -1);
  }

  if (!opened) return <Cover open={() => go(openAt)} resume={bookmark ? () => go(bookmark) : undefined} />;

  const last = views.at(-1);
  const total = last ? last.firstNumber + (last.wide ? 2 : last.pages.length) - 1 : 0;
  const firstNumber = current?.firstNumber ?? 1;
  const lastNumber = current ? firstNumber + (current.wide ? 2 : current.pages.length) - 1 : firstNumber;
  const label = firstNumber === lastNumber ? `Sida ${firstNumber} av ${total}` : `Sidor ${firstNumber}–${lastNumber} av ${total}`;
  function openContents() { go(contentsAt); }
  function openStory(chapter: number) {
    const start = chapterStarts.get(chapter);
    if (start) go(start);
  }

  return <main className="reader" data-season={current?.season}>
    <header className="reader-header">
      <button onClick={openContents}><span aria-hidden="true">☰</span> Innehåll</button>
      <span className="reader-title">{bookTitle}</span>
      <button onClick={() => setPosition(null)}>Stäng boken <span aria-hidden="true">×</span></button>
    </header>
    <div ref={stage} className="stage" tabIndex={-1} aria-label={current ? label : undefined}
      onTouchStart={touchStart} onTouchEnd={touchEnd} onTouchCancel={() => { touch.current = null; }}>
      <div ref={probe} className={`spread measure ${compact ? "single" : ""}`} aria-hidden="true" inert>
        <Paper leaf={{ kind: "text", paragraphs: [], vignette: { id: "flower", alt: "" } }}
          number={0} chapters={chapters} openStory={openStory} />
        <Paper leaf={{ kind: "contents" }} number={0} chapters={chapters} openStory={openStory} />
      </div>
      {current && <div key={index} className={`spread ${compact || current.wide ? "single" : ""} ${current.wide ? "wide" : ""} ${direction}`}>
        {current.pages.map(({ leaf, anchor }, page) => <Paper
          key={`${anchor.spreadId}-${anchor.leaf}-${anchor.offset}`}
          leaf={leaf}
          number={firstNumber + page}
          facingNumber={current.wide ? lastNumber : undefined}
          chapters={chapters}
          openStory={openStory}
        />)}
        {!compact && !current.wide && current.pages.length === 1 && <div className="paper" aria-hidden="true" />}
      </div>}
    </div>
    <nav className="pagination" aria-label="Bläddra i boken">
      <button disabled={index === 0} onClick={() => turn(-1)}><span aria-hidden="true">←</span> Föregående</button>
      <span className="page-status" aria-live="polite">{current ? label : ""}</span>
      {current && index === views.length - 1
        ? <button onClick={openContents}>Tillbaka till innehållet <span aria-hidden="true">↗</span></button>
        : <button disabled={!current} onClick={() => turn(1)}>Nästa <span aria-hidden="true">→</span></button>}
    </nav>
  </main>;
}
