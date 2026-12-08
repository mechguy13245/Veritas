# Open-source tooling for an AI smart-contract audit agent, and running untrusted client code safely

Research date: 2026-12-08. Budget-limited pass (about 15 tool calls). Claims tagged "[unverified, from training knowledge]" were not confirmed by a fetched source in this pass. They sit in the Inferences or Gaps sections and must be checked before the report relies on them.

## 1. Slither (Trail of Bits / crytic)

### Takeaway
Slither is still the core static analyzer. It is actively maintained, ships 100 detectors and 10 printers, runs directly on Foundry/Hardhat projects (`slither .`), writes machine-readable JSON (`--json -`) and SARIF, and has a Python API for custom detectors. Its speed and output format make it the obvious first stage in an LLM pipeline.

### Cited Findings
- Detectors: 100, numbered in the README table. Printers: 10 in total. Quick-review printers are `human-summary`, `inheritance-graph`, `contract-summary`, `loc` and `entry-points`. In-depth printers are `call-graph`, `cfg`, `function-summary`, `vars-and-auth` and `not-pausable`. — [crytic/slither README](https://github.com/crytic/slither)
- Install: `uv tool install slither-analyzer` (recommended), `uvx --from slither-analyzer slither <target>`, `python3 -m pip install slither-analyzer`, `brew install slither-analyzer`, or the Docker image `trailofbits/eth-security-toolbox`. Requires Python 3.10+. Supports Solidity >= 0.4, and Vyper too. — [crytic/slither README](https://github.com/crytic/slither)
- Running on frameworks: `slither .` on a Hardhat, Foundry, Dapp or Brownie project is the preferred mode, because Slither relies on the framework to compile (via crytic-compile). All crytic-compile options pass through Slither. — [README](https://github.com/crytic/slither); [Usage wiki](https://github.com/crytic/slither/wiki/Usage)
- Performance and quality claims (vendor): "average execution under 1 second per contract", parses 99.9% of public Solidity code, "low false positives". — [README](https://github.com/crytic/slither)
- Flags:
  - `--json <file>` (`-` writes to stdout)
  - `--triage-mode` (interactively hides findings; the hidden ones are stored in `slither.db.json`)
  - `--exclude`, `--exclude-informational`, `--exclude-low`
  - `--filter-paths <regex>` (for example, to drop `lib/` and `test/`)
  - `--detect`, `--print`, `--list-detectors`, `--list-printers`
  - `--config-file` (default `slither.config.json`; its keys include `detectors_to_run`, `filter_paths`, `json`, `sarif`, `fail_on`, `triage_database`)
  - Inline suppression with `//slither-disable-next-line DETECTOR` and with `slither-disable-start`/`slither-disable-end`.
  — [Usage wiki](https://github.com/crytic/slither/wiki/Usage)
- `--checklist` produces a Markdown report, and `--markdown-root` adds source links. — [README](https://github.com/crytic/slither)
- Custom detectors: a Python Detector API, with a `plugin_example` directory in the repo. — [README](https://github.com/crytic/slither)
- Maintenance:
  - The README carries a 2026 copyright notice. The repo shows about 6.4k stars, 376 open issues and 157 open PRs. — [README](https://github.com/crytic/slither)
  - The latest PyPI version seen was 0.11.3, a dependency-update release. The exact date was not confirmed. — [ecosyste.ms releases](https://science.ecosyste.ms/projects/35148/releases)
  - slither-action 0.4.2 was released on 2026-01-16. — [slither-action releases](https://github.com/crytic/slither-action/releases)
  - Release 0.10.2 revamped `slither-mutate` for Foundry. — [Slither releases](https://www.github.com/crytic/slither/releases)

### Inferences
- Recommended agent invocation: `slither . --json - --filter-paths "lib/|test/|script/|node_modules/" --exclude-informational`. Feed the JSON to the LLM grouped by detector (`check`, `impact`, `confidence`, `elements[].source_mapping`), and ask it to triage each finding as true or false positive with a code citation. The `human-summary`, `contract-summary`, `vars-and-auth` and `function-summary` printers make a cheap, deterministic "map" of the codebase for the LLM's context.
- Use `slither.db.json` to carry triage decisions across re-runs of the same client repo.

### Gaps
- No independent, current false-positive rate was found. Community blog numbers conflict ([dev.to comparison](https://dev.to/ohmygod/aderyn-vs-slither-in-2026-a-head-to-head-for-solidity-static-analysis-3ae6)) and are not reliable.
- The exact `--sarif` CLI syntax was seen only as a config key. A third party lists SARIF as an output, but this pass did not confirm the CLI flag from a primary source.

## 2. Aderyn (Cyfrin)

### Takeaway
Aderyn is retired. The repository is archived and read-only, and Cyfrin no longer supports installs or upgrades through brew, npm, cyfrinup or the shell installer. It should not be a dependency of a new audit engine. Many 2026 blog posts and the ethereum.org listing are out of date on this.

### Cited Findings
- "Aderyn is retired and no longer maintained." The repo is archived and read-only. The VS Code extension is delisted, and the `Cyfrin/aderyn-ci` action is unmaintained. — [Cyfrin/aderyn](https://github.com/Cyfrin/aderyn)
- Historically, Aderyn was a Rust analyzer for Foundry and Hardhat projects that needed no configuration. It produced Markdown (`report.md` by default), JSON and SARIF reports, and its original detectors were based on 4naly3er. — [Cyfrin/aderyn](https://github.com/Cyfrin/aderyn); [Aderyn CLI options](https://aderyn.cyfrin.io/cli-options)
- Cyfrin's product list shows "Aderyn (retired)", alongside Solodit and Moccasin. — [Cyfrin case studies](https://www.cyfrin.io/case-studies); [Cyfrin docs](https://cyfrin.gitbook.io/cyfrin-docs)
- Community sources put Aderyn at about 40 detectors versus Slither's 90+. — [dev.to](https://dev.to/ohmygod/aderyn-vs-slither-in-2026-a-head-to-head-for-solidity-static-analysis-3ae6) (secondary source; contradicts the retired status by treating Aderyn as live)

### Inferences
- Replace Aderyn with Slither plus Semgrep (Decurity rules). The LLM review layer can then cover the "4naly3er-style" low and informational patterns.

### Gaps
- The retirement date and Cyfrin's stated reason were not found. The aderyn.cyfrin.io/retirement page was referenced but not fetched.

## 3. Foundry (forge, anvil): fuzz, invariant and fork tests, and auto-written PoCs

### Takeaway
Foundry is the execution backbone. An agent can write a PoC `.t.sol` file into the client repo's `test/` folder, run `forge test --match-test <name> -vvvv`, and treat a passing exploit test as confirmation of a finding. Invariant testing uses handler contracts registered with `targetContract`, and fork tests pin a block for reproducibility.

### Cited Findings
- Invariant testing:
  - Point `targetContract(address(handler))` at a handler contract in `setUp`. Handlers keep ghost variables (for example, `ghost_depositSum - ghost_withdrawSum`) for invariants to check against.
  - Restrict calls with `bytes4[]` selectors or `excludeSelector`.
  - Configure `runs`, `depth` and `fail_on_revert` under `[invariant]` in `foundry.toml`.
  — [Foundry invariant testing](https://getfoundry.sh/forge/invariant-testing); [Foundry guide](https://www.getfoundry.sh/guides/invariant-testing)
- Fork testing runs tests against real chain state. Best practice is to pin `--fork-block-number` for reproducibility and to use `deal()` rather than complex token-acquisition logic. You can also set `fork_block_number` in `foundry.toml`. — [Foundry fork testing](https://getfoundry.sh/forge/fork-testing)

### Inferences
- PoC loop for the agent:
  1. Run `forge build` and cache the artifacts.
  2. The LLM drafts `test/poc/Finding_N.t.sol`. It should assert attacker profit or invariant breakage, not just "does not revert".
  3. Run `forge test --match-path test/poc/Finding_N.t.sol -vvvv --json`.
  4. On a compile error or failure, feed the trace back to the LLM, with a bounded number of retries (for example, 3–5).
  5. Mark the finding "confirmed" only when the assertion holds.
  6. Use `--fork-url` with a pinned block for protocols that integrate with live DeFi. Fork tests need an RPC URL, which is a network-egress exception to plan for (see section 9).
- `anvil` (local node, also with `--fork-url`) is useful for multi-transaction or scripted exploits and for running `cast` against a local deployment. These are standard Foundry features [unverified in this pass].
- Guard against "reward hacking": the LLM can write a test that passes trivially. Require a human-readable impact assertion (balance deltas) and check that the test fails when the exploit call is removed.

### Gaps
- Current flag names for `forge test --json` output and for coverage (`forge coverage`) were not re-verified against December 2026 docs.

## 4. Echidna, Medusa, and harness generation (Recon / Chimera)

### Takeaway
Medusa (Go, built on Geth) is now Trail of Bits' main fuzzer. Echidna gets only minor bug fixes. Recon's Chimera / create-chimera-app lets one set of properties run under Echidna, Medusa, Foundry and Halmos-style tooling, which is the most practical target format for LLM-generated harnesses.

### Cited Findings
- Medusa's first major release was in February 2025. It is coverage-guided, with an HTML coverage report, and runs parallel workers that "scale with your hardware". It generates mutational values using runtime values and Slither insights, and can fuzz on-chain by seeding state from a live chain.
- Medusa commands: install with `brew install medusa`, set up with `medusa init` (which writes `medusa.json`), and run with `medusa fuzz`.
- Trail of Bits says "Echidna will receive minor bug fixes only", with its focus shifted to Medusa. Its internal benchmark found the two similar in coverage and corpus size.

  — all three points: [Trail of Bits blog, Feb 2025](https://blog.trailofbits.com/2025/02/14/unleashing-medusa-fast-and-scalable-smart-contract-fuzzing/)
- Chimera:
  - create-chimera-app is a Foundry template. Start a project with `forge init --template https://github.com/Recon-Fuzz/create-chimera-app`.
  - It provides a single `CryticTester` entry point for Echidna and Medusa, and `CryticToFoundry` for forge.
  - Run it with `medusa fuzz` or `echidna . --contract CryticTester --config echidna.yaml`.
  — [create-chimera-app](https://www.github.com/Recon-Fuzz/create-chimera-app); [Recon blog](https://getrecon.substack.com/p/introducing-create-chimera-app)
- Chimera supports only cheatcodes that hevm implements. Medusa supports `etch`, but Echidna does not. — [Recon-Fuzz/chimera](https://github.com/Recon-Fuzz/chimera)

### Inferences
- Harness generation for the agent:
  1. Scaffold the Chimera layout: `Setup.sol`, `TargetFunctions.sol`, `Properties.sol`, `BeforeAfter.sol`.
  2. Have the LLM write target-function wrappers (clamped inputs) and properties from the spec or docs and the Slither printers' entry points and state variables.
  3. Run Medusa with a time budget.
  4. Reproduce any broken property with `CryticToFoundry` to get a forge PoC.
- Recon also sells a hosted/cloud runner and harness generators. This pass did not verify their exact current state.

### Gaps
- Run times: no authoritative published benchmark was found. Medusa's `timeout` config and test limits are set per campaign. In practice, campaigns range from minutes (CI smoke tests) to hours or days (real audits) [unverified, practitioner norm].

## 5. Halmos, hevm and Certora (symbolic execution and formal verification)

### Takeaway
Halmos (a16z) reuses Foundry-style tests (`check_` and, since v0.3.0, `invariant_`) for bounded symbolic testing. It is the cheapest formal step to add. Run it selectively on math-heavy or accounting-critical functions, not across the whole repo.

### Cited Findings
- Halmos is a symbolic bounded model checker for EVM bytecode. Its main feature is reusing the same properties in fuzzing and formal verification. — [a16z/halmos](https://github.com/a16z/halmos); [PyPI](https://pypi.org/project/halmos)
- v0.3.0 added native stateful invariant testing (`invariant_` prefix) and a call-flamegraph. The latest version found was v0.3.3 (PyPI, 2025-07-31); a newer release was not confirmed. — [a16z v0.3.0 notes](https://www.a16zcrypto.com/posts/article/halmos-v0-3-0-release-highlights); [Modern invariant testing with halmos](https://a16zcrypto.com/posts/article/modern-invariant-testing-with-halmos)

### Inferences
- When it is worth running: math libraries, share and price calculations, rounding direction, and access-control invariants with a small state space. Symbolic tools face path explosion on large protocols. Use tight per-test timeouts and treat a timeout as "inconclusive".
- hevm (Argot/Ethereum Foundation) provides symbolic execution and an equivalence-checking mode, and is the cheatcode baseline Chimera targets [unverified in this pass].
- Certora Prover uses the CVL spec language. It was reportedly open-sourced in 2025 [unverified, from training knowledge]. Writing specs is labour-intensive, so it suits premium tiers or high-TVL clients rather than default runs.

### Gaps
- Not verified here: current Certora licensing/cloud requirements, and hevm release status.

## 6. Semgrep (Decurity rules) and Mythril

### Takeaway
Decurity's `semgrep-smart-contracts` rules (built from real DeFi exploits) are a cheap complementary pass. Semgrep's Solidity support is still "experimental", and taint rules are limited to a single function. Mythril is a low-priority, poorly maintained optional extra, and its cloud sibling MythX shut down.

### Cited Findings
- Decurity's rules:
  - Solidity security and gas rules, plus Cairo and Rust rules, derived from real exploits. Each rule ships with the exploited code as a test.
  - Run them with `semgrep --config solidity/security <path>` from a clone, or use the registry pack `p/smart-contracts`.
  - Semgrep's Solidity support is `experimental`, and some rules use taint mode, which is limited to a single function.
  — [Decurity/semgrep-smart-contracts](https://www.github.com/Decurity/semgrep-smart-contracts)
- `--config auto` does not include Solidity rules, so you must name the ruleset. — [skills.sh semgrep-solidity](https://www.skills.sh/justalab-co/cryptoskills/semgrep-solidity) (secondary)
- MythX reportedly shut down on 2026-03-31. — [dev.to MythX migration](https://dev.to/h33min/mythx-shutdown-migration-guide-for-smart-contract-security-teams-1phg) (secondary, not confirmed by Consensys)
- Snyk rates Mythril's maintenance as "Inactive". — [Snyk advisor](https://snyk.io/advisor/python/mythril) (undated)
- Latest PyPI version seen: 0.24.8. — [PyPI mythril](https://pypi.python.org/pypi/mythril)

### Inferences
- Use `semgrep --config <decurity>/solidity --json` (or `--sarif`). It is fast, and its findings are good LLM triage candidates.
- Skip Mythril by default because it is slow and noisy. Halmos/Medusa cover its niche better.

### Gaps
- Whether Mythril is formally archived was not confirmed. Check for an archive banner on [Consensys/mythril](https://github.com/Consensys/mythril).

## 7. Solana/Rust and Move tooling (brief)

### Takeaway
Non-EVM tooling is fragmented and weaker. For Solana, combine `cargo-audit` (dependency CVEs), clippy, open-source Anchor scanners (for example Fender, Sec3's Soteria/X-ray lineage) and Trident fuzzing, and expect the LLM review layer to carry more of the load.

### Cited Findings
- `cargo-audit` checks `Cargo.lock` against known-vulnerability advisories. — [Medium: auditing Solana, part 2](https://medium.com/coinmonks/how-to-audit-solana-smart-contracts-part-2-automated-scanning-ceb88830ae6d)
- Sec3's Soteria scans Solana programs for missing checks and overflows. — [Medium: auditing Solana, part 2](https://medium.com/coinmonks/how-to-audit-solana-smart-contracts-part-2-automated-scanning-ceb88830ae6d)
- An arXiv survey (2504.07419) catalogs Solana analyzers: X-Ray (C++), Fender (Rust/Anchor, crate or CLI), l3x (Rust) and radar (Python). — [arXiv 2504.07419](https://arxiv.org/html/2504.07419v1); [solana_fender](https://docs.rs/crate/solana_fender/latest/source/README.md)
- Trail of Bits publishes a "Solana vulnerability scanner" agent skill. — [Trail of Bits](https://trailofbits.com/skills/solana-vulnerability-scanner/)
- Decurity's semgrep repo also includes Rust and Cairo rules. — [Decurity](https://www.github.com/Decurity/semgrep-smart-contracts)

### Inferences
- Trident (Ackee) is the main Anchor fuzzer. The Move Prover (Aptos/Sui, Boogie/Z3-based) handles Move specs [unverified in this pass].

### Gaps
- This pass did not verify Trident, Move Prover or Sui Move tooling, or Sec3 X-ray's current open-source status.

## 8. Knowledge sources for the LLM review layer

### Takeaway
Solodit is the main structured corpus: about 50k findings from Code4rena, Sherlock, Cyfrin and others, with an API key-gated `POST /api/v1/solodit/findings` endpoint and community MCP wrappers. Use it for retrieval-augmented "similar past findings". Add DeFiHackLabs (reproducible exploit PoCs, useful as few-shot templates for Foundry PoCs), checklists and rekt.news.

### Cited Findings
- Solodit Findings API: `POST https://solodit.cyfrin.io/api/v1/solodit/findings`, with an API key in a request header. Keys are generated from the account menu. It searches and filters findings from Code4rena, Sherlock, Cyfrin and others. — [Cyfrin Notion spec (via search snippet)](https://cyfrin.notion.site/Cyfrin-Solodit-Findings-API-Specification-299f46a1865c80bcaaf0d8672fece2d6); [Solodit docs](https://docs.solodit.cyfrin.io/findings-explorer)
- Request bodies take `page`, `pageSize` and `filters` (keywords, impact, sort). Third parties describe the corpus as "50,000+" or "49,000+" findings. A community wrapper reports a rate limit of 20 requests per 60 seconds. — [agentskills solodit](https://agentskills.so/skills/bowtiedswan-solodit-api-skill-solodit); [glama MCP](https://glama.ai/mcp/servers/zerotrust-labs/solodit-mcp) (secondary; numbers conflict)
- Solodit docs publish an `llms.txt`. — [docs.solodit.cyfrin.io/llms.txt](https://docs.solodit.cyfrin.io/llms.txt)

### Inferences
- Pattern: embed the client's functions, then query Solodit by keyword or protocol type (lending, AMM, vault/ERC4626, bridge) to pull the top-k similar High/Medium findings into the prompt. Cache the results locally to respect rate limits, and check Solodit's terms for any redistribution limits.
- DeFiHackLabs (SunWeb3Sec) has hundreds of Foundry-reproduced real hacks, which make ideal few-shot PoC templates. The SWC registry is legacy and no longer maintained, so treat it as a taxonomy only. Cyfrin's audit checklist (`Cyfrin/audit-checklist`) gives a structured question list for the LLM to walk through. Use rekt.news for post-mortem context. [All unverified in this pass, from training knowledge.]

### Gaps
- The Notion page could not be fetched (it renders client-side), so the full Solodit API field list, rate limits and terms were not confirmed.
- DeFiHackLabs, the SWC registry, Cyfrin's checklist and rekt.news were not fetched in this pass.

## 9. Sandboxing untrusted client repos

### Takeaway
Treat every client repo as hostile. `forge build` can run FFI or scripts, `npm install` runs postinstall hooks, and tests execute arbitrary code. The best isolation is a Firecracker microVM, from a provider such as Vercel Sandbox or E2B, or self-hosted on KVM bare metal. gVisor (`runsc`) is the fallback on hosts without KVM. In both cases, default-deny egress with an allowlist, keep secrets outside the sandbox, and enforce hard timeouts. Isolation primitives do not enforce network or credential policy for you.

### Cited Findings
- Firecracker gives each workload its own guest kernel in a KVM microVM, with a minimal device model and a jailer. It boots in under 125 ms with under 5 MiB overhead, and needs `/dev/kvm`.
- gVisor is a userspace kernel (Sentry plus Gofer) that runs anywhere, using `systrap` inside VMs without KVM. Its per-syscall overhead hurts install, git and test-heavy agent loops.
- Who uses what: AWS Lambda and Vercel Sandbox run on Firecracker. Cloud Run, GKE Sandbox, and code execution at claude.ai, OpenAI and Anthropic use gVisor. Modal uses gVisor or microVMs.
- Egress and secrets guidance:
  - Deny outbound traffic by default and allowlist domains. With Docker, use `docker network create --internal` and route traffic through a proxy.
  - Broad allowlists still allow exfiltration.
  - Keep secrets outside the sandbox: use short-lived per-job tokens or a credential-holding gateway.
  - Enforce `timeout --kill-after` and destroy the sandbox at the deadline.
  - Restoring the same snapshot repeatedly is insecure unless entropy and tokens are regenerated.
- Docker hardening recipe: `--runtime=runsc`, an internal network, `--read-only` plus `--tmpfs /tmp`, code mounted read-only, `--cap-drop ALL`, `--security-opt no-new-privileges=true`, `--memory`, `--pids-limit`, and `timeout --kill-after`.

  — all five points: [Fly.io: Firecracker vs gVisor](https://fly.io/learn/firecracker-vs-gvisor/) (vendor source, Fly sells Sprites)
- Neither primitive blocks egress or enforces permissions by default. — [Vercel: gVisor vs microVMs](https://vercel.com/i/gvisor-vs-microvms)
- Isolation ranking: containers < gVisor < Firecracker. — [Blaxel](https://blaxel.ai/blog/gvisor-vs-firecracker-agent-sandboxing)
- Hosted sandboxes (sources conflict; verify on vendor pricing pages):
  - Vercel Sandbox: 45-minute maximum on Hobby and 5 hours on Pro/Enterprise, per one source. A Beam comparison says 24 hours. It has a runtime network firewall for outbound traffic, and $0.128/active CPU-hr is cited. — [Vercel KB: Sandbox vs E2B](https://vercel.com/kb/guide/vercel-sandbox-vs-e2b); [Northflank](https://northflank.com/blog/e2b-vs-vercel-sandbox); [Beam](https://www.beam.cloud/blog/e2b-vs-modal)
  - E2B: up to 24 hours on paid plans and about 1 hour on free/entry tiers. Network is open by default, with allow/deny lists of IPs, CIDRs and domains. Billing stops on pause or kill. — [Upstash comparison](https://upstash.com/blog/ai-agent-sandbox-providers-compared-2026.md); [Fly.io pricing](https://fly.io/learn/ai-sandbox-pricing/)
  - Modal: a 24-hour limit per one table, a `block_network` option, and billing on the greater of requested and used resources. — [LogRocket](https://blog.logrocket.com/comparing-ai-agent-sandbox-platforms-e2b-modal-daytona-and-more/); [Fly.io pricing](https://fly.io/learn/ai-sandbox-pricing/)

### Inferences
Recommended setup for a long-running audit agent:
1. **Split control plane from execution plane.** The orchestrator (LLM calls, API keys, Solodit key, database) runs on the VPS or cloud host and never mounts client code. Each audit job gets a fresh sandbox.
2. **Execution plane.**
   - With KVM-capable bare metal (Hetzner/OVH dedicated, or AWS `.metal`): self-host Firecracker, for example through Kata Containers or a Firecracker-based OSS sandbox.
   - On an ordinary VPS without nested virtualization: Docker with `runsc` plus the hardening flags above.
   - With no infra team: hosted E2B or Vercel Sandbox, keeping job duration within plan caps.
3. **Pre-baked image.** Bake solc versions (svm), foundry, slither, medusa, echidna, halmos, semgrep, node, pnpm and yarn into the image, so jobs need almost no network.
4. **Two-phase network.**
   - Phase A (dependencies): allow only the npm registry, GitHub, crates.io, PyPI and binaries.soliditylang.org through an egress proxy. Run `npm ci --ignore-scripts` where possible.
   - Phase B (build, test, fuzz, PoC): no network, except an RPC proxy for fork tests that injects the provider key server-side, so the key never enters the sandbox.
5. **Repo hygiene.** Disable or flag `ffi = true` in `foundry.toml`, and review `foundry.toml`, `hardhat.config.*` and `package.json` scripts before execution. Hardhat configs are JavaScript and execute on load.
6. **Resource limits.** Set CPU, memory and pids limits, a per-tool wall-clock timeout plus a global job deadline, and size the disk quota for the `out/` and corpus directories.
7. **Outputs.** Copy out only JSON/SARIF/log artifacts, and treat them as untrusted input to the LLM, since they are a prompt-injection vector from client code comments.

### Gaps
- Exact current Vercel Sandbox, E2B and Modal limits and prices conflict across sources and were not checked against vendor pages.

## 10. Typical run times on a mid-size DeFi codebase (about 3–10k nSLOC)

### Takeaway
No authoritative benchmarks were found. Order-of-magnitude planning numbers follow, mostly inferred.

### Cited Findings
- Slither claims "average execution under 1 second per contract", excluding compilation. — [Slither README](https://github.com/crytic/slither)
- Medusa scales with cores through parallel workers; the vendor gives no duration guidance. — [Trail of Bits](https://blog.trailofbits.com/2025/02/14/unleashing-medusa-fast-and-scalable-smart-contract-fuzzing/)

### Inferences
Planning estimates, not benchmarks:

| Stage | Typical time |
|---|---|
| `forge build` (cold, with solc downloads) | 1–5 min; seconds when cached |
| Slither, after compile | tens of seconds to a few minutes |
| Semgrep | under 1 min |
| Foundry fuzz/invariant suite | minutes, depending on `runs` and `depth` |
| Medusa/Echidna campaign | 30 min–24 h (practitioners often run hours to days for real audits) |
| Halmos per targeted property | seconds to tens of minutes; often times out on complex state |
| Certora per rule | minutes to hours |
| LLM PoC iteration loop | dominated by `forge` compile times (incremental builds help) |

Recommended tiers: a "fast lane" (build, Slither, Semgrep, existing tests) at about 10 minutes, and a "deep lane" (fuzzing, symbolic, PoC confirmation) on a 2–12 hour budget.

### Gaps
- No published benchmark of these tools' wall-clock time on 3–10k nSLOC codebases was found in this pass. This should be measured empirically on 3–5 public audit repos (for example, past Code4rena contests).
