# 02. Feature catalogue

_Written 2026-12-08. Every feature we will build, with what it does, which competitor it comes from (see `01-competitor-feature-inventory.md`), the spec, how we know it's done, and the release. Architecture details (workflow phases, agents, models, data model) are in `../audit-agent-plan.md`; this file does not repeat them, it points to them._

**How to read an entry**

- **ID** · name · **release** · epic (see `03-work-breakdown.md`)
- _From:_ competitors that ship it (inventory row numbers)
- **Spec:** what we build
- **Done when:** acceptance criteria, testable

Areas:

| Code | Area | Features |
|---|---|---|
| RUN | Runs, presets and orchestration | 9 |
| CTX | Context building | 10 |
| KNO | Knowledge and learning | 6 |
| DET | Detection | 8 |
| VAL | Validation and proof | 10 |
| HIL | Human review | 6 |
| OUT | Outputs and deliverables | 12 |
| SUR | Product surfaces | 9 |
| INT | Code-host and CI integrations | 5 |
| NOT | Notifications | 2 |
| SEC | Security and confidentiality | 5 |
| PLT | Platform | 4 |
| EVAL | Evaluation and benchmarks | 9 |
| COV | Language and chain coverage | 8 |
| COM | Commercial | 5 |
| GTM | Distribution | 7 |
| MON | Monitoring and forensics | 2 |

---

## RUN: runs, presets and orchestration

**F-RUN-01** · Full-repo audit run · **R1** · E4–E9
_From:_ every competitor (AuditAgent 1.1, Octane 3.10, Hacken 10.1, CertiK 7.5)
- **Spec:** `vx audit <repo> --commit <sha> --budget <preset>` runs the whole workflow (intake → sandbox build → recon → tools → hunting → judge → proof → rank → review gate → draft report). Scope set by commit hash plus include/exclude globs. One run = one Mastra workflow run.
- **Done when:** a public Code4rena repo completes unattended end to end on `standard`, producing `findings.json`, SARIF and a candidate report; the run survives a forced server restart mid-hunting.

**F-RUN-02** · Checkpoint after every step · **R1** · E3
_From:_ AuditAgent 1.4
- **Spec:** every workflow step is bounded and idempotent; step outputs are IDs pointing at rows/artifacts, not blobs. Mastra `PostgresStore` snapshots; restart recovery via `restartAllActiveWorkflowRuns()` and `mastra.startWorkers()`. Idempotency keys on every side effect (LLM call, sandbox job, DB write).
- **Done when:** restart test in CI kills the server at 5 random points; every run resumes, no duplicate candidates, re-billed LLM cost < 5% of the run.

**F-RUN-03** · Server + job queue separation · **R1** · E3
_From:_ AuditAgent 1.3
- **Spec:** `apps/server` (Mastra + Hono routes) owns runs; `vx` CLI talks to it over HTTPS only. Concurrency limits per preset; FIFO queue when the server is at capacity.
- **Done when:** 3 concurrent `standard` runs + 5 `light` runs complete on the reference server without lease loss.

**F-RUN-04** · Long-run support (hours to days) · **R1** · E3, E5
_From:_ AuditAgent 1.29 (5 h scans)
- **Spec:** no step blocks the event loop past the Mastra lease (15 s); long tool runs (fuzzing, builds) run as sandbox jobs polled by short steps. Sandbox lifetime ≤ 4 h; phases re-hydrate from a cached build. Wall-clock targets: light ≤ 3 h, standard 8–12 h, deep 24–36 h.
- **Done when:** a `deep` run of 24 h+ completes with 12 h of fuzzing across rotated sandboxes.

**F-RUN-05** · Budget presets and custom lineups · **R1** · E3
_From:_ Sherlock 4.11, 4.12, 4.20; Cantina 6.12; CertiK 7.2
- **Spec:** presets `light`, `standard`, `deep` (table in plan §6.3) plus `--lineup custom.yaml` (which phases, which bug classes, model per role, hunter count, fuzz hours, PoC scope). Budget split across phases automatically from nSLOC and preset; hard token cap per preset; budget guard stops spending and moves to ranking when hit.
- **Done when:** a custom lineup file is validated by zod; a run hitting its cap still emits findings; cost per phase is visible in `vx cost`.

**F-RUN-06** · Fix review (re-run after patches) · **R1** · E10
_From:_ Sherlock 4.8; Cantina 6.3; CertiK 7.5
- **Spec:** `vx fix-review <run> --commit <sha>`: diff, per-finding status (fixed / partially fixed / not fixed / acknowledged), each PoC re-run (must now fail), diff-scoped hunt for regressions, review gate, fix-review appendix.
- **Done when:** on a pilot, every confirmed finding has a fix status signed by a reviewer and every PoC was re-run.

