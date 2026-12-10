# 03. Work breakdown

_Written 2026-12-08. Epics (E1–E22) and tasks for every feature in `02-feature-catalog.md`. Estimates are engineer-days (d) for one experienced TypeScript engineer working with Claude Code; treat them as ±30% until week-2 measurements. Owners: **AIE** = AI engineer, **FSE** = full-stack engineer (joins for R2), **LA** = lead auditor, **SA** = senior auditor, **F** = founder._

## Summary

| Epic | Name | Release | Est. | Owner |
|---|---|---|---|---|
| E1 | Foundations, accounts and spikes | R1 wk 1 | 6 d | AIE + F |
| E2 | Schemas and LLM gateway | R1 wk 1–2 | 6 d | AIE |
| E3 | Orchestration, server, hosting, observability | R1 wk 1–3 | 7 d | AIE |
| E4 | Intake, structural index, sandbox | R1 wk 2 | 7 d | AIE |
| E5 | Deterministic tool runners | R1 wk 2 | 3 d | AIE |
| E6 | Recon, planner and hunting | R1 wk 3 | 8 d | AIE + LA |
| E7 | Knowledge base and playbooks | R1 wk 2–3 | 5 d | AIE + LA |
| E8 | Dedupe, critic, judge, confidence, injection defence | R1 wk 3–4 | 5 d | AIE |
| E9 | Proof (PoC, fuzz, symbolic), ranking, outputs, report | R1 wk 4–5 | 9 d | AIE |
| E10 | CLI, review gates, fix review, notifications, access | R1 wk 4–6 | 7 d | AIE (FSE if available) |
| E11 | Client memory, learning loop, retention | R1 wk 6 | 3 d | AIE |
| E19 | Evaluation harness and go/no-go | R1 wk 3–8, R2 | 8 d (R1) | AIE + LA |
| **R1 total** | | | **≈ 74 d** | ≈ 1 AIE full-time + 1 FSE from week 4, or 2 engineers |
| E12 | Custom and client rules | R2 | 4 d | AIE |
| E13 | Test generation and mutation testing | R2 | 5 d | AIE |
| E14 | Free 48-hour scan, public | R2 | 3 d | FSE |
| E15 | Score, badge, issue-tracker exports, exploit feed | R2 | 7 d | FSE + AIE |
| E16 | Client portal and team mode | R2 | 12 d | FSE |
| E19 | Publishing evals (precision, real-audit study, retro-scans, open set) | R2 | 8 d | AIE + LA |
| **R2 total** | | | **≈ 39 d** | |
| E17 | GitHub/GitLab PR scanning, CI, gating, upgrade review | R3 | 14 d | AIE + FSE |
| E18 | API, MCP, plugins, VS Code, imports, webhooks | R3 | 11 d | FSE |
| E20 | Solana / Anchor and Vyper | R3 | 15 d | AIE + SA (Rust) |
| **R3 total** | | | **≈ 40 d** | |
| E21 | Model tuning and self-hosted worker | R4 | 15 d | AIE |
| E22 | Monitoring, public profile, Move/Cairo/Soroban/CosmWasm, off-chain | R4 | 45+ d | team |

R1 does not fit one person in 8 weeks. **Decision for the founder:** hire the AI engineer now and a full-stack engineer by week 4, or accept that E10's TUI is simpler and E11 slips to R2.

---

## R1: engine v1 (weeks 1–8, ends day 60)

### E1. Foundations, accounts and spikes (week 1)

