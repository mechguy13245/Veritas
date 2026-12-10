# Build the verifier, not another scanner

SealByte can build a credible multi-hour audit agent on Mastra and Claude today, but its edge will not come from the model or from raw detection. Every serious competitor already wraps frontier models in static analysis and agent loops. The best published raw-agent recall on a standard benchmark is under 50%, and buyers' main complaint across the category is noise. The products worth copying (Nethermind AuditAgent, Zellic V12, Olympix, Cantina Apex, Sherlock Audit Engine) all converge on one design: build context, detect broadly, then run a hard validation stage, ideally with an executable proof of concept, before a human sees anything. None of the ten vendors publishes a measured precision rate. That gap matches the firm's business plan, in which a senior auditor signs every report: SealByte should engineer for precision and evidence, and publish independently checkable numbers. Three platform facts shape the build. First, Mastra's durability is at-least-once and its durable agent is still beta, so the audit should be a workflow of bounded, idempotent steps rather than one giant agent loop. Second, Claude Opus 5.5 is the right default model, but its preserved-thinking and forced-tool-choice rules break naive harness settings. Third, zero data retention (ZDR) for confidential client code rules out the Batch API, the Files API, Anthropic-hosted code execution, Managed Agents and the Fable models. Client repositories must be treated as hostile code and run in microVM or gVisor sandboxes, with no network access by default.

## Ten competitors converge on a "context, detect, critique" pipeline with humans on top

