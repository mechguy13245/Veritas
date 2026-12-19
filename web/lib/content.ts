// Professional service copy and prices. Prices come from the business plan
// (docs/business-plan.md, "Pricing"): the lower end of each proposed range.

export const BRAND = "SealByte";

export const TOPICS = [
  "Free 48-hour AI scan",
  "Smart contract audit",
  "Launch Ready package",
  "License Ready package",
  "AI Trust package",
  "Penetration test",
  "AI system audit",
  "Something else",
] as const;
export type Topic = (typeof TOPICS)[number];

export const SCOPE = [
  "Solidity",
  "Rust / Solana",
  "Move",
  "Bridges & L2s",
  "Wallets",
  "Web & API",
  "Cloud",
  "LLM systems",
  "VARA · ADGM · DIFC",
];

export const HERO_FACTS = [
  { big: "1–3 weeks", small: "for a standard DeFi audit" },
  { big: "2 reviewers", small: "on every report" },
  { big: "USDC · USDT", small: "invoiced in USD" },
];

export type Severity = "Critical" | "High" | "Medium" | "Low";
export const SAMPLE_FINDINGS: {
  sev: Severity;
  text: string;
  code?: string;
  outcome: "confirmed" | "rejected";
  byReviewer?: boolean;
}[] = [
  { sev: "Critical", text: "Reentrancy drains pool in", code: "withdraw()", outcome: "confirmed" },
  { sev: "High", text: "Oracle price moves within one block", outcome: "confirmed" },
  { sev: "Low", text: "Unbounded loop in", code: "claimAll()", outcome: "rejected" },
  { sev: "High", text: "Liquidation bonus farmable via flash loan", outcome: "confirmed", byReviewer: true },
  { sev: "Medium", text: "Missing slippage check on", code: "swap()", outcome: "confirmed" },
];

export const ENGINE_DOES = [
  "Static analysis & fuzzing",
  "Line-by-line LLM review",
  "Known-exploit matching",
  "Evidence collection",
  "First-draft report",
];
export const HUMANS_DO = [
  "Logic & economic attacks",
  "Exploit proofs",
  "Severity calls",
  "Peer review",
  "Signature",
];

export const STEPS = [
  { title: "Scope & quote", body: "Send a repo, an architecture doc or a system list. You get a fixed-fee quote with risk hot-spots flagged.", time: "24 hours" },
  { title: "Automated pass", body: "Scanners, fuzzers and LLM reviewers run in parallel and rank candidate findings.", time: "1–3 days" },
  { title: "Expert review", body: "Senior auditors confirm or reject each candidate and hunt for the flaws tools miss.", time: "3–15 days" },
  { title: "Report & sign-off", body: "House-style report, peer-reviewed by a second auditor, signed by a partner.", time: "With review" },
  { title: "Fix review & badge", body: "We verify your fixes, anchor the report hash on-chain and issue a badge anyone can check.", time: "2–5 days" },
];

export const SERVICES: { title: string; body: string; topic?: Topic }[] = [
  { title: "Smart contract & blockchain security", body: "Solidity, Rust (Solana) and Move audits. Bridges, L2s, wallets, token launches and fix reviews.", topic: "Smart contract audit" },
  { title: "Crypto business assurance", body: "Proof-of-reserves support, treasury and wallet controls, on-chain forensics and fund tracing." },
  { title: "Cybersecurity", body: "Web, API and cloud penetration tests, configuration reviews, retests and attestation letters." },
  { title: "AI system audits", body: "LLM red-teaming, bias and robustness testing, EU AI Act and ISO/IEC 42001 readiness." },
  { title: "Compliance readiness", body: "SOC 2 and ISO 27001 readiness, VARA and AML/CFT program reviews, UAE PDPL and GDPR." },
  { title: "Financial & forensic review", body: "100% transaction testing instead of samples, fraud analytics, crypto accounting review." },
];

export const PACKAGES: {
  name: string;
  for: string;
  from: string;
  items: string[];
  cta: string;
  topic: Topic;
  featured?: boolean;
}[] = [
  { name: "Launch Ready", for: "For protocols and token launches", from: "$25,000", items: ["Smart contract audit", "Fix review", "On-chain report hash", "Public verification badge", "Letter for exchange listings"], cta: "Scope my launch", topic: "Launch Ready package" },
  { name: "License Ready", for: "For VASPs applying to VARA, ADGM or DIFC", from: "$60,000", items: ["Penetration test", "AML/CFT program review", "SOC 2 or ISO 27001 readiness", "Controls report for the regulator file"], cta: "Talk licensing", topic: "License Ready package", featured: true },
  { name: "AI Trust", for: "For AI companies selling to enterprise and the EU", from: "$40,000", items: ["LLM red-team", "ISO/IEC 42001 readiness", "EU AI Act gap analysis"], cta: "Scope my AI audit", topic: "AI Trust package" },
];

export const PRICES = [
  { name: "AI pre-audit scan", from: "$2,500", time: "48–72 hours" },
  { name: "Token or simple contract audit", from: "$6,000", time: "3–5 days" },
  { name: "Standard DeFi protocol audit", from: "$30,000", time: "1–3 weeks" },
  { name: "Bridges, L1/L2, multi-chain", from: "$100,000", time: "3–6 weeks" },
  { name: "Web or API penetration test", from: "$10,000", time: "1–2 weeks" },
  { name: "LLM red-team & AI system audit", from: "$20,000", time: "2–4 weeks" },
  { name: "Continuous security retainer", from: "$5,000 / month", time: "Ongoing" },
];

export const COINS = ["USDC", "USDT", "BTC", "ETH"];

export const FAQ = [
  { q: "Can I subscribe to the SealByte app now?", a: "Starter, Business and Enterprise are planned monthly app subscriptions. Checkout is not available yet. You can explore the current review workspace without a paid plan. Professional audit engagements are quoted separately." },
  { q: "Isn't an AI audit just a scanner with a logo?", a: "No. The engine produces candidates; it never produces findings. Every issue in your report was confirmed by a named senior auditor, and the hardest bugs, logic and economic attacks, come from people." },
  { q: "Does my code get sent to AI companies?", a: "Code is processed only through AI providers under zero-retention terms, or on self-hosted models for sensitive clients. We sign an NDA before we receive anything." },
  { q: "Can I pay for a professional audit by card or bank transfer?", a: "No. Professional service invoices are issued in US dollars and paid in cryptocurrency through BitPay, our payment processor. The invoice shows the coins you can pay with. If you have never bought crypto, we'll point you to an exchange that works in your country." },
  { q: "Do you issue SOC 2 reports or ISO certificates?", a: "No. Those must be signed by licensed audit firms or accredited certification bodies. We get you ready, then hand you to a partner firm for the final sign-off." },
  { q: "Does an audit guarantee my protocol is safe?", a: "No audit can. It lowers risk within a defined scope, fixed by commit hash or system list. We tell you exactly what was and wasn't reviewed." },
  { q: "What does the free AI scan include?", a: "An automated pass over your repo with the top candidate issues, triaged by an auditor, within 48 hours. No commitment. If it finds real problems, we'll quote the full audit." },
  { q: "Where are you based?", a: "The team works from the UAE and serves clients in the GCC, Singapore and worldwide. Audits are delivered remotely." },
];