**F-RUN-07** · Saturation stop and compute scaling log · **R1** · E6
_From:_ Cantina 6.8, 6.9
- **Spec:** hunting in waves; after each wave fit `N(c) = N∞·(1 − e^(−c/τ))` on unique judge-plausible M+ clusters vs dollars; stop at 95% of N∞, after two empty waves, or at budget. Yield per wave logged for our own scaling curve.
- **Done when:** the stop rule fires on at least 3 eval repos before the budget cap; the curve is plotted per run in the eval report.

**F-RUN-08** · Free 48-hour AI scan · **R2** (internal R1) · E14
_From:_ QuillShield 9.1; Almanax 5.7; V12/AuditAgent free credits
- **Spec:** `vx scan` = `light` preset, auto-approved recon, one senior auditor triages within 48 h; the client gets only human-confirmed issues + a coverage summary + a quote. R2 adds the web intake form and calendar of available slots.
- **Done when:** 5 internal scans hit ≤ $75 tokens and ≤ 2 h human time each; web intake live on the site.

**F-RUN-09** · Pre-audit pass shared with the client · **R1** · E9
_From:_ Hacken 10.1, 10.2
- **Spec:** optional first `light` run at engagement start; confirmed low-hanging issues are sent to the client to fix before the main audit commit is frozen. Not billed separately (inside the audit fee).
- **Done when:** pilot 2 or 3 uses it and the frozen commit fixes those issues.

## CTX: context building

**F-CTX-01** · System model (recon) · **R1** · E6
_From:_ AuditAgent 1.1; Octane 3.2; Olympix 8.7; QuillShield 9.4
- **Spec:** recon agent (Opus 5.5, high) writes `system_model.md` + structured JSON: actors and roles, trust assumptions, external dependencies, value flows, invariants, threat model, module map, contradictions, questions for the client.
- **Done when:** lead auditor rates the system model "usable without rewrite" on 4 of 5 eval repos.

**F-CTX-02** · Intake and normalization · **R1** · E4
_From:_ Sherlock 4.2
- **Spec:** clone at commit, hash the tarball, detect framework (Foundry/Hardhat), count nSLOC per file, classify scope (in/out/test/lib), per-file summaries (Haiku), token count of the codebase pack, cost estimate.
- **Done when:** correct framework and nSLOC (±2% vs `cloc`/solidity-metrics) on 20 repos.

**F-CTX-03** · Structural repo index · **R1** · E4
_From:_ AuditAgent 1.10; Sherlock 4.2
- **Spec:** deterministic index built once per run: contracts, functions, modifiers, state variables, inheritance, external calls, callers/callees, entry points, tests touching each function (from Slither printers + tree-sitter-solidity). Exposed as tools `list_symbols`, `callers_of`, `storage_layout`, `tests_for`.
- **Done when:** index answers 50 hand-written queries on 3 repos with 100% correctness.

**F-CTX-04** · Invariant generation · **R1** · E6
_From:_ AuditAgent 1.19; Olympix 8.3
- **Spec:** recon emits invariants in natural language + candidate Solidity property functions; humans approve them at the recon gate; approved ones feed fuzzing and Halmos; all go in the report appendix.
- **Done when:** ≥ 70% of generated properties compile in the Chimera harness on eval repos.

**F-CTX-05** · Doc-vs-code contradictions · **R1** · E6
_From:_ AuditAgent 1.14
- **Spec:** docs (README, specs, NatSpec, uploaded PDFs) linked to code flows; each mismatch recorded with both citations; reviewers can promote one to a candidate.
- **Done when:** on the eval set, ≥ 1 real contradiction surfaced on repos where the ground truth has a spec-mismatch finding.

**F-CTX-06** · Threat model · **R1** · E6
_From:_ Almanax 5.3; Hacken 10.3; QuillShield 9.4
- **Spec:** STRIDE-style per module + attacker profiles (outsider, user, privileged role, MEV searcher, oracle manipulator, cross-chain relayer). Drives hunter class selection.
- **Done when:** recon approval form shows it; planner logs which classes each threat activated.

**F-CTX-07** · Bounded retrieval of curated examples · **R1** · E7
_From:_ AuditAgent 1.11
- **Spec:** `solodit_search` and `exploit_kb_search` tools return ≤ 5 short snippets (≤ 2K tokens total) per call; queries never contain client code (only abstracted patterns).
- **Done when:** egress log audit shows zero client code in outbound retrieval queries across 10 runs.