| # | Task | Est. | Deps | Done when |
|---|---|---|---|---|
| E1.1 | Monorepo `engine/` (pnpm, Node 22.18+, TypeScript strict, Biome/ESLint, Vitest), exact `@mastra/*` pins, CI on GitHub Actions | 0.5 | — | CI green; unpinned version fails CI (F-PLT-04) |
| E1.2 | Anthropic: apply for ZDR; request Scale/Custom tier; workspaces per environment; spend alerts | 0.5 (F) | — | requests sent; written ZDR confirmation tracked (F-SEC-02) |
| E1.3 | Spike: Mastra Anthropic provider — effort, `cache_control` placement and TTL, compaction, refusal `stop_details`, `structuredOutput` without forced `tool_choice`, Haiku sampling defaults; capture raw request bodies | 1.5 | E1.1 | spike report: "Mastra provider" vs "direct `@anthropic-ai/sdk` inside steps" decided |
| E1.4 | Spike: refusal rate — Opus 5.5 writes PoCs for 20 known bugs (public repos) | 1 | E1.3 | refusal rate recorded; PoC strategy confirmed (F-VAL-03) |
| E1.5 | Spike: sandbox — E2B vs Vercel Sandbox: limits, prices, egress control, snapshot/restore | 1 | — | provider chosen (F-SEC-01) |
| E1.6 | Spike: Mastra `.foreach` per-iteration checkpointing, `.dountil` signature, step timeouts, suspend/resume across processes | 1 | E1.1 | written answers with test code |
| E1.7 | Solodit API terms/limits; DeFiHackLabs and Cyfrin checklist licences | 0.5 (F) | — | allowed uses documented (F-KNO-01) |

### E2. Schemas and LLM gateway (weeks 1–2)

| # | Task | Est. | Deps | Done when |
|---|---|---|---|---|
| E2.1 | `packages/schema` (zod): RunConfig, Lineup, Candidate, Finding, Review, Report, Evidence; JSON Schema export; stable IDs `VX-<run>-<n>` with aliases | 1.5 | E1.1 | F-OUT-02, F-OUT-07 tests pass |
| E2.2 | `packages/db`: migrations for runs, artifacts, candidates, clusters, findings, reviews, reports, client_memory, kb_patterns, cost_events, audit_log | 1.5 | E2.1 | migrate up/down in CI |
| E2.3 | `packages/llm`: cache layout (system + tools + codebase pack as cached prefix, 1 h TTL for long phases), effort per role, append-only history, compaction config, refusal → typed result, retries left to SDK | 2 | E1.3 | cache-read share > 80% on a 2-hour test loop (F-PLT-02) |
| E2.4 | Rate limiter, cost meter (`cost_events`), budget guard (stop + degrade to ranking) | 1 | E2.3 | cap enforcement test (F-RUN-05) |

### E3. Orchestration, server, hosting, observability (weeks 1–3)

| # | Task | Est. | Deps | Done when |
|---|---|---|---|---|
| E3.1 | `apps/server`: Mastra instance with `PostgresStore`, `Observability` + storage exporter, Hono routes `/runs`, `/runs/:id/*`, `/reviews`; per-person token auth | 2 | E2.2 | F-PLT-03, F-SEC-05 base |
| E3.2 | Workflow skeleton `audit.workflow.ts` with all phases as stubs; step output = IDs; idempotency keys; sandbox-job reattach | 1.5 | E3.1 | stub run completes |
| E3.3 | Restart recovery: `restartAllActiveWorkflowRuns()`, `startWorkers()`, `listSuspendedRuns()`; restart test in CI (kill at 5 points) | 1.5 | E3.2 | F-RUN-02 |
| E3.4 | Presets + custom lineup loader; automatic budget split by nSLOC | 1 | E2.4 | F-RUN-05 |
| E3.5 | Hosting: server VM, managed Postgres with PITR, secrets manager, systemd units, deploy script, backups, runbook | 1 | E3.1 | F-PLT-01; F-RUN-03 concurrency test |

### E4. Intake, structural index, sandbox (week 2)

