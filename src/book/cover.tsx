import Image from "next/image";
import { author, bookTitle, subtitle } from "./edition";
import { Ornament } from "./paper";

export function Cover({ open, resume }: { open: () => void; resume?: () => void }) {
  return <main className="frontispiece">
    <Image className="forest" src="/art/woodland.webp" unoptimized fill alt="" priority />
    <div className="sky" aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span><span>✧</span></div>
    <div className="front-layout">
      <div className="front-copy">
        <p className="eyebrow front-author">{author}</p>
        <h1>{bookTitle}</h1>
        <Ornament />
        <p className="subtitle">{subtitle}</p>
        <div className="front-actions">
          <button className="gold-button" onClick={open}>Öppna boken <span aria-hidden="true">→</span></button>
          {resume && <button className="quiet-button" onClick={resume}>Fortsätt läsa</button>}
        </div>
      </div>
      <div className="binding" role="img"
        aria-label="Bokens omslag. Ellie och pappa går hand i hand genom skogen mot den lilla röda stugan.">
        <div className="binding-frame">
          <span className="binding-star">✧</span>
          <div className="binding-title">Sagor om lilla Ellie <em>och hennes stora äventyr</em></div>
          <div className="binding-art"><Image src="/art/cover.webp" unoptimized fill sizes="(max-width: 720px) 56vw, 350px" alt="" priority /></div>
          <span className="binding-author">{author}</span>
        </div>
      </div>
    </div>
  </main>;
}