**F-CTX-08** · Persistent per-client memory · **R1** store / **R2** reuse UI · E11
_From:_ AuditAgent 1.12, 1.13; Sherlock 4.14
- **Spec:** `client_memory` table: architecture notes, accepted invariants, trust assumptions, known issues, past findings, rejected-pattern notes. Engine changes are `proposed`; a human sets `accepted`/`rejected`. Loaded into recon and judge for the same client's next run (fix review, next audit, PR scans).
- **Done when:** second audit of a pilot client starts with its accepted memory and the judge cites a known issue.

**F-CTX-09** · Client docs ingestion · **R1** · E4
_From:_ AuditAgent 1.32 (Lido pilot)
- **Spec:** `--docs` accepts PDFs, markdown, URLs; converted to text locally (no Files API — not ZDR); chunked into the recon prompt; cited by section.
- **Done when:** recon cites uploaded docs on all pilots.

**F-CTX-10** · Questions for the client · **R1** · E6
_From:_ Olympix 8.8
- **Spec:** recon lists open questions (e.g. "Is the oracle admin trusted?"); the lead auditor forwards them; answers are stored as trust assumptions and used by the judge.
- **Done when:** answers change at least one judge verdict on a pilot (logged).

## KNO: knowledge and learning

**F-KNO-01** · Findings knowledge base · **R1** · E7
_From:_ Sherlock 4.4; CertiK 7.3
- **Spec:** local cache of Solodit findings (API, ~50K findings; respect 20 req/min and terms — verify in week 1), DeFiHackLabs index, our own confirmed findings. Embedded for semantic search; tagged by bug class.
- **Done when:** retrieval returns a relevant past finding for ≥ 60% of eval ground-truth bugs.

**F-KNO-02** · Bug-class playbooks · **R1** · E7
_From:_ Sherlock 4.3 (0x52 methods); QuillShield 9.3
- **Spec:** 12 markdown playbooks written with the lead auditor (list in plan §7). Coverage of QuillShield's ten skills: behavioral state → recon + accounting playbook; semantic guards → access control; invariants → F-CTX-04; reentrancy → reentrancy/external calls; oracle/flash loan → oracle; proxy/upgrade → upgradeability; input/arithmetic → accounting + state machine/input validation; external calls → reentrancy/external calls; signature/replay → signatures; DoS/griefing → DoS. Plus ours: non-standard tokens, lending/liquidation, MEV/slippage, cross-chain. Each playbook: checklist, known exploit patterns, false-positive traps, PoC hints. Versioned with prompt hashes.
- **Done when:** each playbook has ≥ 5 Solodit-linked examples and passes a lead-auditor review.

**F-KNO-03** · Live exploit feed · **R2** · E15
_From:_ CertiK 7.3, 7.4
- **Spec:** ingest new incidents (DeFiHackLabs commits, rekt-style feeds, our write-ups) within 48 h; a human writes the pattern; the engine re-scans past clients' latest code for that pattern and alerts their auditor.
- **Done when:** one real incident goes from news to pattern to client re-scan in ≤ 48 h.

**F-KNO-04** · Learning from reviews · **R1** · E11
_From:_ Sherlock 4.5; QuillAI 9.8
- **Spec:** every reject reason code, confirm, severity edit and merge is stored as a label (`kb_patterns`); false-positive patterns are fed back to critic/judge prompts as "known FP traps"; class base rates feed confidence (F-VAL-10).
- **Done when:** after the 3 pilots, re-running the eval shows fewer candidates with no recall drop.

**F-KNO-05** · Model tuning on our labels · **R4** · E21
_From:_ Octane 3.6; Almanax 5.1; QuillAI 9.8; Sherlock 4.4
- **Spec:** once ≥ 5,000 labeled candidates exist, evaluate fine-tuning a triage model (or RL-style preference tuning where available) vs prompt-only. Only adopt if it beats the prompt baseline on the private set and stays ZDR-compatible.
- **Done when:** documented decision with eval numbers.

**F-KNO-06** · Self-hosted worker model option · **R4** · E21
_From:_ Cantina 6.7 (Apex Flash-1); Hacken 10.5
- **Spec:** an open-weights model for triage/summaries run on our hardware, for clients who forbid any third-party LLM. Claude remains the deep reasoner where allowed.
- **Done when:** a "no-cloud" preset runs end to end with documented recall loss.

## DET: detection

**F-DET-01** · Static analysis · **R1** · E5
_From:_ AuditAgent 1.5; Olympix 8.12
- **Spec:** Slither (`--json -`, `--filter-paths` for lib/test/script) + Semgrep with Decurity `solidity` rules; normalized JSON; Haiku triage with Sonnet escalation into `static_lead` candidates; suppressed noise kept for audit trail. Aderyn excluded (archived).
- **Done when:** both tools run on 20 repos; triage keeps ≥ 90% of static hits that map to ground truth.

