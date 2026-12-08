# AI Audit Firm (working name: Veritas Labs, to be confirmed)

An AI-first audit firm: smart contracts and blockchain first, then cybersecurity, AI-system audits and compliance readiness. The AI engine does most of the evidence gathering and first-draft findings, and a senior human auditor signs every report. Clients pay only in stablecoins or major crypto.

- **Business plan:** [`docs/business-plan.md`](docs/business-plan.md), a copy of the [Claude doc](https://claude.ai/artifact/KQR7L5HAKuSScejwMpQ5Sw). The doc is the source of truth, so update it there and re-copy.
- **AI audit engine plan:** architecture in [`docs/audit-agent-plan.md`](docs/audit-agent-plan.md); full implementation plan, competitor feature inventory, work breakdown and roadmap in [`docs/implementation/`](docs/implementation/). Research in [`reports/`](reports/) and [`research_notes/`](research_notes/); docs digests in [`docs/reference/`](docs/reference/).
- **Open question:** whether billing runs through a US LLC or a Singapore company (see the end of the plan).

## What gets built here

These are the software parts of the plan ("Team and tech stack" and the 90-day roadmap). The website's landing page is built (`web/`, Next.js); the rest has not been started.

| Part | What it is | Roadmap |
|---|---|---|
| Website | Firm site with services, pricing, packages and contact; crypto payment links. Landing page in [`web/`](web/): `npm run dev`; copy and prices in `web/lib/content.ts` | Days 31–60 |
| Client portal | Quotes, repo and document uploads, engagement status, invoices and payment links | Days 31–60 |
| AI audit engine v1 | Slither, Foundry, Echidna and Semgrep, plus an LLM review layer and a ranked list of candidate findings | Days 31–60 |
| Report generator | House-style reports; every finding tied to a named human reviewer | Days 31–60 |
| Free 48-hour AI scan | Self-serve pre-audit scan used as the sales hook | Days 61–90 |
| On-chain registry and badge | Hash of each final report on-chain; a public badge that links to it | After the first reports |

Payments go through Coinbase Business (primary) and BitPay (secondary), with a self-hosted BTCPay Server as the fallback.
