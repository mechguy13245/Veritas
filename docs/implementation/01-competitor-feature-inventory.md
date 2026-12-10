# 01. Competitor feature inventory

_Written 2026-12-08. Source: `research_notes/AI audit agent build research/competitors_group_a.md` and `competitors_group_b_and_benchmarks.md`, summarized in `reports/AI audit agent build research.md`. Every claim below is the vendor's own unless marked "independent"._

This file lists **every feature the 10 competitors offer** and maps each one to a feature in our catalogue (`02-feature-catalog.md`, IDs like `F-DET-04`). Nothing is dropped: each feature either becomes ours, in a stated release, or is folded into another feature with the reason given.

**Releases** (detail in `04-roadmap.md`):

| Release | When | Theme |
|---|---|---|
| **R1** | Weeks 1–8, ends day 60 | Engine v1 (`vx`), CLI, 3 pilot audits |
| **R2** | Days 61–90 | Free 48-hour scan live, client web portal, public benchmark numbers |
| **R3** | Months 4–6 | Continuous security: GitHub/GitLab PR scanning, CI, API, MCP and Claude Code plugin, Solana |
| **R4** | Months 7–12 | More chains (Move, Cairo, Soroban, CosmWasm), monitoring, model tuning on our own data, partner integrations |

---

## 1. Nethermind AuditAgent

The closest reference design: published architecture, prices and honest recall numbers.

| # | Their feature | Our feature | Release | How we do it |
|---|---|---|---|---|
| 1.1 | Three-phase pipeline: context → detect → critique | F-RUN-01 | R1 | Our 10-phase workflow contains the same three phases, plus PoC proof and a human gate |
| 1.2 | Isolated, ephemeral worker containers | F-SEC-01 | R1 | Fresh microVM per phase from a prebuilt image |
| 1.3 | Queue separating analysis from app/API | F-RUN-03 | R1 | Mastra workflow runs with Postgres snapshots, behind the `vx` server API |
| 1.4 | Checkpoints after context and detection | F-RUN-02 | R1 | Checkpoint after every step, not just two |
| 1.5 | Static analysis for known patterns | F-DET-01 | R1 | Slither + Semgrep (Decurity rules), triaged by Haiku |
| 1.6 | Context-driven LLM analysis via an LLM gateway | F-DET-03, F-PLT-02 | R1 | `packages/llm` gateway: caching, effort, refusal handling, cost meter |
| 1.7 | Multi-agent analysis of entry points and assumptions | F-DET-03, F-DET-05 | R1 | Hunters per module × bug class; an entry-point hunter per external function group |
| 1.8 | Variant analysis | F-DET-06 | R1 | `variantHunt` step |
| 1.9 | Agentic testing with build, test and symbolic execution | F-VAL-03, F-VAL-05, F-VAL-06 | R1 | Foundry PoCs, Medusa fuzzing, Halmos |
| 1.10 | Deterministic structural repo index (callers, symbols, tests) | F-CTX-03 | R1 | Index from Slither printers + tree-sitter; `list_symbols`, `callers_of` tools |
| 1.11 | Bounded retrieval and curated security examples | F-CTX-07 | R1 | Solodit + firm KB retrieval with a per-call token cap |
| 1.12 | Persistent memory across scans (architecture, invariants, hypotheses, contradictions, threat model) | F-CTX-08 | R1 (store) / R2 (reuse UI) | `client_memory` table; proposals only take effect once a human accepts them |
| 1.13 | Memory changes are proposals until accepted | F-CTX-08 | R1 | Same: `proposed` → `accepted` / `rejected` with the reviewer's name |
| 1.14 | Docs linked to flows; doc-vs-code contradictions recorded | F-CTX-05 | R1 | Recon outputs a `contradictions` list; each can become a candidate |
| 1.15 | Critique: dedupe, re-check against code, severity adjust | F-VAL-01, F-VAL-02 | R1 | deduper → critic → judge |
| 1.16 | Cap on informational findings | F-OUT-08 | R1 | Per-module caps on Low/Info, shown collapsed |
| 1.17 | Ranked findings list | F-OUT-01 | R1 | Deterministic ranking: verdict tier → severity → evidence → confidence |
| 1.18 | Architecture diagram | F-OUT-04 | R1 | Mermaid diagram generated from recon + Slither inheritance/call graph |
| 1.19 | Generated invariants | F-CTX-04, F-OUT-05 | R1 | Natural-language invariants plus candidate Solidity properties, delivered to the client |
| 1.20 | Security score | F-OUT-06 | R2 | Transparent formula over open findings by severity and evidence; method published |
| 1.21 | Web app | F-SUR-02 | R2 | Client portal (Next.js) |
| 1.22 | GitHub scan of public repos without installing an app | F-SUR-01, F-INT-01 | R1 / R3 | R1: `vx audit <public-url>`; R3: same via web and API |
| 1.23 | REST API with JSON or PDF output | F-SUR-04 | R3 | Public API with API keys; JSON, SARIF, PDF |
| 1.24 | GitHub Actions and GitLab CI | F-INT-03 | R3 | `sealbyte/scan-action` and a GitLab CI template |
| 1.25 | MCP integration | F-SUR-05 | R3 | `@sealbyte/mcp` server: start scans, fetch findings |
| 1.26 | Claude Code plugin (upload, scan, pull findings into the session) | F-SUR-06 | R3 | Claude Code plugin wrapping the MCP server |
| 1.27 | Team Mode | F-SUR-07 | R2 | Organizations, roles and seats in the portal |
| 1.28 | Report delivered by email | F-NOT-01 | R1 | Email at key stages and on completion |
| 1.29 | Scans up to 5 hours | F-RUN-04 | R1 | Standard preset targets 8–12 h; light ≤3 h |
| 1.30 | $0.05 per billable line (BLoC); $50 free credits that never expire | F-COM-01, F-COM-02 | R2 | nSLOC metering; free credits for the self-serve scan |
| 1.31 | Solidity, Cairo, Solana Rust | F-COV-01..03 | R1 / R3 / R4 | Solidity R1, Solana R3, Cairo R4 |
| 1.32 | Per-client tuning with docs and custom detectors (Lido pilot) | F-CTX-09, F-DET-02 | R1 / R2 | Client docs ingested in recon (R1); per-client custom detectors (R2) |
| 1.33 | Real-audit recall study (29 audits, 30% recall) | F-EVAL-04 | R2 | We run and publish the same study on our own audits |
| 1.34 | EVMBench numbers before and after validation | F-EVAL-01 | R1 / R2 | We report recall before and after validation, **plus precision** |
| 1.35 | Retroactive scan of a real hack (ResupplyFi) | F-EVAL-05, F-GTM-04 | R2 | Retro-scan each major hack within days; publish a write-up |
| 1.36 | Directory listings (HackenProof, Avalanche Builder Hub) | F-GTM-03 | R3 | List the scan in ecosystem directories |
| 1.37 | Auditors run it after manual review and filter its noise | F-HIL-01..04 | R1 | Our review gate: named confirm/reject; humans hunt independently |