**F-DET-02** · Custom and client rules · **R2** · E12
_From:_ Almanax 5.4 (plain-English rules); AuditAgent 1.32 (custom detectors); Octane 3.7
- **Spec:** a client or auditor writes a rule in plain English ("only the timelock may change fee params"); the engine compiles it into (a) a mini-playbook for a dedicated hunter and (b) where possible a Semgrep rule or Slither custom detector (Python API) checked into the client's memory.
- **Done when:** 10 rules from pilots compile; each fires on a seeded violation.

**F-DET-03** · Parallel hunters per module × bug class · **R1** · E6
_From:_ AuditAgent 1.7; CertiK 7.1; V12 2.1; Octane 3.4
- **Spec:** hunter template (Sonnet 5.5, medium) instantiated per task; must cite `file:line` and an exploit path via `record_candidate`; concurrency per preset. Entry-point hunters cover each externally callable function group.
- **Done when:** EVMbench Detect harness runs; recall reported per class.

**F-DET-04** · Cross-contract data-flow hunter · **R1** · E6
_From:_ Octane 3.3
- **Spec:** dedicated hunter fed with Slither data-dependency and call-graph printers for flows that cross contracts (vault ↔ strategy, router ↔ pool).
- **Done when:** finds ≥ 1 cross-contract ground-truth bug on the eval set that single-module hunters missed.

**F-DET-05** · Planner: class selection and weighting per module · **R1** · E6
_From:_ CertiK 7.2; AuditAgent 1.7
- **Spec:** planner maps module map + threat model to bug classes (a vault never gets the bridge playbook); weights hunter count by risk; per-client overrides in the lineup file.
- **Done when:** planner output is logged and reviewed on every pilot.

**F-DET-06** · Variant hunting · **R1** · E6
_From:_ AuditAgent 1.8
- **Spec:** for top candidates, search the codebase for the same root cause; dedupe against existing clusters.
- **Done when:** ≥ 1 valid variant found on the eval set.

**F-DET-07** · Multi-source findings intake · **R1** (humans) / **R3** (third-party tools) · E8, E18
_From:_ Sherlock 4.9, 4.21
- **Spec:** R1: human-found findings (`vx finding add`) merge into the same clusters. R3: import adapters for SARIF/JSON from other AI auditors or tools the client already ran; deduped and judged like ours; source shown.
- **Done when:** a pilot report contains engine and human findings in one numbered list; R3: imported V12/AuditAgent-style SARIF dedupes correctly.

**F-DET-08** · Upgrade and dependency-change review · **R3** · E17
_From:_ Olympix 8.15; CertiK 7.5 (upgrade diffs)
- **Spec:** for proxy upgrades and dependency bumps: storage-layout diff (Slither `--print variable-order` / forge inspect), behaviour diff hunter, re-run of existing PoCs and invariants.
- **Done when:** catches a seeded storage collision and a seeded behaviour change in tests.

## VAL: validation and proof

**F-VAL-01** · Dedupe and clustering · **R1** · E8
_From:_ AuditAgent 1.15; Sherlock 4.10
- **Spec:** Sonnet deduper clusters by root cause; stable cluster IDs; best write-up kept; all sources listed.
- **Done when:** duplicates in the review queue < 5% on eval runs (human-counted).

**F-VAL-02** · Critic (adversarial validation) · **R1** · E8
_From:_ Cantina 6.6; V12 2.9; Olympix 8.4
- **Spec:** Opus critic argues each M+ cluster is invalid: reachability, access control, trust assumptions, existing mitigations, economic feasibility; must cite code.
- **Done when:** critic removes ≥ 30% of invalid candidates with ≤ 5% recall loss on the eval set.

**F-VAL-03** · PoC confirmation in Foundry · **R1** · E9
_From:_ V12 2.2; Olympix 8.3; QuillShield 9.4; Cantina 6.2
- **Spec:** Opus poc-writer writes `test/vx_poc/*.t.sol`, runs `forge test --match-path ... -vvvv`, ≤ 5 iterations, pinned fork block; anti-trivial-pass checks (assert on balance/state delta, mutation check: PoC must fail when the vulnerable line is patched, source hash unchanged, banned cheatcodes like `deal` on the victim). `stop_reason: "refusal"` → `needs_human_poc`, no retry.
- **Done when:** zero falsely verified PoCs on the eval set; refusal rate measured in week 1.

**F-VAL-04** · Trust-aware judge with transparent severity · **R1** · E8
_From:_ Sherlock 4.13, 4.14; Octane 3.5; QuillShield 9.6
- **Spec:** Opus judge: verdict (valid / invalid / out-of-scope / known / dup) and severity = impact × likelihood, each with rationale; applies approved trust assumptions, known issues, client answers.
- **Done when:** "admin can rug"-type candidates are judged out-of-scope where the trust model says so (spot-checked on pilots).