| # | Task | Est. | Deps | Done when |
|---|---|---|---|---|
| E4.1 | `packages/sandbox`: `SandboxAdapter` (create, exec, upload, download, snapshot, destroy); provider from E1.5; job registry with reattach | 2 | E1.5 | F-SEC-01 base |
| E4.2 | Sandbox image: pinned Foundry, solc versions, Slither, Semgrep + Decurity rules, Medusa, Echidna, Halmos, Node/pnpm; egress allowlist (registries) during install, none after; RPC proxy for forks; `ffi`/JS-config flags | 2 | E4.1 | red-team repo cannot exfiltrate (E19.6) |
| E4.3 | Intake step: clone at commit, tarball hash, framework detection, nSLOC, scope classification, Haiku per-file summaries, `countTokens`, cost estimate | 1.5 | E4.1, E2.3 | F-CTX-02 on 20 repos |
| E4.4 | Structural index (Slither printers + tree-sitter-solidity) and tools `list_symbols`, `callers_of`, `storage_layout`, `tests_for`, `read_file`, `grep` | 1.5 | E4.3 | F-CTX-03 query test |
| E4.5 | Client docs ingestion (PDF/markdown/URL → local text, chunked, cited) | 0.5 | E4.3 | F-CTX-09 |

### E5. Deterministic tool runners (week 2)

| # | Task | Est. | Deps | Done when |
|---|---|---|---|---|
| E5.1 | `packages/runners`: forge build/test/coverage, Slither JSON, Semgrep JSON → normalized results | 1.5 | E4.2 | runs on 20 repos (F-DET-01) |
| E5.2 | `staticTriage` step: group by detector, Haiku triage, Sonnet escalation, `static_lead` candidates, suppressed noise stored | 1.5 | E5.1, E2.3 | ≥ 90% of GT-mapped static hits kept |

### E6. Recon, planner and hunting (week 3)

| # | Task | Est. | Deps | Done when |
|---|---|---|---|---|
| E6.1 | Recon agent + structured output: system model, roles, trust assumptions, invariants (+ Solidity properties), threat model, contradictions, questions for client, module map | 2 | E4.4 | F-CTX-01, -04, -05, -06, -10 |
| E6.2 | Planner: module × class task list, risk weighting, per-client overrides | 1 | E6.1, E7.2 | F-DET-05 |
| E6.3 | Hunter template + `record_candidate` tool (requires `file:line` + exploit path); entry-point hunters; cross-contract flow hunter | 2 | E6.2 | F-DET-03, F-DET-04 |
| E6.4 | Waves + saturation stop rule + yield logging | 1.5 | E6.3, E8.1 | F-RUN-07 |
| E6.5 | Variant hunt step | 0.5 | E8.1 | F-DET-06 |
| E6.6 | LA review of recon output on 5 eval repos; prompt revisions | 1 (LA) | E6.1 | "usable without rewrite" on 4/5 |

### E7. Knowledge base and playbooks (weeks 2–3)

| # | Task | Est. | Deps | Done when |
|---|---|---|---|---|
| E7.1 | `packages/knowledge`: Solodit client + local cache, DeFiHackLabs index, firm findings; embeddings; `solodit_search`, `exploit_kb_search` with token cap; outbound-query lint (no code) | 2 | E1.7 | F-KNO-01, F-CTX-07 |
| E7.2 | 12 bug-class playbooks (markdown, versioned, prompt hashes), written by LA with AIE; QuillShield-taxonomy mapping documented | 3 (LA 2, AIE 1) | — | F-KNO-02 |

### E8. Dedupe, critic, judge, confidence, injection defence (weeks 3–4)

| # | Task | Est. | Deps | Done when |
|---|---|---|---|---|
| E8.1 | Deduper (stable cluster IDs, best write-up, source list) | 1 | E6.3 | F-VAL-01 |
| E8.2 | Critic (reachability, access control, trust, mitigations, economics; code citations) | 1.5 | E8.1 | F-VAL-02 targets |
| E8.3 | Judge (verdicts; impact × likelihood with rationale; trust assumptions, known issues, client answers) | 1 | E8.2 | F-VAL-04 |
| E8.4 | Confidence calibration (uniform prior now; class base rates later) | 0.5 | E8.3 | F-VAL-10 |
| E8.5 | Prompt-injection defence: delimiting, injection scanner, "dropped stays visible" | 1 | E6.3 | F-SEC-04 red-team |

