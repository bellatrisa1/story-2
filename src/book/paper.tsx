import Image from "next/image";
import { afterwordTitle, artPath, author, bookTitle, contents, type Art, type Leaf } from "./edition";

export function Ornament() {
  return <span className="ornament" aria-hidden="true"><i />✧<i /></span>;
}

export function Illustration({ art, className = "" }: { art: Art; className?: string }) {
  return <figure className={`illustration ${art.treatment ?? ""} ${className}`}>
    <Image unoptimized fill sizes="(max-width: 720px) 100vw, 55vw" src={artPath(art.id)} alt={art.alt} />
  </figure>;
}

function Contents({ chapters, openStory, start = 0, end = contents.length }: {
  chapters: ReadonlySet<number>; openStory: (number: number) => void; start?: number; end?: number;
}) {
  return <nav className="contents" aria-label="Innehåll">
    <Illustration art={{ id: "cottage", alt: "" }} className="contents-vignette" />
    <h2>Innehåll</h2>
    <ol start={start + 1}>
      {contents.slice(start, end).map((title, localIndex) => {
        const index = start + localIndex;
        return <li key={title}>
          <span className="chapter-number" aria-hidden="true">{index < 10 ? String(index + 1).padStart(2, "0") : "✧"}</span>
          {chapters.has(index + 1)
            ? <button className="chapter-link" onClick={() => openStory(index + 1)}>{title} <span aria-hidden="true">→</span></button>
            : <span>{title}<small>Ännu inte öppnad</small></span>}
        </li>;
      })}
    </ol>
  </nav>;
}

export function Paper({ leaf, number, facingNumber, chapters, openStory }: {
  leaf: Leaf;
  number: number;
  facingNumber?: number;
  chapters: ReadonlySet<number>;
  openStory: (number: number) => void;
}) {
  return <section className={`paper paper-${leaf.kind}`}>
    {leaf.kind === "title" && <div className="title-leaf">
      <Ornament />
      <p className="eyebrow">{author}</p>
      <h2>{bookTitle}</h2>
      <Illustration art={{ id: "flower", alt: "" }} className="title-vignette" />
    </div>}
    {leaf.kind === "contents" && <Contents chapters={chapters} openStory={openStory} start={leaf.start} end={leaf.end} />}
    {(leaf.kind === "chapter" || leaf.kind === "afterword") && <div className="title-leaf chapter-leaf">
      <Ornament />
      {leaf.kind === "chapter" && <p className="eyebrow">Saga {leaf.number}</p>}
      <h2>{leaf.kind === "chapter" ? contents[leaf.number - 1] : afterwordTitle}</h2>
      <Ornament />
    </div>}
    {leaf.kind === "art" && <Illustration art={leaf.art} />}
    {leaf.kind === "text" && <div className={`prose ${leaf.opening ? "opening" : ""} ${leaf.centered ? "finale" : ""}`}>
      <Ornament />
      {leaf.paragraphs.map((paragraph, index) =>
        leaf.signed && index === leaf.paragraphs.length - 1
          ? <p key={index} className="signature"><em>{paragraph}</em></p>
          : <p key={index}>{paragraph}</p>)}
      {leaf.vignette && <Illustration art={leaf.vignette} className="vignette" />}
    </div>}
    <span className={`folio ${facingNumber ? "folio-left" : ""}`} aria-label={`Sida ${number}`}>{number}</span>
    {facingNumber && <span className="folio folio-right" aria-label={`Sida ${facingNumber}`}>{facingNumber}</span>}
  </section>;
}