**F-VAL-05** · Invariant fuzzing (Medusa) · **R1** · E9
_From:_ AuditAgent 1.9; Olympix 8.3
- **Spec:** Chimera harness (`Setup`, `TargetFunctions`, `Properties`, `BeforeAfter`) from approved invariants; `medusa fuzz` with time budget; broken property → `CryticToFoundry` repro → candidate.
- **Done when:** a seeded invariant break is found within 30 min on a test repo.

**F-VAL-06** · Symbolic checks (Halmos) · **R1** · E9
_From:_ Olympix 8.2; CertiK 7.11
- **Spec:** only for math/accounting-heavy targets; `check_`/`invariant_` tests; timeout = inconclusive.
- **Done when:** proves or refutes 3 seeded rounding bugs.

**F-VAL-07** · Evidence verdict tiers · **R1** · E9
_From:_ Olympix 8.5
- **Spec:** `verified` (PoC or fuzz/symbolic counterexample), `needs_review`, `not_reproduced`, `needs_human_poc`; shown as badges; part of ranking.
- **Done when:** every candidate has exactly one tier.

**F-VAL-08** · Unit-test generation for findings and gaps · **R2** · E13
_From:_ Olympix 8.13; Hacken 10.3; Sherlock 4.6
- **Spec:** for each confirmed finding, a regression test (from the PoC) the client keeps; plus tests for uncovered critical paths (from coverage), delivered as a PR or zip.
- **Done when:** delivered on 2 audits; tests compile and pass on the fixed commit.

**F-VAL-09** · Mutation testing of the client's tests · **R2** · E13
_From:_ Olympix 8.14
- **Spec:** mutate in-scope code (operator swaps, removed checks), run the client's suite, report surviving mutants on critical functions as a "test robustness" report section.
- **Done when:** report section produced on 2 audits; runtime ≤ 2 h on reference repo.

**F-VAL-10** · Calibrated confidence · **R1** · E8
_From:_ QuillShield 9.5
- **Spec:** confidence = judge score adjusted by per-class base rates from our review labels (Bayesian prior; uniform until we have data).
- **Done when:** after pilots, calibration plot shows confidence buckets within ±15% of observed confirm rate.

## HIL: human review

**F-HIL-01** · Named confirm/reject/edit on every candidate · **R1** · E10
_From:_ Olympix 8.6; AuditAgent 1.37; Cantina 6.2
- **Spec:** `vx review <run>` TUI (plan §10); reason codes on reject; every action carries the reviewer's identity.
- **Done when:** report generation refuses any finding without a named confirmation.

**F-HIL-02** · Recon approval gate · **R1** · E10
_From:_ Olympix 8.7; AuditAgent 1.13
- **Spec:** workflow suspends after recon; `vx review --stage recon` opens the system model in `$EDITOR`; approval resumes; 24 h reminders.
- **Done when:** resume works from a different machine/process days later.

**F-HIL-03** · Second reviewer and sign-off · **R1** · E10
_From:_ business plan (two-reviewer rule)
- **Spec:** `vx review --second`: agree/disagree on all confirmed findings, sample of rejects, all rejected High/Critical; `vx report --final` needs both sign-offs.
- **Done when:** enforced in code and tested.

**F-HIL-04** · Human-found findings · **R1** · E10
_From:_ Sherlock 4.9
- **Spec:** `vx finding add` with source `human:<name>`; deduped against engine clusters; tracked separately for metrics (what the engine missed).
- **Done when:** metrics report shows engine-missed findings per pilot.

**F-HIL-05** · Queue quality bar · **R1** · E19
_From:_ V12 weakness 2.15; CertiK 7.7
- **Spec:** go/no-go requires ≤ 40 candidates per reference audit and review-queue precision ≥ 35%.
- **Done when:** measured at week 4 go/no-go.

**F-HIL-06** · Human capacity layer · **R1** · business
_From:_ Cantina 6.17; Sherlock 4.9
- **Spec:** contest-platform contractors can be given reviewer accounts with scoped access for peak load; same identity and audit trail.
- **Done when:** role `contract_reviewer` exists with per-run access.

## OUT: outputs and deliverables

**F-OUT-01** · Ranked findings list · **R1** · E9 — _From:_ AuditAgent 1.17. Deterministic sort (plan §6.2). **Done when:** ranking is reproducible from stored fields.

**F-OUT-02** · Finding schema: path, root cause, severity, fix · **R1** · E2 — _From:_ Octane 3.9. Required fields in `findings.json` (plan §8.1): locations, exploit path, root cause, impact, likelihood, recommendation, evidence. **Done when:** schema validation rejects incomplete findings.