### E9. Proof, ranking, outputs and report (weeks 4–5)

| # | Task | Est. | Deps | Done when |
|---|---|---|---|---|
| E9.1 | PoC writer loop: `write_poc` (only `test/vx_poc/`), `run_forge_test`, ≤ 5 iterations, pinned fork block, refusal → `needs_human_poc` | 2 | E5.1, E8.3 | F-VAL-03 |
| E9.2 | Anti-trivial-pass checks: state/balance delta asserts, mutation check (patched line → PoC fails), source hash, banned cheatcodes | 1 | E9.1 | zero false verified on eval |
| E9.3 | Fuzz campaign: Chimera harness from approved invariants, Medusa with time budget across rotated sandboxes, `CryticToFoundry` repro | 2 | E6.1, E4.2 | F-VAL-05 |
| E9.4 | Halmos on math targets; inconclusive handling | 1 | E9.3 | F-VAL-06 |
| E9.5 | Evidence tiers, ranking, Low/Info caps | 0.5 | E9.1 | F-VAL-07, F-OUT-01, F-OUT-08 |
| E9.6 | Emit `findings.json`, SARIF 2.1.0, candidate report md | 1 | E9.5 | F-OUT-09 (R1 part); SARIF loads in GitHub |
| E9.7 | Patch suggestion + verification (PoC fails on patch, suite passes) | 0.5 | E9.2 | F-OUT-03 |
| E9.8 | Report builder: house style (markdown → PDF), architecture diagram (Mermaid → SVG), invariants appendix, OWASP SC Top 10 map, PoC bundle, SHA-256 | 1 | E9.6, E10.4 | F-OUT-04, -05, -10, -11 |

### E10. CLI, review gates, fix review, notifications, access (weeks 4–6)

| # | Task | Est. | Deps | Done when |
|---|---|---|---|---|
| E10.1 | `apps/cli` `vx`: audit, scan, status `--watch`, cost, cancel, export; quote + confirm before launch | 1.5 | E3.1 | F-SUR-01, F-COM-03 (CLI) |
| E10.2 | Recon gate: suspend, `vx review --stage recon` in `$EDITOR`, resume, 24 h reminders | 1 | E6.1 | F-HIL-02 |
| E10.3 | Review TUI (ink): confirm / reject with reason / edit / merge / needs-human-PoC / note / filter; collapsed invalids | 2 | E9.6 | F-HIL-01 |
| E10.4 | Second review + `vx report --final` enforcement; `vx finding add` | 1 | E10.3 | F-HIL-03, F-HIL-04 |
| E10.5 | Fix-review workflow (diff, status per finding, PoC re-run, diff-scoped hunt, gate, appendix); `--diff` mode | 1.5 | E9.1 | F-RUN-06, F-INT-05 |
| E10.6 | Notifications (email/Slack to auditors) | 0.5 | E3.1 | F-NOT-01 |
| E10.7 | Roles (lead, reviewer, contractor, admin), audit log | 0.5 | E3.1 | F-SEC-05, F-HIL-06 |
| E10.8 | Pre-audit pass flow (light run shared with client) | 0.5 (process) | E10.1 | F-RUN-09 |

### E11. Client memory, learning loop, retention (week 6)

| # | Task | Est. | Deps | Done when |
|---|---|---|---|---|
| E11.1 | `client_memory` proposals/accept/reject; loaded into recon and judge | 1.5 | E6.1, E8.3 | F-CTX-08 (store) |
| E11.2 | Review labels → `kb_patterns`; FP traps fed to critic/judge | 1 | E10.3 | F-KNO-04 |
| E11.3 | Retention and deletion job + log | 0.5 | E2.2 | F-SEC-03 |

