"use client";

import { useRef, useState, type PointerEvent } from "react";
import { BRAND } from "@/lib/content";

const SUMMARY = [
  { sev: "Critical", n: 1, cls: "crit" },
  { sev: "High", n: 2, cls: "high" },
  { sev: "Medium", n: 2, cls: "med" },
  { sev: "Low", n: 1, cls: "low" },
];

/** Partner seal: rays around a disc with a check. */
function Seal({ active }: { active: boolean }) {
  const rays = Array.from({ length: 36 }, (_, i) => {
    const a = ((i * 360) / 36) * (Math.PI / 180);
    const alpha = 0.25 + 0.6 * ((Math.cos(a - 0.6) + 1) / 2);
    return (
      <line
        key={i}
        x1={(20 + Math.cos(a) * 11.5).toFixed(2)}
        y1={(20 + Math.sin(a) * 11.5).toFixed(2)}
        x2={(20 + Math.cos(a + 0.12) * 18.5).toFixed(2)}
        y2={(20 + Math.sin(a + 0.12) * 18.5).toFixed(2)}
        stroke={`rgba(124,201,176,${alpha.toFixed(2)})`}
        strokeWidth="0.8"
        strokeLinecap="round"
      />
    );
  });
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={`ac-seal${active ? " is-active" : ""}`}>
      {rays}
      <circle cx="20" cy="20" r="10" fill="#0c0c0d" stroke="rgba(124,201,176,0.6)" strokeWidth="0.8" />
      <path d="M15.6 20.3l3 3 5.8-6.4" fill="none" stroke="#7cc9b0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Hero visual: a matte black audit report sheet that tilts and catches light under the pointer. */
export function AuditCard({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [locked, setLocked] = useState(false);
  const [p, setP] = useState({ x: 50, y: 50, rx: 0, ry: 0 });
  const active = hovered || locked;

  function move(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = Math.min(Math.max(((e.clientX - r.left) / r.width) * 100, 0), 100);
    const y = Math.min(Math.max(((e.clientY - r.top) / r.height) * 100, 0), 100);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setP({
      x,
      y,
      rx: still ? 0 : Number((((50 - y) / 50) * 4).toFixed(2)),
      ry: still ? 0 : Number((((x - 50) / 50) * 6).toFixed(2)),
    });
  }

  return (
    <div className={`ac-wrap${compact ? " ac-compact" : ""}`}>
      <div className="ac-box">
        <div aria-hidden="true" className="ac-shadow" />
        <div className="ac-float">
          <div
            ref={ref}
            role="button"
            tabIndex={0}
            aria-pressed={locked}
            aria-label={`Sample ${BRAND} audit report: LendingPool v2, 6 confirmed findings, 0 open, signed by a partner.`}
            onPointerEnter={() => setHovered(true)}
            onPointerMove={move}
            onPointerLeave={() => {
              setHovered(false);
              setP({ x: 50, y: 50, rx: 0, ry: 0 });
            }}
            onClick={() => setLocked((v) => !v)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setLocked((v) => !v);
              }
            }}
            className={`ac-card${active ? " is-active" : ""}`}
            style={{
              transform: `rotateX(${p.rx}deg) rotateY(${p.ry}deg)`,
              transition: `transform ${hovered ? 120 : 500}ms cubic-bezier(0.16, 1, 0.3, 1)`,
            }}
          >
            <div aria-hidden="true" className="ac-light" />
            <div
              aria-hidden="true"
              className="ac-fx"
              style={{
                background: `radial-gradient(circle 160px at ${p.x}% ${p.y}%, rgba(255,255,255,0.12) 0%, rgba(124,201,176,0.07) 32%, rgba(255,255,255,0.02) 56%, transparent 76%)`,
              }}
            />
            <div aria-hidden="true" className="ac-fx ac-wave-clip">
              <div className="ac-wave" />
            </div>
            <svg aria-hidden="true" className="ac-grain">
              <filter id="acNoise">
                <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
              </filter>
              <rect width="100%" height="100%" filter="url(#acNoise)" />
            </svg>
            <div aria-hidden="true" className="ac-fold" />

            <div className="ac-content" aria-hidden="true">
              <div className="ac-top">
                <span>{BRAND}</span>
                <span>Final · v2</span>
              </div>

              <div className="ac-title">
                <strong>LendingPool v2</strong>
                <span>Smart contract audit</span>
              </div>

              <ul className="ac-sum">
                {SUMMARY.map((s) => (
                  <li key={s.sev}>
                    <i className={`dot ${s.cls}`} />
                    <span>{s.sev}</span>
                    <b className="bar">
                      <b className={s.cls} style={{ width: `${(s.n / 2) * 100}%` }} />
                    </b>
                    <em>{s.n}</em>
                  </li>
                ))}
              </ul>
              <p className="ac-status">
                <b>6</b> confirmed · <b>0</b> open
              </p>

              <div className="ac-sign">
                <div className="ac-sig">
                  <svg viewBox="0 0 120 30" aria-hidden="true">
                    <path
                      d="M3 22c6-9 11-15 14-14s-3 15 1 15 8-13 12-13-1 11 3 11 6-8 10-9 2 7 6 7 7-10 12-10-2 9 3 9 9-6 14-7 10 2 15 0 10-5 14-7"
                      fill="none"
                      stroke="rgba(232,234,236,0.85)"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Partner sign-off</span>
                </div>
                <Seal active={active} />
              </div>
              <span className="ac-hash">sha256 0x9f2c…e71b · on-chain</span>
            </div>

            <div aria-hidden="true" className="ac-fx ac-border">
              <div
                style={{
                  background: `radial-gradient(circle 140px at ${p.x}% ${p.y}%, rgba(255,255,255,0.7) 0%, rgba(124,201,176,0.42) 32%, rgba(255,255,255,0.12) 65%, rgba(255,255,255,0.04) 100%)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
