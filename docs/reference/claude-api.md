# Claude API (Anthropic) for a long-running smart-contract audit agent (TypeScript) — as of December 2026

Sources used: the bundled Claude API skill reference files (version 2.1.337, read locally; the folder had no root SKILL.md, only `shared/` and per-language folders), plus live official docs on platform.claude.com and code.claude.com, fetched 2026-12-08. "Skill file" citations point to the official docs URL that each skill file names as its live source. Where the skill file was the only source, that is said.

Abbreviations: SKILL = the local skill files in `/private/tmp/claude-501/bundled-skills/2.1.337/.../claude-api/shared/`.

---

## 1. Current models: IDs, context, max output, pricing, strengths, and which to use

### Takeaway
For deep code review, the default is **Claude Opus 5.5 (`claude-opus-5-5`)**: $4 input / $20 output per million tokens, 1M context, 128K output. Use **Claude Sonnet 5.5 (`claude-sonnet-5-5`)**, $2 / $10, for mid-tier review and **Claude Haiku 5.5 (`claude-haiku-5-5`)**, $0.10 / $0.50 for prompts of 100K tokens or fewer, for triage, routing and summarising. **Claude Fable 5.2 (`claude-fable-5-2`)**, $8 / $40, is the most capable model open to all customers. It is a "Covered Model" that requires 30-day data retention, so it **cannot run under zero data retention (ZDR)**. That matters for confidential client code.

### Cited Findings
- **Model table (Claude API IDs; use these aliases, none has a dated ID):** — [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview) (via SKILL models.md)

  | Model | ID | Context | Max output | Notes |
  |---|---|---|---|---|
  | Claude Fable 5.2 | `claude-fable-5-2` | 1M | 128K | Most capable model open to all customers; thinking always on; default effort `high` |
  | Claude Mythos 5.2 | `claude-mythos-5-2` | 1M | 128K | Same model as Fable 5.2, only for organizations verified through programs such as the Cyber Verification Program |
  | Claude Opus 5.5 | `claude-opus-5-5` | 1M | 128K | Current Opus and the default model; knowledge cutoff June 2026 |
  | Claude Opus 5 | `claude-opus-5` | 1M | 128K | Previous Opus |
  | Claude Sonnet 5.5 | `claude-sonnet-5-5` | 1M | 128K (300K on Batches with beta `output-300k-2026-03-24`) | Current Sonnet |
  | Claude Haiku 5.5 | `claude-haiku-5-5` | 1M | 128K | Current Haiku |
  | Claude Haiku 4.5 | `claude-haiku-4-5` / `claude-haiku-4-5-20251001` | 200K | 64K | Previous generation |
  | Also active | `claude-fable-5-1`, `claude-fable-5`, `claude-opus-4-8`, `claude-opus-4-7`, `claude-opus-4-6`, `claude-sonnet-5`, `claude-sonnet-4-6` | | | |
  | Deprecated | `claude-opus-4-5` | | | Retires Jan 22, 2027 |
  | Retired | `claude-sonnet-4-5-20250929` | | | Retired Nov 30, 2026 |

- **Price per million tokens (standard; USD):** — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)

  | Model | Input | 5m cache write | 1h cache write | Cache read | Output | Batch in / out |
  |---|---|---|---|---|---|---|
  | Fable 5.2 | $8 | $10 | $16 | $0.20 (0.025x) | $40 | $4 / $20 |
  | Fable 5.1 | $10 | $12.50 | $20 | $0.25 | $50 | $5 / $25 |
  | Opus 5.5 | $4 | $5 | $8 | $0.20 (0.05x) | $20 | $2 / $10 |
  | Opus 5 / 4.8 | $5 | $6.25 | $10 | $0.50 | $25 | $2.50 / $12.50 |
  | Sonnet 5.5 | $2 | $2.50 | $4 | $0.10 (0.05x) | $10 | $1 / $5 |
  | Sonnet 5 | $2 | $2.50 | $4 | $0.20 | $10 | $1 / $5 |
  | Haiku 5.5 (prompt of 100K tokens or fewer) | $0.10 | $0.125 | $0.20 | $0.01 | $0.50 | $0.05 / $0.25 |
  | Haiku 5.5 (prompt over 100K tokens) | $0.50 | $0.625 | $1 | $0.05 | $2.50 | $0.25 / $1.25 |
  | Haiku 4.5 | $1 | $1.25 | $2 | $0.10 | $5 | $0.50 / $2.50 |