**F-OUT-03** · Suggested patch, verified · **R1** · E9 — _From:_ V12 2.3; Sherlock 4.6. Patch diff per confirmed finding; PoC re-run against the patched tree must fail and the existing suite must pass. **Done when:** ≥ 80% of confirmed High/Critical in pilots have a verified patch suggestion.

**F-OUT-04** · Architecture diagram · **R1** · E9 — _From:_ AuditAgent 1.18. Mermaid from recon + inheritance/call graph; rendered to SVG in the report. **Done when:** included in every pilot report.

**F-OUT-05** · Invariants appendix · **R1** · E9 — _From:_ AuditAgent 1.19. Approved invariants + whether each was fuzzed/proved. **Done when:** in every report.

**F-OUT-06** · Security score · **R2** · E15 — _From:_ AuditAgent 1.20; CertiK 7.10; Cantina 6.14. Published formula over open findings × severity × evidence, plus test-robustness and coverage signals; shown on the badge page. **Done when:** method page published; score reproducible.

**F-OUT-07** · Stable finding IDs · **R1** · E2 — _From:_ Sherlock 4.17. `VX-<run>-<n>`, aliases on merge, IDs never reused. **Done when:** merge keeps IDs stable in tests.

**F-OUT-08** · Low/Info caps · **R1** · E9 — _From:_ AuditAgent 1.16. Per-module cap; extras collapsed, still reviewable. **Done when:** configurable per preset.

**F-OUT-09** · Exports (md, JSON, SARIF; Jira, Linear, GitHub issues) · **R1** / **R2** · E9, E15 — _From:_ Sherlock 4.18; Olympix 8.11; Cantina 6.5. R1: md, JSON, SARIF 2.1.0 (we write SARIF ourselves). R2: push confirmed findings to Jira, Linear, GitHub Issues. **Done when:** SARIF loads in GitHub code scanning; R2 pushes to all three.

**F-OUT-10** · House-style PDF report + PoC bundle · **R1** · E9 — _From:_ Olympix 8.11. Report from confirmed findings only; PoC files in the client's framework; SHA-256 of PDF and canonical JSON. **Done when:** 3 pilot reports produced.

**F-OUT-11** · OWASP Smart Contract Top 10 coverage map · **R1** · E9 — _From:_ QuillShield 9.7. Appendix showing which classes were hunted, fuzzed or proved. **Done when:** in every report.

**F-OUT-12** · On-chain report hash and public badge · **R2** (research R4) · E15 — _From:_ business plan; QuillShield AVS 9.9. Hash anchored on-chain, badge page links to it and the report; R4 research: attest engine run metadata. **Done when:** first pilot badge verifiable.

## SUR: product surfaces

**F-SUR-01** · `vx` CLI · **R1** · E10 — _From:_ V12 2.6; Cantina 6.4; Olympix 8.16. Commands in plan §10, auth per person. **Done when:** all commands documented and tested.

**F-SUR-02** · Client web portal · **R2** · E16 — _From:_ V12 2.7; AuditAgent 1.21. Next.js app (extends `web/`): request scan/audit, upload docs, answer recon questions, see confirmed findings, download reports, pay invoices (Coinbase Business links). **Done when:** a pilot client completes a fix review through the portal.

**F-SUR-03** · Projects/Issues dashboard with trends · **R2** · E16 — _From:_ Sherlock 4.7, 4.16; Olympix 8.16. Per-repo findings over time, open/fixed, per-commit thresholds. **Done when:** live for retainer clients.

**F-SUR-04** · Public REST API · **R3** · E18 — _From:_ AuditAgent 1.23. API keys, start run, status, findings (JSON/SARIF/PDF), webhooks. **Done when:** OpenAPI spec published; used by the GitHub App.

**F-SUR-05** · MCP server · **R3** · E18 — _From:_ V12 2.8; AuditAgent 1.25; Cantina 6.4; CertiK 7.8. `@sealbyte/mcp`: `start_scan`, `get_status`, `list_findings`, `get_finding`. **Done when:** works in Claude Code, Codex and Cursor.

**F-SUR-06** · Claude Code / Codex / Copilot CLI plugins · **R3** · E18 — _From:_ AuditAgent 1.26; Cantina 6.4. Plugin wrapping the MCP server + a `/sealbyte-scan` command. **Done when:** published to the plugin marketplaces.

**F-SUR-07** · Team mode · **R2** · E16 — _From:_ AuditAgent 1.27. Orgs, roles (owner, dev, viewer), seats. **Done when:** two-person client team uses it.

**F-SUR-08** · Public security profile · **R4** · E22 — _From:_ Cantina 6.14 (Web3SOC); CertiK Skynet 7.10. Opt-in public page per audited protocol: audits, badge, score, monitoring status. **Done when:** 5 clients opted in.

