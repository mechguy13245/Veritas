"use client";

import { useEffect, useState } from "react";
import { SAMPLE_FINDINGS } from "@/lib/content";

/** Hero visual: AI candidates are reviewed one by one, then the report is signed. */
export function ReportCard() {
  // reviewed = how many findings a human has ruled on so far
  const [reviewed, setReviewed] = useState(0);
  const total = SAMPLE_FINDINGS.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = setTimeout(() => setReviewed(total), 0);
      return () => clearTimeout(id);
    }
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      setReviewed(n);
      if (n >= total) clearInterval(id);
    }, 650);
    return () => clearInterval(id);
  }, [total]);

  const signed = reviewed >= total;

  return (
    <figure className="report" aria-label="Sample audit report">
      <div className="report-head mono">
        <span>SAMPLE REPORT · DRAFT 2</span>
        <span className="muted">scope 7c1e…a94f</span>
      </div>
      <p className="report-title">LendingPool v2 — Solidity</p>
      <ol className="findings">
        {SAMPLE_FINDINGS.map((f, i) => {
          const done = i < reviewed;
          const state = !done
            ? f.byReviewer
              ? "reviewing"
              : "candidate"
            : f.outcome;
          const label = {
            candidate: "AI candidate",
            reviewing: "Reviewer hunting",
            confirmed: f.byReviewer ? "Found by reviewer" : "Confirmed",
            rejected: "Rejected",
          }[state];
          return (
            <li key={i} className={`finding is-${state}`}>
              <span className={`sev sev-${f.sev.toLowerCase()}`}>{f.sev}</span>
              <span className="f-text">
                {f.text} {f.code && <code>{f.code}</code>}
              </span>
              <span className="state mono">{label}</span>
            </li>
          );
        })}
      </ol>
      <div className="report-foot">
        <div className="mono muted">
          <span>AI candidates 41 → confirmed 6</span>
          <span>Peer-reviewed · partner sign-off</span>
        </div>
        <div className={`stamp${signed ? " is-on" : ""}`} aria-hidden="true">
          <span>SIGNED</span>
        </div>
      </div>
      <figcaption className="mono muted">report hash 0x9f2c…e71b · anchored on-chain</figcaption>
    </figure>
  );
}