## 2. Zellic V12

| # | Their feature | Our feature | Release | How we do it |
|---|---|---|---|---|
| 2.1 | Focus on Highs and Criticals rather than lint | F-DET-03, F-OUT-08 | R1 | Hunter playbooks target impact; Low/Info capped |
| 2.2 | Working PoC exploit attempted per finding | F-VAL-03 | R1 | PoC for every High/Critical (Medium too in `deep`) |
| 2.3 | Suggested patch per finding | F-OUT-03 | R1 | Patch diff per confirmed finding; checked by re-running the PoC (it must fail) |
| 2.4 | PR scans and full-repo scans | F-INT-01, F-RUN-01 | R1 / R3 | Full repo R1; PR diff mode R3 |
| 2.5 | GitHub app reviewing every PR | F-INT-01 | R3 | SealByte GitHub App |
| 2.6 | CLI | F-SUR-01 | R1 | `vx` |
| 2.7 | Web app | F-SUR-02 | R2 | Portal |
| 2.8 | MCP integration for coding agents | F-SUR-05 | R3 | MCP server |
| 2.9 | Self-validation (106 submitted, 85 self-validated in K2) | F-VAL-02 | R1 | Critic + judge; we report raw vs validated counts per run |
| 2.10 | Per-run pricing, $100 free credits (~$18 per 2.8K LOC) | F-COM-01, F-COM-02 | R2 | Published per-nSLOC scan price and free credits |
| 2.11 | Ecosystem-funded credits (Zcash Community Grants) | F-COM-05 | R2 | Foundation-funded credit programs |
| 2.12 | Contest platform runs it as the "known issues" baseline (Code4rena) | F-GTM-01 | R3 | Pitch Code4rena, Sherlock, Cantina and HackenProof to use our scan as a baseline |
| 2.13 | Beyond Solidity: Linux and PostgreSQL CVEs, Rust/C++/Go | F-COV-07 | R4 | Out of scope until R4; our engine is EVM-first |
| 2.14 | Own benchmark (Crypto Security Bench, 62.6% vs 36% Claude Code) | F-EVAL-01..03 | R2 | We publish on public benchmarks + a private post-cutoff set, independently re-run |
| 2.15 | Weakness: noisy ("sensitivity-first") | F-VAL-02, F-HIL-05 | R1 | Queue-size bar in go/no-go; precision published |