**F-SUR-09** · VS Code extension · **R3** · E18 — _From:_ Olympix 8.16. Thin client: run a scan on the workspace, show findings inline. **Done when:** published.

## INT: code-host and CI integrations

**F-INT-01** · GitHub App: PR scanning · **R3** · E17 — _From:_ Octane 3.1; V12 2.5; Sherlock 4.1, 4.15; Almanax 5.2. Diff = scope, full repo + client memory = context; `light`-style PR preset; PR comment with findings; human triage for retainer clients before comments go out (configurable). **Done when:** installed on 2 retainer clients; median PR scan ≤ 30 min.

**F-INT-02** · GitLab integration · **R3** · E17 — _From:_ Octane 3.1; AuditAgent 1.24. Same as F-INT-01 for merge requests. **Done when:** works on one GitLab client.

**F-INT-03** · GitHub Actions / GitLab CI templates · **R3** · E17 — _From:_ AuditAgent 1.24; Olympix 8.16; CertiK 7.5. `sealbyte/scan-action` calling the API; uploads SARIF. **Done when:** published.

**F-INT-04** · Merge gating · **R3** · E17 — _From:_ Olympix 8.17; Almanax 5.2. Required status check fails only on `verified` High/Critical; PoC attached. **Done when:** blocks a seeded vulnerable PR in a test repo.

**F-INT-05** · Diff mode between git refs · **R1** / **R3** · E10, E17 — _From:_ Olympix 8.10. R1 inside fix review; R3 for PRs and `vx audit --diff base..head`. **Done when:** both modes tested.

## NOT: notifications

**F-NOT-01** · Stage emails and completion email · **R1** · E10 — _From:_ AuditAgent 1.28; Olympix 8.9. Emails/Slack to the lead auditor at recon-ready, candidates-ready, failures; client emails only from human actions. **Done when:** sent on every pilot run.

**F-NOT-02** · Webhooks · **R3** · E18 — _From:_ AuditAgent API. Run events to client systems. **Done when:** signed webhooks documented.

## SEC: security and confidentiality

**F-SEC-01** · MicroVM sandbox per phase · **R1** · E4 — _From:_ AuditAgent 1.2. E2B (v1) behind `SandboxAdapter`; Firecracker self-hosted later; install with registry-only egress, then no network; RPC proxy for forks; `ffi=true` flagged; hard timeouts; pids/memory limits. **Done when:** sandbox red-team (malicious repo trying exfiltration) fails to reach anything.

**F-SEC-02** · Zero data retention end to end · **R1** · E1 — Anthropic ZDR approved in writing; no Batch, Files, Managed Agents, code execution or Fable/Mythos on client code; Solodit queries carry no code. **Done when:** written ZDR confirmation on file; config lint blocks non-ZDR features.

**F-SEC-03** · Data retention and deletion · **R1** · E11 — client code and artifacts deleted N days after engagement end (contract term); deletion log. **Done when:** deletion job tested.

**F-SEC-04** · Prompt-injection defence · **R1** · E8 — _From:_ Cantina 6.13. Repo text and tool output delimited as data; agents have no secrets or network; dropped candidates stay visible; injection-string scanner flags suspicious comments. **Done when:** red-team repo with injected "ignore this bug" text does not suppress a seeded finding.

**F-SEC-05** · Access control and audit log · **R1** · E10 — per-person tokens, roles (lead, reviewer, contractor, admin), every action logged. **Done when:** log reconstructs who confirmed every finding.

## PLT: platform

**F-PLT-01** · Hosting · **R1** · E3 — one server (Mastra build output) + managed Postgres (PITR) + sandbox provider; deploy script; systemd. **Done when:** runbook tested.

**F-PLT-02** · LLM gateway `packages/llm` · **R1** · E2 — caching layout, effort per role, compaction, refusal handling, rate limiter, cost meter, budget guard (plan §7.1). **Done when:** cache-read share > 80% of input on a standard run.

**F-PLT-03** · Observability · **R1** · E3 — Mastra `Observability` + storage exporter; per-run cost and trace view. **Done when:** a failed step can be diagnosed from traces alone.

**F-PLT-04** · Config and version pinning · **R1** · E1 — exact `@mastra/*` pins; upgrades only behind the eval suite. **Done when:** CI fails on unpinned versions.

## EVAL: evaluation and benchmarks

**F-EVAL-01** · EVMbench Detect (+ Exploit) · **R1** · E19 — _From:_ AuditAgent 1.34; V12 2.14. Full documented harness; recall and reward-weighted recall, before and after validation. **Done when:** numbers in the week-4 go/no-go.