### E19 (R1 part). Evaluation and go/no-go (weeks 3–8)

| # | Task | Est. | Deps | Done when |
|---|---|---|---|---|
| E19.1 | `evals/`: EVMbench Detect harness (+ Exploit mode), scorer, results history | 2 | E6.3 | first number in week 3 (F-EVAL-01) |
| E19.2 | Private post-cutoff set: ≥ 15 repos, ≥ 60 GT findings (C4/Sherlock reports + incidents after the model cutoff) | 2 (LA 1) | — | F-EVAL-03 |
| E19.3 | Human adjudication workflow for extra findings → precision | 1 | E10.3 | F-EVAL-02 |
| E19.4 | Reruns ×3, CV per severity; cost per true finding; wall-clock | 1 | E19.1 | F-EVAL-07 |
| E19.5 | SCONE-bench subset for the PoC stage | 1 | E9.1 | exploit-stage number |
| E19.6 | Sandbox red-team + prompt-injection red-team repos | 1 | E4.2, E8.5 | both pass |
| E19.7 | **Go/no-go review (end of week 4)** with LA: bar in plan §14 | — | all above | decision recorded |

---

## R2: days 61–90 (free scan public, portal, published numbers)

### E12. Custom and client rules

| # | Task | Est. | Done when |
|---|---|---|---|
| E12.1 | Plain-English rule → mini-playbook + dedicated hunter | 2 | rule fires on seeded violation (F-DET-02) |
| E12.2 | Rule → Semgrep rule or Slither custom detector where expressible; stored in client memory | 2 | 10 pilot rules compile |

### E13. Test generation and mutation testing

| # | Task | Est. | Done when |
|---|---|---|---|
| E13.1 | Regression tests from PoCs; tests for uncovered critical paths (from coverage) | 2.5 | F-VAL-08 on 2 audits |
| E13.2 | Mutation runner (operator swaps, removed checks) over the client suite; report section | 2.5 | F-VAL-09; ≤ 2 h on reference repo |

### E14. Free 48-hour scan, public

| # | Task | Est. | Done when |
|---|---|---|---|
| E14.1 | Website intake form (repo, commit, contact) → queued `vx scan`; slot calendar; abuse limits | 2 | F-RUN-08 live |
| E14.2 | Scan deliverable template (confirmed issues, coverage, quote) | 1 | used on 5 scans |

### E15. Score, badge, exports, exploit feed

| # | Task | Est. | Done when |
|---|---|---|---|
| E15.1 | Security score formula + method page | 1.5 | F-OUT-06 |
| E15.2 | Report hash anchored on-chain; badge page and embeddable badge | 2 | F-OUT-12 first badge |
| E15.3 | Push to Jira, Linear, GitHub Issues | 1.5 | F-OUT-09 (R2) |
| E15.4 | Exploit feed ingestion → pattern → re-scan past clients | 2 | F-KNO-03 in ≤ 48 h |

### E16. Client portal and team mode

| # | Task | Est. | Done when |
|---|---|---|---|
| E16.1 | Auth, orgs, roles, seats | 2 | F-SUR-07 |
| E16.2 | Request audit/scan, upload docs, answer recon questions | 3 | client answers reach the judge |
| E16.3 | Findings view (confirmed only), reports, fix-review requests | 3 | F-SUR-02 |
| E16.4 | Projects/Issues dashboard with trends | 2 | F-SUR-03 |
| E16.5 | Invoices and Coinbase Business payment links; preset bundles; free credits | 2 | F-COM-01..04 |

### E19 (R2 part). Publishing evaluation