- The full 1M context is billed at standard per-token rates for Claude 4.6 and later models (Haiku 5.5 excepted): "A 900k-token request is billed at the same per-token rate as a 9k-token request." On Haiku 5.5 the prompt length that sets the price counts cache reads and writes, and each request is priced on its own. — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Claude 4.7 and later models use a newer tokenizer that produces about 30% more tokens for the same text. Estimate audit cost with the target model's token counting, not with older counts. — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- US-only inference (`inference_geo: "us"`) applies a 1.1x multiplier to every token category. Global routing is the default. — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Fast mode (`speed: "fast"`, up to 2.5x output tokens per second) on Opus 5.5 costs $8 / $40 per MTok, and on Fable 5.2 $16 / $80. It is not available with the Batch API. — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- **Tool-use overhead:** the tool-use system prompt adds 286 tokens on Opus 5.5, Sonnet 5.5 and Haiku 5.5. The bash tool adds 325 tokens and `text_editor_20250728` adds 974 tokens on Claude 4.7 and later models. — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- **Opus 5.5 positioning:** "Successor to Claude Opus 5 in the Opus line for long-running agentic coding and knowledge work, at a lower price." In Anthropic's testing, "Claude Opus 5.5 at `medium` exceeds Claude Opus 5 at `high` on coding and knowledge-work evaluations." — SKILL model-migration.md (live source: [Migration guide](https://platform.claude.com/docs/en/about-claude/models/migration-guide))
- **Fable 5.2 positioning:** "Anthropic's most capable model open to all customers, for demanding reasoning and long-horizon agentic work... For most workloads start with Claude Opus 5.5 and move here when evals at higher effort still fall short." It has no Priority Tier. — SKILL models.md
- **Sonnet 5.5:** "Existing Claude Sonnet 5 prompts should perform well without changes; for the hardest long-horizon work, an Opus model is the better choice." — SKILL model-migration.md
- **Haiku 5.5:** "the fast, low-cost model for high-volume, latency-sensitive work such as classification, routing, extraction, and sub-agent tasks"; "substantially better at instruction following and at running as a sub-agent." — SKILL models.md / model-migration.md
- **Model choice guidance (Anthropic's cost-optimization guide):** the smallest model "fits high-volume work with checkable outputs, not long agentic loops." Price candidates "in cost per completed task on your own traffic, including the larger model at reduced effort - per-token price lists do not predict the ranking." "Price the tail, not the median" (on one 20-problem run, two problems carried 43% of the spend). — SKILL cost-optimization.md (live: [Cost optimization](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence))
- **Orchestrator pattern** (a frontier model delegates to cheaper workers): it "buys something only when there is bulk to hand off - many independent pieces, ideally too many for one context window. On work larger than any context window it cost about half as much as the frontier model solo, for a lower score." — SKILL cost-optimization.md
- **Advisor tool** (`advisor_20260301`, beta `advisor-tool-2026-03-01`): a cheaper executor consults a stronger advisor model mid-generation. Valid advisors for a `claude-sonnet-5-5` executor are `claude-opus-5-5`, `claude-opus-5`, the Fable/Mythos 5.x models, or `claude-sonnet-5-5`. On Anthropic's coding benchmark the flagship pairing "landed about on the executor model's own effort curve". — SKILL tool-use-concepts.md, cost-optimization.md
- **Safety classifiers (critical for security work):** a refusal arrives as HTTP 200 with `stop_reason: "refusal"` and `stop_details.category` (`"cyber"`, `"bio"`, `"reasoning_extraction"`, plus `"frontier_llm"` and `"general_harms"` on Sonnet 5.5). For Opus 5.5: "on the cybersecurity side, finding vulnerabilities in source code is allowed." For Sonnet 5.5 and Haiku 5.5, `"cyber"` means "could enable cyber harm, such as malware or exploit development - finding vulnerabilities in source code is allowed." — SKILL model-migration.md
- Server-side fallback after a refusal: `fallbacks: "default"` with beta `server-side-fallback-2026-07-01`. The Batches API rejects the parameter. On Sonnet 5.5 it retries only `cyber` and `frontier_llm` declines. — SKILL model-migration.md, typescript README

### Inferences
- Proposed tiering for an audit pipeline:
  - Haiku 5.5: file triage, routing, summarising. Keep prompts at 100K tokens or fewer so the cheap rate card applies.
  - Sonnet 5.5: bulk per-function or per-contract review.
  - Opus 5.5: deep cross-contract reasoning, exploit-path validation and final reasoning.
  - Fable 5.2: an escalation tier only when the client's data terms allow 30-day retention.
- Exploit or proof-of-concept generation (for example Foundry or Hardhat exploit tests) may trip the `cyber` classifier, which targets "exploit development", even though vulnerability finding is allowed. Build refusal handling and test it on real audit prompts early. The Cyber Verification Program, which gives Mythos access, may be worth applying for.
- Because Opus 5.5 costs $4/$20 and Opus 5 costs $5/$25, no current reason appears to pick Opus 5 or 4.8 for new work.

### Gaps
- The docs I read publish no benchmark specific to smart-contract or Solidity auditing for any model.
- I did not verify whether the Vercel AI SDK `@ai-sdk/anthropic` provider (used by Mastra) exposes the newest parameters: `output_config.effort`, per-message effort, `thinking.display`, compaction `context_management`, `fallbacks`, `eager_input_streaming`. This needs a check against the provider's own docs.

---

## 2. Thinking: adaptive thinking, effort, and what is deprecated or rejected

### Takeaway
On Opus 5.5, thinking is **always on**. Omit `thinking`, or send `{type: "adaptive"}`, which is equivalent. `{type: "disabled"}` and `{type: "enabled", budget_tokens}` both return a **400**. The only control is `output_config.effort` (`low` | `medium` | `high` | `xhigh` | `max`), which **defaults to `medium` on Opus 5.5** and `high` on Sonnet 5.5 and Fable 5.2. Forced `tool_choice` (`any` / `tool`) also returns a 400 on Opus 5.5, Sonnet 5.5 and Fable 5.x.

### Cited Findings
- On Opus 5.5, "`{"type": "disabled"}` and `{"type": "enabled", "budget_tokens": N}` both return a 400 `invalid_request_error` at every effort level." Error text: `"thinking.type.disabled" is not supported for this model. Use "thinking.type.adaptive" and "output_config.effort" to control thinking behavior.` — SKILL model-migration.md (Migrating to Claude Opus 5.5)
- Request shape (TypeScript): `thinking: { type: "adaptive", display: "summarized" }, output_config: { effort: "high" }`. `display` defaults to omitted (an empty thinking string) on Fable 5.x, Opus 5.5, Opus 5, Opus 4.8/4.7, Sonnet 5.5 and Sonnet 5. — SKILL typescript/claude-api/README.md
- `budget_tokens` has been removed on Fable/Mythos 5.x, Opus 5.5, Opus 5, Opus 4.8 and 4.7 (sending it returns a 400). It is deprecated on Opus 4.6 and Sonnet 4.6. Haiku 4.5 still uses `thinking: {type: "enabled", budget_tokens: N}` and has no `effort` parameter. — SKILL typescript README / models.md
- **Sonnet 5.5:** `{type: "disabled"}` returns a 400. Send `{type: "between_tools"}` at effort `high` or below to turn thinking off. Effort levels are "recalibrated" and the default is `high`. — SKILL models.md
- **Haiku 5.5:** adaptive thinking only, on by default. `{type: "disabled"}` is accepted at effort `high` or below. Effort runs from `low` to `max`, default `medium`. `budget_tokens`, non-default sampling parameters and assistant prefill all return a 400. — SKILL models.md
- **Effort on Opus 5.5:** "The API default is `medium`... Start at `medium` and test the neighboring levels; reserve `xhigh` and `max` for work where you have measured a quality gain (all five levels are supported; `max` is uncapped)." "At a given level, Claude Opus 5.5 tends to think more per turn than Claude Opus 5." — SKILL model-migration.md
- **Size `max_tokens` for thinking as well as the reply.** "For long agentic coding turns, 64K has worked well." Treat `stop_reason: max_tokens` as a failed attempt. — SKILL model-migration.md, cost-optimization.md
- **Per-message effort** (beta `mid-conversation-output-config-2026-07-01`) changes effort for one turn without invalidating the cache. "Changing the top-level `effort` between requests does invalidate the prompt cache." — SKILL model-migration.md
- **Task budgets** (beta `task-budgets-2026-03-13`): `output_config.task_budget: {type: "tokens", total: N}`, minimum 20,000. The model sees the budget as a countdown and paces itself, so it is advisory, not a hard cap. Opus 5.5, Sonnet 5.5 and Haiku 5.5 carry the feature over. — SKILL model-migration.md
- **Forced tool use rejected:** `tool_choice: {"type": "any"}` and `{"type": "tool", ...}` return a 400 (`tool_choice: type "tool" and "any" are not supported for this model.`) on the Messages API, Batches and count_tokens, for Fable 5.x, Opus 5.5 and Sonnet 5.5. The documented replacements are `auto` plus steering in the prompt plus `strict: true`, with a check that the call happened, or structured outputs. — SKILL tool-use-concepts.md, model-migration.md
- **Preserved thinking:** on Opus 5.5 (and Fable 5.x and Sonnet 5.5), thinking blocks are tied to the model and the conversation. The `system` prompt, the `tools` array and every earlier message must stay byte-identical, or the request may get a 400 or the model may read stale thinking. You can set `thinking.block_binding.prefix_mismatch_behavior: "error" | "drop_block"` (beta `thinking-binding-controls-2026-08-01`). Server-side context management and compaction do not count as edits; client-side pruning does. — SKILL model-migration.md, cost-optimization.md
- **Text between tool calls comes back in thinking blocks.** On Opus 5.5, between-tool narration longer than a sentence or two comes back as progress-update `thinking` blocks, empty under the default display. Set `thinking.display: "updates"` (beta `thinking-display-updates-2026-08-18`) to see it. — SKILL model-migration.md
- Asking the model to reproduce its internal reasoning in the response text may be refused with `stop_details.category: "reasoning_extraction"`. Use `display: "summarized"` instead. — SKILL model-migration.md

### Inferences
- For a Mastra or AI SDK harness, any code path that sets `thinking.type: "enabled"` with a budget, or forces `toolChoice: "required"` or a specific tool, will fail on Opus 5.5 and Sonnet 5.5. Check the provider defaults.
- Fix effort per agent role for the whole session (for example triage at `low` and deep review at `medium` or `high`), because changing top-level effort mid-session breaks the cache.

### Gaps
- I did not fetch the live Effort page for the exact per-model effort tables. The values above come from the skill files.

---

## 3. Prompt caching: mechanics, TTLs, pricing and best practice for a long agent loop

### Takeaway
Caching is a **prefix match**. You can mark up to 4 `cache_control` breakpoints, or use top-level automatic caching. The TTL is 5 minutes by default (writes cost 1.25x base input) or 1 hour (`ttl: "1h"`, writes cost 2x). Reads cost 0.05x on Opus 5.5 and Sonnet 5.5, 0.025x on Fable 5.x and 0.1x on most other models. Cache reads do **not** count toward input-tokens-per-minute (ITPM) rate limits. Caching is the largest single cost lever for agent loops.

### Cited Findings
- `"cache_control": {"type": "ephemeral"}` gives the 5-minute TTL (the default); `{"type": "ephemeral", "ttl": "1h"}` gives 1 hour. A request can carry at most **4** breakpoints. A breakpoint can go on system text blocks, tool definitions, and `text`, `image`, `tool_use`, `tool_result` and `document` message blocks. — SKILL prompt-caching.md (live: [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching))
- Top-level `cache_control` on `messages.create()` places the marker automatically on the last cacheable block. — SKILL typescript README
- **Minimum cacheable prefix:** 512 tokens on Opus 5.5, Opus 5, Fable/Mythos 5.x, Sonnet 5.5 and Haiku 5.5. A shorter prefix silently does not cache. — SKILL prompt-caching.md
- **Multipliers:** 5-minute write 1.25x, 1-hour write 2x, read 0.1x on most models. Read prices: Opus 5.5 0.05x ($0.20), Sonnet 5.5 0.05x ($0.10), Fable 5.2 0.025x ($0.20). Caching saves money after one read on the 5-minute TTL and after two reads on the 1-hour TTL. The multipliers stack with the Batch discount and with data residency. — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- **Choosing the TTL:** a read refreshes the timer for free. The lifetime counts from the *start* of the request, so generation time counts against it. Requests that share a prefix and start under 5 minutes apart keep the 5-minute cache warm indefinitely. Use the 1-hour TTL only for gaps of 5 to 60 minutes. Beyond an hour, re-warm on a schedule or accept the cold miss. On cheap-read models, a `max_tokens: 0` keep-alive request can beat the 1-hour TTL. — SKILL prompt-caching.md
- **Robust pattern for agent loops:** "one explicit breakpoint on the last block of the static system prefix... plus top-level automatic caching for the growing conversation tail." If you use 1h, set `ttl: "1h"` on both, because longer TTLs must come first. — SKILL prompt-caching.md
- Caches are isolated per workspace on the Claude API and are never shared across organizations. They are also per model, so switching models mid-conversation means a cold miss. — SKILL prompt-caching.md, cost-optimization.md
- **Things that break the cache mid-task:** dynamic content above a breakpoint; changing `thinking` or top-level `effort`; setting or changing a structured-output format; switching `speed`; changing a task budget; every context-editing pass; switching models. Append-only alternatives exist: mid-conversation `role: "system"` messages instead of editing `system`, and `tool_addition` / `tool_removal` blocks instead of editing `tools`. — SKILL cost-optimization.md
- "Every turn of an agentic task resends the entire growing conversation... task cost grows with roughly the square of turn count. Caching... reprices everything already cached to the model's cache-read rate." On a warmed-up loop, `cache_read_input_tokens` should dominate. — SKILL cost-optimization.md
- **Cache-aware ITPM:** `cache_read_input_tokens` do NOT count toward ITPM; `input_tokens` and `cache_creation_input_tokens` do. Example from the docs: "With a 2,000,000 ITPM limit and an 80 percent cache hit rate, you could effectively process 10,000,000 total input tokens per minute." — [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)
- Usage fields: `total_input_tokens = cache_read_input_tokens + cache_creation_input_tokens + input_tokens`. — [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)
- **Cache diagnostics:** send a `diagnostics` object on each request (`previous_message_id`) and the response names where two requests diverged. — SKILL cost-optimization.md (live: [Cache diagnostics](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics))
- **ZDR:** prompt caching is ZDR- and HIPAA-eligible. "KV cache representations and cryptographic hashes are held in memory for the cache TTL." — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)

### Inferences
- For a multi-hour audit, put the stable audit instructions, tool definitions and the codebase map or core contracts in a frozen prefix with an explicit breakpoint. Treat `messages` as append-only. Keep turn-to-turn gaps under 5 minutes, or use 1h when tool execution (fuzzing, test runs) takes longer.
- Rough illustration, not from the docs: on Opus 5.5, re-reading a 300K-token cached codebase prefix costs 0.3 x $0.20 = $0.06 per turn, against $1.20 uncached. Over 200 turns that is about $12 instead of about $240, before output costs.

### Gaps
- I did not find the published "healthy hit-rate bar" figure from the Cost Optimization page.

---

## 4. Context management for long runs: compaction, context editing, memory tool, token counting

### Takeaway
Anthropic recommends **server-side compaction** (`compact_20260112`, beta `compact-2026-01-12`; on-demand form beta `compact-2026-09-04`) as the main strategy for long conversations. **Context editing** (`clear_tool_uses_20250919`, `clear_thinking_20251015`, beta `context-management-2025-06-27`) prunes old tool results. Pair it with the client-side **memory tool** (`memory_20250818`) so findings survive the pruning. Both server-side mechanisms are safe with preserved thinking, whereas client-side pruning is not.

### Cited Findings
- **Compaction (beta):** supported on Fable/Mythos 5.x, Opus 5.5, Opus 5, Opus 4.8/4.7/4.6 and Sonnet 4.6. Sonnet 5.5 and Haiku 5.5 carry over threshold and on-demand compaction per the migration guide. "When input tokens reach the compaction trigger (default 150K), compaction automatically summarizes earlier context server-side. The API returns a `compaction` block; you must pass it back on subsequent requests." TypeScript: `client.beta.messages.create({ betas: ["compact-2026-01-12"], ..., context_management: { edits: [{ type: "compact_20260112" }] } })`. — SKILL typescript README; model-migration.md
- On-demand compaction uses the `compaction` parameter, beta `compact-2026-09-04`. "Where the platform offers on-demand compaction the docs prefer it to the token-threshold form." A custom `instructions` string *replaces* the default summarisation prompt. The summarisation call is billed like any request and shows under `usage.iterations`. On a long measured run, compaction "took roughly a third off the bill"; on a short run it saved nothing. — SKILL cost-optimization.md
- Threshold compaction is ZDR-eligible ("results are returned and round-tripped statelessly") but not HIPAA-eligible. — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)
- **Context editing parameters:** `clear_tool_uses_20250919` takes `trigger` (default 100,000 input tokens; `{type: "input_tokens"|"tool_uses", value}`), `keep` (default 3 tool uses), `clear_at_least`, `exclude_tools` and `clear_tool_inputs` (default false). `clear_thinking_20251015` takes `keep` (`{type: "thinking_turns", value: N}` or `"all"`). When both are used, `clear_thinking_20251015` must be listed first. — [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing)
- "Tool result clearing invalidates cached prefixes when content is cleared. Use `clear_at_least` so each clear is worth the cache write cost." "On models with preserved thinking, server-side context management never invalidates thinking blocks. Client-side edits to earlier turns can." — [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing)
- Context editing "is a context-window tool, not a savings lever... in the run measured for the platform docs, context editing cost more than it saved." — SKILL cost-optimization.md
- **Memory tool + clearing:** "When context approaches the clearing threshold, Claude receives an automatic warning to save important information to memory files before the related tool results are cleared." Tool entry: `{type: "memory_20250818", name: "memory"}`. — [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing)
- The memory tool is client-side, so you control storage. Its commands are `view`, `create`, `str_replace`, `insert`, `delete` and `rename`, operating on a `/memories` directory. The TypeScript SDK provides helpers. It is ZDR- and HIPAA-eligible. — SKILL tool-use-concepts.md; [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)
- Client-side SDK compaction (`compaction_control` in the TypeScript tool runner) is deprecated. Pass `compact_20260112` in `context_management` instead. — [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing)
- **Token counting:** `client.messages.countTokens({ model, messages, system })`. It is ZDR- and HIPAA-eligible. It rejects server tools, so measure those from a `max_tokens: 1` request instead. Use it as an ingestion gate for oversize inputs. — SKILL typescript README, cost-optimization.md; [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)
- **Subagents** for self-contained bulky steps: "a nested loop absorbs its own heavy tool results and hands back one line, optionally on a cheaper model," but each starts with a fresh, unshared cache prefix. — SKILL cost-optimization.md
- **Message threads** (server-held conversation) exist but are not ZDR-eligible. — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)

