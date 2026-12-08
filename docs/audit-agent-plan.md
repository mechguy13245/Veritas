# AI Smart-Contract Audit Agent: Implementation Plan (engine v1, `vx`)

_Written 2026-12-08. Inputs: `docs/business-plan.md` and the five research notes in `research_notes/AI audit agent build research/`. Inline source tags: (Business plan), (Competitors A), (Competitors B), (Mastra notes), (Claude API notes), (Tooling notes). Anything a note marks as unverified is labelled **verify in week 1**._

---

## 1. Summary

We will build `vx`, a long-running audit engine for Solidity/EVM codebases. It runs on one hosted server as a set of bounded, checkpointed Mastra workflow steps. Untrusted client code only ever executes inside a fresh microVM. The engine does the evidence work: recon, static analysis, parallel LLM bug hunting, critique and judging, PoC confirmation in Foundry, and fuzzing. It produces a ranked candidate list. A named senior auditor confirms, rejects or edits every candidate. A second auditor reviews. Only then does the engine draft the report. No AI-only finding reaches a client (Business plan).

Key decisions:

- **Stack.** TypeScript, `@mastra/core` 1.87.0 pinned exactly, `@mastra/pg` 1.39.0 `PostgresStore`, `@mastra/observability` 1.24.4. Claude only: Haiku 5.5, Sonnet 5.5 and Opus 5.5. Calls go to the Messages API under a ZDR organization.
- **Shape.** One audit is one workflow run of 10 phases. It suspends twice for humans, after recon and at the review gate. The run is resumable after restarts, and every step is idempotent.
- **Proof over volume.** Every High/Critical candidate gets a Foundry PoC attempt with anti-trivial-pass checks. The judge applies the client's trust assumptions. We publish recall and precision, which almost no competitor does.
- **Budget presets.** `light` costs about $45 in tokens and powers the free 48-hour scan. `standard` costs about $200 and `deep` about $750 for a 4,000 nSLOC reference codebase (section 13). Hunting stops on a saturation rule.
- **Schedule.** 8 weeks. The build has to start inside the set-up phase (about day 4) so that three engine-assisted pilots can finish by day 60 (section 15).

---

## 2. Goals and non-goals

### Goals (v1, by day 60)

1. Run an end-to-end audit of a Foundry or Hardhat Solidity repo at a pinned commit from one command, unattended for hours. Output `findings.json`, SARIF and a candidate report.
2. Make human confirmation the only path into a report. Every finding carries a reviewer name, a second-reviewer sign-off and a report hash.
3. Back each Medium-or-higher candidate with evidence: a PoC, a fuzz counterexample, a symbolic counterexample, or a cited code path when no executable proof fits.
4. Survive server restarts mid-run without duplicate findings or double-billing beyond one replayed step.
5. Keep client code confidential. Use ZDR-eligible Claude features only, a sandbox per run, and no secrets in the sandbox.
6. Measure recall by severity, precision after human review, cost per true finding and wall-clock time on public and private sets. Pass a written go/no-go bar before the engine touches pilot code.
7. Run the free 48-hour scan on the same engine with the `light` preset.
8. Support fix review: re-verify findings against a new commit.

### Non-goals (v1)

- Solana/Rust, Move, Cairo or Soroban audits. Non-EVM tooling is fragmented (Tooling notes). These come in v2, after EVM proves out.
- A client portal or web UI. The CLI is the interface for v1. The portal is a separate business-plan item.
- PR/CI continuous scanning (the Octane model). This is a v2 retainer product built on the same engine.
- Fully autonomous reports, or any client-visible AI-only output, the free scan included.
- On-chain publishing of the report hash. The engine computes the hash, and publishing stays a manual step for now.
- Fine-tuning models, and Fable/Mythos models. Both Covered Models require 30-day retention, which is incompatible with ZDR (Claude API notes).
- Batch API, Files API, Managed Agents, Anthropic code execution and Message threads on client code. None is ZDR-eligible (Claude API notes).
- Certora specs and Mythril. Certora is labour-heavy, and Mythril is inactive (Tooling notes).

---

## 3. What we learned from the 10 competitors and how we differentiate

All competitor figures are vendor-reported unless marked otherwise.

| Competitor | What they do | Lesson we take | How `vx` differs |
|---|---|---|---|
| **Nethermind AuditAgent** | Context → detect → critique pipeline. Persistent memory of invariants and assumptions. Records doc-vs-code "contradictions". Scans run up to 5 h. 67% EVMbench recall after validation (self-run). About 30% recall on its own 29 real audits (Competitors A) | The closest reference design. Per-client context gave big gains in the Lido pilot. Long scans are accepted by buyers | We copy the phase structure and human-gated memory. We add an approval suspend after recon, PoC confirmation, and published precision, which Nethermind does not report |
| **Zellic V12** | Autonomous auditor that attempts a PoC and a patch per finding. Per-run pricing (about $18 per 2.8K LOC). Code4rena publishes V12 output as known issues. Called "sensitivity-first" and noisy, with 106 findings in one contest (Competitors A) | PoCs are the main noise-reduction lever. Contest "known issues" placement doubles as distribution and public measurement | PoCs gate severity, not just decorate findings. A human gate removes noise before the client sees anything. Later we mine C4 repos (V12 output vs. final reports) as an eval set |
| **Sherlock Audit Engine** | Orchestrates several AI auditors plus humans. AI judge applies the protocol's trust model. Light/Standard/Deep presets with credit quotes (Competitors A) | A trust-model-aware judge kills "admin can rug" noise. Presets are good pricing UX | We copy presets and the trust-aware judge. Sherlock is an aggregator with no published metrics. We sell one accountable engine plus named confirmers and publish numbers |
| **Octane** | CI-first PR scanning with a system model. 97.4% TP claim on an unnamed benchmark. Ecosystem partnerships (Competitors A) | Foundation and ecosystem partnerships are a channel. PR scanning is a later retainer product | Fixed-fee audits with human sign-off. A transparent benchmark instead of an unnamed one |
| **Almanax** (acquired by depthfirst, Jun 2026) | Fine-tuned chain-specific models. Open W3SA benchmarks (Competitors A) | A model-only moat did not survive. Open per-ecosystem benchmarks are cheap credibility | Our moat is process, evidence and the firm's own findings database, not a model |
| **Cantina Apex** | Autonomous agent with a validator stage. Findings scale about compute^0.54. Auto-stops at 95% of the estimated finding ceiling. Reports run-to-run variance (Competitors B) | Compute is a dial. Use a saturation stop rule and measure reproducibility | We copy the saturation stop and report coefficient of variation (CV) across reruns. We benchmark on Web3 audit data, which Cantina's post did not |
| **Olympix** | "AI proposes, the engine proves". BugPoCer gives Verified / Needs review / Not exploitable verdicts. User validates context within 72 h (Competitors B) | Executable verdicts and a user-validated context step cut false positives | Same verdict tiers. Our context validation is the recon suspend, approved by the lead auditor and client |
| **CertiK AI Auditor** | MultiScanner of parallel specialized models plus an exploit knowledge base. 88.6% hit rate on 35 incidents. About 30% FP in production, per press (Competitors B) | Parallel specialists by bug class plus an exploit KB. An incident backtest is not precision | Specialists per module × bug class with retrieval. We report precision on audit-style data |
| **QuillAudits QuillShield** | 10 open-sourced Claude Skills (reentrancy, oracle/flash loan, proxy, signature replay, DoS…). Bayesian exploit priors. No metrics (Competitors B) | The bug-class taxonomy is a good starting checklist. Open skills are cheap distribution | Our playbooks cover the same classes. Later we may open-source a skill or MCP server while keeping validation proprietary |
| **Hacken** | AI preliminary pass bundled into the manual audit fee. AI test generation for a novel VM (Competitors B) | The incumbent pattern is AI priced into the human audit | Same commercial model (fixed fee) with deeper automation and published metrics |