## 3. Octane

| # | Their feature | Our feature | Release | How we do it |
|---|---|---|---|---|
| 3.1 | Analyzes every GitHub/GitLab PR before merge | F-INT-01, F-INT-02 | R3 | GitHub App + GitLab integration |
| 3.2 | System model of the whole protocol; each PR analysed in that context | F-CTX-01, F-INT-01 | R1 / R3 | Recon system model stored per client; PR scans load it |
| 3.3 | Full cross-contract data-flow analysis | F-DET-04 | R1 | Slither data-dependency printers + a cross-contract flow hunter |
| 3.4 | Exploit-scenario modeling | F-DET-03, F-VAL-03 | R1 | Every candidate must carry an exploit path; PoC proves it |
| 3.5 | Transparent severity (impact × likelihood) | F-VAL-04 | R1 | Judge outputs impact, likelihood and rationale separately |
| 3.6 | Reinforcement learning for detection | F-KNO-05 | R4 | Fine-tuning/RL only once we have enough confirmed/rejected labels from reviews |
| 3.7 | Detection tuned per ecosystem | F-DET-02, F-COV-* | R3+ | Chain-specific playbooks per new language |
| 3.8 | Language-agnostic analysis of whole stacks incl. off-chain infra (v3) | F-COV-07 | R4 | Off-chain components (keepers, bots, bridges' relayers) as an R4 module |
| 3.9 | Finding = vulnerable path + root cause + severity + fix | F-OUT-02 | R1 | Our `findings.json` schema has all four fields, required |
| 3.10 | On-demand analysis product | F-RUN-01 | R1 | `vx audit` is on-demand by design |
| 3.11 | Pilot first, then expand to full CI/CD | F-GTM-05 | R3 | Same motion: audit → retainer with PR scanning |
| 3.12 | Ecosystem partnerships (Sophon, Avalanche, Plume) | F-GTM-02 | R2 | Partner with foundations, launchpads and accelerators |
| 3.13 | ROI narratives (Covenant: contest paid $1.6K of $43K) | F-GTM-04 | R2 | Case-study template that measures saved contest/audit cost |
| 3.14 | CVEs outside crypto as a credibility signal | F-GTM-04 | R4 | Optional; only if R4 general-code work happens |
| 3.15 | Integration in under a day | F-INT-01 | R3 | GitHub App install + config in one step |
| 3.16 | Weakness: unnamed benchmark, opaque pricing | F-EVAL-*, F-COM-01 | R2 | Published numbers and prices |

## 4. Sherlock AI and Sherlock Audit Engine

| # | Their feature | Our feature | Release | How we do it |
|---|---|---|---|---|
| 4.1 | GitHub app monitoring commits and PRs in real time | F-INT-01 | R3 | GitHub App |
| 4.2 | Codebase normalization, mapping of contracts, dependencies, flows, storage patterns | F-CTX-02, F-CTX-03 | R1 | Intake + structural index + recon module map |
| 4.3 | Auditor-informed heuristics (0x52's methods) | F-KNO-02 | R1 | Bug-class playbooks written with our lead auditor |
| 4.4 | Models trained on thousands of real findings | F-KNO-01, F-KNO-05 | R1 / R4 | R1: retrieval over Solodit + our KB. R4: tuning on our labels |
| 4.5 | Improves from user feedback | F-KNO-04 | R1 | Every reject reason and confirm feeds `kb_patterns` |
| 4.6 | Optional unit tests that validate fixes | F-OUT-03, F-VAL-03 | R1 | The PoC becomes a regression test the client keeps |
| 4.7 | Dashboard with trends | F-SUR-03 | R2 | Portal: findings over time per repo |
| 4.8 | Reruns after patches | F-RUN-06 | R1 | `vx fix-review` |
| 4.9 | Audit Engine: several AI auditors + frontier models + human researchers on the same scope | F-DET-07, F-HIL-06 | R1 / R3 | R1: our multiple agents + our human auditors on one scope. R3: plug-in slot for third-party AI auditors' output |
| 4.10 | Validate, cluster and dedupe all sources into one result | F-VAL-01 | R1 | Deduper merges engine, human-found and (R3) third-party findings |
| 4.11 | Self-serve: scope (repo or PR) → lineup (Light/Standard/Deep/custom) → credit quote → launch | F-RUN-05, F-COM-03 | R1 (CLI) / R2 (portal) | Presets + custom lineup; quote shown before launch |
| 4.12 | Per-model compute budgets sized automatically | F-RUN-05 | R1 | Budget split across phases from nSLOC and preset |
| 4.13 | AI judge applying the protocol's trust model | F-VAL-04 | R1 | Judge reads the approved trust assumptions |
| 4.14 | Judge checks earlier engagements and known issues | F-VAL-04, F-CTX-08 | R1 | Known-issues list + client memory fed to the judge |
| 4.15 | PR review: diff as scope, full repo as context | F-INT-01 | R3 | Same design |
| 4.16 | Projects/Issues view consolidating findings | F-SUR-03 | R2 | Portal Projects/Issues view |
| 4.17 | Stable finding numbers when findings are merged | F-OUT-07 | R1 | Stable IDs (`VX-<run>-<n>`); merges keep the surviving ID and alias the others |
| 4.18 | Export to Markdown, Jira, Linear, GitHub | F-OUT-09 | R1 (md) / R2 (Jira, Linear, GitHub) | `vx export` |
| 4.19 | Credit pricing with bundle discounts on presets | F-COM-03 | R2 | Preset bundles in the portal |
| 4.20 | Model lineup choice (incl. restricted frontier models) | F-RUN-05 | R1 | Lineup is a config; Claude-only in R1 for ZDR reasons |
| 4.21 | Third-party AI auditors plug in (ack3) | F-DET-07 | R3 | Import adapter for SARIF/JSON from other tools |
| 4.22 | Public contest use (Aero, $400K) | F-GTM-01 | R3 | Offer our engine to contest platforms |

## 5. Almanax (acquired by depthfirst, June 2026)

| # | Their feature | Our feature | Release | How we do it |
|---|---|---|---|---|
| 5.1 | Fine-tuned ecosystem-specialized models (ALMX-1/1.5) | F-KNO-05 | R4 | Not a moat on its own (Almanax got acquired); only after we have labeled data |
| 5.2 | GitHub PR scanner; block risky code before merge | F-INT-01, F-INT-04 | R3 | GitHub App with a merge-blocking check |
| 5.3 | Threat modeling | F-CTX-06 | R1 | Recon threat model |
| 5.4 | Custom rules written in plain English | F-DET-02 | R2 | "Client rules": plain-English rules compiled into a hunter playbook + optional Semgrep rule |
| 5.5 | EVM, Solana, Stellar, Aptos | F-COV-01..05 | R1–R4 | Phased |
| 5.6 | Open per-ecosystem benchmark datasets (W3SA on Hugging Face) | F-EVAL-06 | R2 | Publish our own open benchmark set per ecosystem |
| 5.7 | 7-day free trial, no card | F-COM-02 | R2 | Free scan credits, no card |
| 5.8 | Grants from ecosystem funds (Stellar Community Fund) | F-COM-05, F-GTM-02 | R2 | Apply to ecosystem grant programs |

## 6. Cantina / Spearbit (Apex)

| # | Their feature | Our feature | Release | How we do it |
|---|---|---|---|---|
| 6.1 | Autonomous code-security agent for repos and PRs | F-RUN-01, F-INT-01 | R1 / R3 | |
| 6.2 | "Findings you can defend" | F-VAL-03, F-HIL-01 | R1 | PoC evidence + named human confirmation |
| 6.3 | Fix verification | F-RUN-06 | R1 | `vx fix-review` re-runs PoCs |
| 6.4 | Runs from terminal, CI or a coding agent; registers with Claude Code, Codex, Copilot CLI | F-SUR-01, F-SUR-05, F-SUR-06 | R1 / R3 | CLI (R1); MCP + plugin for Claude Code, Codex, Copilot (R3) |
| 6.5 | Start scans, pull findings, export | F-SUR-01, F-OUT-09 | R1 | |
| 6.6 | Automated validator stage before reporting | F-VAL-02 | R1 | Critic + judge + PoC |
| 6.7 | Open-weights worker model (Apex Flash-1) | F-KNO-06 | R4 | Research spike: a small tuned worker for triage, self-hosted for ZDR-sensitive clients |
| 6.8 | Compute scaling law (findings ∝ compute^0.54) | F-RUN-07 | R1 | We log yield per wave and fit our own curve |
| 6.9 | Auto-stop at 95% of the estimated finding ceiling | F-RUN-07 | R1 | Saturation stop rule |
| 6.10 | Reproducibility measured (coefficient of variation across reruns) | F-EVAL-07 | R1 | 3 reruns per eval target; CV reported |
| 6.11 | Benchmark vs human pentests (91% recall on 8 codebases) | F-EVAL-04 | R2 | Shadow-mode pilots: engine vs our human audit on the same scope |
| 6.12 | High-coverage configuration (more budget, deeper exploration, stricter validation) | F-RUN-05 | R1 | `deep` preset |
| 6.13 | AI Code Analyzer for AI-generated code and dev-tool attacks (prompt injection) | F-SEC-04, F-COV-08 | R1 / R4 | R1: we defend ourselves against injection. R4: audit service for AI-written code |
| 6.14 | Web3SOC due-diligence scoring | F-OUT-06, F-SUR-08 | R4 | Public security profile per audited protocol |
| 6.15 | MDR (managed detection and response) | F-MON-01 | R4 | Monitoring retainer (see CertiK Skynet) |
| 6.16 | Bundle pricing for firms and portfolios | F-COM-04 | R2 | Portfolio pricing for VCs, launchpads |
| 6.17 | Human marketplace (Spearbit researchers, contests) behind the AI | F-HIL-06 | R1 | Our named auditors + contest-platform contractors for peaks |

## 7. CertiK AI Auditor

| # | Their feature | Our feature | Release | How we do it |
|---|---|---|---|---|
| 7.1 | MultiScanner: parallel specialized models per vulnerability class and depth | F-DET-03, F-DET-05 | R1 | Parallel hunters per module × class, depth set by preset |
| 7.2 | Scanner selection, weighting and depth tunable per project | F-DET-05 | R1 | Planner selects classes per module from recon; per-client overrides |
| 7.3 | Continuously updated exploit/findings knowledge base | F-KNO-01, F-KNO-03 | R1 / R2 | Solodit + DeFiHackLabs index (R1); hack-feed ingestion within 48 h of each incident (R2) |
| 7.4 | Real-time threat data | F-KNO-03 | R2 | Incident feed → new patterns → re-scan of past clients' code for the new pattern |
| 7.5 | Use cases: pre-deployment, upgrade diffs, pre-audit triage, post-audit verification, CI | F-RUN-01, F-INT-*, F-RUN-06 | R1–R3 | All covered |
| 7.6 | Backtest on 35 incidents excluded from training (88.6%) | F-EVAL-03 | R1 | Our private post-cutoff incident set |
| 7.7 | ~30% false positives in production (press) | F-EVAL-02 | R2 | We publish our measured precision |
| 7.8 | Open-source integrations for AI coding agents | F-SUR-05, F-GTM-06 | R3 | MCP server + open skills |
| 7.9 | Waitlist launch after 6 months internal use | F-GTM-07 | R2 | Internal-first: pilots, then public scan |
| 7.10 | Skynet monitoring and security scores | F-MON-01, F-OUT-06 | R4 | On-chain monitoring for audited clients |
| 7.11 | Prover (formal verification) | F-VAL-06 | R1 | Halmos on math targets; Certora/K later only on request |
| 7.12 | AI agents tracing stolen funds | F-MON-02 | R4 | Service line 2 (forensics) tooling, separate engine |

## 8. Olympix

| # | Their feature | Our feature | Release | How we do it |
|---|---|---|---|---|
| 8.1 | "AI proposes, engine proves" | F-VAL-03..06 | R1 | Our core principle: no candidate reaches a human without evidence attempted |
| 8.2 | Proprietary IR + symbolic execution | F-VAL-06 | R1 | Halmos (open source) for symbolic; Slither IR (SlithIR) for structure |
| 8.3 | BugPoCer: infers invariants and trust assumptions, finds where they break, emits executable counterexamples | F-CTX-04, F-VAL-03, F-VAL-05 | R1 | Recon invariants → fuzz/symbolic → PoC |
| 8.4 | BugScout: bounded adversarial verification of reachable paths | F-VAL-02 | R1 | Critic checks reachability with code citations |
| 8.5 | Verdicts Verified / Needs review / Not exploitable | F-VAL-07 | R1 | `verified` / `needs_review` / `not_reproduced` / `needs_human_poc` |
| 8.6 | User accept/reject verdicts | F-HIL-01 | R1 | Review queue |
| 8.7 | Server builds context (build cap ~30 min); user validates context within 72 h | F-CTX-01, F-HIL-02 | R1 | Recon approval gate (suspend); 24 h reminders |
| 8.8 | Engine asks the user context questions to cut false positives | F-CTX-10 | R1 | Recon emits "questions for the client"; answers feed the judge |
| 8.9 | Emails at key stages | F-NOT-01 | R1 | |
| 8.10 | Diff mode for git refs | F-INT-05 | R1 (fix-review) / R3 (PR) | |
| 8.11 | Exports: Markdown, PDF audit report, PoC files in the native framework | F-OUT-09, F-OUT-10 | R1 | |
| 8.12 | Static analysis | F-DET-01 | R1 | |
| 8.13 | Unit-test generation | F-VAL-08 | R2 | Generate missing unit tests for confirmed-finding paths, delivered with the report |
| 8.14 | Mutation testing of the client's test suite | F-VAL-09 | R2 | Mutation run (e.g. gambit/vertigo-rs style) to score test robustness; report section |
| 8.15 | Dependency-upgrade safety with formal methods | F-DET-08 | R3 | Upgrade-diff review: storage layout, behaviour change, using our PR-diff mode |
| 8.16 | CLI, GitHub Actions, VS Code extension, dashboard with per-commit thresholds | F-SUR-01, F-INT-03, F-SUR-09, F-SUR-03 | R1–R3 | VS Code extension R3 (thin client over the API) |
| 8.17 | PR gating ("merge blocked, PoC attached") | F-INT-04 | R3 | Required check fails only on `verified` High/Critical |
| 8.18 | Runs inside an AI agent | F-SUR-05 | R3 | MCP |
| 8.19 | Solidity (Foundry/Hardhat), Rust (Anchor/Solana, CosmWasm), Cairo | F-COV-01..06 | R1–R4 | |
| 8.20 | Head-to-head vs a frontier model (94/160 vs Opus 5.5's 53/160) | F-EVAL-08 | R2 | We publish "our engine vs a plain Claude Code run" on the same set |
| 8.21 | Exploit-report backtests ($ of losses preventable) | F-EVAL-05 | R2 | Retro-scans of the year's hacks |
| 8.22 | Pitched as a way to cut audit spend | F-GTM-05 | R3 | Our counter: continuous scanning sold as a retainer by the auditors themselves |

## 9. QuillAudits (QuillShield)

| # | Their feature | Our feature | Release | How we do it |
|---|---|---|---|---|
| 9.1 | Pre-audit scanner clients run before a formal audit | F-RUN-08 | R2 | The free 48-hour scan |
| 9.2 | 10 open-source Claude Skills (MIT) for Claude Code and Cursor | F-GTM-06 | R3 | Open-source a subset of our playbooks as skills; keep validation proprietary |
| 9.3 | Skill taxonomy: behavioral state, semantic guards, invariants, reentrancy, oracle/flash loan, proxy/upgrade, input/arithmetic, external calls, signature/replay, DoS/griefing | F-KNO-02 | R1 | Our 12 playbooks cover all ten (mapping in `02-feature-catalog.md` §F-KNO-02) |
| 9.4 | Four phases: behavioral decomposition → threat modeling → adversarial simulation with PoC → confidence scoring | F-CTX-01, F-CTX-06, F-VAL-03, F-VAL-10 | R1 | Same order in our workflow |
| 9.5 | Bayesian confidence scoring with historical exploit priors | F-VAL-10 | R1 | Confidence = judge score adjusted by class base rates from our review history |
| 9.6 | Severity matrix Low/Info → Critical | F-VAL-04 | R1 | |
| 9.7 | OWASP Smart Contract Top 10 coverage map | F-OUT-11 | R1 | Report appendix mapping coverage to OWASP SC Top 10 |
| 9.8 | Agent swarm / RL framework learning from each contract (QuillAI) | F-KNO-04, F-KNO-05 | R1 / R4 | |
| 9.9 | Verifiable on-chain AI auditing (QuillShield AVS) | F-OUT-12 | R2 / R4 | R2: report hash on-chain + badge. R4: research verifiable attestations of engine runs |
| 9.10 | Listed in HackenProof's AI agent directory and on ethereum.org | F-GTM-03 | R3 | |

## 10. Hacken

| # | Their feature | Our feature | Release | How we do it |
|---|---|---|---|---|
| 10.1 | AI-powered preliminary audit inside a paid manual audit | F-RUN-01 | R1 | Every paid audit starts with an engine run |
| 10.2 | Clients fix common issues before manual review starts | F-RUN-09 | R1 | "Pre-audit pass": light run shared with the client before the human phase starts |
| 10.3 | Open-source AI threat-modeling + test-generation agent (QVM: 2,800 tests, 22 issues) | F-CTX-06, F-VAL-08 | R1 / R2 | |
| 10.4 | Defines scope, simulates attacks, writes and runs tests | F-RUN-05, F-VAL-03, F-VAL-08 | R1–R2 | |
| 10.5 | Works with many LLMs and runs locally | F-KNO-06 | R4 | Self-hosted model option for clients who refuse any cloud LLM |
| 10.6 | AI for custom VMs/runtimes where static tools don't exist | F-COV-08 | R4 | Test-generation-first mode for unsupported runtimes |
| 10.7 | Extractor (AI compliance and security) | n/a | — | Covered by service line 5 (compliance readiness), not this engine |
| 10.8 | LLM and agentic-AI risk assessments | n/a | — | Service line 4 (AI system audits), separate tooling |
| 10.9 | HackenProof AI agent directory | F-GTM-03 | R3 | List our scan there |

---

## 11. Cross-cutting patterns (what every serious competitor does)

1. **Context first.** Nethermind, Olympix, Octane, Sherlock and QuillShield all build a model of the system before hunting. → F-CTX-01, R1.
2. **Validation before humans.** Cantina's validator, Olympix's prover, Zellic's PoCs, Nethermind's critique, Sherlock's judge. → F-VAL-*, R1.
3. **AI + humans.** Every vendor says "complement, not replace". → our core model, F-HIL-*, R1.
4. **Developer distribution.** CLI, CI, PR apps, MCP, Claude Code plugins, VS Code. → F-SUR-*, F-INT-*, R3.
5. **Self-run, unverified benchmarks.** Nobody publishes precision. → our differentiator, F-EVAL-*, R2.
6. **Noise is the common complaint.** → precision bar in go/no-go, F-HIL-05, R1.

## 12. Where we deliberately go further than all ten

| Differentiator | Why nobody else has it | Feature |
|---|---|---|
| Named human confirmation on every finding, two reviewers, signed report | Tools sell software; firms bolt AI on afterwards | F-HIL-01..04 |
| Published precision and false-positive rate, measured by human review | Main benchmarks don't grade it; vendors don't measure it | F-EVAL-02 |
| Independent re-run of our benchmark numbers by a third party | All competitor numbers are self-run | F-EVAL-09 |
| On-chain report hash + public badge | Only an experimental AVS (QuillShield) touches this | F-OUT-12 |
| Zero data retention end to end, contractually | Not stated by any competitor | F-SEC-02 |
| Per-client tuning as a paid service | Nethermind shows it works but sells software | F-CTX-09, F-DET-02 |
| Transparent prices for scans and audits | Only V12 and AuditAgent publish | F-COM-01 |
