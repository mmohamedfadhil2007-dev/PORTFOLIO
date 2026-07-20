"use client";

import { type PointerEvent, useRef, useState } from "react";

const compositions = [
  { key: "signal", number: "01", title: "Signal", detail: "Input becomes intent." },
  { key: "fold", number: "02", title: "Fold", detail: "Depth is built in layers." },
  { key: "depth", number: "03", title: "Depth", detail: "Motion gives it dimension." },
] as const;

export function ContributionLab() {
  const [active, setActive] = useState(0);
  const labRef = useRef<HTMLDivElement>(null);
  const composition = compositions[active];

  function updateParallax(event: PointerEvent<HTMLDivElement>) {
    const lab = labRef.current;
    if (!lab) return;
    const bounds = lab.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    lab.style.setProperty("--tilt-x", `${x * 10}deg`);
    lab.style.setProperty("--tilt-y", `${y * -8}deg`);
    lab.style.setProperty("--glow-x", `${50 + x * 25}%`);
    lab.style.setProperty("--glow-y", `${42 + y * 25}%`);
  }

  function resetParallax() {
    const lab = labRef.current;
    if (!lab) return;
    lab.style.setProperty("--tilt-x", "0deg");
    lab.style.setProperty("--tilt-y", "0deg");
    lab.style.setProperty("--glow-x", "50%");
    lab.style.setProperty("--glow-y", "42%");
  }

  return (
    <div ref={labRef} className={`transition-lab composition-${composition.key}`} onPointerMove={updateParallax} onPointerLeave={resetParallax}>
      <div className="transition-grid" aria-hidden="true" />
      <p className="lab-coordinate lab-coordinate-top">X 14.02 / Y 07.61</p>
      <p className="lab-coordinate lab-coordinate-side">MOTION STUDY / 2026</p>
      <div className="lab-stage" aria-hidden="true">
        <article className="lab-plane lab-plane-cyan"><div className="plane-top"><span>01</span><i /></div><strong>INPUT</strong><div className="plane-bars"><i /><i /><i /></div></article>
        <article className="lab-plane lab-plane-red"><div className="plane-top"><span>02</span><i /></div><strong>FLOW</strong><div className="plane-dots"><i /><i /><i /><i /></div></article>
        <article className="lab-plane lab-plane-yellow"><div className="plane-top"><span>03</span><i /></div><strong>FORM</strong><div className="plane-ring" /></article>
        <span className="lab-cursor" />
      </div>
      <div className="lab-readout" aria-live="polite"><span>{composition.number} / 03</span><strong>{composition.title}</strong><p>{composition.detail}</p></div>
      <button className="lab-control" type="button" onClick={() => setActive((current) => (current + 1) % compositions.length)} aria-label={`Show the next composition, currently ${composition.title}`}><span>RECOMPOSE</span><b aria-hidden="true">↻</b></button>
      <p className="lab-hint">MOVE / TAP</p>
    </div>
  );
}