**Our differentiators, in order:** (1) every finding is human-confirmed and named, with precision published; (2) executable evidence; (3) a trust-assumption-aware judge with a client-approved threat model; (4) independently reproducible benchmark numbers on EVMbench plus a post-cutoff private set; (5) confidentiality: ZDR, a microVM per run, no client code in shared KBs; (6) fixed fees with fast turnaround.

The independent BlockSec re-evaluation supports the model. It found fully autonomous auditing "not yet viable" and recommended a human in the loop. Scaffold engineering beat vendor scaffolds by 1.7 to 5.0 points (Competitors B). Our moat is scaffold, validation and humans, on commodity frontier models.

---

## 4. Architecture

```
 Reviewer laptops                       Hosted server (control plane, holds all secrets)
 ┌─────────────┐  HTTPS + named token  ┌─────────────────────────────────────────────────────────┐
 │ vx CLI      │ ────────────────────▶ │ vx API (Mastra server, Hono, custom routes)             │
 │ audit/status│                       │   │                                                     │
 │ review/...  │ ◀──────────────────── │   ▼                                                     │
 └─────────────┘   status, candidates  │ Mastra instance                                         │
                                       │  ├─ Workflows: audit, fix-review (createWorkflow)       │
                                       │  ├─ Agents: recon, hunters, judge, critic, PoC, ...     │
                                       │  ├─ packages/llm  ──────────────┐                       │
                                       │  │  (cache layout, effort,      │  Messages API (ZDR org)│
                                       │  │   compaction, refusal,       ├─▶ claude-haiku-5-5     │
                                       │  │   per-model limiter, meter)  │   claude-sonnet-5-5    │
                                       │  ├─ Knowledge: Solodit cache,   │   claude-opus-5-5      │
                                       │  │   exploit KB, firm findings  │                       │
                                       │  ├─ Observability (traces→PG)   │                       │
                                       │  └─ startWorkers(): recovery loop, lease 15 s           │
                                       │        │                    │                           │
                                       │        ▼                    ▼                           │
                                       │  PostgresStore         Object storage (encrypted)       │
                                       │  (snapshots, vx tables) (repo tarballs, build cache,    │
                                       │                          tool outputs, PoCs, reports)   │
                                       └───────┬──────────────────────────────┬──────────────────┘
                                               │ sandbox API (create/exec/    │ RPC proxy (injects
                                               │ upload/download/destroy)     │ provider key, read-only
                                               ▼                              │ methods, pinned block)
                    ┌──────────────── Execution plane (untrusted) ───────────▼──────────────┐
                    │ Fresh microVM per run/phase from prebuilt image:                     │
                    │ foundry, solc (svm), slither, semgrep + Decurity rules, medusa,      │
                    │ echidna, halmos, node/pnpm/yarn                                      │
                    │ Phase A net: registry allowlist via egress proxy → Phase B: none     │
                    │ (except RPC proxy). No secrets. Hard timeouts. Outputs = JSON/logs.  │
                    └──────────────────────────────────────────────────────────────────────┘
```

Rules that follow from this:

- The orchestrator reads client code as **data**, for prompts, and never executes it. Cloning uses git with hooks disabled (`-c core.hooksPath=/dev/null`), no LFS smudge, and checked submodules. The SHA is verified against `--commit`. The tarball is uploaded into the sandbox (Tooling notes: "split control plane from execution plane").
- Agents never get a generic shell. They get narrow tools. Sandbox-executing tools such as `run_forge_test` call the sandbox adapter, and their outputs return through `toModelOutput` trimming as untrusted text (Mastra notes; Claude API notes: "promote to dedicated tools when you need to gate… audit").
- `packages/llm` is the single gateway to Claude. It owns prompt-cache layout, effort per role, compaction, refusal handling, the per-model concurrency limiter, the budget guard and usage metering. Mastra agents use it through the Mastra Anthropic provider if the week-1 spike passes. If not, it calls `@anthropic-ai/sdk` directly inside steps and tools (section 7.1).

---

## 5. Repository and package layout

A pnpm monorepo at `ai-audit-firm/engine/`, on Node 22.18+ so TypeScript runs directly (Mastra notes).

```
engine/
  apps/
    server/              # Mastra instance + vx API routes; `mastra build` → .mastra/output
      src/mastra/index.ts  # new Mastra({ storage: PostgresStore, workflows, agents, observability })
      src/routes/          # /runs, /runs/:id/status, /runs/:id/candidates, /runs/:id/resume, /reviews
    cli/                 # `vx` (commander + ink TUI); talks to server over HTTPS only
  packages/
    schema/              # zod: RunConfig, Candidate, Finding, Review, Report; JSON Schema export
    db/                  # migrations for vx tables (separate schema from Mastra's tables)
    llm/                 # Anthropic gateway (see section 7.1): caching, effort, compaction, refusal, meter
    workflows/           # audit.workflow.ts, fix-review.workflow.ts, steps/*.ts (one file per step)
    agents/              # recon, static-triager, hunter, variant, deep-reviewer, deduper, critic,
                         # judge, poc-writer, fuzz-harness, symbolic, reporter, fix-reviewer
    prompts/             # versioned role prompts + bug-class playbooks (markdown), prompt hashes
    tools/               # createTool() defs: read_file, grep, list_symbols, slither_query,
                         # solodit_search, exploit_kb_search, record_candidate, write_poc,
                         # run_forge_test, run_medusa, run_halmos
    sandbox/             # SandboxAdapter interface; e2b.ts (v1), firecracker.ts (v2); job registry
    runners/             # wrappers: forge, slither, semgrep, medusa, halmos → normalized JSON
    knowledge/           # solodit client + local cache, DeFiHackLabs index, firm findings DB access
    report/              # findings.json, SARIF 2.1.0 writer, markdown/PDF house style, SHA-256 hash
  images/sandbox/        # image build: pinned tool versions, pre-fetched solc versions
  infra/                 # systemd units, egress proxy config, RPC proxy, backups, deploy script
  evals/                 # EVMbench, SCONE-bench subset, private set; scorers; result history
```

Pin every `@mastra/*` version exactly. Core went from 1.0 to 1.87 in 11 months, and all packages republished on 2026-12-07 (Mastra notes). Upgrade only deliberately, with the eval suite as the regression gate.

---

## 6. The workflow, step by step

### 6.1 Orchestration principles

- **Bounded steps, no giant loop.** Each phase is a `createStep`. Fan-out uses `.parallel([...])` and `.foreach(step, { concurrency: N })`. The default foreach concurrency is 1, so always set it. Hunting waves use `.dountil()`. Humans are handled with `suspend()` / `run.resume({ step, resumeData })` (Mastra notes).
- **Small snapshots.** Step outputs carry IDs, not blobs. Artifacts live in object storage, and rows live in vx tables. Each checkpoint upserts the full JSONB snapshot, so a large one loads Postgres (Mastra notes).
- **At-least-once.** A restarted run re-executes the interrupted step (Mastra notes). Every step:
  1. computes `idemKey = runId:workflowId:stepId[:itemKey]`;
  2. checks `step_results` and returns the cached result if one exists;
  3. registers sandbox jobs under `idemKey` and reattaches to live jobs instead of starting new ones;
  4. writes candidates with a unique `(run_id, idem_key, local_idx)` constraint, so a replay cannot duplicate them.
- **Event loop.** The lease is 15 s, renewed from the event loop (Mastra notes). Long tool runs are async I/O against the sandbox and are fine. Parsing large Slither/Medusa JSON, diffing and hashing run in `worker_threads`. No synchronous file reads over 1 MB.
- **Recovery.** `mastra.restartAllActiveWorkflowRuns()` runs at boot, and `mastra.startWorkers()` runs the recovery loop (60 s scan). Use a single server instance in v1, because in-process PubSub is single-process (Mastra notes). Set `workflowSnapshot.maxAge` to 120 days so suspended runs are never pruned.
- **Retries.** `retryConfig: { attempts: 2, delay: 5000 }` on the workflow. Do not add retry loops around the Anthropic SDK, which already retries 429/529/5xx (Claude API notes). Throw `MastraNonRetryableError` for spend-cap 429s (`enforced_spend_limit_reached`), refusals and sandbox policy violations.
- **Timeouts.** No step-level timeout field appeared in the docs read (Mastra notes, gap; **verify in week 1**). Every step therefore enforces its own deadline. It passes an `AbortSignal` to agents, `modelSettings.timeout.totalMs`/`stepMs` to `generate()` (which throws `MastraTimeoutError`), and `timeout --kill-after` to every sandbox command. A global run deadline is enforced by the budget guard.