All ten products present AI as a first pass or a continuous layer beside human auditors, not a replacement. Each calls itself a "pair auditor" (Nethermind) or says it is "not meant to replace human auditors" (CertiK), or something close to it ([Nethermind blog](https://www.nethermind.io/blog/how-nethermind-security-uses-auditagent-alongside-manual-audits); [CertiK blog](https://www.certik.com/blog/certik-expands-ai-native-security-with-agent-integrations-and-ai-auditor)). The products differ in form (PR scanner, CLI, platform, bundled into a manual audit), in transparency, and in where they put the validation burden. Nearly every figure in the table below is a vendor claim. The only independent evaluation is academic work on raw models, covered in the next section.

| Product | Form | Core approach | Languages | Pricing | Headline claim (vendor unless noted) | Evidence quality |
|---|---|---|---|---|---|---|
| **Almanax** (acquired by depthfirst, June 2026) | GitHub PR app | Fine-tuned chain-specific models (ALMX-1/1.5) | EVM, Solana, Stellar, Aptos | 7-day trial; unpublished | 34.2% vs o1's 23.6% on Soroban; 35% on Solana | Self-run open datasets vs. 2024-era models ([HF](https://huggingface.co/datasets/almanax/w3sa-bm-stellar)) |
| **Octane** | CI/PR SaaS plus on-demand | System model of whole protocol; data flow; exploit modeling; RL-tuned detection | 10 languages, EVM/Solana/Aptos/Sui/Cosmos | Sales-gated | 97.4% true-positive rate | Benchmark not named ([Octane](https://www.octane.security/post/what-2025-taught-us-about-automated-security-for-smart-contracts)) |
| **Zellic V12** | GitHub app, CLI, web, MCP | Agentic LLM plus static analysis; tries a PoC and patch per finding | Solidity, Rust, C++, Go | $100 free credits; about $18.40 per 2,841-line repo | 62.6% recall on its own Crypto Security Bench | Vendor-run; used as Code4rena "known issues" baseline ([Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)) |
| **Nethermind AuditAgent** | Web, API, CI, MCP, Claude Code plugin | Context, then detect (static, LLM, multi-agent, variant analysis, symbolic execution), then critique; persistent memory | Solidity, Cairo, Rust | $0.05 per BLoC; $50 free | 74% raw / 67% validated recall on EVMbench; 30% of findings on 29 real audits | Most transparent; self-run ([AuditAgent blog](https://auditagent.nethermind.io/blog/how-ai-detects-smart-contract-vulnerabilities)) |
| **Sherlock AI / Audit Engine** | GitHub app; orchestration platform | Runs multiple AI auditors, frontier models and humans; dedupes; trust-model-aware AI judge | Not stated | Credits with Light/Standard/Deep presets; no dollar prices | None published | Opaque ([Sherlock](https://sherlock.xyz/post/audit-engine-october-2026-update)) |
| **Cantina Apex** | CLI, CI, coding-agent plugin | Autonomous agent plus validator stage; open-weights worker model (Flash-1); compute-scaled | Not stated (general AppSec) | Contact sales | 91% recall vs. human pentests on 8 codebases | Self-run, but publishes scaling and reproducibility data ([Cantina](https://www.cantina.security/blog/ai-vs-human-security-audit-benchmark)) |
| **Hacken** | Bundled in manual audit; open-source agent | AI preliminary pass; LLM threat modeling and test generation | EVM plus custom VMs | In audit fee | 2,800+ tests, 22 issues on QANplatform VM | Case study only ([Cointelegraph](https://cointelegraph.com/news/ai-advances-audit-coverage-for-innovative-multi-language-virtual-machine)) |
| **QuillAudits QuillShield** | SaaS scanner plus 10 open-source Claude Skills | Four-phase "semantic state" method with PoC simulation and Bayesian exploit priors | Solidity (implied) | Quote | None quantified | No numbers ([QuillAudits](https://www.quillaudits.com/blog/ai-agents/first-version-claude-skills)) |
| **CertiK AI Auditor** | Waitlist platform, CI, agent integrations | "MultiScanner" of parallel specialized models plus an exploit knowledge base | Not stated | Not public | 88.6% hit rate on 35 incidents; about 30% false positives (press) | Small post-hoc backtest ([CertiK](https://www.certik.com/blog/certik-expands-ai-native-security-with-agent-integrations-and-ai-auditor); [CCN](https://www.ccn.com/certik-introduces-ai-auditor-with-88-6-hit-rate-and-low-noise-intelligence/)) |
| **Olympix** | CLI, GitHub Actions, VS Code, PR gate | Proprietary IR plus symbolic execution; "AI proposes, engine proves"; verified Foundry PoCs | Solidity, Rust (Anchor/CosmWasm), Cairo | Demo / enterprise | 94/160 audit findings vs. 53 for Claude Opus 5.5 | Methodology undisclosed ([Olympix](https://olympix.security)) |

### Nethermind's published pipeline is the closest reference design

AuditAgent is the template to study first, because Nethermind publishes both its architecture and unflattering numbers. Its pipeline runs three checkpointed phases: build context, find candidates, critique candidates. Isolated, short-lived worker containers do the work, and a queue separates analysis from the API. Detection mixes static analysis, context-driven LLM review, multi-agent review of entry points and assumptions, variant analysis, and agentic testing with build, test and symbolic-execution tools that produce executable evidence. A deterministic structural index of the repo (callers, symbols, tests) feeds bounded retrieval. Persistent memory stores architecture, invariants, hypotheses and doc-vs-code "contradictions", and changes to it stay proposals until the client team accepts them ([AuditAgent blog](https://auditagent.nethermind.io/blog/how-ai-detects-smart-contract-vulnerabilities)). Scans run for **up to 5 hours** and results arrive by email ([Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)), which shows buyers accept multi-hour runs.

The numbers set realistic internal targets. On EVMbench, validation cut **3,230 raw findings to 798** across 40 repos and lowered recall from **74% to 67%**. That still leaves about 20 reported findings per repo ([AuditAgent blog](https://auditagent.nethermind.io/blog/how-ai-detects-smart-contract-vulnerabilities)). On 29 of Nethermind's own audits, the agent caught **30% of all auditor findings**, including 42% of Criticals and 43% of Highs ([Nethermind blog](https://www.nethermind.io/blog/how-nethermind-security-uses-auditagent-alongside-manual-audits)). The most useful data point for SealByte's model is the Lido pilot. Over four weeks of per-client tuning with custom docs and detectors, one contract cluster went from catching about a third of issues to all of them. False positives fell from about a third of the report to under a fifth ([AuditAgent blog](https://auditagent.nethermind.io/blog/how-ai-detects-smart-contract-vulnerabilities)). Per-client tuning by the firm's own auditors is therefore a lever a services firm can pull and a pure SaaS scanner cannot.

### Five lessons from the field

**Lesson 1: validation is the product.** Olympix rates each finding Verified, Needs Further Review or Not Exploitable, and attaches PoC test files in the project's own framework ([BugPoCer docs](https://olympix.github.io/cli/bugpocer/)). V12 tries to produce a PoC and a patch for every finding ([ZCG forum](https://forum.zcashcommunity.com/t/zcg-funded-v12-credits-for-ai-security-scans-applications-open/58069)). Even so, V12 submitted **106 findings** in a single Code4rena contest, and a competitor described it as "sensitivity-first" ([TestMachine](https://testmachine.ai/blog/zellic-v12-vs-azimuth-ai-security)). Noise remains the category's open problem.

**Lesson 2: encode the client's trust model.** Sherlock's October 2026 AI judge applies the protocol's privileged-role assumptions and checks earlier engagements and known issues before ranking findings ([Sherlock](https://sherlock.xyz/post/audit-engine-october-2026-update)). This targets the "admin can rug" class of noise directly.

**Lesson 3: compute is a dial you can sell.** Cantina found that findings scale with **compute^0.54**, so doubling compute yields about 40% more findings, and 74% of long runs had not yet hit a ceiling. Apex stops automatically at 95% of its estimated ceiling. Identical reruns converged to about **5–6% variation** for critical and high findings, versus 200–400% at small budgets ([Cantina](https://www.cantina.security/blog/ai-vs-human-security-audit-benchmark)). A multi-hour agent should expose budget tiers and must run long enough to be reproducible.

**Lesson 4: distribution comes from platforms and agent plugins.** Code4rena publishes V12's output as out-of-scope "known issues" on contests such as Megapot, Olas and Chainlink ([C4 Olas](https://github.com/code-423n4/2026-01-olas)). That advertises V12 and, as a side effect, creates a public record of what humans found beyond it. AuditAgent ships a Claude Code plugin ([GitHub](https://github.com/NethermindEth/auditagent-plugin)). QuillAudits open-sourced its methodology as Claude Skills ([GitHub](https://github.com/quillai-network/quillshield_skills)). Octane grew through ecosystem foundations (Avalanche, Plume, Sophon) that pay for scanning on behalf of their builders ([Octane](https://www.octane.security/post/what-2025-taught-us-about-automated-security-for-smart-contracts)).

**Lesson 5: standalone scanners are being absorbed.** depthfirst bought Almanax ([TipRanks](https://www.tipranks.com/news/private-companies/depthfirst-bolsters-product-security-ambitions-with-almanax-acquisition-and-senior-hire)). Sherlock is turning itself into an aggregator of other vendors' AI auditors ([Chainwire](https://chainwire.org/2026/08/18/sherlock-unveils-audit-engine-as-ai-security-race-accelerates/)). Scan pricing is already cheap, at roughly **$18 per 3K lines** for V12 and **$0.05 per BLoC** for AuditAgent ([Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)).

Taken together, the lessons support the business plan's choice: an audit firm that uses the agent internally, sells human-signed reports, and offers per-client tuning. Olympix pitches itself as a way to cut audit spend, so it competes with SealByte for the same budget rather than standing beside it as a peer.

## Benchmarks measure recall, ignore precision, and reward scaffolding

Two public benchmarks anchor 2026 comparisons. **EVMbench** (OpenAI and Paradigm, February 2026) uses about 117 vulnerabilities from 40 audits, mostly Code4rena. It has three modes: Detect (recall plus audit reward), Patch, and Exploit (drain funds on a sandboxed Anvil chain). OpenAI's stated limits include that extra findings are not graded, so **precision and false positives go unmeasured** ([OpenAI](https://openai.com/index/introducing-evmbench/)). Anthropic's **SCONE-bench** gives agents 60 minutes in a forked-chain Docker harness to exploit 405 real DeFiHackLabs incidents. Ten models together produced working exploits for **207 of 405 (51%)**. In a live zero-day scan of 2,849 recently deployed contracts, the agents found two real bugs at about **$1.22 per contract run** ([Anthropic](https://www.anthropic.com/research/smart-contracts)).

The independent re-evaluation by BlockSec and Zhejiang University is the most important read before building. Across 26 configurations, Claude Opus 4.6 led EVMbench Detect at **47.5%**. On 22 incidents that occurred after every evaluated model was released, it detected **65%**. Yet **0 of 110** agent-incident pairs produced a profitable end-to-end exploit within 6 hours. Rankings also shifted sharply between datasets: Gemini 3.1 Pro came second on EVMbench and last on the fresh incidents. The open-source OpenCode scaffold beat vendor scaffolds in 5 of 6 comparisons. The authors conclude that fully autonomous auditing is "not yet viable" and recommend human-in-the-loop ([arXiv 2603.10795](https://arxiv.org/html/2603.10795v1)). Two consequences follow for the build. Scaffold, tool and validation engineering is a real moat even on commodity models. And PoC generation should be framed as *validation of a candidate finding*, with a human fallback, not as autonomous exploitation.

Vendor numbers are not comparable with one another. AuditAgent's EVMbench set has 120 vulnerabilities, other users cite 117, CertiK backtests 35 incidents, and Zellic uses its own bench ([Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)). The only head-to-head with a current Claude model is Olympix's undisclosed-method claim of 94 findings to Opus 5.5's 53, out of 160 ([Olympix](https://olympix.security)). SealByte should expect to be benchmarked against raw Opus 5.5.

A credible evaluation program has five parts.

1. **EVMbench Detect and Exploit,** with the scaffold documented.
2. **SCONE-bench,** for the PoC stage.
3. **A private, contamination-free set,** built from audits, contests and DeFiHackLabs incidents published after the model's June 2026 knowledge cutoff, following BlockSec's method.
4. **Precision,** measured by human adjudication of every extra finding. Neither public benchmark measures it, and CertiK's roughly 30% false-positive figure is the only one published in the market.
5. **Cost per confirmed true finding,** plus recall as compute grows.

There is also a cheap research asset: Code4rena repos pair V12's known-issues output with final judged reports, so V12's real-world recall can be computed. Nobody has published that aggregate yet.

## Mastra supports multi-hour HITL runs if the audit is a workflow, not one loop

Mastra is moving fast. Version 1.0.0 shipped in January 2026, and `@mastra/core` reached **1.87.0** on 2026-12-07 ([changelog](https://mastra.ai/blog/changelog-2026-01-20); [Agents overview](https://mastra.ai/docs/agents/overview.md)). Pin exact versions and re-read the `.md` docs, indexed at mastra.ai/llms.txt, before each upgrade.

### Agents, tools and sandboxes

Agents take the router string `"anthropic/claude-opus-5-5"`. `maxSteps` **defaults to 5**, so it must be raised for long loops. `modelSettings.timeout` provides `totalMs` and per-call `stepMs` budgets, and `structuredOutput` with a Zod schema produces typed findings ([Agent.generate()](https://mastra.ai/reference/agents/generate.md)). Anthropic-specific controls go through `providerOptions.anthropic`: `effort`, `cacheControl` with 5m/1h TTL, `contextManagement` (tool-use clearing), `taskBudget` and `fallbacks` ([Anthropic provider](https://mastra.ai/models/providers/anthropic.md)). Tools must be built with `createTool()`. "Plain object tool definitions silently fail to execute." `toModelOutput` lets the model see a trimmed version of bulky output such as Slither JSON while code keeps the raw result ([createTool](https://mastra.ai/reference/tools/create-tool.md)).

Shell access goes through a `Workspace` with a sandbox. The docs warn that `LocalSandbox` "isn't isolated or secure" unless you set `isolation: 'seatbelt'|'bwrap'` with `allowNetwork: false`. Remote backends include Docker, E2B, Daytona, Modal and Vercel. Mastra "doesn't provide a backend-neutral credential broker" ([Sandboxes](https://mastra.ai/docs/workspace/sandbox.md)).

### Durability and human-in-the-loop

Workflows (`createWorkflow`/`createStep`, with `.parallel()`, `.foreach(step, {concurrency})`, `.branch()`, `.dountil()`, retries and `MastraNonRetryableError`) are the natural backbone ([Control flow](https://mastra.ai/docs/workflows/control-flow.md); [Error handling](https://mastra.ai/docs/workflows/error-handling.md)). Human-in-the-loop maps cleanly onto them. A triage step calls `await suspend(payload)`, the snapshot is saved to storage, and `run.resume({ step, resumeData })` can continue the run from another process, even days later ([Suspend & resume](https://mastra.ai/docs/workflows/suspend-and-resume.md)). That is the right primitive for "auditor confirms or rejects ranked findings, then the report drafts."

Durability has sharp edges, and the docs state them plainly:

- **Recovery is at-least-once.** Workflow runs hold a 15-second storage lease. `restartAllActiveWorkflowRuns()` runs at boot, and `startWorkers()` runs a recovery loop. But "a restarted run runs the interrupted step again," and a step that blocks the event loop for longer than the lease is taken over elsewhere ([Workflows overview](https://mastra.ai/docs/workflows/overview.md)). Run forge, Slither and fuzzers as child processes, and key every side effect on runId + workflowId + step id.
- **The durable agent is beta, and its snapshots grow.** `DurableAgent` "may [have breaking changes] without a major version bump." Each checkpoint upserts a full JSONB snapshot that "holds the conversation and every tool result so far." Recovery can re-bill model calls and replay a whole sub-agent delegation ([DurableAgent](https://mastra.ai/reference/agents/durable-agent.md); [Durable agents guide](https://mastra.ai/docs/harness/durable-agents.md)).
- **Background tools hit an Anthropic schema limit.** They add five optional parameters, and "Anthropic rejects strict tool schemas with more than 24 optional parameters in total" ([Background tasks](https://mastra.ai/docs/agents/background-tasks.md)).
- **The default store is in memory.** It loses snapshots on exit ([Agent HITL](https://mastra.ai/docs/agents/human-in-the-loop.md)).
- **Pruning can delete suspended runs.** Set `workflowSnapshot.maxAge` longer than the longest human review window ([Durable agents guide](https://mastra.ai/docs/harness/durable-agents.md)).

For stronger memoization, `@mastra/inngest` turns steps into memoized Inngest steps ([Inngest](https://mastra.ai/integrations/deploy/inngest.md)). `@mastra/temporal` exists but is still version 0.6.x ([Temporal](https://mastra.ai/integrations/deploy/temporal.md)).

### Hosting the hosted CLI

The hosting shape follows from these constraints. `mastra build` emits a self-contained Hono server that runs on any VM or container, and the docs pick it "when you need full control over your infrastructure, long-running processes" ([Deployment](https://mastra.ai/docs/deployment/overview.md); [Mastra server](https://mastra.ai/docs/deployment/mastra-server.md)). Mastra Cloud has become the CLI-deployed "Mastra platform," and you bring your own database ([migration](https://mastra.ai/reference/migrations/mastra-cloud.md)). The resulting design is a thin CLI that calls workflow endpoints on a long-lived container, with managed Postgres (`@mastra/pg`) and `recovery` enabled. Avoid short-timeout serverless hosts. Mastra tracing (`@mastra/observability`) records token cost per span, and custom scorers (`createScorer`) can grade "has a concrete exploit path" automatically ([Tracing](https://mastra.ai/docs/observability/tracing/overview.md); [createScorer](https://mastra.ai/reference/evals/create-scorer.md)).

## Claude Opus 5.5 is the default, but ZDR, caching and refusals set the rules

### Models, pricing and tiering

**Claude Opus 5.5** (`claude-opus-5-5`) costs **$4 input / $20 output per million tokens**, with a 1M context and 128K output. Anthropic describes it as built "for long-running agentic coding," and says that at `medium` effort it exceeds Opus 5 at `high` ([Pricing](https://platform.claude.com/docs/en/about-claude/pricing); [Migration guide](https://platform.claude.com/docs/en/about-claude/models/migration-guide)). Sonnet 5.5 costs $2/$10. Haiku 5.5 costs $0.10/$0.50, but only for prompts of 100K tokens or less; beyond that it jumps to $0.50/$2.50. Fable 5.2 costs $8/$40 and is a "Covered Model" that **requires 30-day retention** ([Pricing](https://platform.claude.com/docs/en/about-claude/pricing); [Data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)).

Mastra's provider page lists a Fable price that differs from Anthropic's, because Mastra's data comes from models.dev "and may change" ([Mastra provider](https://mastra.ai/models/providers/anthropic.md)). Budget from Anthropic's page. Also note that models from Claude 4.7 on use a tokenizer that produces about 30% more tokens for the same text.

A sensible tiering:

- **Haiku 5.5** for file triage and routing, with prompts kept under 100K tokens.
- **Sonnet 5.5** for bulk per-contract review.
- **Opus 5.5** for cross-contract reasoning, critique and PoC validation.
- **Fable 5.2** only as an escalation tier, and only for clients who accept retention.

Anthropic's own advice is to price "cost per completed task on your own traffic" and to "price the tail, not the median." An orchestrator handing work to cheaper workers only pays off when there is bulk to hand off ([Cost optimization](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence)).

### Harness settings that break on Opus 5.5

Several settings that work on older models fail on Opus 5.5. Thinking is always on, and `{type:"enabled", budget_tokens}` or `{type:"disabled"}` returns a **400**, as does forced `tool_choice` (`any`/`tool`). Mastra exposes `thinking: {type:"enabled", budgetTokens}`, so any code path that sets it will fail. Control depth with `effort` instead; it defaults to `medium` on Opus 5.5. Anthropic advises about 64K `max_tokens` for long agentic turns.

The subtler constraint is **preserved thinking**. The system prompt, tools and all earlier messages must stay byte-identical across turns. Server-side compaction and context editing are safe, but client-side pruning is not ([Migration guide](https://platform.claude.com/docs/en/about-claude/models/migration-guide)). This collides with Mastra memory features that rewrite history client-side. Mastra's `lastMessages` sliding window also "invalidates the provider prompt cache" on every turn once it is exceeded ([Memory class](https://mastra.ai/reference/memory/memory-class.md)). The safe pattern is to keep the agent's history append-only and do context control server-side through `contextManagement`. Store findings outside the context window, in workflow state or a database table written by a strict `record_finding` tool that is excluded from clearing. Whether Mastra's underlying AI SDK provider passes through every newest Anthropic parameter (on-demand compaction, per-message effort, `fallbacks`) is unverified, so test it in a spike before committing.

### Caching and context management

Caching is the biggest cost lever. Writes cost 1.25x base input (5 minutes) or 2x (1 hour), and reads on Opus 5.5 cost **0.05x ($0.20 per million)**. Cache reads also don't count toward input-token rate limits ([Pricing](https://platform.claude.com/docs/en/about-claude/pricing); [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)). The recommended agent-loop pattern is one explicit breakpoint at the end of a frozen prefix (instructions, tools, codebase map), plus automatic caching on the growing tail. Things that break the cache include changing effort, the structured-output format or the model mid-task, and every context-editing pass ([Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)).

As an illustration (not from the docs): re-reading a cached 300K-token prefix on Opus 5.5 costs about $0.06 per turn instead of $1.20. Over 200 turns that is about $12 instead of about $240, before output. Server-side compaction (`compact_20260112`, default trigger 150K tokens) "took roughly a third off the bill" on a long measured run. Context editing, by contrast, "cost more than it saved" and is a context-window tool, not a savings lever ([Cost optimization](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence); [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing)).

### Zero data retention

ZDR is arranged per organization through Anthropic sales. It covers the Messages API, caching, thinking, structured outputs, threshold compaction, context editing, the memory tool and client-side bash and editor tools. It **excludes** the Batch API (the 50% discount), the Files API, Anthropic-hosted code execution, Agent Skills, the MCP connector and Managed Agents (except self-hosted under Legacy ZDR). Covered Models such as Fable 5.2 return a 400 in a ZDR organization. Even under ZDR, content flagged by trust-and-safety systems can be retained **up to 2 years** ([Data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)).

Two practical tiers result. The **confidential tier** runs Opus, Sonnet and Haiku 5.5 through SealByte's own Mastra loop, with code sent inline and tools run on the client side. The **standard tier**, for clients who consent to 30-day retention, adds Batches for single-shot fan-out checks and Fable escalation. Managed Agents is not a fit for confidential code: it is billed at $0.08 per session-hour and is not ZDR-eligible ([Pricing](https://platform.claude.com/docs/en/about-claude/pricing)).

### Refusals and rate limits

Refusals are the main risk in the PoC stage. For Opus 5.5, Anthropic states that "finding vulnerabilities in source code is allowed." For Sonnet 5.5 and Haiku 5.5, however, the `cyber` category covers "exploit development." A refusal arrives as HTTP 200 with `stop_reason: "refusal"` and still counts against rate limits. Server-side `fallbacks` (beta) can retry it, but the Batch API rejects that parameter ([Migration guide](https://platform.claude.com/docs/en/about-claude/models/migration-guide)). Foundry exploit tests for confirming findings should run on Opus 5.5, behind refusal handling that routes the finding to a human. Test this early against real audit prompts. The Cyber Verification Program, which grants Mythos access, is worth applying to.

For rate limits, Opus 5.5 on the Start tier allows 4,000 requests, 2M input tokens and 400K output tokens per minute, with monthly spend caps from $500 on Start. Spend-cap 429s are never retryable, and ramp-limit 429s punish sudden fan-out bursts. The SDKs already retry 429 and 529 errors, so wrapping them in custom retry loops is a listed mistake ([Rate limits](https://platform.claude.com/docs/en/api/rate-limits); [Errors](https://platform.claude.com/docs/en/api/errors)). Use a workspace per client with a spend limit as a hard backstop.

## Slither, Foundry and Medusa in a no-network microVM form the evidence layer

### The toolchain

The deterministic toolchain is mature, with one trap. **Slither** ships 100 detectors and 10 printers, runs on Foundry and Hardhat projects with `slither .`, and outputs JSON. Its `human-summary`, `contract-summary`, `vars-and-auth` and `function-summary` printers give a cheap, deterministic codebase map for the model's context ([Slither](https://github.com/crytic/slither)). **Aderyn is retired and archived**, although many 2026 blog posts still recommend it ([Cyfrin/aderyn](https://github.com/Cyfrin/aderyn)). Replace it with Decurity's exploit-derived Semgrep rules, which must be named explicitly because `--config auto` omits Solidity ([Decurity](https://www.github.com/Decurity/semgrep-smart-contracts)). Treat Mythril as optional; Snyk rates its maintenance as inactive ([Snyk](https://snyk.io/advisor/python/mythril)).

**Foundry** is the confirmation engine. The agent writes `test/poc/Finding_N.t.sol`, runs it with `forge test`, and pins fork blocks for reproducibility ([Foundry fork testing](https://getfoundry.sh/forge/fork-testing)). **Medusa** is now Trail of Bits' main fuzzer; Echidna gets "minor bug fixes only" ([Trail of Bits](https://blog.trailofbits.com/2025/02/14/unleashing-medusa-fast-and-scalable-smart-contract-fuzzing/)). Recon's **Chimera** template lets one set of LLM-written properties run under Echidna, Medusa and Foundry, and reproduces broken properties as forge tests ([create-chimera-app](https://www.github.com/Recon-Fuzz/create-chimera-app)). **Halmos** reuses Foundry-style tests for bounded symbolic checks. Aim it at math and accounting functions, and treat a timeout as "inconclusive" ([a16z/halmos](https://github.com/a16z/halmos)).

For retrieval, Solodit's API exposes a corpus of roughly 50K findings from Code4rena, Sherlock and Cyfrin. A community wrapper reports a limit of about 20 requests per minute, so cache results locally ([Solodit docs](https://docs.solodit.cyfrin.io/findings-explorer); [agentskills](https://agentskills.so/skills/bowtiedswan-solodit-api-skill-solodit)). Non-EVM tooling is thinner: cargo-audit, Soteria and Fender for Solana, and Decurity's Rust and Cairo rules ([arXiv 2504.07419](https://arxiv.org/html/2504.07419v1)). The LLM layer will carry more weight there.

### PoC integrity

PoC integrity needs its own guard. A model can write a test that passes trivially. Require impact assertions, such as attacker balance deltas or a broken invariant, and verify that the test fails once the exploit call is removed. Mark a finding "confirmed" only then.

### Sandboxing

Treat every client repo as hostile. `forge build` can run FFI, `npm install` runs postinstall hooks, Hardhat configs execute JavaScript on load, and code comments are a prompt-injection channel into the model. Firecracker microVMs (each with its own guest kernel, under 125 ms boot) give the strongest isolation. gVisor (`runsc`) is the fallback on hosts without KVM. Neither blocks network egress by default ([Fly.io](https://fly.io/learn/firecracker-vs-gvisor/); [Vercel](https://vercel.com/i/gvisor-vs-microvms)).

The practical design has six parts:

1. **Split the control plane from the execution plane.** The Mastra server holds the API keys and never mounts client code.
2. **Use a fresh sandbox per job,** from a pre-baked image containing solc versions, Foundry, Slither, Medusa, Halmos and Semgrep.
3. **Allow network only for dependency installs,** through an allowlisting proxy with `--ignore-scripts`.
4. **Cut the network off for build, test and fuzz,** except an RPC proxy that injects provider keys outside the sandbox.
5. **Flag `ffi = true` in `foundry.toml`.**
6. **Copy out only JSON and log artifacts,** and treat them as untrusted input to the model.

Hosted sandbox limits conflict across sources. One source gives Vercel Sandbox 45 minutes on Hobby and 5 hours on Pro; E2B allows up to 24 hours on paid plans ([Vercel KB](https://vercel.com/kb/guide/vercel-sandbox-vs-e2b); [Upstash](https://upstash.com/blog/ai-agent-sandbox-providers-compared-2026.md)). Verify these on vendor pages before choosing, since a 2–12 hour deep lane can exceed some caps.

### Proposed pipeline

These pieces assemble into a concrete Mastra workflow:

1. **Intake and build** (about 10 minutes). Clone the repo into the sandbox, then run `forge build`, Slither printers and Semgrep.
2. **Context.** Build the structural index, extract the trust model from docs, generate invariants, and record doc-vs-code contradictions.
3. **Detection,** run in `.parallel()`. Haiku triages the Slither and Semgrep output. A `.foreach` over modules runs Sonnet and Opus agents, each with Solodit retrieval.
4. **Optional deep lane.** Medusa and Halmos campaigns, run in background child processes.
5. **Critique.** Dedupe, apply the trust-model judge, adjust severity, and cap informational findings.
6. **Validation.** Opus writes Foundry PoCs with bounded retries.
7. **Rank and suspend.** The human auditor confirms or rejects each finding.
8. **Resume to draft the report.** A report agent produces `structuredOutput` against a fixed findings schema.

Each step returns IDs pointing to artifacts in storage rather than large payloads, which keeps replay cost and snapshot size small. Run times for these tools on a 3–10K nSLOC codebase are not published anywhere. Measure them on three to five past Code4rena repos before setting prices.

## Conclusion

The research shifts the question from "can an AI agent find bugs?" to "can the firm prove which of its findings are real, and say how many it missed?" Every competitor already detects. Raw Claude-class agents reach roughly half of known bugs on public benchmarks and none of the fresh end-to-end exploits. No vendor publishes precision. That makes three assets more defensible than any model choice: a validation stage that turns candidates into executable evidence, per-client tuning by named senior auditors, and an independently run evaluation (EVMbench, SCONE-bench, a post-cutoff private set, and adjudicated precision). SealByte can also publish the evaluation as marketing, much as Almanax and QuillAudits did with open datasets and skills.

The engineering implication is that the "long-running agent" should be mostly a durable workflow, with agents inside bounded steps. That shape suits Mastra's at-least-once recovery and Opus 5.5's byte-identical-history and caching rules. It also suits the ZDR constraints that confidential clients will impose. The likely failure mode is not model quality. It is a harness that silently breaks the cache, replays expensive steps after a crash, sets a thinking or tool-choice parameter that returns a 400, or lets a client's repo reach the network. A two-week spike should stress-test exactly those failure points before any feature work. The spike should check Mastra's Anthropic passthrough, cache-hit rates on a 200-turn run, crash-and-resume mid-fuzz, refusal rates on PoC prompts, and sandbox egress.