### Inferences
- For a code audit, give the agent a memory directory or findings store, through the memory tool or a custom `record_finding` tool exempted with `exclude_tools`. Then compaction or clearing cannot lose confirmed findings.
- If Mastra's own memory or summarisation rewrites earlier messages client-side, it conflicts with preserved thinking on Opus 5.5 and Sonnet 5.5. Prefer the server-side `context_management` edits, or check that Mastra keeps the history append-only.

### Gaps
- I did not fetch the full compaction page for every trigger parameter name (for example the exact `trigger` shape for `compact_20260112`). Only the 150K default trigger is confirmed (skill file).

---

## 5. Tool use: parallel calls, streaming, eager input streaming, server tools

### Takeaway
Claude may return several `tool_use` blocks in one response by default; `disable_parallel_tool_use: true` caps it at one. When streaming custom tools that take large inputs, set `eager_input_streaming: true` on each tool to avoid multi-minute silent gaps. The server tools are web search (`web_search_20260318`, $10 per 1,000 searches), web fetch (`web_fetch_20260318`, tokens only) and code execution (`code_execution_20260120`: sandboxed, no internet, 1,550 free hours per month per organization, then $0.05 per hour per container).

### Cited Findings
- "Any `tool_choice` value can also include `"disable_parallel_tool_use": true` to force Claude to use at most one tool per response. By default, Claude may request multiple tool calls in a single response." — SKILL tool-use-concepts.md (live: [Parallel tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use))
- **Eager input streaming:** "By default the API buffers and validates each tool-input parameter before it emits any `input_json_delta`... a 20K-token parameter is a multi-minute silent gap on the stream." Rule: on streamed requests with user-defined tools, set `eager_input_streaming: true` per tool. It is not valid on server tools. In TypeScript, `betaZodTool()` / `betaTool()` take it as an option in `@anthropic-ai/sdk` 0.136.0 and later. Validate parsed input against the schema before running the tool. — SKILL tool-use-concepts.md (live: [Fine-grained tool streaming](https://platform.claude.com/docs/en/agents-and-tools/tool-use/fine-grained-tool-streaming))
- **Strict tool use** (`strict: true`) guarantees schema-valid arguments; all `additionalProperties` must be `false`. — SKILL tool-use-concepts.md
- **Code execution:** `{ "type": "code_execution_20260120", "name": "code_execution" }`. It runs in an isolated container (1 CPU, 5 GiB RAM, 5 GiB disk) with no internet access, Python 3.11, and adds `bash_code_execution` and `text_editor_code_execution`. Containers persist for 30 days. — SKILL tool-use-concepts.md
- Code execution billing: free with `web_search_20260209` / `web_fetch_20260209` or later. Otherwise 5-minute minimum, 1,550 free hours per month per organization, then $0.05 per hour per container. Files included in a request are billed even if the tool is not called. — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- **Web search / fetch:** `web_search_20260318` and `web_fetch_20260318`. Versions `_20260209` and later use "dynamic filtering", where Claude writes code to filter results. Web search costs $10 per 1,000 searches plus tokens. Web fetch has no extra charge and supports `max_content_tokens`. — SKILL tool-use-concepts.md; [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- **ZDR caveat:** `web_search_20260209` and `web_fetch_20260209` and later "are not eligible for Legacy ZDR or EFS ZDR by default because they use dynamic filtering. To turn off dynamic filtering, set `"allowed_callers": ["direct"]` on the tool." Code execution and programmatic tool calling are **not** ZDR-eligible: container data is retained up to 30 days. — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)
- **Tool search** (`defer_loading`) pays once tool schemas exceed roughly 10K tokens. **Programmatic tool calling** runs chained calls from code, with 24% fewer input tokens on agentic search benchmarks. — SKILL cost-optimization.md
- **Design advice for the tool surface:** "Start with bash for breadth. Promote to dedicated tools when you need to gate, render, audit, or parallelize the action." Read-only tools such as grep and glob can be marked parallel-safe. — SKILL agent-design.md
- **Stop reasons:** `end_turn`, `max_tokens`, `stop_sequence`, `tool_use`, `pause_turn` (server tool loop paused; resume it) and `refusal`. — SKILL typescript README
- Bash and text editor tools are client-side and run in your environment. Run them isolated, with an allowlist of executables, timeouts and logging. — SKILL tool-use-concepts.md

### Inferences
- Solidity toolchains (slither, forge, echidna, solc) need specific binaries and often network access to fetch dependencies. The Anthropic code-execution sandbox has no internet and is not ZDR-eligible. A self-run sandbox with client-side bash or dedicated tools (for example `run_slither`, `run_forge_test`) fits better for confidential code.

### Gaps
- I did not verify whether the code execution container can install non-Python toolchains (foundry, solc) offline. Runtime `pip install` is documented, but the container has no internet, so in practice installs may fail.

---

## 6. Claude Agent SDK vs Managed Agents vs your own loop (Client SDK / Mastra)

### Takeaway
The **Agent SDK** is "Claude Code as a library" in TypeScript and Python. It runs in your own process with Claude Code's built-in tools, hooks, subagents, permissions, sessions, MCP and context management. **Managed Agents** (beta `managed-agents-2026-04-01`) is Anthropic-hosted: the agent loop runs on Anthropic's orchestration layer, the tools run in a per-session container (Anthropic cloud or self-hosted), and credentials sit in vaults. It is billed at token rates plus $0.08 per session-hour, and it is **not ZDR-eligible** except when self-hosted. A custom loop (Client SDK or Mastra) gives full control and ZDR compatibility.

### Cited Findings
- Comparison from the Agent SDK docs: Agent SDK means "Embed Claude Code's agent in your own Python or TypeScript application, in a process you operate... A library that runs the Claude Code binary"; Client SDK means "You write the tool loop yourself, or let the client SDK's beta tool runner drive it"; Managed Agents means "A hosted agent harness that runs the agent loop, with sessions in an Anthropic-managed cloud sandbox or a self-hosted sandbox on your own infrastructure." — [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- Agent SDK capabilities: built-in tools (read, write and edit files, run commands, web search), hooks, subagents, MCP, permissions, sessions (resume and fork), skills and memory loaded from `.claude/`, and plugins. It is governed by Anthropic's Commercial Terms. Third parties may not offer claude.ai login or rate limits, so use API key auth. Branding may not use "Claude Code". The TypeScript repo is `anthropics/claude-agent-sdk-typescript`. — [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- The Agent SDK keeps the prefix intact for preserved thinking "if the system prompt you give it stays the same". — SKILL model-migration.md
- **Managed Agents flow:** create a versioned Agent once (`POST /v1/agents` with model, system, tools, mcp_servers, skills), then start a Session per run (`POST /v1/sessions`). Events stream back. Sessions pin to an agent version. Other features: environments, a GitHub repository resource, memory stores (beta `agent-memory-2026-07-22`), outcomes or rubric grading, multi-agent (`multiagent_20261001`), webhooks and scheduled deployments. — SKILL managed-agents-overview.md (live: [Managed Agents overview](https://platform.claude.com/docs/en/managed-agents/overview))
- **Vaults** "store credentials that Anthropic manages on your behalf - MCP credentials (OAuth with auto-refresh, or static bearer tokens) and `environment_variable` credentials substituted into outbound requests at egress." Attach them with `vault_ids` at session creation only. — SKILL managed-agents-api-reference.md
- Environment networking is `unrestricted` or `limited` (deny-by-default with `allowed_hosts`, `allow_package_managers`, `allow_mcp_servers`). Self-hosted sandboxes use `config: {type: "self_hosted"}`, `ANTHROPIC_ENVIRONMENT_KEY` and `EnvironmentWorker.run()`. — SKILL managed-agents-environments.md, overview
- **Session budget:** an optional hard spend ceiling, priced at list rates: tokens, web searches at $10 per 1,000, and runtime at $0.08 per hour. — SKILL managed-agents-core.md
- **Pricing:** tokens at model rates, with caching multipliers applied; session runtime $0.08 per session-hour, accruing only while `running` (not `idle`); no separate container-hour billing; **no Batch discount**. Worked example from the docs: a 1-hour Opus 5.5 session with 50K input and 15K output tokens costs $0.58 ($0.428 with caching). — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Rate limits: Managed Agents create endpoints 300 requests per minute, read endpoints 1,200 requests per minute. — [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)
- **Data:** "Claude Managed Agents is a stateful resource; session transcripts persist until you delete them." It is not ZDR- or HIPAA-eligible "except for self-hosted Managed Agents under Legacy ZDR". Under EFS ZDR, Managed Agents does not run sessions. — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)

### Inferences
- For confidential client smart-contract code under ZDR, the viable options are a custom loop (Mastra or `@anthropic-ai/sdk`) or the Agent SDK in our own infrastructure. Self-hosted Managed Agents is a possible third option but is priced through the account team.
- Managed Agents' $0.08 per hour runtime is negligible next to token cost. The real trade-off is data retention plus the loss of the batch discount, against free orchestration, sandboxing and vaults.

### Gaps
- I did not confirm the npm package name for the TypeScript Agent SDK from the fetched page. It is likely `@anthropic-ai/claude-agent-sdk`, but this is unverified here. Check the [TypeScript SDK reference](https://code.claude.com/docs/en/agent-sdk/typescript.md).
- Self-hosted Managed Agents pricing: "contact your Anthropic account team."

---

## 7. Message Batches API (50% discount)

### Takeaway
Batches cut **every token by 50%**, including cache reads and writes, and the discounts stack with caching. Limits: up to 100,000 requests or 256 MB per batch; most batches finish within an hour, with a 24-hour maximum; results are kept for 29 days. Batches are **single-shot** (no tool loop inside a batch) and **not ZDR-eligible**.

### Cited Findings
- "50% off every token in the request, including cache reads and writes - the discounts stack." "Batch requests are single-shot - no mid-batch tool loop." Results arrive "within 24 hours; that window is an expiry, not an SLA." Cache hits inside a concurrent batch are best-effort. Not available for Managed Agents sessions. — SKILL cost-optimization.md (live: [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing))
- Up to 100,000 requests or 256 MB per batch; most complete within 1 hour, 24 hours at most; results available for 29 days after creation. — SKILL typescript/claude-api/batches.md
- Batch prices: Opus 5.5 $2 / $10, Sonnet 5.5 $1 / $5, Haiku 5.5 $0.05 / $0.25 (prompts of 100K tokens or fewer), Fable 5.2 $4 / $20. Fast mode is not available with Batch. — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Batches can produce up to 300K output tokens per request with beta `output-300k-2026-03-24` (Opus 5.5, Sonnet 5.5, Haiku 5.5). — SKILL model-migration.md
- Batch rate limits are shared across models: Start tier 1,000 RPM and 200,000 queued requests; Build 2,000 and 300,000; Scale 4,000 and 500,000; 100,000 requests per batch. Batches are not subject to ramp limits. — [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)
- Batch processing is not ZDR-eligible ("29-day retention; async storage required"). Under EFS ZDR, or with Anthropic Human Review off, the Batch API refuses new batches. The `fallbacks` parameter is rejected by Batches. — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention); SKILL typescript README

### Inferences
- Batches suit the non-agentic phases: per-file triage and summaries, a "check this function against checklist X" fan-out, and report generation. Use them only for clients whose data terms allow 29-day retention. Pre-fetch context so each request is self-contained.

### Gaps
- None material.

---

## 8. Files API and structured outputs

### Takeaway
The Files API (`/v1/files`, now GA with no beta header) allows 500 MB per file and 100 GB per organization, with optional expiry between 1 hour and 90 days. It is **not ZDR-eligible**. Structured outputs (`output_config.format`, or `client.messages.parse()`) and strict tools guarantee JSON matching a schema. They are ZDR-eligible (qualified: the schema is cached for up to 24 hours) and supported on all current models.

### Cited Findings
- Files: maximum file size 500 MB; total storage 100 GB per organization. `expires_in_seconds` runs from 3,600 to 7,776,000 (90 days) and cannot be changed later. "Expiry isn't a guaranteed-deletion control." Use `client.files` with no beta header (`files-api-2025-04-14` is the old shape). — SKILL typescript/claude-api/files-api.md; managed-agents-overview.md
- The Files API is not ZDR-eligible: "Files retained until explicitly deleted or they reach their configured expiration." — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)
- Structured outputs are supported on Fable/Mythos 5.x, Opus 5.5, Opus 5, Opus 4.8, Sonnet 5.5, Sonnet 5, Haiku 5.5 and Haiku 4.5 (also Opus 4.7/4.6/4.5 and Sonnet 4.6). They are not available for Fable or Mythos models in a CMEK organization. — SKILL tool-use-concepts.md
- Supported JSON Schema: basic types, `enum`, `const`, `anyOf`, `allOf`, `$ref`; `additionalProperties: false` is required. Not supported: recursive schemas, numeric constraints and string length constraints (the TypeScript and Python SDKs strip these and validate client-side). A new schema has a one-time compilation cost and is then cached for 24 hours. Structured outputs are incompatible with citations and prefill, and work with Batches, streaming and thinking. With `stop_reason: "refusal"`, the output may not match the schema. — SKILL tool-use-concepts.md
- Setting or changing a structured-output format mid-task breaks the prompt cache. — SKILL cost-optimization.md
- Structured outputs: "Yes (qualified)" for ZDR. "Only the JSON schema is cached, for up to 24 hours since last use." Strict tool use is covered the same way. — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)

### Inferences
- Define a fixed findings schema (severity, SWC or category, location, description, proof of concept, recommendation) and use it from the start of a session, or emit findings through a strict `record_finding` tool. Both avoid cache breaks and give machine-readable report data.
- For confidential code under ZDR, send source inline in messages, which the cache then holds, rather than through the Files API.

### Gaps
- None material.

---

## 9. Data retention, ZDR, commercial terms, training

### Takeaway
On the Claude API, "retained data is never used for model training without your express permission," and by default conversation content is not retained, except for Covered Models (30 days). Zero data retention is arranged **per organization through sales**. It covers the Messages and token counting APIs for eligible features. It **excludes** Batches, the Files API, code execution, web tools with dynamic filtering, the MCP connector, Skills and Managed Agents. Fable and Mythos 5.x models need 30-day retention.

### Cited Findings
- "Retained data is never used for model training without your express permission." "Conversation content (your prompts and Claude's outputs) is not retained by default; the exception is Covered Models, which require 30-day retention." — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)
- There are three arrangements: Legacy ZDR, HIPAA readiness, and Enterprise Frontier Safeguards (EFS ZDR, in beta). "To request ZDR for your organization, contact the Anthropic sales team. ZDR is enabled per organization." ZDR organizations cannot call the API from a browser because CORS is rejected. — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)
- **ZDR-eligible:** the Messages API, token counting, prompt caching, thinking and adaptive thinking, effort, structured outputs (qualified), threshold compaction, context editing, the memory tool, bash and text editor tools, fine-grained tool streaming, mid-conversation system messages, citations, PDF, 1M context, the advisor tool, tool search, fast mode, data residency, and web search and fetch only with `"allowed_callers": ["direct"]`. — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)
- **Not ZDR-eligible:**
  - Batch processing (29-day retention)
  - Files API
  - Code execution and programmatic tool calling (up to 30 days)
  - Agent Skills
  - MCP connector
  - Message threads
  - Managed Agents (except self-hosted under Legacy ZDR)
  - Claude Console usage

  — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)