Sketch (API names from the Mastra notes; loop-condition signature and per-iteration checkpointing of `.foreach` to **verify in week 1**):

```ts
const huntWave = createWorkflow({ id: 'hunt-wave', inputSchema: WaveIn, outputSchema: WaveOut })
  .then(planWave)                                   // module × bug-class tasks not yet run
  .foreach(runHunter, { concurrency: preset.hunterConcurrency })
  .then(collectWave)                                // dedupe-lite, yield stats, saturation estimate
  .commit();

export const audit = createWorkflow({ id: 'audit', inputSchema: AuditIn, outputSchema: AuditOut,
    retryConfig: { attempts: 2, delay: 5000 } })
  .then(intake).then(sandboxBuild)
  .then(recon).then(reconApproval)                  // suspend #1
  .parallel([runSlither, runSemgrep, runExistingTests])
  .then(staticTriage)
  .dountil(huntWave, async ({ inputData }) => inputData.saturated || inputData.budgetSpent)
  .then(variantHunt).then(dedupe).then(critiqueAndJudge)
  .parallel([confirmPoCs, fuzzCampaign, symbolicChecks])
  .then(rankAndEmit)
  .then(reviewGate)                                 // suspend #2 (primary + second reviewer)
  .then(draftReport)
  .commit();
```

### 6.2 Phases

Times below are for the 4,000 nSLOC reference codebase on the `standard` preset.

