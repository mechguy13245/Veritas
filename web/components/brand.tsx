import { BRAND } from "@/lib/content";

/** Logo mark: a shaded disc with a check, in the template's monochrome style. */
export function Mark({ className = "mark" }: { className?: string }) {
  const rays = Array.from({ length: 18 }, (_, i) => {
    const a = (i * 20 * Math.PI) / 180;
    const alpha = 0.18 + 0.5 * ((Math.cos(a - 0.35) + 1) / 2);
    return (
      <line
        key={i}
        x1={(14 + Math.cos(a) * 6.4).toFixed(2)}
        y1={(16 + Math.sin(a) * 6.4).toFixed(2)}
        x2={(16 + Math.cos(a + 0.25) * 13.8).toFixed(2)}
        y2={(16 + Math.sin(a + 0.25) * 13.8).toFixed(2)}
        stroke={`rgba(42,45,48,${alpha.toFixed(2)})`}
        strokeWidth="0.95"
        strokeLinecap="round"
      />
    );
  });
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <radialGradient id="markDisc" cx="62%" cy="48%" r="60%">
          <stop offset="0%" stopColor="#F1F1EE" />
          <stop offset="55%" stopColor="#C8CBCE" />
          <stop offset="88%" stopColor="#808488" />
          <stop offset="100%" stopColor="#4A4D50" />
        </radialGradient>
      </defs>
      <circle cx="16" cy="16" r="14.5" fill="url(#markDisc)" />
      {rays}
      <circle cx="14" cy="16" r="5.6" fill="#111" />
      <path d="M11.6 16.2l1.7 1.7 3.2-3.6" fill="none" stroke="#EAEAE7" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="16" r="14.2" fill="none" stroke="rgba(0,0,0,0.14)" strokeWidth="0.7" />
    </svg>
  );
}

export function Wordmark() {
  const [, a, b] = BRAND.match(/^(\S[^A-Z\s]*)\s?(.*)$/) ?? ["", BRAND, ""];
  return (
    <span className="wordmark">
      <span>{a}</span>
      <span className="wm-light">{b}</span>
    </span>
  );
}