- "Features marked 'No' for Legacy ZDR... Nothing blocks the request." Using them steps outside the arrangement for that data. — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)
- **Covered Models:** Fable 5.2, Mythos 5.2, Fable 5.1, Mythos 5.1, Fable 5 and Mythos 5 require 30-day retention and are not available under Legacy ZDR unless Anthropic expressly authorizes it. Under EFS ZDR, eligible organizations can use them. A ZDR organization gets `400 invalid_request_error` ("In order to access this model, your organization or workspace must have data retention enabled."). A ZDR organization can enable 30-day retention for one non-default workspace. — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)
- "Even with ZDR or HIPAA arrangements in place, Anthropic may retain data where required by law or where it has been flagged by Anthropic's automated trust and safety systems... up to 2 years." — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)
- The Agent SDK is governed by Anthropic's [Commercial Terms of Service](https://www.anthropic.com/legal/commercial-terms). — [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- Claude Platform on AWS and Claude Models on Google Cloud (Anthropic managed) follow the first-party retention policy, with ZDR on request. On Bedrock and Google-managed Vertex, the cloud provider is the data processor. — [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)

### Inferences
- A "confidential client code" tier should run on a ZDR organization with Opus 5.5, Sonnet 5.5 and Haiku 5.5 through a custom loop: inline code, client-side tools, server-side compaction and context editing, and no Batches or Files. A "standard" tier (client consents to 30-day retention) can add Batches for a 50% saving and Fable 5.2 escalation.
- Flagged content (for example cyber-classifier hits on exploit material) can be retained for up to 2 years even under ZDR. Disclose this in client engagement terms.