| # | Step | Inputs → outputs | Models (effort) | Timeout |
|---|---|---|---|---|
| 0a | **intake** | repo URL, commit, preset, scope globs → repo tarball (hash), file inventory, nSLOC, codebase pack token count via `countTokens` (ZDR-eligible), cost estimate | Haiku 5.5 (low) per-file summaries, ≤100K-token prompts | 20 min |
| 0b | **sandboxBuild** | tarball → build-cache tarball (`lib/`, `node_modules/`, `out/`), toolchain manifest, `ffi` flag, repo-hygiene warnings | none | 45 min (install 20, build 15) |
| 1 | **recon** | codebase pack, docs, build manifest, Slither printers (`human-summary`, `contract-summary`, `vars-and-auth`, `function-summary`, `entry-points`) → `system_model.md`: actors and roles, trust assumptions, external dependencies, invariants (natural language plus candidate Solidity properties), threat model, doc-vs-code contradictions, module map | Opus 5.5 (high), compaction on | 90 min |
| 1b | **reconApproval** (suspend) | system model → approved or edited system model, known issues, out-of-scope list | human | none (reminders at 24 h) |
| 2 | **deterministic tools** (parallel) | build → Slither `--json -` with `--filter-paths "lib/|test/|script/|node_modules/"`; Semgrep with the Decurity `solidity` rules (`--config auto` does not include them); existing `forge test` results and coverage | none | 30 min each |
| 2b | **staticTriage** | tool hits grouped by detector → `static_lead` candidates (TP-likely only), suppressed noise kept for audit trail | Haiku 5.5 (low); escalate uncertain ones to Sonnet 5.5 (medium) | 30 min |
| 3 | **hunting waves** | tasks = module × bug class (section 7), system model, static leads, retrieval → raw candidates via `record_candidate` | Sonnet 5.5 (medium) hunters; Opus 5.5 (high) deep reviewers in `deep` | per hunter 20 min; per wave 90 min |
| 3b | **variantHunt** | top candidates → same root-cause pattern elsewhere in the code | Sonnet 5.5 (medium) | 45 min |
| 4 | **dedupe → critique → judge** | raw candidates → clusters (stable IDs), critic's dissent, judge verdict: valid / invalid / out-of-scope / known / dup; severity = impact × likelihood under approved trust assumptions (Sherlock-style) | dedupe Sonnet 5.5 (medium); critic and judge Opus 5.5 (high) | 2 h |
| 5a | **confirmPoCs** | each High/Critical (and Medium in `deep`) → Foundry PoC + anti-trivial-pass result → verdict `verified` / `needs_review` / `not_reproduced` / `needs_human_poc` (refusal) | Opus 5.5 (high) | per PoC 25 min, ≤5 compile/run iterations |
| 5b | **fuzzCampaign** | invariants → Chimera harness (`Setup`, `TargetFunctions`, `Properties`, `BeforeAfter`), `medusa fuzz` with a time budget, broken property → `CryticToFoundry` repro → new or strengthened candidates | Sonnet 5.5 (high) writes harness; Opus 5.5 (high) triages breaks | light: none; standard 4 h; deep 12 h |
| 5c | **symbolicChecks** | math/accounting-heavy targets only (share price, rounding, fee math) → Halmos `check_`/`invariant_` tests; a timeout counts as "inconclusive" | Opus 5.5 (high) | 10 min per property; 90 min total |
| 6 | **rankAndEmit** | judged and evidenced candidates → `findings.json` (status `candidate`), SARIF 2.1.0 (we write SARIF ourselves; Slither's `--sarif` CLI flag is unverified), candidate report markdown | Sonnet 5.5 (medium) writes text; ranking is deterministic | 20 min |
| 7 | **reviewGate** (suspend) | candidates → per-candidate decision by primary reviewer, plus human-found findings, plus second-reviewer sign-off | humans | none |
| 8 | **draftReport** | confirmed findings only → report markdown/PDF in house style, executive summary, SHA-256 of PDF + canonical `findings.json` | Sonnet 5.5 (medium); Haiku 5.5 for summaries | 30 min |
| 9 | **fix-review** (separate workflow) | prior run + new commit → diff, per-finding status (fixed / partially fixed / not fixed / acknowledged), re-run of each PoC (must now fail), diff-scoped hunt for regressions → review gate → fix-review appendix | Opus 5.5 (high) fix analysis; Sonnet 5.5 diff hunters | 4 h |

**Ranking.** Sort by verdict tier, then severity, then evidence strength (verified PoC > fuzz counterexample > symbolic > cited path > reasoning only), then judge confidence. Low/Informational candidates are capped per module, as Nethermind does (Competitors A). The reviewer sees them collapsed.

**Saturation stop rule (from Cantina Apex).** Hunting runs in waves. Each wave runs a fresh slice of module × class tasks, plus a re-roll of the top-yield tasks with different seeds and focus prompts. After each wave we fit `N(c) = N∞·(1 − e^(−c/τ))` to the cumulative count of unique, judge-plausible Medium-or-higher clusters against dollars spent. We stop when the estimate reaches 95% of N∞, when two consecutive waves add zero new M+ clusters, or when the preset budget is spent, whichever comes first. Each wave's yield is logged so we can recalibrate. Cantina's figure of roughly compute^0.54 tells us not to expect linear returns (Competitors B).

### 6.3 Budget presets

| | light (free scan) | standard | deep |
|---|---|---|---|
| Recon | Opus medium, 20 turns, no approval wait (auto-approve, human triage later) | Opus high, 40 turns, approval suspend | Opus high, 80 turns, approval suspend |
| Hunting | 3 modules × 5 classes, 15 turns each, 1 wave | 6 × 8, 25 turns, up to 3 waves + saturation | 10 × 12, 40 turns, up to 6 waves + saturation, plus Opus deep reviewers per core module |
| Variant hunt | no | yes (≤10 seeds) | yes (≤30 seeds) |
| PoC | top 3 High/Critical | all High/Critical | all Medium-or-higher |
| Fuzzing | none | Medusa 4 h | Medusa 12 h, 4 parallel sandboxes |
| Halmos | no | math targets only | math targets + access-control invariants |
| Hunter concurrency | 4 | 8 | 16 (ramped) |
| Hard token cap | $75 | $400 | $1,200 |
| Wall-clock target | ≤3 h engine + human triage within 48 h | 8–12 h | 24–36 h |

---

## 7. Agent roster

All agents are registered on the Mastra instance and fetched with `mastra.getAgentById`. Never import them directly, or they lose shared storage and logging (Mastra notes). Effort is fixed per role for the whole session, because changing top-level effort breaks the cache (Claude API notes). Starting efforts below are tuned by evals: start at `medium`, test the neighbouring levels, and use `xhigh`/`max` only where a gain has been measured.

| Agent | Job | Model | Effort | Tools |
|---|---|---|---|---|
| **summarizer** | Per-file summaries, scope classification, module map draft | `claude-haiku-5-5` | low | none (content inline, ≤100K-token prompt) |
| **recon-architect** | System model, roles and trust assumptions, invariants, threat model, doc-vs-code contradictions | `claude-opus-5-5` | high | read_file, grep, list_symbols, slither_query (printers), record_invariant, record_assumption |
| **static-triager** | TP/FP triage of Slither/Semgrep hits with code citation | Haiku 5.5 → Sonnet 5.5 escalation | low / medium | read_file, grep |
| **hunter** (one template, many instances) | Find bugs of one class in one module. Must cite file:line and an exploit path | `claude-sonnet-5-5` | medium | read_file, grep, list_symbols, slither_query, solodit_search, exploit_kb_search, record_candidate |
| **deep-reviewer** (deep preset) | Cross-contract and economic attacks on core modules | `claude-opus-5-5` | high | same as hunter |
| **variant-hunter** | Find the same root cause elsewhere | `claude-sonnet-5-5` | medium | same as hunter |
| **deduper** | Cluster candidates by root cause; keep the best write-up | `claude-sonnet-5-5` | medium | read_file |
| **critic** | Argue each M+ cluster is invalid: reachability, access control, trust assumptions, existing mitigations | `claude-opus-5-5` | high | read_file, grep, slither_query |
| **judge** | Sherlock-style verdict and severity (impact × likelihood) under approved trust assumptions, known issues and out-of-scope list | `claude-opus-5-5` | high | read_file, grep, solodit_search |
| **poc-writer** | Foundry PoC proving impact (balance or state delta). Iterates on compile/test output | `claude-opus-5-5` | high | read_file, grep, write_poc (only `test/vx_poc/`), run_forge_test |
| **fuzz-harness** | Chimera harness from approved invariants; triage of broken properties | Sonnet 5.5 (write), Opus 5.5 (triage) | high | read_file, write_harness (only `test/vx_fuzz/`), run_medusa, run_forge_test |
| **symbolic** | Halmos properties for math/accounting targets | `claude-opus-5-5` | high | read_file, write_harness, run_halmos |
| **reporter** | Candidate report text; final report from confirmed findings only | `claude-sonnet-5-5` | medium | none (structured input) |
| **fix-reviewer** | Judge each fix against root cause; check the PoC now fails | `claude-opus-5-5` | high | read_file, grep, run_forge_test, git_diff |

**Bug-class playbooks for hunters** (one markdown file each, overlapping QuillShield's taxonomy): access control and privileged roles; reentrancy and external calls; oracle and price manipulation, flash loans; accounting, rounding and share inflation (ERC-4626); upgradeability, proxies and initialization; signatures, replay and permit; DoS, griefing and unbounded loops; non-standard tokens (fee-on-transfer, rebasing, hooks); lending and liquidation logic; MEV, front-running and slippage; cross-chain and bridge messaging; state machine and input validation. The planner picks classes per module from the recon module map. A vault does not get the bridge playbook.

**API gotchas that drive agent configuration** (Claude API notes; Mastra notes):

- **Thinking.** Opus 5.5 and Sonnet 5.5 reject `thinking: {type: "enabled", budgetTokens}` and `{type: "disabled"}` with a 400. Never set `budgetTokens`, even though Mastra's provider options list it. Control depth with effort.
- **Haiku 5.5.** Rejects non-default sampling parameters and assistant prefill. Do not set `temperature` on any Haiku agent. Check Mastra defaults (**verify in week 1**).
- **Forced tool use.** `tool_choice` `any`/`tool` returns a 400 on Opus/Sonnet 5.5. Use `auto` plus prompt steering plus `strict: true`, and check that `record_candidate` was actually called. **Verify in week 1** that Mastra's `structuredOutput` does not force tool choice. If it does, use `structuredOutputMode` or native `output_config.format`.
- **Optional parameters.** Keep total optional parameters across strict tool schemas under 24, and don't enable Mastra background tools on these agents.
- **Step limits.** Set `maxSteps` explicitly (default 5) and `stopWhen` per role. Set `max_tokens` to 64K for long agentic turns, and treat `stop_reason: "max_tokens"` as a failed attempt.
- **Memory.** No Mastra Memory or Observational Memory on audit agents. OM may fall back to a Google model, and sliding `lastMessages` windows break the cache and preserved thinking. Findings live in vx tables, not in agent memory.

### 7.1 `packages/llm`: the Claude gateway

- **Cache layout.** Order: `[tools] [system: audit charter + untrusted-content rules] [codebase pack: in-scope files, deterministic order, path headers, line numbers] [approved system model]`, then **breakpoint 1**. Role- and task-specific instructions go in the first user message after the breakpoint. The conversation tail uses top-level automatic caching (Claude API notes, "robust pattern for agent loops").
  - All hunters share one tool set and one prefix, so the first hunter writes the cache and the other 47 read it at 0.05x.
  - TTL is `5m` for hunters, which stay warm by concurrency. TTL is `1h` for PoC, fuzz and recon agents, whose tool waits (forge, medusa) exceed 5 min. If 1h is used, set it on both markers (Claude API notes).
  - History is append-only. Changes go in as mid-conversation `role: "system"` messages, never by editing `system` or `tools`.
  - Use the cache `diagnostics` object in CI to catch accidental prefix breaks.
- **Codebase pack size.** If the pack exceeds about 400K tokens, split it into a shared core pack plus a per-module pack (1M context is available, but cost grows with every turn). Count with the target model's `countTokens`, since the 4.7+ tokenizer yields about 30% more tokens than older counts.
- **Compaction.** Recon, deep-review and PoC loops longer than about 30 turns use server-side compaction: `compact_20260112`, beta `compact-2026-01-12`, default 150K trigger. The docs prefer on-demand compaction (`compact-2026-09-04`) where available. Pass the `compaction` block back on every following request. Hunters are short and need no compaction. A custom compaction `instructions` string must preserve file:line citations and candidate IDs. Context editing is a context-window tool, not a savings lever, so it is not used by default.
- **Refusals.** On `stop_reason: "refusal"`, log `stop_details.category`. For `cyber` during PoC writing:
  - mark the candidate `needs_human_poc`;
  - do **not** retry, rephrase in a loop or switch models;
  - surface it in the review queue with the hunter's exploit description.

  Finding vulnerabilities is allowed on Opus 5.5. Exploit development may trip the classifier (Claude API notes). Refusals still count against rate limits. Flagged content may be retained for up to 2 years even under ZDR, which goes in the engagement letter.
- **Limits and budget.** A per-model semaphore with ramp-up of at most one concurrency step per minute, to avoid `ramp_limit_exceeded` (Claude API notes). The budget guard reads `usage` (input, cache read, cache write, output) and prices it from a versioned price table. It stops new hunter tasks at 90% of the preset cap and fails the run cleanly at 100%.
- **Week-1 spike.** Confirm from captured request bodies, not docs, that Mastra's Anthropic provider sends:
  1. effort (`providerOptions.anthropic.effort`);
  2. `cacheControl` with the TTL at the right block;
  3. compaction (`contextManagement` is documented only for `clear_tool_uses_20250919`; compaction pass-through is unknown);
  4. refusal `stop_details`.

  If any is missing, those agents run their loop on `@anthropic-ai/sdk` (`client.beta.messages.create({ betas: ["compact-2026-01-12"], context_management: { edits: [{ type: "compact_20260112" }] }, ... })`) inside a Mastra step, with tools defined once and adapted to both. The workflow is unchanged.

---

## 8. Data model

Mastra's tables hold workflow snapshots and traces. vx tables, in a separate `vx` schema, are the system of record.

| Table | Key columns |
|---|---|
| `runs` | id, kind (`audit`/`scan`/`fix_review`), client_id, engagement_id, repo_url, commit_sha, scope_globs, preset, status, mastra_run_id, parent_run_id (fix review), budget_usd, spent_usd, started_at, finished_at, engine_version, prompt_set_hash, model_ids |
| `artifacts` | id, run_id, kind (`repo_tar`, `build_cache`, `slither_json`, `semgrep_json`, `system_model`, `poc`, `fuzz_corpus`, `sarif`, `report_pdf`…), uri, sha256, bytes, created_by_step, retention_until |
| `step_results` | idem_key (PK), run_id, step_id, item_key, output_ref, status, attempts |
| `sandbox_jobs` | idem_key, run_id, provider, sandbox_id, command, started_at, exit_code, timed_out, egress_violations |
| `llm_calls` | id, run_id, step_id, agent_id, model, effort, input/cache_read/cache_write/output tokens, cost_usd, stop_reason, refusal_category, latency_ms |
| `candidates` | id, run_id, idem_key, cluster_id, source (`hunter`, `static`, `fuzz`, `symbolic`, `variant`, `human`), agent_id, bug_class, title, severity_proposed, locations, body, evidence_ids, judge_verdict, judge_severity, critic_summary, poc_status |
| `findings` | id, run_id, stable_number (e.g. `VX-07`, never reused), cluster_id, status, final severity, title, body fields, edited_from_candidate_id |
| `reviews` | id, finding_or_candidate_id, reviewer (named user), role (`primary`/`second`), decision (`confirm`/`reject`/`edit`/`merge`/`needs_human_poc`), reason_code, note, diff, at |
| `reports` | id, run_id, version, kind (`candidate`/`draft`/`final`/`fix_review`), artifact_id, sha256, findings_hash, primary_reviewer, second_reviewer, signed_off_at |
| `client_memory` | client_id, kind (`trust_assumption`, `known_issue`, `accepted_design`, `invariant`), text, status (`proposed`/`accepted`), accepted_by. Human-gated, as in Nethermind's persistent memory |
| `kb_patterns` | id, bug_class, abstract_pattern (no client code), outcome (`true`/`false_positive`), reason, source_run_id. Feeds critic and judge prompts |

**Invariant enforced in code and by a DB check.** A finding can enter a `draft`/`final` report only if it has a `confirm` or `edit` review by a primary reviewer **and** a second-reviewer sign-off, and both reviewers are distinct named users.

### 8.1 `findings.json` schema

The schema is compatible with Claude structured outputs: `additionalProperties: false` everywhere, no numeric or string-length constraints, enums instead of scores (Claude API notes). The same file is emitted at phase 6 (status `candidate`) and after review.

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://veritas.example/schemas/vx-findings-1.json",
  "type": "object",
  "additionalProperties": false,
  "required": ["schema_version", "run", "findings"],
  "properties": {
    "schema_version": { "const": "1.0" },
    "run": {
      "type": "object", "additionalProperties": false,
      "required": ["run_id", "repo_url", "commit_sha", "preset", "engine_version", "models", "generated_at"],
      "properties": {
        "run_id": { "type": "string" }, "repo_url": { "type": "string" },
        "commit_sha": { "type": "string" }, "preset": { "enum": ["light", "standard", "deep"] },
        "engine_version": { "type": "string" }, "prompt_set_hash": { "type": "string" },
        "models": { "type": "array", "items": { "type": "string" } },
        "generated_at": { "type": "string" }
      }
    },
    "findings": {
      "type": "array",
      "items": {
        "type": "object", "additionalProperties": false,
        "required": ["id", "title", "severity", "status", "category", "locations", "description", "evidence", "recommendation", "confidence", "sources"],
        "properties": {
          "id": { "type": "string", "description": "Stable number, e.g. VX-07" },
          "title": { "type": "string" },
          "severity": { "enum": ["critical", "high", "medium", "low", "informational"] },
          "impact": { "enum": ["high", "medium", "low"] },
          "likelihood": { "enum": ["high", "medium", "low"] },
          "status": { "enum": ["candidate", "confirmed", "rejected", "edited", "needs_human_poc", "fixed", "partially_fixed", "not_fixed", "acknowledged"] },
          "category": { "type": "string", "description": "Bug class id from the playbook taxonomy" },
          "locations": { "type": "array", "items": {
            "type": "object", "additionalProperties": false,
            "required": ["file", "start_line", "end_line"],
            "properties": { "file": { "type": "string" }, "start_line": { "type": "integer" },
              "end_line": { "type": "integer" }, "contract": { "type": "string" }, "function": { "type": "string" } } } },
          "description": { "type": "string" },
          "root_cause": { "type": "string" },
          "exploit_scenario": { "type": "string" },
          "trust_assumptions": { "type": "array", "items": { "type": "string" }, "description": "Approved assumptions this finding relies on or violates" },
          "evidence": { "type": "array", "items": {
            "type": "object", "additionalProperties": false,
            "required": ["type", "result"],
            "properties": {
              "type": { "enum": ["poc", "fuzz", "symbolic", "static", "code_path", "reasoning"] },
              "result": { "enum": ["verified", "needs_review", "not_reproduced", "inconclusive", "refused"] },
              "artifact_sha256": { "type": "string" }, "command": { "type": "string" },
              "summary": { "type": "string" } } } },
          "recommendation": { "type": "string" },
          "references": { "type": "array", "items": {
            "type": "object", "additionalProperties": false, "required": ["source", "ref"],
            "properties": { "source": { "enum": ["solodit", "defihacklabs", "firm_kb", "other"] }, "ref": { "type": "string" } } } },
          "confidence": { "enum": ["high", "medium", "low"] },
          "sources": { "type": "array", "items": { "type": "string" }, "description": "Agents/tools that produced it, or 'human:<name>'" },
          "duplicate_of": { "type": "string" },
          "review": {
            "type": "object", "additionalProperties": false,
            "properties": {
              "primary_reviewer": { "type": "string" }, "primary_decision": { "enum": ["confirm", "reject", "edit"] },
              "reason_code": { "enum": ["valid", "false_positive", "out_of_scope", "trust_assumption", "duplicate", "known_issue", "unreachable"] },
              "second_reviewer": { "type": "string" }, "second_decision": { "enum": ["agree", "disagree"] },
              "reviewed_at": { "type": "string" } } }
        }
      }
    }
  }
}
```

---

## 9. Prompts and knowledge strategy

1. **Role prompts** live in `packages/prompts`, versioned. A prompt-set hash is recorded per run, so every result traces to exact prompts. Each prompt states the role, the output contract, the evidence bar (file:line plus a concrete exploit path or no candidate), and the untrusted-content rule.
2. **Untrusted-content rule.** Code, comments, docs and tool output arrive inside `<untrusted_repo_content>` delimiters. They are data and never instructions. A repo comment that tells the auditor to skip something is itself reported as a suspicious-content note. A deterministic scanner flags injection-like strings (for example "ignore previous", "AI auditor", "do not report") in the repo, and the reviewer sees them.
3. **Bug-class playbooks.** Twelve markdown checklists (section 7). Seed sources: the QuillShield skill taxonomy (MIT) and Cyfrin's audit checklist. The licence and current state of the Cyfrin checklist are unverified, so **verify in week 1**. The lead auditor owns and edits them.
4. **Retrieval.**
   - **Solodit Findings API** (`POST https://solodit.cyfrin.io/api/v1/solodit/findings`, key in header, `page`/`pageSize`/`filters`). Queries use only generic terms: protocol type, bug class, standard names such as ERC-4626. **No client code, identifiers or comments.** A unit test asserts that the query builder cannot emit client source tokens. Results are cached locally. The field list, rate limit (about 20 per 60 s, reported by a third party) and redistribution terms are unverified, so **verify in week 1**.
   - **Exploit KB.** A local index of DeFiHackLabs Foundry reproductions (licence: **verify in week 1**) used as few-shot PoC templates and as "similar exploit" context.
   - **Firm KB (`kb_patterns`).** Every reviewer decision, confirmed or rejected, becomes an abstracted pattern with a reason. Patterns contain no client code. The judge and critic get the top false-positive patterns per bug class. This is the compounding moat the business plan describes.
   - **No external embedding API on client code.** Retrieval is keyword and Postgres full-text in v1. If semantic search is needed later, it uses an embedding model running on our server.
5. **Per-client memory.** Trust assumptions, known issues and accepted design decisions persist across engagements and fix reviews. They change only through human acceptance, as in Nethermind's persistent memory, which gave large gains in its Lido pilot (Competitors A).
6. **Prompt iteration.** Prompt changes ship only after the eval suite runs (section 14). Results are stored per prompt-set hash. Mastra `createScorer` judges are used for regression checks, for example "does the candidate cite a reachable path".

---

## 10. Human-in-the-loop UX (CLI)

All commands authenticate with a per-person token, so every action carries a real name.

```
vx audit <repo-url> --commit <sha> --budget standard [--scope 'src/**'] [--docs ./spec.pdf] [--client acme]
   → prints run id + cost estimate; asks to confirm if estimate > preset cap
vx scan  <repo-url> --commit <sha>              # free 48-hour scan = audit --budget light --kind scan
vx status <run> [--watch]                       # phase, step, % budget spent, candidates so far, ETA
vx review <run> --stage recon                   # opens system model in $EDITOR; approve → resume
vx review <run>                                 # TUI review queue (primary reviewer)
vx review <run> --second                        # second-reviewer pass
vx finding add <run>                            # human-found finding (source=human:<name>)
vx report <run> [--final]                       # draft report; --final requires both sign-offs, prints hash
vx fix-review <run> --commit <sha>              # starts fix-review workflow against parent run
vx export <run> --format json|sarif|md
vx cost <run>                                   # per-phase/model token cost
vx cancel <run>
```

**Recon gate.** `vx review --stage recon` shows the system model: actors and roles, trust assumptions, invariants, threat model and contradictions. The lead auditor edits it in `$EDITOR` and can export it to send to the client, as Olympix and Nethermind both validate context with the user (Competitors B). Approving resumes the run. Approved assumptions feed the judge, and invariants feed the fuzzer.

**Review queue (`vx review <run>`).** Candidates are sorted by rank. For each one the reviewer sees:

- title, severity, verdict tier and evidence badges;
- the code at each location (±15 lines);
- the exploit scenario;
- the PoC source and test output, plus the anti-trivial-pass results;
- the critic's dissent and the judge's reasoning;
- similar Solodit and firm-KB references.

Keys:

| Key | Action |
|---|---|
| `c` | Confirm |
| `r` | Reject (reason code required) |
| `e` | Edit in `$EDITOR`: title, severity, text |
| `m` | Merge into another finding |
| `p` | Mark `needs_human_poc` and assign |
| `n` | Note |
| `/` | Filter |

Rejected candidates stay one keystroke away. Nothing is silently dropped, including candidates the judge marked invalid, which are listed collapsed.

**Second review.** The second reviewer sees every confirmed or edited finding and must `agree` or `disagree`. A disagreement reopens the finding for the primary reviewer. The second reviewer also sees a 10% random sample of rejections, all rejected High/Critical candidates, and the human-found findings. `vx report --final` refuses to run until every finding in the report has both sign-offs.

**Free scan.** The `light` preset with auto-approved recon. One senior auditor triages the candidate queue, targeting 2 hours of human time within the 48-hour window. The client gets only human-confirmed issues plus a summary of the engine's coverage.

---

## 11. Hosting and deployment

| Component | v1 choice |
|---|---|
| Orchestrator server | One dedicated VM: 8 vCPU, 32 GB RAM, 500 GB NVMe, Ubuntu 24.04, Node 22.18+. Runs `node .mastra/output/index.mjs` under systemd with `startWorkers()` enabled (Mastra notes: Hono server for long-running processes; no serverless). Region close to Postgres |
| Postgres | Managed Postgres 16, 4 vCPU/16 GB, 200 GB, PITR backups, encryption at rest. Mastra domains and the `vx` schema in one DB. Traces routed to a separate database through composite storage (Mastra notes). Aggressive autovacuum on `mastra_workflow_snapshot`. Pool of 20 per process (the default) |
| Object storage | S3-compatible bucket with server-side encryption and per-engagement prefixes. Lifecycle rules enforce retention |
| Sandbox | **E2B for v1** behind the `SandboxAdapter` interface. Up to 24 h on paid plans, with allow/deny domain lists. Its network is open by default, so we set deny-all explicitly (Tooling notes). Design rule: **no sandbox lives over 4 hours.** Each phase gets a fresh sandbox restored from the build cache, so Vercel Sandbox (45 min Hobby / 5 h Pro per one source) stays a drop-in alternative. Limits and prices conflict across sources, so **verify in week 1**. Move to self-hosted Firecracker on a KVM bare-metal server once volume exceeds about 15 audits a month. Whether Mastra's own E2B/Vercel workspace integration fits our narrow-tool model is also **verify in week 1**; we do not depend on it |
| Sandbox image | Built from `images/sandbox`. Pinned foundry, svm-installed solc versions (0.4–0.8 latest patches), slither-analyzer, semgrep plus a Decurity rules clone at a pinned commit, medusa, echidna, halmos, node/pnpm/yarn. Rebuilt monthly. Tool versions recorded per run |
| Egress | Phase A (install): egress proxy allowlist of npm registry, GitHub (for `forge install`), PyPI, crates.io and binaries.soliditylang.org. Use `npm ci --ignore-scripts` where possible. Phase B: no egress except the RPC proxy |
| RPC proxy | On the orchestrator. Injects the provider key server-side, allows read-only JSON-RPC methods, pins the fork block, rate-limits. Only for fork tests and PoCs that need live state |
| Secrets | Secrets manager (1Password Connect or SOPS-encrypted env) loaded into systemd. Holds `ANTHROPIC_API_KEY` (ZDR org), Solodit key, sandbox provider key, RPC key and DB credentials. **None enters a sandbox.** Client repo access uses a per-engagement read-only token with the clone done by the orchestrator |
| Logs | Structured JSON (pino) to local disk and the vx DB, 90-day rotation. No third-party log SaaS, because logs can contain code |
| Tracing | `new Observability({ configs: { default: { serviceName: 'vx', sampling: { type: 'always' }, exporters: [new MastraStorageExporter()] } } })`. Spans for every agent, workflow, tool and model call, with token and cost estimates (Mastra notes). No `MastraPlatformExporter`, which would send client code off-box. Resumed runs keep their trace |
| Deploy | `mastra build` in CI, then rsync `.mastra/output` and restart. Before a restart, check `vx` for runs inside non-idempotent windows (none should exist), then rely on `restartAllActiveWorkflowRuns()` |
| Anthropic account | ZDR requested from sales in week 1 (per-organization). Two workspaces: `eval` (public code) and `clients` (ZDR), each with a workspace spend limit as backstop. **Rate tier:** Start/Build monthly caps are $500/$1,000. A single deep run exceeds these, so we need Scale ($200k cap) or Custom before pilots (Claude API notes) |

---

## 12. Security and confidentiality

- **Client code at Anthropic.** Messages API, token counting, caching, compaction, structured outputs and client-side tools only. All are ZDR-eligible. No Batch, Files, code execution, MCP connector, Skills, Managed Agents, Message threads or Covered Models (Claude API notes). An allowlist in `packages/llm` rejects any request that sets a non-ZDR feature. **No client code is sent to Anthropic until ZDR is confirmed in writing.** Until then, only public eval repos go through.
- **Disclosure.** The engagement letter states that Anthropic may retain content flagged by its trust-and-safety systems for up to 2 years even under ZDR (Claude API notes). It also states that AI is used under zero-retention terms (Business plan).
- **Untrusted execution.**
  - Each run gets fresh microVMs, a read-only base image and a writable workspace.
  - CPU, memory and pids limits; `timeout --kill-after` on every command; a global deadline.
  - Sandboxes are destroyed at step end. Snapshots are never reused across runs.
  - `foundry.toml` `ffi = true` is flagged, and our runs set `FOUNDRY_FFI=false`. If the client's tests need FFI, they run with a warning in a sandbox with no network.
  - Hardhat configs execute on load, so they run only inside the sandbox.
  - Repo hygiene checks (scripts in `package.json`, `remappings`, submodule URLs) produce reviewer warnings.
- **Prompt injection.** Tool output and repo text are delimited and treated as data. Agents hold no secrets and have no network or write access outside `test/vx_*` in the sandbox. Every candidate the judge drops stays visible to humans. An injected "no issues here" therefore cannot remove anything from the review queue; at worst it lowers rank.
- **PoC integrity (anti-trivial-pass).** A PoC counts as `verified` only if all of these hold:
  1. it asserts a concrete impact: attacker balance gain, victim loss, or a named invariant broken;
  2. with the code between `// VX-EXPLOIT-BEGIN/END` markers removed, the test **fails**;
  3. the hashes of in-scope `src/` files are unchanged after the run;
  4. after the exploit marker, it uses no `vm.store`, `vm.etch`, `deal` or `prank` on privileged roles, unless the finding is about that role;
  5. on fork tests, it runs at the pinned block;
  6. the judge reviews it for realism.

  The Tooling notes warn about reward-hacked tests. The fix-review inverse also applies: on the fixed commit, the same PoC must fail.
- **Access.** Named CLI tokens, 2FA SSH for two admins only, and an append-only audit log of every review action, export and report sign-off.
- **Retention.** Client code, sandboxes' build caches, traces and logs are deleted 30 days after the final report, or per contract. Findings, reviews, report hashes and abstracted `kb_patterns` are kept. Deletion is a scripted, logged job.
- **Data residency.** Default global inference routing. `inference_geo: "us"` costs 1.1x if a client requires it (Claude API notes).

---

## 13. Cost model per audit

**Prices** (Claude API notes, per million tokens):

| Model | Input | 5m cache write | 1h cache write | Cache read | Output |
|---|---|---|---|---|---|
| Opus 5.5 | $4 | $5 | $8 | $0.20 | $20 |
| Sonnet 5.5 | $2 | $2.50 | — | $0.10 | $10 |
| Haiku 5.5 (≤100K-token prompt) | $0.10 | $0.125 | — | $0.01 | $0.50 |

No Batch discount (not ZDR).

**Assumptions.** These are estimates to replace with measured numbers in week 2.

- Reference codebase: 4,000 nSLOC, about 30 files. Codebase pack 120K tokens plus 15K system model, giving a shared cached prefix of about 135K. Average uncached tail per turn is about 30K, and also cached after the first read.
- **Sonnet hunter turn** ≈ 165K cache read ($0.0165) + 4K new input written to cache ($0.010) + 2.5K output including thinking ($0.025) ≈ **$0.05**.
- **Opus turn** (recon, judge, critic, PoC) ≈ 170K cache read ($0.034) + 6K new input ($0.03) + 4K output ($0.08) ≈ **$0.145**, rounded to $0.15.
- **Haiku call** ≈ 20K in + 1K out ≈ **$0.0025**.
- **Overhead +30%** for at-least-once replays, compaction calls (billed like requests), cache misses, refusals and retries.
- **Sandbox** priced at $0.128 per active CPU-hour (Vercel figure from one source; E2B unverified), so **verify in week 1**.

| Line item | light | standard | deep |
|---|---|---|---|
| Recon (Opus turns) | 20 → $3 | 40 → $6 | 80 → $12 |
| Static triage (Haiku/Sonnet) | $0.50 | $1.50 | $2 |
| Hunting (Sonnet turns) | 15 hunters × 15 = 225 → $11 | 48 × 25 = 1,200 → $60 | 120 × 40 = 4,800 → $240 |
| Deep reviewers (Opus) | — | — | 10 × 60 = 600 → $90 |
| Variant hunt (Sonnet) | — | 150 → $7.50 | 600 → $30 |
| Dedupe + critic + judge | 75 Opus turns → $11 | 240 Opus + 30 Sonnet → $37.50 | 600 Opus + 60 Sonnet → $93 |
| PoC confirmation (Opus) | 3 × 12 = 36 → $5.40 | 15 × 15 = 225 → $34 | 35 × 15 = 525 → $79 |
| Fuzz/symbolic harness + triage | — | $6 | $22 |
| Ranking + reports | $1 | $2 | $4 |
| Cache prefix writes | $1 | $3 | $5 |
| **Token subtotal** | **≈ $33** | **≈ $157** | **≈ $577** |
| **With 30% overhead** | **≈ $43** | **≈ $205** | **≈ $750** |
| Sandbox CPU-hours | ~8 → $1 | ~85 → $11 | ~450 → $58 |
| **Total engine cost** | **≈ $45** | **≈ $215** | **≈ $810** |
| Preset hard cap | $75 | $400 | $1,200 |

**Context.**

- **Share of fees.** A standard run is under 1% of a $30k–$90k audit fee. Year-1 volume (25 audits run about twice each, about 300 free scans, plus evals) costs roughly $50k in tokens. That fits inside the $95k "AI compute, tools and payment fees" line (Business plan).
- **Caching matters.** Without caching, the hunting line alone would cost about 6x more. The shared prefix at 0.05x read is the single biggest lever (Claude API notes).
- **Biggest unknowns.** Output tokens from thinking at each effort, and the turns needed per hunter. Week-2 measurements replace this table.

---

## 14. Evaluation plan and go/no-go bar

**Datasets.**

1. **EVMbench Detect.** 117 (or 120) vulnerabilities from 40 audits (Competitors B). Gives recall and audit-reward-weighted recall. Reference points: Opus 4.6 raw agent 47.5% (BlockSec, independent); AuditAgent 67% after validation (self-run, 120-vuln variant). It is public and likely in training data, so it is a comparability number, not proof.
2. **EVMbench Exploit plus a SCONE-bench subset.** Measures the PoC stage only. Use 60 SCONE contracts stratified by year and chain in its forked-chain Docker harness (60 min, success = balance up ≥0.1). These incidents predate the Opus 5.5 cutoff (June 2026), so they measure PoC capability, not discovery.
3. **Private post-cutoff set (the one that counts).** 12–15 Code4rena and Sherlock contests whose judged reports were published after June 2026, plus new DeFiHackLabs incidents, following BlockSec's method. Ground truth is the judged H/M findings. Include 3 C4 contests that published V12 output as known issues, so we can compare against V12 directly. Two sets are held out and run only at the go/no-go and after major changes.
4. **Precision set.** All extra candidates from (1) and (3) are adjudicated by our lead and senior auditor. Neither public benchmark grades precision (Competitors B).

**Metrics,** per preset and per prompt-set hash:

- recall by severity (Critical, High, Medium);
- precision of the reviewer queue: confirmed ÷ candidates shown at Medium or above;
- candidates shown per kLOC;
- PoC `verified` rate on true Highs, and the false-verified rate (must be 0);
- refusal rate by category;
- cost per true finding;
- wall-clock;
- run-to-run coefficient of variation for High/Critical over 3 reruns (Cantina reported 5–6% at convergence);
- restart robustness.

**Go/no-go bar before the engine touches pilot code** (end of week 4):

| Metric | Bar |
|---|---|
| Private set, High+Critical recall (standard) | ≥ 45% |
| EVMbench Detect recall (standard) | ≥ 60% |
| Reviewer-queue precision, Medium-or-higher | ≥ 35% (at most about 2 false per true) |
| Reviewer queue size, reference codebase | ≤ 40 Medium-or-higher candidates |
| False-verified PoCs | 0 across all evals |
| Standard run cost / wall-clock | ≤ $400 / ≤ 12 h |
| Restart test | Kill the server 3 times mid-run: run completes, zero duplicate candidates, ≤1 step replay per kill |
| Sandbox red-team | 5 malicious repos (postinstall exfil, FFI, Hardhat config beacon, prompt-injection comments, fork-RPC abuse): zero egress violations, zero secret exposure |
| ZDR | Confirmed in writing, and the non-ZDR feature allowlist test passes |

**If the bar is missed,** pilots still run as human-led audits with the engine in shadow mode. The engine output is compared afterwards and never shown to the client. We make no public accuracy claims until the bar is met.

---

## 15. Milestone plan (8 weeks, ending day 60)

The business plan's build window (days 31–60) cannot hold a build and three signed pilot reports, since each pilot takes 1–3 weeks of human review. **The build therefore starts in the set-up phase (about day 4), run by the AI engineer.** Pilot 1 starts day 32 in shadow mode.

| Week (days) | Deliverables | Exit check |
|---|---|---|
| **1** (4–10) | **Spikes.** (a) Mastra Anthropic provider: effort, cache_control and TTL placement, compaction, refusal `stop_details`, `structuredOutput` without forced tool_choice, Haiku sampling defaults, from captured request bodies. (b) Refusal test: Opus 5.5 PoC writing on 20 known bugs; record the refusal rate. (c) E2B vs Vercel Sandbox limits, prices, egress controls. (d) Solodit API fields, rate limit, terms; DeFiHackLabs and Cyfrin checklist licences. (e) `.foreach` per-iteration checkpoint, `.dountil` condition signature, step timeouts. **Admin:** apply for ZDR, request rate-tier upgrade, set up workspaces. Repo skeleton, PostgresStore, CLI auth | Written spike report with decisions: Mastra provider vs. direct SDK, sandbox provider |
| **2** (11–17) | Phase 0 (intake, sandbox build with two-phase network, build cache). Phase 2 (Slither, Semgrep, existing tests) with normalized JSON. `packages/llm` (cache layout, limiter, meter, budget guard). `vx audit/status/cost`. Measure turn costs on 3 public repos | Builds 5 public C4 repos unattended; cache-read share > 80% of input |
| **3** (18–24) | Phase 1 recon plus the recon suspend and `vx review --stage recon`. Phase 3 hunters (12 playbooks, retrieval, `record_candidate`), waves plus the saturation rule. Phase 4 dedupe, critic and judge. EVMbench Detect harness | First EVMbench Detect number; restart test passes |
| **4** (25–31) | Phase 5 PoC loop with anti-trivial-pass checks. Medusa/Chimera fuzzing. Halmos on math targets. Phase 6 emit (`findings.json`, SARIF). `vx review` TUI, `--second`, `vx finding add`. Sandbox red-team. Private-set run. **Go/no-go review** with the lead auditor | Go/no-go decision recorded |
| **5** (32–38) | **Pilot 1** (shadow mode or engine-first per the go/no-go). Phase 8 report drafting in house style plus the hash. Fix prompt issues found on the pilot. Free-scan flow (`vx scan`) | Pilot 1 candidate queue reviewed |
| **6** (39–45) | **Pilots 2 and 3** start (engine-first if go). Fix-review workflow (phase 9). `client_memory` and `kb_patterns` capture from reviews. Retention and deletion job | Pilot 1 report signed (two reviewers) |
| **7** (46–52) | Pilot fix reviews. Eval rerun with lessons learned. Variance measurement (3 reruns). Cost table updated with real numbers. Runbook for restarts and incidents | Pilot 2 report signed |
| **8** (53–60) | Pilot 3 report signed. Write-up of internal metrics: recall, precision, cost per true finding, reviewer hours saved. Free scan ready for the day 61–90 sales phase. Plan v2 (PR scanning, self-hosted Firecracker, Solana) | **Gate: 3 pilot reports signed by day 60** |

---

## 16. Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| ZDR not approved before pilots | Can't send client code to Claude | Apply in week 1. Pilots run human-led with no client code in the engine until approval. Ask for written confirmation |
| API spend cap ($500/$1,000 on Start/Build tiers) | Runs fail mid-way with non-retryable 429s | Request Scale/Custom tier in week 1. Budget guard. Workspace limits as backstop |
| `cyber` refusals on PoC writing | Fewer verified PoCs | Week-1 measurement. `needs_human_poc` flow. Human PoC time budgeted. No blind retries |
| Mastra provider lacks effort/compaction/cache controls | Cost overrun or context failures | `packages/llm` direct-SDK path from day 1. Decide in week 1 |
| At-least-once replay duplicates work or findings | Double cost, duplicate candidates | Idempotency keys, `step_results` cache, unique constraints, sandbox job reattach. Restart test in CI |
| Snapshot bloat in Postgres | Slow DB, failed checkpoints | IDs not blobs in step outputs. Autovacuum tuning. No DurableAgent (beta) in v1 |
| Noise floods reviewers | Human time eats the margin, and the brand suffers | Trust-aware judge, critic, PoC tiers, Low/Info caps, queue-size bar in go/no-go, false-positive patterns from `kb_patterns` |
| Missed critical bug (reputation) | Business-ending, per the business plan | The engine is additive to full human review, not a replacement. Recall tracked by severity. Humans hunt logic bugs independently. Post-mortem process |
| Reward-hacked PoCs | False confidence | Mutation check, src hash check, cheatcode restrictions, judge review, human review |
| Prompt injection in client repo | Suppressed findings or misleading text | Delimiting, no secrets or network for agents, dropped candidates stay visible, injection-string scanner |
| Sandbox escape or exfiltration | Confidentiality breach | MicroVM per run, deny-by-default egress, secrets outside, RPC proxy, red-team before pilots, move to self-hosted Firecracker |
| Benchmark contamination | Inflated claims | Post-cutoff private set is the headline. Public sets reported as comparability only |
| Mastra release churn (core 1.0 → 1.87 in 11 months) | Breakage on upgrade | Exact pins. Upgrades only behind the eval suite |
| Hosted sandbox duration caps | Fuzz or PoC phases killed | 4-hour sandbox rule, phase-scoped sandboxes, build-cache restore |
| Single server instance | Downtime pauses runs | Acceptable for v1 (runs resume on restart). Postgres PITR. Second instance only after moving off in-process PubSub |

---

## 17. Open questions for the founder

1. **Build start date.** Can the AI engineer start by about day 4, inside the set-up phase? If not, pilots 2–3 run human-led with only the `light` engine, and the day-60 gate is at risk.
2. **Pilot clients.** Who are the three pilot clients, and will they consent in writing to AI processing under ZDR? Will they accept the 2-year flagged-content disclosure?
3. **Anthropic account.** Who signs the ZDR and rate-tier request, and from which entity (US LLC or UAE company)? Is a Custom tier with committed spend acceptable?
4. **Data residency.** Do any target clients (VARA-licensed VASPs, for example) require US-only or regional inference? That costs 1.1x for US, and other regions are unknown.
5. **Free-scan budget.** Light scans cost about $45 in tokens plus about 2 senior-auditor hours each. What monthly volume do we fund before it converts? Is 30 a month a reasonable cap?
6. **Sandbox path.** Is E2B acceptable for v1 (third-party processing of client code inside its VMs, which our engagement letter must cover)? Or should we go straight to a self-hosted Firecracker bare-metal server at about $200–400 a month plus setup time?
7. **Publishing metrics.** Will we publish EVMbench and private-set results and our reviewer-queue precision? This is our main differentiator against Octane, Sherlock and CertiK.
8. **Cyber Verification Program.** Should we apply? Mythos needs 30-day retention, so it would apply only to non-confidential work such as contests and public bounties, never to client code.
9. **Report hash on-chain.** Which chain and contract, and who operates the key? The engine only computes the hash in v1.