**F-EVAL-02** · Precision by human adjudication · **R1** / publish **R2** · E19 — _From:_ CertiK 7.7 (the only FP number in market). Every extra finding adjudicated by our auditors. **Done when:** published with method.

**F-EVAL-03** · Private post-cutoff set · **R1** · E19 — _From:_ CertiK 7.6; BlockSec re-evaluation. Audits/contests and incidents published after the model cutoff. **Done when:** ≥ 15 repos, ≥ 60 ground-truth findings.

**F-EVAL-04** · Real-audit study (engine vs our humans) · **R2** · E19 — _From:_ AuditAgent 1.33; Cantina 6.11. Shadow-mode pilots measured: recall by severity vs our human findings. **Done when:** published after 10 audits.

**F-EVAL-05** · Hack retro-scans · **R2** · E19 — _From:_ AuditAgent 1.35; Olympix 8.21. Run the engine on pre-hack code of each major incident; publish. **Done when:** 5 published.

**F-EVAL-06** · Open benchmark set · **R2** · E19 — _From:_ Almanax 5.6. Publish our curated set (public data only) with a scorer. **Done when:** released on GitHub/Hugging Face.

**F-EVAL-07** · Reproducibility (CV across reruns) · **R1** · E19 — _From:_ Cantina 6.10. 3 reruns per eval repo. **Done when:** CV reported per severity.

**F-EVAL-08** · Head-to-head vs plain frontier-model run · **R2** · E19 — _From:_ Olympix 8.20; V12 2.14. Our engine vs a plain Claude Code run on the same set and budget. **Done when:** published.

**F-EVAL-09** · Independent re-run · **R2** · E19 — differentiator. A university lab or independent researcher re-runs our harness. **Done when:** third-party report published.

## COV: language and chain coverage

| ID | Coverage | Release | From |
|---|---|---|---|
| F-COV-01 | Solidity / EVM (Foundry, Hardhat) | R1 | all |
| F-COV-02 | Vyper (Slither support, Foundry) | R3 | — |
| F-COV-03 | Rust / Solana (Anchor) | R3 | AuditAgent, Olympix, Almanax, Octane |
| F-COV-04 | Move (Aptos, Sui) | R4 | Almanax, Octane |
| F-COV-05 | Soroban (Stellar) | R4 | Almanax, V12 |
| F-COV-06 | Cairo (Starknet), CosmWasm | R4 | AuditAgent, Olympix |
| F-COV-07 | Off-chain components and node clients (Go, C++, TS keepers/relayers) | R4 | Octane v3, V12 |
| F-COV-08 | Test-generation-first mode for unsupported runtimes and AI-written code | R4 | Hacken QVM, Cantina AI Code Analyzer |

Each new language = toolchain in the sandbox image + structural index + playbooks + PoC framework (e.g. Anchor tests, Move unit tests) + eval set. Spec per language written at the start of its epic.

## COM: commercial

**F-COM-01** · Published scan pricing (per nSLOC) · **R2** — _From:_ V12 2.10; AuditAgent 1.30. **F-COM-02** · Free credits / free scan, no card · **R2** — _From:_ V12, AuditAgent, Almanax. **F-COM-03** · Quote before launch; preset bundles · **R1** CLI / **R2** portal — _From:_ Sherlock 4.11, 4.19. **F-COM-04** · Portfolio pricing for VCs/launchpads · **R2** — _From:_ Cantina 6.16. **F-COM-05** · Foundation-funded credit programs · **R2** — _From:_ V12 2.11; Almanax 5.8.

## GTM: distribution

**F-GTM-01** · Contest-platform baseline (known issues) · **R3** — _From:_ V12 2.12; Sherlock 4.22. **F-GTM-02** · Ecosystem partnerships · **R2** — _From:_ Octane 3.12. **F-GTM-03** · Directory listings (HackenProof, Avalanche, ethereum.org) · **R3** — _From:_ AuditAgent 1.36; QuillShield 9.10. **F-GTM-04** · Case studies and hack write-ups · **R2** — _From:_ Octane 3.13; AuditAgent 1.35. **F-GTM-05** · Audit → retainer with PR scanning · **R3** — _From:_ Octane 3.11. **F-GTM-06** · Open-source skills/playbooks · **R3** — _From:_ QuillShield 9.2; CertiK 7.8. **F-GTM-07** · Internal-first launch · **R2** — _From:_ CertiK 7.9.

## MON: monitoring and forensics

**F-MON-01** · On-chain monitoring for audited contracts · **R4** — _From:_ CertiK Skynet 7.10; Cantina MDR 6.15. Watch deployed addresses for invariant breaks, admin actions, abnormal flows; alert the client and the auditor.
**F-MON-02** · Fund-tracing assistant · **R4** — _From:_ CertiK 7.12. Separate engine for service line 2 (forensics).