### Gaps
- I did not read the full Commercial Terms text or the Trust Center (SOC 2 and similar). The commercial data retention default period for non-ZDR organizations was not given on the retention page; it links to [the privacy article](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data), which I did not fetch.

---

## 10. Rate limits and handling long jobs (retries, 429, 529)

### Takeaway
Limits are per organization and per model, measured in requests, input tokens and output tokens per minute (RPM, ITPM, OTPM) with a token bucket. Opus 5.5 on the Start tier allows 4,000 RPM, 2M ITPM and 400K OTPM. Cache reads don't count toward ITPM. Ramp limits throttle sudden spikes. The official SDKs already retry 429, 529 and 5xx errors, so don't wrap them in your own retry loop. Distinguish spend-cap 429s (`enforced_spend_limit_reached`, never retryable) from rate and ramp 429s (`retry-after`).

### Cited Findings
- **Per-tier limits (RPM / ITPM / OTPM):** — [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)

  | Model | Start | Build | Scale |
  |---|---|---|---|
  | Opus 5.5 | 4,000 / 2M / 400K | 10,000 / 5M / 1M | 13,000 / 10M / 2M |
  | Sonnet 5.5 | 4,000 / 2M / 400K | 10,000 / 5M / 1M | 13,000 / 10M / 2M |
  | Haiku 5.5 | 4,000 / 2M / 400K | 10,000 / 5M / 1M | 13,000 / 10M / 2M |
  | Fable 5.2 | 4,000 / 500K / 100K | 10,000 / 1.5M / 300K | 13,000 / 4M / 800K |

  Opus 5.5 and Opus 5 each have separate limit pools.