| # | Task | Est. | Done when |
|---|---|---|---|
| E19.8 | Publish EVMbench + private-set recall **and precision** with method | 2 | F-EVAL-01, -02 public |
| E19.9 | Real-audit study (engine vs our humans) after 10 audits | 2 | F-EVAL-04 |
| E19.10 | Retro-scans of 5 major hacks; write-ups | 2 | F-EVAL-05, F-GTM-04 |
| E19.11 | Open benchmark set + scorer released; head-to-head vs plain Claude Code run | 1.5 | F-EVAL-06, -08 |
| E19.12 | Invite an independent re-run | 0.5 (F) | F-EVAL-09 agreement |

---

## R3: months 4–6 (continuous security and developer distribution)

### E17. PR scanning, CI, gating, upgrade review

| # | Task | Est. | Done when |
|---|---|---|---|
| E17.1 | GitHub App (install, repo selection, webhook → PR run with diff scope + memory context, PR comments, human-triage option) | 5 | F-INT-01 |
| E17.2 | GitLab merge-request integration | 3 | F-INT-02 |
| E17.3 | `sealbyte/scan-action` + GitLab CI template, SARIF upload | 1.5 | F-INT-03 |
| E17.4 | Required check / merge gating on `verified` High/Critical | 1 | F-INT-04 |
| E17.5 | Upgrade and dependency-change review (storage layout diff, behaviour diff, PoC/invariant re-run) | 3.5 | F-DET-08 |

### E18. API, MCP, plugins, IDE, imports, webhooks

| # | Task | Est. | Done when |
|---|---|---|---|
| E18.1 | Public REST API + OpenAPI + API keys | 3 | F-SUR-04 |
| E18.2 | Signed webhooks | 1 | F-NOT-02 |
| E18.3 | MCP server `@sealbyte/mcp` | 2 | F-SUR-05 |
| E18.4 | Claude Code / Codex / Copilot plugins | 1.5 | F-SUR-06 |
| E18.5 | VS Code extension | 2 | F-SUR-09 |
| E18.6 | Third-party findings import (SARIF/JSON adapters) into dedupe/judge | 1.5 | F-DET-07 (R3) |

### E20. Solana / Anchor and Vyper

| # | Task | Est. | Done when |
|---|---|---|---|
| E20.1 | Sandbox image: Rust, Anchor, Solana test validator; Vyper | 2 | builds 10 repos |
| E20.2 | Structural index for Rust/Anchor; tools | 3 | query tests |
| E20.3 | Solana playbooks (account validation, signer checks, PDA, CPI, arithmetic, rent) with SA | 3 | reviewed |
| E20.4 | PoC framework: Anchor/`solana-program-test`/LiteSVM tests | 4 | PoCs verified on eval |
| E20.5 | Solana eval set + numbers | 3 | published |

### GTM tasks (founder/BD, R3)

Contest-platform baseline pitches (F-GTM-01), directory listings (F-GTM-03), audit → retainer packaging (F-GTM-05), open-source playbooks as skills (F-GTM-06).

---

## R4: months 7–12

### E21. Model tuning and self-hosted worker
- E21.1 Label export and dataset hygiene (client consent, anonymisation) — 3 d
- E21.2 Fine-tune/preference-tune a triage model; compare to prompt baseline on private set — 7 d (F-KNO-05)
- E21.3 Self-hosted open-weights worker for "no-cloud" preset — 5 d (F-KNO-06)

### E22. Monitoring, profile, more chains, off-chain
- E22.1 On-chain monitoring for audited contracts (invariants, admin actions, flows) — 15 d (F-MON-01)
- E22.2 Public security profile pages — 4 d (F-SUR-08)
- E22.3 Move (Aptos, Sui), Soroban, Cairo, CosmWasm — ~10 d each following the E20 template (F-COV-04..06)
- E22.4 Off-chain components (keepers, relayers, node clients) and test-generation-first mode — 10 d (F-COV-07, -08)
- E22.5 Fund-tracing assistant for forensics (separate engine) — scoped separately (F-MON-02)
- E22.6 Research: verifiable attestations of engine runs (beyond report hashes) — 3 d spike (F-OUT-12 R4)
