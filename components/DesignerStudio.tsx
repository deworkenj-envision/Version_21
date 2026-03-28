"use client";

import { useState } from "react";
import { saveArtwork } from "@/lib/store";

const ideas = [
  "Minimal black card with silver foil logo and soft-touch finish",
  "Luxury realtor flyer with modern serif headline and sunset property hero image",
  "Bold event postcard with neon gradient accents and QR code call-to-action",
  "Matte sticker pack with illustrated badge set for coffee brand launch"
];

export function DesignerStudio() {
  const [brief, setBrief] = useState(ideas[0]);
  const [result, setResult] = useState(`Creative direction: ${ideas[0]}. Prioritize premium contrast, clean spacing, print-safe margins, and upscale finishing cues.`);
  const [filename, setFilename] = useState("luxury-card-front.pdf");
  const [saved, setSaved] = useState("");

  const generate = () => {
    setResult(`Creative direction: ${brief}. Prioritize premium contrast, clean spacing, print-safe margins, and upscale finishing cues.`);
  };

  const cycleBrief = () => {
    const idx = ideas.indexOf(brief);
    setBrief(ideas[(idx + 1) % ideas.length]);
  };

  const storeArtwork = () => {
    saveArtwork(filename);
    setSaved(`Saved ${filename} to artwork library.`);
  };

  return (
    <div className="calculator">
      <div className="glass" style={{ padding: 22 }}>
        <div className="kicker">AI design generator</div>
        <h2>Mock creative studio</h2>
        <p className="muted">This is a prototype design workflow for briefs, proofs, and artwork handoff.</p>
        <label className="field" style={{ marginTop: 16 }}>
          <span>Design brief</span>
          <textarea className="textarea" value={brief} onChange={(e) => setBrief(e.target.value)} rows={7} />
        </label>
        <div className="ctaRow" style={{ marginTop: 16 }}>
          <button className="btn" onClick={generate}>Generate concept</button>
          <button className="btnGhost" onClick={cycleBrief}>Try another brief</button>
        </div>
      </div>

      <div className="glass" style={{ padding: 22 }}>
        <div className="kicker">Design output</div>
        <div className="mockCanvas">
          <div className="mockCardPreview">
            <div className="mockChip" />
            <h3>Brand concept</h3>
            <p>{result}</p>
          </div>
        </div>
        <label className="field" style={{ marginTop: 16 }}>
          <span>Artwork file name</span>
          <input className="input" value={filename} onChange={(e) => setFilename(e.target.value)} />
        </label>
        <div className="ctaRow" style={{ marginTop: 16 }}><button className="btn" onClick={storeArtwork}>Save artwork</button></div>
        {saved ? <p className="notice" style={{ marginTop: 16 }}>{saved}</p> : null}
      </div>
    </div>
  );
}
