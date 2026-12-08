# 04. Roadmap, gates, team and costs

_Written 2026-12-08. Ties the releases in `02-feature-catalog.md` and the epics in `03-work-breakdown.md` to the business plan's 90-day roadmap and gates._

## Timeline

```
Day:   0        30        60        90       ~180                 ~365
       |---------|---------|---------|---------|--------------------|
Biz:   [ Set up ][ Build & prove ][  Sell  ]
R1:      [=== engine v1, wk 1–8 ===]
                 ^go/no-go (day 31)
                  [pilot 1][pilot 2][pilot 3]  → 3 signed reports by day 60
R2:                          [= scan, portal, numbers =]
R3:                                    [=== PR/CI, API/MCP, Solana ===]
R4:                                                  [== chains, monitoring, tuning ==]
```

The R1 build starts in the set-up phase (about day 4), not day 31. Three pilot audits of 1–3 weeks each cannot fit after a build that starts on day 31.

## Releases

| | R1: engine v1 | R2: public scan and portal | R3: continuous security | R4: breadth |
|---|---|---|---|---|
| **When** | Weeks 1–8 (days 4–60) | Days 61–90 | Months 4–6 | Months 7–12 |
| **Who uses it** | Our auditors | Prospects and clients | Client dev teams, CI | Everyone |
| **Headline features** | `vx` CLI; full workflow; recon and review gates; PoCs, fuzzing, Halmos; fix review; client memory; EVMbench + private set | Free 48-hour scan; client portal + team mode; security score; badge on-chain; Jira/Linear/GitHub export; custom rules; test generation; mutation testing; exploit feed; published precision | GitHub App + GitLab; CI action; merge gating; upgrade review; REST API, webhooks; MCP; Claude Code/Codex/Copilot plugins; VS Code; third-party imports; Solana + Vyper | Move, Soroban, Cairo, CosmWasm; off-chain; monitoring; public profiles; tuned/self-hosted models |
| **Competitor parity reached** | AuditAgent core pipeline, Olympix proof tiers, Sherlock judge + presets, Cantina saturation | V12/AuditAgent self-serve pricing and credits, Sherlock dashboard/exports, Almanax custom rules | Octane, V12, Sherlock AI, Olympix developer surfaces | Octane/Almanax chain breadth, CertiK monitoring, Cantina worker model |
| **Exit gate** | 3 pilot reports signed (day 60) | First paid audits; $100k signed (day 90) | ≥ 3 retainer clients on PR scanning | Per the year-1 plan |

## Gates and go/no-go bars

**Week-4 go/no-go (day 31)**, from plan §14. The engine is used "engine-first" on pilots only if all of these hold; otherwise pilots run human-first with the engine in shadow mode:

| Metric | Bar |
|---|---|
| High+Critical recall, private post-cutoff set | ≥ 45% |
| EVMbench Detect recall | ≥ 60% |
| Review-queue precision | ≥ 35% |
| Candidates per reference audit | ≤ 40 |
| Falsely verified PoCs | 0 |
| `standard` run cost / wall-clock | ≤ $400 / ≤ 12 h |
| Restart test, sandbox red-team, injection red-team | pass |
| ZDR | confirmed in writing |

**R2 gate (day 90):** precision and recall published with method; ≥ 20 free scans run; conversion tracked.

**R3 gate:** median PR scan ≤ 30 min; PR comment precision ≥ 60% (human-triaged for retainer clients).

## Team

| Role | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| AI engineer | full-time from day 4 | full-time | full-time | full-time |
| Full-stack engineer | from week 4 (recommended) | full-time | full-time | full-time |
| Lead auditor | ~30% on playbooks, recon review, go/no-go | reviews | reviews + Solana with SA | chain specialists |
| Senior auditor | reviewer on pilots | reviewer | Rust/Solana playbooks | |
| Founder | accounts (Anthropic, sandbox, Solodit), pilots | partnerships, credits programs | contest platforms, directories | |

## Running costs (estimates; replaced by week-2 measurements)

| Item | R1 | Steady state (year 1) |
|---|---|---|
| Claude tokens | eval runs + 3 pilots ≈ $3–5k | ≈ $50k/year at plan volumes (light $45, standard $200, deep $750 per run) |
| Sandbox (E2B/Vercel) | ≈ $300 | ≈ $3–6k/year; self-hosted Firecracker (~$200–400/month) once ~15 audits/month |
| Server + Postgres | ≈ $100/month | ≈ $200–400/month |
| Solodit API, misc. | per terms | per terms |

Year-1 total stays inside the business plan's $95k "AI compute, tools and payment fees" line.

## Decisions needed from the founder (blocking)

1. Start the AI engineer around day 4 (R1 depends on it).
2. Hire the full-stack engineer by week 4, or accept a simpler R1 CLI and slip E11 to R2.
3. Sandbox for v1: hosted (E2B/Vercel Sandbox) vs self-hosted Firecracker from day one.
4. Which entity signs with Anthropic (ZDR, Scale/Custom tier).
5. Three pilot clients and their written consent to AI processing under ZDR.
6. Whether we publish precision/recall in R2 (recommended: it is our clearest differentiator).

The remaining open questions are in `../audit-agent-plan.md` §17.
