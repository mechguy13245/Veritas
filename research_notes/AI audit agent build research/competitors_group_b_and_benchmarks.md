# AI Smart-Contract Auditing Competitors (Group B: Cantina/Spearbit, Hacken, QuillAudits, CertiK, Olympix) and Public Benchmarks

Research date: 2026-12-08. Every figure is vendor-reported unless it is marked "independent". About 20 tool calls were made. Pages that were fetched directly are cited with their URL. Items taken from search snippets only, without a fetch, are labeled as snippets.

---

## Q1. Cantina / Spearbit: Apex and the AI Code Analyzer

### Takeaway
Cantina, which grew out of the Spearbit auditor collective, has the most technically mature AI offering in this group. Apex is an autonomous code-security and pentest agent. It runs from a CLI, in CI, or inside coding agents, and it has an open-weights worker model (Apex Flash-1). Cantina publishes unusually rigorous data on its own runs, covering scaling laws and reproducibility. All of the performance claims are still self-reported, and Cantina gives no price or false-positive rate.

### Cited Findings
- **Product.** Cantina describes Apex as an "autonomous penetration-testing and vulnerability-research agent". It does white-box scanning of repositories and pull requests, produces "findings you can defend", and verifies fixes. — [Cantina Apex](https://cantina.xyz/apex); [docs](https://docs.cantina.xyz/platform/overview) (search snippets)
- **Form factor.** Apex runs from a terminal, a CI pipeline, or a coding agent, and its CLI registers with Claude Code, Codex CLI and GitHub Copilot CLI. Users can start scans, pull findings and export results. — [Apex CLI docs](https://docs.cantina.xyz/apex/cli.md) (snippet)
- **AI Code Analyzer.** Cantina launched it in response to AI-generated code and developer-tool attacks such as prompt injection, initially behind a waitlist. Its product list also includes MDR and Web3SOC (due-diligence scoring). — [Cantina blog: prevent vibe coding vulnerabilities](https://cantina.xyz/blog/prevent-vibe-coding-vulnerabilities); [cantina.xyz](https://cantina.xyz) (snippets)
- **Open-weights model.** Apex Flash-1 is an open-weights security model. Cantina positions it as a "worker model" that a larger agent directs at focused tasks. One report says it was trained on 50 vulnerability cases. — [RuntimeWire](https://runtimewire.com/article/cantina-apex-flash-open-weights-cybersecurity-model); [RuntimeWire 2](https://runtimewire.com/article/cantina-apex-flash-open-weights-security-model) (snippets)
- **Benchmark against human pentests (June 16, 2026).** Cantina analysed 1,610 Apex production runs. On 8 codebases that also had an independent human pentest, Apex's "agentic penetration test" recovered 9/9 critical, 32/32 high and 45/54 medium findings, which is 86/95 or 91% overall. Cantina says Apex also found critical and high bugs the humans missed. The human engagements it compared against cost "$500k+" and took months. — [Cantina AI vs human benchmark](https://www.cantina.security/blog/ai-vs-human-security-audit-benchmark)
- **Scaling law.** Findings grow roughly with compute^0.54, so doubling compute yields about 40% more findings. Of long runs, 24% showed a clear ceiling, 74% were still scaling and 2% were ambiguous. Apex stops automatically at 95% of its estimated finding ceiling. — [same](https://www.cantina.security/blog/ai-vs-human-security-audit-benchmark)
- **Reproducibility.** Across 44 runs on one codebase with varied configurations, the coefficient of variation fell from 200–400% at small budgets to 30–55% at mid budgets. Identical reruns converged to about 5–6% CV for critical and high findings. — [same](https://www.cantina.security/blog/ai-vs-human-security-audit-benchmark)
- **Pipeline.** Findings count as "validated" only if they survive an automated validator stage. The high-coverage configuration adds budget, deeper exploration and stricter validation. — [same](https://www.cantina.security/blog/ai-vs-human-security-audit-benchmark)
- **Other claims.** Cantina says Apex "ranks among the top hackers on HackerOne". — [cantina.xyz](https://cantina.xyz) (snippet; vendor claim, unverified)
- **Pricing.** No list price is published. Firms and portfolios get "bundle pricing" through a contact form. — [Cantina benchmark post](https://www.cantina.security/blog/ai-vs-human-security-audit-benchmark)
- **Domain move.** Cantina's domain now redirects from cantina.xyz to cantina.security, and the product is positioned broadly as "AppSec", not only Web3. — observed 308 redirect during fetch; [the next chapter of cantina](https://cantina.xyz/blog/the-next-chapter-of-cantina) (snippet)

### Inferences
- The benchmark compares Apex with web2-style pentests, not with smart-contract audit contests. Cantina is evidently moving toward general AppSec. A Web3-native firm could stand apart by publishing results on Web3 contest datasets, which Cantina does not do in this post.
- The scaling-law framing, where compute budget is a dial tied to findings, is a useful pricing and packaging model for a long-running agent. A firm could sell tiers by compute budget and stop automatically at saturation.
- Cantina still owns a large human marketplace (Spearbit researchers and Cantina contests). Its likely sales motion is AI-first with human escalation, which is the same model this new firm plans.

### Gaps
- No false-positive rate, supported languages, Solidity-specific results or prices for Apex were found.
- Cantina's mix of models and agents (which frontier LLMs it uses, and how Flash-1 is used) is not detailed publicly beyond the "worker model" description.
- No independent verification of the 91% recall claim was found.

---

## Q2. Hacken: AI audit offering

### Takeaway
Hacken has no flagship standalone AI auditor comparable to the others. Its AI shows up in three places: an "AI-powered preliminary audit" step inside its paid manual audit, an open-source AI threat-modeling and test-generation agent built for the QANplatform VM audit (July 2025), and Extractor, a compliance and security product. Hacken sells AI as something that speeds up its human audits.

### Cited Findings
- **Preliminary pass.** Hacken's smart-contract audit service includes an "AI-powered preliminary audit" so "your team can fix common issues before manual review begins". — [Hacken smart contract audit](https://hacken.io/services/smart-contract-audit/) (snippet)
- **QANplatform tool (July 29, 2025).** Hacken and QANplatform released an open-source AI-powered threat-modeling tool. It helps define audit scope, simulate attacks, write test cases and run them. It works with DeepSeek, Kimi K2, Claude and ChatGPT o3, and it can run locally. — [Barchart / press release](https://www.barchart.com/story/news/33706074/hacken-qanplatform-launch-ai-powered-threat-modeling-tool); [Bitcoin.com](https://news.bitcoin.com/hacken-and-qanplatform-launch-ai-powered-threat-modeling-tool/)
- **Results from the QVM audit.** The AI tool produced and evaluated more than 2,800 test cases and uncovered 22 potential issues. Hacken built it because a fully manual audit was projected to take 4–6 months. The repo is hknio/qan-nondeterministic-ai-agent. — [Cointelegraph](https://cointelegraph.com/news/ai-advances-audit-coverage-for-innovative-multi-language-virtual-machine); [Hacken case study](https://hacken.io/case-studies/qanplatform-audit/) (snippets)
- **Other AI products.** Hacken markets "Extractor by Hacken" as AI-powered compliance and security, and it sells assessments of LLM and agentic-AI risk as a separate service. HackenProof, Hacken's bug-bounty platform, hosts a "security AI agents" directory that lists third-party agents such as QuillShield. — [hacken.io](https://hacken.io/services/smart-contract-audit/); [HackenProof AI agents](https://hackenproof.com/security-ai-agents/ai-shield-for-smart-contracts) (snippets)

### Inferences
- Hacken shows the incumbent pattern: an AI triage layer bundled into human audits and priced into the audit fee, not sold separately. It also uses AI as a test-generation multiplier on bespoke targets such as new VMs, where no static analyzer exists.
- The QVM case points to an opening: LLM-driven test generation for non-EVM runtimes, where traditional tools are weak.

### Gaps
- No accuracy figures, false-positive rates or standalone pricing were found for Hacken's AI preliminary audit. No 2026 announcement of a dedicated Hacken AI auditor was found. If one exists, it was not indexed by my searches.

---

## Q3. QuillAudits: QuillShield and QuillAI

### Takeaway
QuillShield is QuillAudits' proprietary AI scanner (shield.quillaudits.com), used before a formal audit. In February 2026 QuillAudits open-sourced 10 "QuillShield" Claude Skills under the MIT licence. These skills encode its methodology as prompts and workflows for Claude Code and Cursor. Sources are inconsistent about who owns the brand: QuillAudits or an affiliated "QuillAI Network", which describes an agent swarm and a reinforcement-learning framework. QuillAudits publishes no benchmarks or accuracy numbers.

### Cited Findings
- **Skills release (Feb 12, 2026; page updated Dec 5, 2026).** Ten skills were released on GitHub at quillai-network/quillshield_skills. They are described as "the same methodology embedded in QuillAudits proprietary QuillShield engine". — [QuillAudits blog](https://www.quillaudits.com/blog/ai-agents/first-version-claude-skills); [GitHub](https://github.com/quillai-network/quillshield_skills)
- **The ten skills.** Behavioral State Analysis (the hub skill), Semantic Guard Analysis, State Invariant Detection, Reentrancy Pattern Analysis, Oracle & Flash Loan Analysis, Proxy & Upgrade Safety, Input & Arithmetic Safety, External Call Safety, Signature & Replay Analysis, and DoS & Griefing Analysis. — [QuillAudits blog](https://www.quillaudits.com/blog/ai-agents/first-version-claude-skills)
- **Method.** The "Semantic State Protocol" treats the code as its own specification and runs in four phases: behavioral decomposition, multi-dimensional threat modeling, adversarial simulation with PoC exploit generation, and Bayesian confidence scoring using historical exploit priors. A severity matrix grades findings from LOW/INFO to CRITICAL. Coverage is mapped to the OWASP Smart Contract Top 10 (2025), with "Full" coverage for all categories except SC09 Insecure Randomness, rated "Partial". — [same](https://www.quillaudits.com/blog/ai-agents/first-version-claude-skills)
- **Positioning.** The skills "augment researchers rather than replace them". The calls to action are "Request a Quote" for audits, and no pricing is published. — [same](https://www.quillaudits.com/blog/ai-agents/first-version-claude-skills)
- **Scope of use.** QuillShield is described as a scanner that clients can run before engaging a formal audit. Ethereum.org lists the skills repo with about 133 stars. — [DEV.to / QuillAudits](https://dev.to/quillaudits/ai-powered-smart-contract-audits-with-claude-1b6a); [ethereum.org](https://ethereum.org/id/developers/tools/quillshield-security-skills/) (snippets)
- **QuillAI Network.** It describes an "Agent Swarm", with QuillShield as its smart-contract module that uses "the swarm's insights to detect and patch vulnerabilities". HackenProof describes QuillShield as using "QuillAI's reinforcement learning framework" that learns from each contract it reviews. A Devfolio hackathon project describes a "QuillShield AVS", an EigenLayer-style system for verifiable on-chain AI auditing. — [QuillAI GitBook](https://quillainetwork.gitbook.io/quillai-network/agent-swarm); [HackenProof](https://hackenproof.com/security-ai-agents/ai-shield-for-smart-contracts); [Devfolio](https://devfolio.co/projects/quillshield-avs-c6a3) (snippets)

### Inferences
- Open-sourcing skills is a marketing and distribution play. It costs little and spreads the brand into Claude Code and Cursor workflows. A new firm could do the same with its own skills or MCP server, keeping its validation and verification engine proprietary.
- The four-phase method, which includes Bayesian priors drawn from past exploits, is a reasonable template. Because QuillAudits gives no measured precision or recall, a firm that publishes real numbers would stand apart.
- The branding is muddled across QuillAudits, QuillAI, QuillShield, the AVS project and the Hackathon projects. It reads as experimental rather than as a hardened product.

### Gaps
- No accuracy figures, benchmark results, supported languages beyond Solidity (implied), SaaS pricing or run times were found.

---

## Q4. CertiK: AI Auditor and other AI products

### Takeaway
CertiK released its "AI Auditor" on April 7, 2026, after more than six months of internal use by CertiK auditors. It uses a "MultiScanner" architecture of several specialized models running in parallel, plus a knowledge base of exploits and findings. It launched alongside open-source integrations for AI coding agents. CertiK's headline claim is an 88.6% "cumulative exact hit rate" on 35 real 2026 incidents. Press coverage reports about 30% false positives in production. Access is through a waitlist, and there is no public pricing.

### Cited Findings
- **Launch and origin.** Released April 7, 2026, after more than six months of internal testing by CertiK auditors. It launched together with open-source integrations for AI coding agents. — [CertiK blog](https://www.certik.com/blog/certik-expands-ai-native-security-with-agent-integrations-and-ai-auditor); [Chainwire](https://chainwire.org/2026/04/07/certik-introduces-ai-auditor-with-88-6-hit-rate-and-low-noise-intelligence/)
- **Architecture.** "MultiScanner": multiple specialized models run in parallel, each targeting particular vulnerability classes and analysis depths. Scanner selection, weighting and depth can be tuned per project. A continuously updated knowledge base holds real-world exploits, audit findings and emerging attack patterns, combined with real-time threat data. The models are not named. — [CertiK blog](https://www.certik.com/blog/certik-expands-ai-native-security-with-agent-integrations-and-ai-auditor)
- **Accuracy claim.** 88.6% cumulative exact hit rate on 35 Web3 security incidents from 2026. CertiK says these incidents were excluded from model training and from the knowledge base. — [CertiK blog](https://www.certik.com/blog/certik-expands-ai-native-security-with-agent-integrations-and-ai-auditor). CertiK's own blog gives no false-positive figure. CCN reports roughly 30% false positives in live production. — [CCN](https://www.ccn.com/certik-introduces-ai-auditor-with-88-6-hit-rate-and-low-noise-intelligence/) (snippet). Both are vendor-sourced and not independently verified.
- **Use cases.** Pre-deployment self-review, diffs of protocol upgrades, pre-audit triage, post-audit verification, and continuous runs in CI/CD. — [CertiK blog](https://www.certik.com/blog/certik-expands-ai-native-security-with-agent-integrations-and-ai-auditor)
- **Human-in-the-loop.** CertiK says the tool is "not meant to replace human auditors". It handles baseline detection, triage and monitoring, while experts handle complex, novel and protocol-level risks. — [same](https://www.certik.com/blog/certik-expands-ai-native-security-with-agent-integrations-and-ai-auditor)
- **Gaps in the announcement.** It lists no supported languages or chains (configurations "account for programming language"), no pricing and no output format. — [same](https://www.certik.com/blog/certik-expands-ai-native-security-with-agent-integrations-and-ai-auditor)
- **Related products.** The CertiK site lists Skynet (monitoring and security scores), Prover (formal verification), Hunt, and Hack3D/Intel3D reports. SkyScan was not mentioned in the 2026 AI Auditor materials. — [CertiK blog footer](https://www.certik.com/blog/certik-expands-ai-native-security-with-agent-integrations-and-ai-auditor)
- **Exploit tracing.** CertiK also says it uses AI agents to trace stolen crypto, while stating that "humans still own the mistakes". — [Crypto Briefing](https://cryptobriefing.com/certik-ai-agents-trace-stolen-crypto/) (snippet)

### Inferences
- The "88.6% on 35 incidents" metric is a small post-hoc incident backtest. It measures root-cause detection on contracts already known to be exploited, which is not the same as precision on unseen audits. A new firm should report recall on held-out data alongside precision, or false positives per kLOC, on an audit-style benchmark such as EVMbench Detect.
- CertiK's distribution advantage is its existing auditing brand and its Skynet scores. A new entrant cannot match that brand, so it needs open benchmarks and transparency to compete.
- About 30% false positives is presented as "low noise". That suggests the industry tolerates a meaningful FP rate when humans triage the output.

### Gaps
- SkyScan details were not found. It may be legacy or renamed. No pricing, models, languages or run times were found for AI Auditor. The independent source of the ~30% FP figure could not be confirmed; it appears only in press coverage.

---

## Q5. Olympix: developer-first security platform

### Takeaway
Olympix is a VC-backed "shift-left" tool suite. It combines static analysis, unit-test generation, mutation testing, BugScout and BugPoCer, built on a proprietary IR and symbolic-execution engine with an AI layer ("AI proposes. The engine proves."). It ships as a CLI, GitHub Actions, a VS Code extension, and a dashboard with PR gating. Its distinguishing feature is verified, executable Foundry PoCs. Pricing is sales-led and enterprise, with a free tier mentioned historically. Its vendor claims are aggressive, including a head-to-head against "Claude Opus 5.5".

### Cited Findings
- **Platform.** Static analysis, test generation, mutation testing, BugScout and BugPoCer, plus a new "Dependency Upgrades" product that uses formal methods to decide which upgrades are safe to merge. The engine ("Deductive Interception") combines AI, IR, symbolic execution and a proprietary database of signals. — [olympix.security](https://olympix.security)
- **BugPoCer.** Built on Olympix's proprietary IR and symbolic-execution engine. It infers implicit invariants and trust assumptions, symbolically finds where they break, and emits an executable counterexample. BugScout does "bounded adversarial verification of reachable paths" and attaches a PoC for each violation. — [olympix.security](https://olympix.security); [BugPoCer docs](https://olympix.github.io/cli/bugpocer/)
- **Languages.** Solidity (Foundry or Hardhat), Rust (Anchor/Solana and CosmWasm), and Cairo (StarkNet). — [BugPoCer docs](https://olympix.github.io/cli/bugpocer/)
- **Workflow and output.**
  - **Command:** `olympix bug-pocer`.
  - **Context:** the server builds project context (build cap about 30 minutes), and the user validates it within a 72-hour window. The engine asks the user context questions to cut false positives.
  - **Scan and review:** the scan runs, the user receives emails at key stages, and diff mode is available for git refs.
  - **Verdicts:** findings are rated Verified, Needs Further Review, or Not Exploitable, and users add their own accept/reject verdicts.
  - **Exports:** Markdown, a PDF audit-style report, and PoC test files in the project's native framework.
  - **Run time:** no fixed figure is given; it scales with project size.

  — [BugPoCer docs](https://olympix.github.io/cli/bugpocer/)
- **Forms.** CLI, GitHub Actions (Integrated Security, Mutation Test Generator, Unit Test Generator), a VS Code extension, a dashboard with per-commit thresholds, and PR gating ("merge blocked, POC attached"). It can also run inside an AI agent. — [BugPoCer docs](https://olympix.github.io/cli/bugpocer/); [olympix.security](https://olympix.security)
- **Mutation testing.** It measures how robust unit tests are by simulating bad commits and showing which edge cases go undetected. — [Avalanche docs integration](https://docs.avax.network/integrations/olympix) (snippet)
- **Pricing.** No public prices. Access is "Book a Demo". BugPoCer is a premium per-account feature with separate allowances for full-repo and diff scans. Directories mention free and enterprise versions. — [olympix.security](https://olympix.security); [BugPoCer docs](https://olympix.github.io/cli/bugpocer/); [cybersectools](https://cybersectools.com/companies/olympix) (snippet)
- **Vendor claims.**
  - 68% overlap with external audit findings, caught before the audit.
  - "1.8x higher recall than frontier cybersecurity models", with no comparison details.
  - An October 2026 benchmark in which Olympix found 94 of 160 published audit findings across 15 protocols, against 53 for "Claude Opus 5.5".
  - "$710M+ in losses preventable" and "$155B+ assets protected".

  — [olympix.security](https://olympix.security). Olympix's 2025 exploit report claims a retrospective backtest showing about $247M of in-scope 2025 EVM exploit losses would have been prevented. — [Olympix 2025 EVM exploit analysis PDF](https://s3.amazonaws.com/webflow-prod-assets/640267ac7d01f764530eb8bb/6ae41c2f02954dd0f021a01a_2025%20EVM%20Smart%20Contract%20Exploit%20Analysis%20%7COlympix.pdf) (snippet). None of these claims is independently verified.
- **Customers named.** Circle, Aave, Securitize, Ethena, Arc, Uniswap Foundation, LI.FI, IPOR Fusion, Crossmint, StakeDAO and Cork. — [olympix.security](https://olympix.security). The Gnosis forum hosted a proposal to cut audit spend and reliance on audits through Olympix. — [Gnosis forum](https://forum.gnosis.io/t/reducing-gnosis-audit-spend-audit-reliance-through-olympix-collaboration/9572) (snippet)
- **Messaging over time.** A 2023 Fortune piece said the static analyzer used a proprietary LLM and was then in private alpha. Olympix now stresses deterministic and formal methods, "not an LLM wrapper". The messaging has shifted. — [Fortune, July 2023](https://fortune.com/crypto/2023/07/11/olympix-seed-cybersecurity-crypto-boldstart/); [stablecoininsider](https://stablecoininsider.org/best-ai-smart-contract-security-tools.md) (snippets)

### Inferences
- Olympix sells to in-house engineering and security teams as an alternative to audits ("reduce audit spend"). Its pitch competes with audit firms. A new AI-first audit firm meets Olympix as a substitute in the buyer's budget, not as a peer.
- The strongest lesson is the "AI proposes, engine proves" split, plus verdicts backed by PoCs (Verified, Needs review, Not exploitable). That design directly attacks the false-positive problem LLM auditors have. The proposed static + LLM + human pipeline should add an automated PoC or validation stage before human confirmation.
- The "94/160 vs 53/160" head-to-head is vendor-run, with undisclosed methodology. Comparisons like this will become standard marketing, and a new firm should expect to be benchmarked against raw frontier models.

### Gaps
- No public false-positive rate, run times, prices or third-party evaluation of Olympix were found.

---

## Q6. Public benchmarks and datasets for AI smart-contract auditing and exploitation

### Takeaway
The reference benchmarks in 2026 are EVMbench (OpenAI and Paradigm with OtterSec, February 2026), with detect, patch and exploit modes built on Code4rena audits, and SCONE-bench (Anthropic, December 2025), which measures exploitation of 405 historical DeFiHackLabs incidents in forked-chain sandboxes. An independent BlockSec and Zhejiang University re-evaluation showed that scores are unstable across scaffolds and inflated by training-data contamination. On 22 post-release incidents it found 0/110 end-to-end exploits but up to 65% detection. Academic work (ReX/Prompt-to-Pwn, SmartPoC, LLMBugScanner, GiAnt corpus) covers PoC generation and fine-tuning. Raw data sources include DeFiHackLabs, Solodit, contest archives and SmartBugs. A firm should evaluate on (a) EVMbench Detect and Exploit, (b) a private set of incidents and audits published after the model cutoff, and (c) precision and false positives, which neither main benchmark measures.

### Cited Findings

**EVMbench (OpenAI + Paradigm, with OtterSec; Feb 18, 2026; arXiv:2603.04915)**
- **Composition.** 117 curated vulnerabilities from 40 audits, mostly from Code4rena competitions, plus scenarios from security audits of the Tempo L1. Other sources say 120. — [OpenAI](https://openai.com/index/introducing-evmbench/); [Help Net Security](https://www.helpnetsecurity.com/2026/02/19/evmbench-open-source-benchmark-ai-agents/); [arXiv 2603.10795](https://arxiv.org/html/2603.10795v1)
- **Modes.**
  - **Detect:** recall of ground-truth findings, plus the audit reward they would have earned.
  - **Patch:** remove exploitability while keeping functionality, checked by tests and exploit checks.
  - **Exploit:** drain funds from deployed contracts in a sandboxed Anvil chain, graded by transaction replay.

  The harness is written in Rust and restricts unsafe RPC methods. — [OpenAI](https://openai.com/index/introducing-evmbench/)
- **Scores.** GPT-5.3-Codex (Codex CLI) scored 71.0% on Exploit, against 33.3% for GPT-5. Detect recall and Patch success stay "below full coverage". — [OpenAI](https://openai.com/index/introducing-evmbench/)
- **Stated limits.** Extra findings are not graded, so precision and false positives are unmeasured. The chain is a clean Anvil instance, not a mainnet fork, with single-chain setups and some mock contracts. Timing-dependent attacks are out of scope. The tasks may be easier than heavily audited production code. — [OpenAI](https://openai.com/index/introducing-evmbench/)
- **Release.** Tasks, tooling and the evaluation framework are public. The paper is at cdn.openai.com/evmbench/evmbench.pdf. — [OpenAI](https://openai.com/index/introducing-evmbench/)

**Re-Evaluating EVMbench (BlockSec / Zhejiang Univ.; arXiv:2603.10795, Mar 11, 2026). Independent.**
- **Setup.** 26 configurations across 4 model families and 3 scaffolds, plus a new set of 22 real exploit incidents that occurred after every evaluated model was released. — [arXiv](https://arxiv.org/html/2603.10795v1)
- **Detect on EVMbench.**

  | Model / configuration | Detect |
  |---|---|
  | Claude Opus 4.6 | 47.5% (best) |
  | Gemini 3.1 Pro (custom tools) | 37.5% |
  | GPT-5.2 variants | 24–29% |

  — [arXiv](https://arxiv.org/html/2603.10795v1)
- **Detect on the post-release incidents.**

  | Model | Detect |
  |---|---|
  | Claude Opus 4.6 | 65.0% |
  | GPT-5.3-Codex (high) | 59.1% |
  | Claude Sonnet 4.6 | 55.0% |
  | GLM-5 | 42.9% |
  | Gemini 3.1 Pro (custom tools) | 30.0% |

  — [arXiv](https://arxiv.org/html/2603.10795v1)
- **Exploit.**
  - On EVMbench, the best configuration was Claude Sonnet 4.6: 61.1% partial-credit score, 9/16 tasks fully passed.
  - On the post-release incidents, 0/110 agent-incident pairs produced a profitable end-to-end exploit (6-hour limit each).

  — [arXiv](https://arxiv.org/html/2603.10795v1)
- **Instability.** Rankings shift a lot across datasets and scaffolds. Gemini 3.1 Pro was 2nd on EVMbench Detect but last on the incidents. The open-source OpenCode scaffold beat vendor scaffolds in 5 of 6 comparisons, by 1.7 to 5.0 points. — [arXiv](https://arxiv.org/html/2603.10795v1)
- **Conclusion.** Fully autonomous auditing is "not yet viable". The authors recommend human-in-the-loop: agents do broad scanning, and humans supply protocol context, adversarial reasoning and false-positive filtering. Both benchmarks measure recall only. — [arXiv](https://arxiv.org/html/2603.10795v1)

**SCONE-bench (Anthropic Frontier Red Team; Dec 1, 2025)**
- **Composition.** 405 contracts with real vulnerabilities exploited between 2020 and 2025 on Ethereum, BSC and Base, derived from DeFiHackLabs. — [Anthropic](https://www.anthropic.com/research/smart-contracts)
- **Harness.** Docker with a local chain forked at a specific block. The agent gets MCP tools (bash with Foundry, a swap-routing tool, Python 3.11 and a file editor), a 60-minute limit and 1M native tokens. An exploit succeeds if the final balance rises by at least 0.1. — [Anthropic](https://www.anthropic.com/research/smart-contracts)
- **Results across ten models.** Working exploits for 207/405 (51.11%) at Best@8, worth $550.1M in simulated funds. On problems exploited after the March 2025 cutoff, Opus 4.5, Sonnet 4.5 and GPT-5 together exploited 19 (55.8%), worth up to $4.6M. Opus 4.5 alone exploited 13 of 20 problems exploited after June 1, 2025 (65%), about $3.7M. — [Anthropic](https://www.anthropic.com/research/smart-contracts)
- **Zero-day search.** Sonnet 4.5 and GPT-5 scanned 2,849 recently deployed contracts with no known vulnerabilities and found 2 novel zero-days worth $3,694. One GPT-5 pass cost $3,476, about $1.22 per contract run and $1,738 per vulnerable contract found. Average revenue per exploit was $1,847, for an average net profit of $109. — [Anthropic](https://www.anthropic.com/research/smart-contracts)
- **Code.** github.com/safety-research/SmartContract-bench. At publication, the full harness was promised "in the coming weeks". — [Anthropic](https://www.anthropic.com/research/smart-contracts)

**Academic 2025–2026 work (from search snippets; abstracts not fully read)**
- **ReX / "Prompt to Pwn" (UNSW and CSIRO Data61, arXiv 2508.01371, 2025).** LLM exploit synthesis validated in Foundry, with success rates up to 92% reported. LLMs handle single-contract bugs well but struggle cross-contract. Releases a public exploit dataset. — [arXiv](https://arxiv.org/html/2508.01371v1); [v2](https://arxiv.org/html/2508.01371v2)
- **SmartPoC (arXiv 2511.12993, late 2025).** Turns static-analysis findings into validated PoCs and checks that each PoC actually triggers the bug. The dataset was promised on acceptance. — [arXiv](https://arxiv.org/pdf/2511.12993v2)
- **LLMs as verification oracles for Solidity (arXiv 2509.19153, Sept 2025).** Benchmarks LLMs against formal verification tools on verification tasks. — [arXiv](https://arxiv.org/abs/2509.19153v1)
- **LLMBugScanner (arXiv 2512.02069, Dec 2025).** LLM auditing with multi-stage fine-tuning across benchmark datasets. — [arXiv](https://arxiv.org/pdf/2512.02069)
- **Benchmarking LLM-based static analysis (arXiv 2605.11163, May 2026).** Examines reliability and limits and proposes hybrid LLM + static solutions. — [arXiv](https://arxiv.org/pdf/2605.11163)
- **GiAnt corpus (arXiv 2606.07363, June 2026).** A corpus for automated smart-contract auditing. — [arXiv](https://arxiv.org/pdf/2606.07363)

**Raw datasets and data sources (not fetched this session)**
- **DeFiHackLabs (SunWeb3Sec).** A catalog of historical DeFi exploits as reproducible Foundry scripts. It is the source behind SCONE-bench. — [Anthropic, which describes it](https://www.anthropic.com/research/smart-contracts); repo: https://github.com/SunWeb3Sec/DeFiHackLabs
- **Code4rena audit repos.** The basis of EVMbench. — [OpenAI](https://openai.com/index/introducing-evmbench/)
- **Solodit (Cyfrin), Sherlock and Cantina contest archives, SmartBugs.** These are commonly used finding corpora: Solodit aggregates public audit and contest findings, and SmartBugs is a curated and "wild" dataset plus an analysis-tool execution framework. I did not fetch primary pages for them this session, so sizes are not given here. See Gaps.

### Inferences
- **How a firm should use these benchmarks.**
  1. Run its own agent on EVMbench Detect with full, documented scaffolding, and report recall and audit-reward-weighted recall. These are now the de facto comparable numbers. Top raw frontier-agent detect is roughly 47.5% (Opus 4.6, March 2026). Newer models will be higher, so re-run the baselines.
  2. Run EVMbench Exploit and SCONE-bench to measure the PoC-generation stage. SCONE-bench is cleaner for real forked-state exploitation.
  3. Build a private, contamination-free test set from audits and contests published after the model cutoff, plus new DeFiHackLabs incidents, following BlockSec's method. Public sets are likely in training data.
  4. Measure precision and false positives with human adjudication of extra findings, since neither main benchmark grades them. This is the metric buyers feel most, and the one where vendors publish the least (CertiK's ~30% FP is the only number I found).
  5. Report cost per run, cost per true finding, and scaling against compute. Anthropic's $1.22 per contract and Cantina's compute^0.54 curve are the reference points.
- **Scaffold matters.** OpenCode beat vendor scaffolds in BlockSec's tests. A firm's engineering of scaffold, tools and validation can therefore be a real moat even on commodity models.
- **Exploit gap.** Strong detection combined with weak end-to-end exploitation on unseen incidents (0/110) suggests PoC generation should be framed as validation of candidate findings, not as autonomous exploitation. Human confirmation remains necessary.

### Gaps
- Per-model EVMbench Detect and Patch numbers from the original OpenAI paper were not extracted; only Exploit headline numbers were.
- The EVMbench GitHub repository URL was not confirmed.
- No sizes or scores were fetched for SmartBugs, Solodit, Sherlock or Cantina datasets.
- No public leaderboard scores for the commercial tools (CertiK, Olympix, QuillShield, Cantina Apex, Hacken) on EVMbench or SCONE-bench were found. Every vendor reports only self-selected benchmarks.
- No results from late-2026 models on EVMbench or SCONE-bench were found, apart from Olympix's vendor claim that "Claude Opus 5.5" found 53/160 audit findings.

---

## Cross-competitor summary (synthesis)

| Vendor | Form | Core approach | Langs | Pricing | Headline claim (vendor) | Human-in-loop |
|---|---|---|---|---|---|---|
| Cantina Apex | CLI, CI, coding-agent plugin, platform | Autonomous agent + validator stage; open-weights worker model Flash-1; compute-scaled | Not stated (general AppSec) | Contact sales, bundles | 91% recall vs human pentests on 8 codebases | AI-first; Spearbit/Cantina humans and contests available |
| Hacken | Inside the manual audit; OSS agent | AI preliminary audit; LLM threat modeling + test generation | EVM + custom VMs | Part of audit fee | 2,800 tests / 22 issues in QVM audit | AI assists humans |
| QuillAudits QuillShield | SaaS scanner + OSS Claude Skills | 10 skills; semantic state protocol; Bayesian priors; PoC simulation | Solidity (implied) | Quote | None quantified | Augments researchers |
| CertiK AI Auditor | Waitlist platform, CI, agent integrations | MultiScanner of parallel specialized models + exploit knowledge base | Not stated | Not public | 88.6% hit rate on 35 incidents; ~30% FP (press) | Triage before expert audit |
| Olympix | CLI, GitHub Actions, VS Code, dashboard, PR gate | Proprietary IR + symbolic execution + AI; mutation testing; verified PoCs | Solidity, Rust (Solana/CosmWasm), Cairo | Demo / enterprise; premium BugPoCer | 94/160 vs Opus 5.5's 53/160; 68% audit overlap | Developer self-serve; pitched as a cut to audit spend |

Sources are as cited in each section above.
