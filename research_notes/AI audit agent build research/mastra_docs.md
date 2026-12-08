# Mastra TypeScript agent framework: APIs and patterns for a multi-hour smart-contract audit agent

Research date: 2026-12-08. Versions checked with `npm view` on 2026-12-08; all were published 2026-12-07:
`@mastra/core` 1.87.0, `mastra` (CLI) 1.41.0, `@mastra/memory` 1.42.0, `@mastra/pg` 1.39.0, `@mastra/libsql` 1.33.0, `@mastra/mcp` 2.12.0, `@mastra/inngest` 1.11.6, `@mastra/temporal` 0.6.4 (still 0.x), `@mastra/observability` 1.24.4, `@mastra/evals` 1.10.13.
Timeline from the changelog: Mastra 1.0.0 shipped on 2026-01-20 ([changelog 2026-01-20](https://mastra.ai/blog/changelog-2026-01-20)). Release mirrors list background tasks in core 1.26.0 (2026-04-22) and push-capable PubSub in 1.33.0 (2026-05-13) ([newreleases 1.26.0](https://newreleases.io/project/github/mastra-ai/mastra/release/@mastra%2Fcore@1.26.0), [newreleases 1.33.0](https://newreleases.io/project/github/mastra-ai/mastra/release/@mastra%2Fcore@1.33.0)).
The doc pages say they are "maintained against the current `@mastra/core` release" ([Agents overview](https://mastra.ai/docs/agents/overview.md)). Every page has a `.md` twin, and https://mastra.ai/llms.txt indexes them all.

## Agents: definition, Anthropic models, instructions, tools, structured output, max steps, streaming

### Takeaway
Agents come from `new Agent({ id, name, instructions, model, tools, memory, workspace, ... })`, imported from `@mastra/core/agent`. The model is a router string such as `"anthropic/claude-opus-5-5"`, and the key comes from `ANTHROPIC_API_KEY`. `generate()` and `stream()` accept `maxSteps` (default 5), `stopWhen`, `structuredOutput`, `modelSettings.timeout`, `abortSignal`, `onStepFinish` and `providerOptions.anthropic` (thinking, effort, cacheControl, contextManagement).

### Cited Findings
- **Import and constructor.** `import { Agent } from "@mastra/core/agent"`. The constructor takes `{ id, name, instructions, model }`. Register agents with `new Mastra({ agents: { ... } })` (import `Mastra` from `@mastra/core`), then fetch them with `mastra.getAgentById('id')` so they get shared storage, logging and the agent registry. A directly imported agent "won't have access to those shared services". — [Agents overview](https://mastra.ai/docs/agents/overview.md)
- **Model strings.** The format is `provider/model`. The docs say don't use `provider:model` and don't pass a provider object. Anthropic reads `ANTHROPIC_API_KEY`. The doc's short list of IDs includes `anthropic/claude-sonnet-5-5`, `anthropic/claude-opus-5-5` and `anthropic/claude-haiku-5-5`. — [Agents overview](https://mastra.ai/docs/agents/overview.md)
- **Anthropic provider page.** The page lists 16 models, among them `anthropic/claude-opus-5-5` (1.0M context, $4/$20 per M), `anthropic/claude-sonnet-5-5` (1.0M, $2/$10), `anthropic/claude-haiku-5-5` (1.0M, $0.10/$0.50), `anthropic/claude-fable-5` (1.0M, $10/$50) and `anthropic/claude-opus-4-7`. The data comes from models.dev "and may change". — [Anthropic provider](https://mastra.ai/models/providers/anthropic.md)
- **Model as an object.** `model` can also be `{ id, apiKey, headers }`, or a function `({ requestContext }) => "anthropic/..."` for dynamic selection. — [Anthropic provider](https://mastra.ai/models/providers/anthropic.md)
- **Anthropic `providerOptions.anthropic`.** Available keys:
  - `thinking`: `{type:"adaptive"}` or `{type:"enabled", budgetTokens}`
  - `effort`: `"low"|"medium"|"high"|"xhigh"|"max"`
  - `cacheControl`: `{type:"ephemeral", ttl:"5m"|"1h"}`
  - `contextManagement`: `{ edits: [{ type: "clear_tool_uses_20250919", trigger, keep, clearToolInputs, excludeTools ... }] }`
  - `taskBudget`: `{type:"tokens", total}`
  - `fallbacks`, `disableParallelToolUse`, `structuredOutputMode`, `mcpServers`, `container.skills`, `safeguards`, `anthropicBeta`, `speed`

  — [Anthropic provider](https://mastra.ai/models/providers/anthropic.md)
- **`generate()` options.**
  - `maxSteps`, and `stopWhen` (step count or token limit)
  - `abortSignal`: "all ongoing operations will be terminated, including any in-flight subagent runs"
  - `prepareStep`, `onStepFinish`, `onFinish`
  - `modelSettings`: `temperature`, `maxOutputTokens` (not `maxTokens`, per the AI SDK v5 convention), `maxRetries`
  - `requestContext`, `scopes`

  — [Agent.generate()](https://mastra.ai/reference/agents/generate.md)
- **Run-time budgets.** `modelSettings.timeout` accepts:
  - `totalMs`: a hard deadline for the whole run. It doesn't try fallback models.
  - `stepMs`: a limit per model call. It advances to the fallback models.
  - `firstChunkMs`: streaming only.

  Going over a budget throws `MastraTimeoutError`. — [Agent.generate()](https://mastra.ai/reference/agents/generate.md)
- **`maxSteps` default is 5.** "The default is 5, but can be increased". `onStepFinish` "is only available when streaming or generating text without structured output". — [Agent.generate()](https://mastra.ai/reference/agents/generate.md)
- **Structured output.**
  - Shape: `structuredOutput: { schema, model?, errorStrategy: 'strict'|'warn'|'fallback', fallbackValue, instructions, jsonPromptInjection }`.
  - With a `structuredOutput.model`, "the agent [can] respond in multi step with tool calls, text, and structured output".
  - The result is on `response.object`.
  - **Deprecated:** `options.output`. Use `structuredOutput` without a model instead.

  — [Agent.generate()](https://mastra.ai/reference/agents/generate.md)
- **Streaming and results.** `agent.stream()` returns `textStream` plus promises for `toolCalls`, `toolResults`, `steps` and `usage`. `generate()` returns `text`, `toolCalls`, `toolResults`, `steps` and `usage`. Log every tool call with the `afterToolCall` and `beforeToolCall` hooks. — [Agents overview](https://mastra.ai/docs/agents/overview.md)
- **Multi-agent.** The docs point to "Supervisor agents" (`/docs/subagents`). There is a migration guide titled ".network() to Supervisor Agents", which suggests `.network()` is legacy. — [llms.txt](https://mastra.ai/llms.txt), [Agents overview](https://mastra.ai/docs/agents/overview.md)

### Inferences
- For a multi-hour audit, set `maxSteps` and `stopWhen` far above the default of 5. Bound the run with `modelSettings.timeout.totalMs` and an `AbortSignal`. On Claude, use `contextManagement` (clearing old tool uses) and `cacheControl` to keep long tool-heavy loops affordable.
- Typed findings can come from `structuredOutput` with a Zod schema, either on the final step or on an agent used as a workflow step.

### Gaps
- I didn't verify the exact `stopWhen` helper names (for example `stepCountIs`) on the Mastra pages. The reference only gives the type as `LoopOptions['stopWhen']`.

## Tools: createTool, schemas, running shell commands safely, MCPClient and MCPServer

### Takeaway
Tools are defined with `createTool()` from `@mastra/core/tools`, using the signature `execute(inputData, context)`. Shell access should go through a `Workspace` with a `LocalSandbox` (OS-level isolation via Seatbelt or bwrap) or a remote sandbox (Docker, E2B, Daytona, and others). MCP lives in `@mastra/mcp` 2.x: `MCPClient` exposes `listTools()` and `MCPServer` exposes `startStdio()` and `startHTTP()`. Version 2 only serves the MCP 2026-07-28 revision.

### Cited Findings
- **`createTool()` signature.** "Plain object tool definitions silently fail to execute; tools MUST be defined via `createTool()` with `id`, `description`, `inputSchema` (zod), `execute()`". The signature is `execute(inputData, context)`, and the context carries `requestContext`, `tracingContext` and `abortSignal`. "If you've seen a different `execute` shape elsewhere, it's outdated." — [Agents overview](https://mastra.ai/docs/agents/overview.md)
- **`createTool` properties.**
  - `id`, `title`, `description`, `inputSchema`, `outputSchema` (Standard JSON Schema, so Zod, Valibot or ArkType)
  - `strict`, `outputValidation: 'strict'|'warn'`
  - `toModelOutput` (transforms the output sent to the model while keeping the raw output in your code)
  - `suspendSchema`, `resumeSchema`, `requireApproval`, `beforeApproval`
  - `mcp` annotations (`readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`)
  - `background` (`ToolBackgroundConfig`)
  - `execute.context` also has `agent`, `workflow`, `mcp`, `observe` and `metrics`.

  — [createTool reference](https://mastra.ai/reference/tools/create-tool.md)
- **Shell tools via `Workspace` and `LocalSandbox`.** `import { LocalSandbox, Workspace, WORKSPACE_TOOLS } from '@mastra/core/workspace'`, then `new Agent({ ..., workspace: new Workspace({ sandbox: new LocalSandbox({ workingDirectory: './workspace' }) }) })`. The agent gets these tools:
  - `mastra_workspace_execute_command`: returns stdout, stderr and exit code, and supports `background: true`.
  - `mastra_workspace_get_process_output`: `waitSeconds` from 1 to 300, and `tail`.
  - `mastra_workspace_kill_process`.

  — [Sandboxes](https://mastra.ai/docs/workspace/sandbox.md)
- **`LocalSandbox` is not isolated by default.** "`LocalSandbox` runs commands on the application host by default and isn't isolated or secure." Turn on isolation with `isolation: 'seatbelt'` (macOS) or `'bwrap'` (Linux), plus `nativeSandbox: { allowNetwork: false, readOnlyPaths: [...] }`. `LocalSandbox.detectIsolation()` checks what is available. `workingDirectory` doesn't copy the project in, so use `git clone` or `git worktree add`. — [Sandboxes](https://mastra.ai/docs/workspace/sandbox.md)
- **Remote sandboxes.** Options are AgentCore, Apple Container, Blaxel, Cloudflare, Daytona, Docker, E2B, Mastra, Modal, Railway, Fly.io Sprites, Vercel and WBX. Example: `new DaytonaSandbox({ networkBlockAll: true, domainAllowList: '...' })` from `@mastra/daytona`. "Mastra doesn't provide a backend-neutral credential broker." Pass narrowly scoped env per command, for example `sandbox.executeCommand(cmd, args, { env })`. — [Sandboxes](https://mastra.ai/docs/workspace/sandbox.md)
- **`MCPClient` constructor.** `new MCPClient({ id?, servers: Record<string, MastraMCPServerDefinition>, timeout? (default 60000 ms), clientInfo?, registerProcessHooks? (default true), typegen? })`. Tools are fetched with `await mcp.listTools()`, whose keys follow the `server_tool` pattern, or `listToolsets()`. A server's instructions are forwarded only when `forwardInstructions: true` is set. — [MCPClient reference](https://mastra.ai/reference/tools/mcp-client.md)
- **`MCPServer`.** It is in `@mastra/mcp` and exposes tools, agents and workflows. Start it with `startStdio()` or `startHTTP({...})`, or register it with `new Mastra({ mcpServers: { myServer } })`. — [MCPServer reference](https://mastra.ai/reference/tools/mcp-server.md)
- **Recently changed: `@mastra/mcp` 2.0.**
  - It "serves the MCP **2026-07-28** revision only". Gone are the session header, the standalone `GET /sse` + `POST /messages` transport, and server-initiated requests.
  - Elicitation via `context.mcp.elicitation.sendRequest()` is replaced by `context.suspend()` plus `resumeData`.
  - It requires `@mastra/core` ≥ 1.76.
  - The client still probes and talks to older servers.
  - Stay on 1.x if you must serve pre-2026 clients.

  — [MCP v2 migration](https://mastra.ai/reference/migrations/mcp-v2.md)

### Inferences
- For running audit tools (forge, slither, echidna, and so on) on untrusted repos, use a Docker or remote sandbox, or `LocalSandbox` with bwrap/seatbelt and `allowNetwork: false`. Use `toModelOutput` so the model only sees large tool outputs (compiler logs, slither JSON) in trimmed form.
- Older blog posts and examples that call `mcp.getTools()` or `getToolsets()` probably predate the current `listTools()`/`listToolsets()` naming. Use the reference names.

### Gaps
- I didn't fetch the full option list for the `LocalSandbox` `nativeSandbox` setting or for the Docker sandbox integration page.

## Workflows: createWorkflow/createStep, branching, parallel, loops, nesting, agents as steps, errors, retries

### Takeaway
`createWorkflow` and `createStep` (from `@mastra/core/workflows`) are chained with `.then()`, `.parallel()`, `.branch()`, `.dountil()`, `.dowhile()`, `.foreach(step, { concurrency })`, `.map()`, `.sleep()` and `.sleepUntil()`, and the chain ends with `.commit()`. Agents become steps through `createStep(agent, { structuredOutput })` or `.agent()`. Retries are set with `retryConfig: { attempts, delay }` on the workflow or `retries` on a step, and `MastraNonRetryableError` skips them.

### Cited Findings
- **Steps.** `createStep({ id, inputSchema, outputSchema, stateSchema?, resumeSchema?, suspendSchema?, execute: async ({ inputData, state, setState, mastra, writer, suspend, resumeData, suspendData, bail, runId, workflowId }) => ... })`. — [Workflows overview](https://mastra.ai/docs/workflows/overview.md), [Suspend & resume](https://mastra.ai/docs/workflows/suspend-and-resume.md), [Error handling](https://mastra.ai/docs/workflows/error-handling.md)
- **Workflows and runs.** `createWorkflow({ id, inputSchema, outputSchema }).then(step1).commit()`. Register with `new Mastra({ workflows: { ... } })` and get it back with `mastra.getWorkflow('key')`. Start a run with `const run = await wf.createRun(); await run.start({ inputData })`, or use `run.stream({ inputData })`, read `.fullStream`, and await `.result`. — [Workflows overview](https://mastra.ai/docs/workflows/overview.md)
- **Result status.** Can be `success`, `failed`, `suspended`, `tripwire` or `paused`. Status is `running` or `waiting` while active, and `pending` on the evented engine until a worker picks the run up. — [Workflows overview](https://mastra.ai/docs/workflows/overview.md)
- **Control flow.**
  - `.parallel([...])`: all steps finish before the next one, and outputs are keyed by step id.
  - `.branch()`: every condition that returns true runs, so more than one branch can run. Branches need the same schemas.
  - `.foreach()` defaults to `concurrency: 1`.
  - `iterationCount` is available in loop conditions, for example to cap iterations.

  — [Control flow](https://mastra.ai/docs/workflows/control-flow.md)
- **Nesting and cloning.** A workflow can be used as a step: `.then(childWorkflow)`. `cloneWorkflow(wf, { id })` makes a copy. — [Workflows overview](https://mastra.ai/docs/workflows/overview.md)
- **Agents as steps.**
  - `createStep(testAgent)` expects `{ prompt }` and returns `{ text }`.
  - `createStep(agent, { structuredOutput: { schema } })` makes the step output typed.
  - The `.agent()` shorthand also accepts an agent ID string.
  - Inside a step, `mastra.getAgentById()` and `stream.textStream.pipeTo(writer)` aggregate usage.

  — [Agents and tools in workflows](https://mastra.ai/docs/workflows/agents-and-tools.md), [Workflows overview](https://mastra.ai/docs/workflows/overview.md)
- **Retries.** `createWorkflow({ retryConfig: { attempts: 5, delay: 2000 } })` sets them for the workflow, and `createStep({ ..., retries: 3 })` overrides per step. Throw `MastraNonRetryableError` (from `@mastra/core/error`) to fail at once. `bail(payload)` exits early with success. The `onFinish` and `onError` lifecycle callbacks also exist. — [Error handling](https://mastra.ai/docs/workflows/error-handling.md)

### Inferences
- A natural audit pipeline:
  1. clone/setup step
  2. `.parallel()` static analyzers
  3. `.foreach(contractStep, { concurrency: N })` running an agent per contract or module, each a nested workflow
  4. a HITL triage step that suspends
  5. a report agent step with `structuredOutput`

### Gaps
- I didn't read the full `Step` and `Workflow` reference pages, for example for per-step timeout options. No step-level timeout field appeared in the pages I read.

## Suspend/resume and human-in-the-loop

### Takeaway
Workflow steps call `await suspend(payload)`. The snapshot is saved to storage, and `run.resume({ step, resumeData })` continues the run later, possibly in another process. Agents support tool approval (`requireApproval`, `approveToolCall`/`declineToolCall`) and suspend from inside tools. They find pending runs again after restarts with `agent.listSuspendedRuns()`.

### Cited Findings
- **Suspend and resume in workflows.**
  - A step with `resumeSchema` and `suspendSchema` calls `return await suspend({...})` when `resumeData` is missing.
  - Resume with `run.resume({ step: step1 | 'step-1' | path, resumeData })`.
  - In another process, use `wf.createRun({ runId: '123' })` and then `resume`.
  - `result.suspended` holds step-ID paths, which nested workflows extend.
  - `forEachIndex` resumes a single foreach iteration.

  — [Suspend & resume](https://mastra.ai/docs/workflows/suspend-and-resume.md)
- **Recovering a suspended run from storage.** `workflow.getWorkflowRunById(runId)` plus `createWorkflowStateReader(state)` (with `getSuspendedStep()` and `getResumeLabel()`). — [Suspend & resume](https://mastra.ai/docs/workflows/suspend-and-resume.md)
- **Snapshots.** Snapshots are "automatically created and managed by Mastra whenever a workflow is suspended, and are persisted to the configured storage". They hold step status, outputs, suspend and resume payloads, and remaining retry attempts. — [Snapshots](https://mastra.ai/docs/workflows/snapshots.md)
- **`.sleep()` and `.sleepUntil()`.** These pause at workflow level with status `waiting`. `suspend()` gives status `suspended`. — [Suspend & resume](https://mastra.ai/docs/workflows/suspend-and-resume.md)
- **Agent HITL.**
  - Approval can be required per tool (`requireApproval: true`) or for the whole agent (`requireToolApproval`).
  - The stream emits a `tool-call-approval` chunk. Continue with `agent.approveToolCall({ runId })` or `declineToolCall({ runId, reason? })`. The generate variants are `approveToolCallGenerate` and `declineToolCallGenerate` with `toolCallId`.
  - When a tool calls `suspend()`, the stream emits `tool-call-suspended`. Continue with `agent.resumeStream(data, { runId })` or `resumeGenerate`.
  - `autoResumeSuspendedTools` resumes a suspended tool from the user's next message.

  — [Agent HITL](https://mastra.ai/docs/agents/human-in-the-loop.md)
- **After a restart.** `agent.listSuspendedRuns({ threadId, resourceId })` finds pending runs; the HTTP form is `GET /agents/:agentId/suspended-runs`. If the process crashes mid-resume, `agent.recoverResume({ runId })` takes over a claim abandoned for 60 s, and "the resumed tool call runs again". "Suspended runs only survive restarts when your Mastra instance is configured with a persistent storage provider." — [Agent HITL](https://mastra.ai/docs/agents/human-in-the-loop.md)

### Inferences
- An approval gate before an expensive or destructive phase (for example running fuzzers against forked mainnet, or publishing a report) maps cleanly onto workflow `suspend()` plus a resume HTTP endpoint or CLI command, with Postgres storage behind it.

### Gaps
- I didn't check whether a suspended run has a maximum wait. The retention and pruning settings (`workflowSnapshot.maxAge`) are the practical limit; see the next section.

## Long-running / durable execution: restarts, snapshot storage, Inngest/Temporal, timeouts, background runs

### Takeaway
Mastra core now has built-in durability for both workflows and agents.
- **Workflows:** a lease on each run, `restartAllActiveWorkflowRuns()` at boot, and a recovery loop.
- **Agents:** `DurableAgent` via `createDurableAgent` or `createEventedAgent`, or `durable: { executionEngine }` on an `Agent`, with `recovery: { durableAgents: 'auto' }`.
- **External engines:** Inngest (`@mastra/inngest`) and Temporal (`@mastra/temporal`, 0.x).

Recovery re-runs the interrupted step or tool and is not exactly-once, so side effects must be idempotent.

### Cited Findings
- **`DurableAgent` (beta).** "**Beta:** Breaking changes may occur without a major version bump". It is created with `createDurableAgent({ agent })` from `@mastra/core/agent/durable`, and `durableAgent.stream()` returns `{ output, runId, cleanup }`. `createEventedAgent` is fire-and-forget on the evented engine. `createInngestAgent` comes from `@mastra/inngest`. — [DurableAgent reference](https://mastra.ai/reference/agents/durable-agent.md)
- **Native durable option.** `new Agent({ ..., durable: { executionEngine: 'default'|'evented'|false, maxSteps, storageVersion: 2 } })`. Notes:
  - `storageVersion: 2` is experimental. It saves deltas instead of the full snapshot and "cuts storage writes for long runs", but only on in-memory, `@mastra/pg` or `@mastra/libsql`.
  - Engines aren't interchangeable mid-run: "Don't rely on the new engine to resume or recover runs started by the old one."

  — [DurableAgent reference](https://mastra.ai/reference/agents/durable-agent.md)
- **Recovery APIs.** `listActiveRuns()`, `recoverActiveRuns()`, `recover(runId, { force })`, `observe()`, `abortRunStream(runId)` and `mastra.recoverAllDurableAgents()`. `running` checkpoints are only written when `recovery.durableAgents: 'auto'` is set or a custom `shouldPersistSnapshot` includes running. "Model and tool calls after the checkpoint may run again… Recovery doesn't guarantee exactly-once execution." A sub-agent delegation is checkpointed as one step, so recovery can re-run the whole sub-agent. — [DurableAgent reference](https://mastra.ai/reference/agents/durable-agent.md)
- **Automatic recovery at boot.** Set `new Mastra({ agents, storage: new PostgresStore({...}), recovery: { durableAgents: 'auto' } })`, and the deployer calls `recoverAllDurableAgents()` on boot. — [Durable agents guide](https://mastra.ai/docs/harness/durable-agents.md)
- **Snapshot database load.**
  - Each checkpoint upserts the full JSONB snapshot into `mastra_workflow_snapshot`. "The snapshot holds the conversation and every tool result so far, so it grows during a run."
  - Advice: return small tool results, give the agent a fixed memory instance, and "split long tasks into shorter runs".
  - Make autovacuum more aggressive.
  - `PostgresStore` defaults to a pool of 20 connections per process.

  — [Durable agents guide](https://mastra.ai/docs/harness/durable-agents.md)
- **Workflow durability.**
  - While a run executes, Mastra holds a storage lease on it (`leaseTtlMs`, 15 s by default) and renews it from the event loop.
  - `mastra.restartAllActiveWorkflowRuns()` runs on server boot.
  - `mastra.startWorkers()` starts a recovery loop, scanning every `recovery.workflowScanIntervalMs` (60 s by default) with a single leader elected through storage.
  - Related settings: `recovery.workflowConcurrency` (default 5), `autoRestartActiveRuns: false` per workflow, and `run.restart()`.
  - `STORAGE_RUN_FENCE_CONFLICT` and `WORKFLOW_RESTART_RUN_OWNED` are the errors when another instance owns the run.

  — [Workflows overview](https://mastra.ai/docs/workflows/overview.md)
- **Blocking the event loop.** "A step that blocks the event loop for longer than the lease (15 seconds by default) stops those renewals… recovery restarts it elsewhere." Move CPU-bound work to `worker_threads` or a child process, or raise `options: { leaseTtlMs }`. "A restarted run runs the interrupted step again… Make steps with side effects idempotent". Build idempotency keys from `runId` + `workflowId` + step id. — [Workflows overview](https://mastra.ai/docs/workflows/overview.md)
- **Inngest.** `import { init, serve } from '@mastra/inngest'` and `const { createWorkflow, createStep } = init(inngest)`. Each workflow becomes an Inngest function and each step an Inngest step that "memoizes each result. On retry or resume, Inngest skips completed steps". — [Inngest deploy](https://mastra.ai/integrations/deploy/inngest.md)
- **Temporal.** `init` from `@mastra/temporal` and `MastraPlugin` from `@mastra/temporal/worker`. Each `createStep` becomes a Temporal activity and each `createWorkflow` a Temporal workflow, and "Temporal then drives durable execution, retries, and state persistence on the worker". — [Temporal deploy](https://mastra.ai/integrations/deploy/temporal.md)
- **Background tasks.**
  - Enable on the instance: `new Mastra({ backgroundTasks: { enabled: true, globalConcurrency, perAgentConcurrency, backpressure: 'queue', defaultTimeoutMs } })`.
  - Per tool: `background: { enabled, timeoutMs }`.
  - They need storage, and "Tasks are persisted so they survive process restarts."
  - Gotcha: the injected `_background` parameters add 5 optional parameters, and "Anthropic rejects strict tool schemas with more than 24 optional parameters in total".

  — [Background tasks](https://mastra.ai/docs/agents/background-tasks.md)

### Inferences
- **Recommended shape for a multi-hour audit:** a Mastra workflow on the default engine (or Inngest/Temporal for stronger memoization), backed by Postgres. Make each heavy phase its own step so a crash only replays that step. Run tools that analyze or fuzz in subprocesses, never blocking the event loop. Pass idempotency keys to anything with side effects.
- Use a `DurableAgent` with `recovery.durableAgents: 'auto'` only for long free-form agent loops. Budget for snapshot growth, since every tool result is written again in each later checkpoint.

### Gaps
- `@mastra/temporal` is 0.6.x. I didn't find an explicit stability or beta statement on the Temporal page.
- I found no documented maximum wall-clock duration for a run in the default engine. Practical limits come from the lease and recovery settings, the process host, and the model's context.

## Memory and storage: adapters, working memory, semantic recall, threads, context limits

### Takeaway
Configure `storage` on the `Mastra` instance. Use LibSQL (a file) locally and Postgres in production; composite storage can route domains to different backends. `Memory` from `@mastra/memory` provides message history, working memory, semantic recall and the recommended Observational Memory for long threads. Prefer token-based `messageHistory.maxTokens` over `lastMessages`.

### Cited Findings
- **Storage domains.** `memory`, `workflows`, `observability`, `scores`, `datasets`, `experiments`, `backgroundTasks`, `schedules`, `threadState`. — [Storage](https://mastra.ai/docs/storage.md)
- **Adapters.**
  - Local: `new LibSQLStore({ id, url: 'file:./mastra.db' })` from `@mastra/libsql`. Use an absolute path when sharing it with `mastra dev`.
  - Production: `new PostgresStore({ id, connectionString })` from `@mastra/pg`.
  - `MongoDBStore` from `@mastra/mongodb`.
  - Agent-level storage goes on `new Memory({ storage })`.
  - Composite storage routes high-volume domains, especially `observability`, to a separate backend.
  - Retention is cleared by calling `storage.prune()`.

  — [Storage](https://mastra.ai/docs/storage.md)
- **`Memory` options.**
  - `lastMessages`: "For long-running conversations, use Observational Memory instead".
  - `messageHistory: { maxTokens, atMaxRemoveTokens }`: "Prefer this over lastMessages".
  - `semanticRecall: { topK (4), messageRange, scope: 'thread'|'resource' }`, which needs a vector store and an embedder.
  - `workingMemory: { enabled, template?, schema?, scope }`.
  - `observationalMemory`, `generateTitle`.

  — [Memory class](https://mastra.ai/reference/memory/memory-class.md)
- **Observational Memory (OM).** Recommended for "agents that run for hours". It is enabled with `new Memory({ storage, options: { observationalMemory: true } })`.
  - An Observer compresses old messages once unobserved messages pass `observation.messageTokens` (30,000 by default).
  - A Reflector condenses observations once they pass `reflection.observationTokens` (40,000).
  - At `blockAfter` (1.2×) the agent waits for a synchronous observation.
  - It needs a thread on every call and supported storage: libsql, pg, mysql, mongodb, convex, oracledb or mssql.

  — [Observational Memory](https://mastra.ai/docs/memory/observational-memory.md), [Memory overview](https://mastra.ai/docs/memory/overview.md)
- **Observational Memory changelog.** It shipped in core 1.2.0 (Feb 2026), and token-aware model routing for it arrived in core 1.16.0 (Mar 2026). — [changelog search results: 2026-02-04, 2026-03-23](https://mastra.ai/blog/changelog-2026-03-23)

### Inferences
- For a single long audit agent thread, enable OM (or `messageHistory.maxTokens`) together with Anthropic `contextManagement`. Store findings in working memory using a Zod `schema`, or better, in workflow state or your own tables, so findings don't depend on the LLM's context.

### Gaps
- I didn't check the OM default Observer/Reflector model choice for Anthropic-only setups. The docs say it falls back to `google/gemini-2.5-flash` when a Google key is present; the full fallback order wasn't read.

## Observability, tracing, evals and scorers

### Takeaway
Tracing comes from `new Observability({ configs: { ... { serviceName, sampling, exporters: [new MastraStorageExporter()] } } })` in `@mastra/observability`, with OTel-style spans for agents, workflows and tools, plus metrics, logs and feedback. Scorers come from `createScorer` (`@mastra/core/evals`) or the prebuilt scorers in `@mastra/evals/scorers/prebuilt`, attached to agents or steps with sampling.

### Cited Findings
- **Tracing setup.** `import { Observability, MastraStorageExporter } from '@mastra/observability'`. Sampling can be always, never, ratio or custom. A resumed workflow keeps the trace of the suspended run. `MastraPlatformExporter` sends to the hosted platform. — [Tracing overview](https://mastra.ai/docs/observability/tracing/overview.md)
- **What is captured.** "Every agent run, workflow execution, tool call, and model interaction produces a span". Token counts and cost estimates are extracted automatically, and logs are tied to traces. The quickstart installs `@mastra/observability @mastra/libsql @mastra/duckdb`. — [Observability overview](https://mastra.ai/docs/observability/overview.md)
- **Recently changed.** The Mastra Cloud migration doc contrasts the old "Logger-based" observability with the new "`Observability` class with exporters". — [Mastra Cloud migration](https://mastra.ai/reference/migrations/mastra-cloud.md)
- **Scorers on agents.** `scorers: { relevancy: { scorer: createAnswerRelevancyScorer({ model }), sampling: { type: 'ratio', rate: 0.5 } } }`. Scorers run asynchronously and are skipped when trace sampling declined the trace. — [Evals overview](https://mastra.ai/docs/evals/overview.md)
- **Custom scorers.** `createScorer({ id/name, description, judge: { model, instructions } }).preprocess(...).analyze(...).generateScore(...).generateReason(...)`, imported from `@mastra/core/evals`. — [createScorer reference](https://mastra.ai/reference/evals/create-scorer.md)

### Inferences
- Custom scorers could grade audit findings, for example "is there a concrete exploit path or PoC", or recall measured against seeded-vulnerability benchmark repos (datasets and experiments).

### Gaps
- I didn't fetch the exporter list for third parties such as Langfuse, Braintrust or OTel. The index shows they exist, but the pages weren't read.

## Running from a CLI/Node script vs the Mastra server; deployment; Mastra Cloud

### Takeaway
Mastra runs fine embedded in a plain Node 22+ script by importing the `mastra` instance. `mastra dev` gives a local server plus Studio. `mastra build` produces a self-contained Hono server in `.mastra/output`, which you run with `mastra start` or `node .mastra/output/index.mjs` on any VM or container. Mastra Cloud has been replaced by the "Mastra platform" (separate Studio and Server, deployed from the CLI).

### Cited Findings
- **Plain script.** "Node.js 22.18.0 and later are able to run TypeScript files directly". Import `mastra` from `./src/mastra/index.ts`, call `getAgentById`, then `generate`. — [Agents overview](https://mastra.ai/docs/agents/overview.md)
- **Runtimes.** Node `v22.13.0`+, Bun, Deno and Cloudflare. The Hono-based Mastra server is the choice "when you need full control over your infrastructure, long-running processes". Built-in deployers exist for Vercel, Netlify and Cloudflare, and there are guides for EC2, Kubernetes/Helm, Render, DigitalOcean, Lambda, Inngest, Temporal and others. — [Deployment overview](https://mastra.ai/docs/deployment/overview.md)
- **Build output.** `mastra build` gives `.mastra/output`, which is "self-contained. You can copy it to any server", and you run it with `mastra start` or `node .mastra/output/index.mjs`. Don't keep SQLite files in `src/mastra/public`, because the build copies them in. — [Mastra server deployment](https://mastra.ai/docs/deployment/mastra-server.md)
- **Recently changed: Mastra Cloud is now the Mastra platform.**
  - Separate Studio and Server products.
  - Deploys are CLI-driven (`mastra studio deploy`, `mastra server deploy`) instead of auto-deploy on push.
  - Bring your own hosted database instead of the managed LibSQL "Cloud Store".

  — [Mastra Cloud migration](https://mastra.ai/reference/migrations/mastra-cloud.md)
- **Workers.** `mastra.startWorkers()` starts orchestration workers and the recovery loop. The `workers: false` and `MASTRA_WORKERS` filters disable them per instance. Without `startWorkers()` there is no recovery loop, only restarts at boot. — [Workflows overview](https://mastra.ai/docs/workflows/overview.md)

### Inferences
- For multi-hour audits, avoid serverless function hosts with short timeouts. Use a long-lived container or VPS running the built server (or a worker process) against managed Postgres, or offload orchestration to Inngest or Temporal. The CLI kick-off can call the server's workflow endpoints, or run the workflow in-process.

### Gaps
- I didn't read the server's request timeout defaults (server overview, `server.timeout`) or the Mastra platform Server's runtime or duration limits. Check these before choosing the platform for runs that last hours.

## Known limitations and gotchas for multi-hour agent runs

### Takeaway
The main risks are:
1. Recovery is at-least-once, so tools and steps re-run.
2. A blocked event loop longer than the 15 s lease causes takeovers.
3. Durable snapshots grow with every tool result, which loads Postgres.
4. `DurableAgent` is beta.
5. The in-memory default loses everything.
6. Sub-agent delegations replay in full on recovery.
7. Anthropic's optional-parameter cap interacts badly with background tools.

### Cited Findings
- **At-least-once recovery.** "Any tool call whose result isn't in that snapshot runs again. Any model response that wasn't saved is requested again, and the model provider bills it again." — [Durable agents guide](https://mastra.ai/docs/harness/durable-agents.md)
- **`DurableAgent` is beta.** It "may [have breaking changes] without a major version bump". `storageVersion: 2` is experimental. — [DurableAgent reference](https://mastra.ai/reference/agents/durable-agent.md)
- **Event-loop blocking.** It causes lease loss after 15 s and a step running twice. — [Workflows overview](https://mastra.ai/docs/workflows/overview.md)
- **Snapshot growth and pruning.** Snapshots grow every step. Pruning by `workflowSnapshot.maxAge` can delete suspended runs, so set it "longer than your longest expected suspension and your longest step". — [Durable agents guide](https://mastra.ai/docs/harness/durable-agents.md)
- **In-memory default.** The default store "loses snapshots when the process exits". — [Agent HITL](https://mastra.ai/docs/agents/human-in-the-loop.md)
- **In-process PubSub.** It is single-process, so "running several instances on one storage with it isn't supported for evented workflows or agents". — [Workflows overview](https://mastra.ai/docs/workflows/overview.md)
- **`maxSteps` defaults to 5** and has to be raised for long loops. — [Agent.generate()](https://mastra.ai/reference/agents/generate.md)
- **Tool-schema optional-parameter limit.** "Anthropic rejects strict tool schemas with more than 24 optional parameters in total". — [Background tasks](https://mastra.ai/docs/agents/background-tasks.md)
- **`lastMessages` and prompt caching.** The sliding `lastMessages` window "invalidates the provider prompt cache" on every turn once exceeded. — [Memory class](https://mastra.ai/reference/memory/memory-class.md)
- **`LocalSandbox` isolation.** It isn't isolated unless `isolation` is set. — [Sandboxes](https://mastra.ai/docs/workspace/sandbox.md)

### Inferences
- Design the audit as many bounded steps or runs, each a checkpoint with small outputs (store artifacts in S3 or the database and pass IDs), rather than one giant agent loop. This limits replay cost, snapshot size and context growth.
- The release pace is very fast (core went from 1.0 in Jan 2026 to 1.87 in Dec 2026, and all packages republished on 2026-12-07). Pin exact versions and re-read the docs on upgrades.

### Gaps
- I didn't review GitHub issues for real-world reports of multi-hour run failures. The tool-call budget was spent on the primary docs.
- I didn't read the full GitHub CHANGELOG.md for deprecations between 1.40 and 1.87. The deprecations noted above come from the docs themselves (`options.output`, `restart()` on redelivering pubsub, Mastra Cloud, MCP v1 transports).