- **Monthly spend caps:** Start $500, Build $1,000, Scale $200,000; Custom tier has no cap. At the cap, requests return 429 with `error.details.error_code: "enforced_spend_limit_reached"` and no `retry-after` header, until the 1st of the next month at 00:00 UTC. — [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)
- **Ramp limits:** a sharp increase in usage can return 429 with `error_code: "ramp_limit_exceeded"` even when under ITPM and OTPM. Wait for `retry-after` and increase by at most one step per minute. Start bulk jobs at a low rate. — [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)
- OTPM is counted on actual output, and "`max_tokens` does not factor into OTPM rate limit calculations." Limits are often enforced over shorter intervals (60 RPM may be enforced as 1 per second). — [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)
- Response headers: `retry-after` and `anthropic-ratelimit-{requests,tokens,input-tokens,output-tokens}-{limit,remaining,reset}`. — [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)
- Error codes: 400 `invalid_request_error`, 401, 402 `billing_error`, 403, 404, 409, 413 `request_too_large`, 429 `rate_limit_error`, 500 `api_error`, 504 `timeout_error`, 529 `overloaded_error`. "The SDKs retry errors when retrying can help, so your code doesn't need a retry loop." Tune retries with `max_retries`. A custom retry loop around the SDK is listed as a mistake. For persistent 529s, use a different model (Haiku is often less loaded), spread requests over time, or queue them. Branch on `status`, `error.type` or `error.details.error_code`, never on message text. — SKILL error-codes.md (live: [Errors](https://platform.claude.com/docs/en/api/errors))
- TypeScript error classes: `Anthropic.BadRequestError`, `AuthenticationError`, `RateLimitError`, `APIError` (with a `status` field); 529 is `OverloadedError`. — SKILL typescript README, error-codes.md
- A refusal before any output still counts against rate limits. — SKILL model-migration.md
- Workspace-level rate and spend limits can be set in the Console or through the Rate Limits API. A workspace spend limit returns 400 `invalid_request_error` when reached. — [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)

### Inferences
- A multi-hour audit agent needs:
  - checkpointing of conversation state and findings, so a session survives crashes and resumes from a byte-identical history;
  - a global concurrency limiter per model;
  - handling of `stop_reason` values `max_tokens`, `pause_turn` and `refusal`;
  - a separate workspace per client or job, with a spend limit as a hard backstop.
- Use streaming for 64K-output turns. The SDKs require or strongly recommend streaming for large `max_tokens`, as the skill notes for 128K outputs on Opus 4.6.

### Gaps
- I did not fetch the exact default `max_retries` count or the timeout behaviour for long non-streaming requests in the TypeScript SDK.
