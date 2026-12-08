# Competitor profiles, group A: Almanax, Octane, Zellic V12, Nethermind AuditAgent, Sherlock AI / Audit Engine

Research date: 2026-12-08. Sources are a mix of vendor primary material (blogs, docs, X posts), funding press, and comparison pages written by competing vendors (Cecuro, TestMachine, Guardian). Comparison pages from competitors are flagged as such. Unless a finding is marked "independent", treat it as a vendor claim.

## 1. Almanax (almanax.ai), acquired by depthfirst in June 2026

### Takeaway
Almanax was a small New York AI security startup with ecosystem-specialized fine-tuned models (ALMX-1 / ALMX-1.5) sold as a GitHub PR scanner for EVM, Solana, Stellar and Aptos. It published its own open benchmarks (Web3 Security Atlas / W3SA). It was acquired by depthfirst in late June 2026, so it is no longer an independent competitor. Its standalone product may have been folded into depthfirst's platform (unconfirmed).

### Cited Findings
- **Status:** depthfirst acquired Almanax in late June 2026. Almanax announced it on X on June 29, 2026. Co-founders Maxwell Watson and Francesco Piccoli are now Members of Technical Staff at depthfirst. Gravity Labs, which incubated Almanax in 2024, also announced the deal — [TipRanks](https://www.tipranks.com/news/private-companies/depthfirst-bolsters-product-security-ambitions-with-almanax-acquisition-and-senior-hire); [Gravity Labs](http://gravity-labs.xyz/news/news-almanax-joins-depthfirst.html); [Almanax X](https://x.com/AlmanaxAI?lang=en)
- In November 2026 the Almanax homepage said it was "joining depthfirst", and a comparison page advised buyers to check its status before committing — [Cecuro comparison (competitor vendor, Nov 2026)](https://cecuro.ai/compare/best-ai-smart-contract-auditors)
- **Product form (as of Nov 2026):** a GitHub app that scans existing code and reviews every PR. It can block risky code before merge and offers threat modeling and custom rules written in plain English — [Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)
- **Chains:** ecosystem-specialized models for EVM, Solana, Stellar and Aptos — [Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)
- **Approach:** the flagship model, ALMX-1, is built to detect smart contract vulnerabilities. Seed funds were partly earmarked for an open-source "Web3 Security Atlas" — [Almanax funding coverage (Bitget/HTX repost)](https://www.bitget.com/news/detail/12560604035335); [FinSMEs, Jan 2025](https://www.finsmes.com/2025/01/almanax-raises-1m-in-funding.html)
- **Vendor-published benchmarks (W3SA datasets on Hugging Face):**
  - Stellar/Soroban: 5 projects, 68 vulnerabilities. ALMX detected 34.2%, against 23.6% for o1 (the next best). Claude 3.5, GPT-4o, o3-mini and o1-mini were also compared — [HF w3sa-bm-stellar](https://huggingface.co/datasets/almanax/w3sa-bm-stellar)
  - Solana/Rust: ALMX-1.5 detected 35%, against 28.5% for claude-3.5-sonnet, 21% for gpt-4o and 15.7% for o1-mini — [HF w3sa-bm-solana](https://huggingface.co/datasets/almanax/w3sa-bm-solana)
  - Insecure Solana programs set: ALMX-1.5 scored 87.5%, against 50 to 75% for base models — [HF insecure-solana-programs mirror](https://hface.pages.dev/datasets/almanax/insecure-solana-programs)
  - A Solidity benchmark set also exists — [HF w3sa-bm-solidity](https://huggingface.co/datasets/almanax/w3sa-bm-solidity)
  - All of these are self-run. The comparison models are now obsolete (2024/early-2025 generation). No independent replication was found.
- **Pricing:** 7-day free trial with no credit card. Prices are not published — [Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors). A Stellar Community Fund proposal planned a free tier — [SCF submission](https://communityfund.stellar.org/submissions/recP07tayhkLu9ezv)
- **Funding:**
  - Pre-seed led by defy.vc (around June 2024), plus NVIDIA Inception — [Bitget](https://www.bitget.com/news/detail/12560604035335)
  - $1M round (January 2025) from Blockchain Builders Fund, Exor Ventures, Vento Ventures, Italian Angels for Growth, Moonbase and angels — [FinSMEs](https://www.finsmes.com/2025/01/almanax-raises-1m-in-funding.html)
  - Stellar Community Fund awards of about $145K — [Stellar Light](https://stellarlight.xyz/project/almanax)
  - Reported totals conflict ($500K, $1M, $1.5M) — [Tracxn](https://tracxn.com/d/companies/almanax/__B2CbAb8OcYSTKT_HRR2_UnXZIqn1hibkBjP8Ph3HQU0); [Cyber Company Profiles](https://cybercompanyprofiles.com/companies/almanax)
- **Weakness:** no benchmark on a standard set such as EVMBench. Uncertain future after the acquisition — [Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)

### Inferences
- Fine-tuned, chain-specialized small models beat 2024-era general LLMs on niche chains (Soroban, Solana), but that edge probably eroded as frontier models improved. A small team selling a pure "model" moat was acquired rather than scaling.
- Lessons for a new firm:
  - Publishing an open benchmark per ecosystem (W3SA) is cheap and builds credibility.
  - Niche chains (Stellar, Aptos) bring grant money, and their ecosystems are underserved.
  - Don't make the moat a fine-tuned model alone.

### Gaps
- No public accuracy, false-positive or contest results for the GitHub app.
- Run time and output format are unknown.
- No named customers found.
- Deal terms are undisclosed. Whether the product is still sold after the acquisition is unconfirmed.

## 2. Octane (octane.security)

### Takeaway
Octane is a well-funded ($6.75M seed, April 2025), CI-first "continuous security" SaaS. It analyzes every GitHub or GitLab PR with a system model of the whole protocol and returns path, root cause, severity and fix. Its strongest proof points are named customer anecdotes (Circle, Avalanche, Spark, Covenant) and a reported 97.4% true-positive rate, but the benchmark behind that rate is unnamed. It positions itself as a complement to human audits and keeps pricing behind sales.

### Cited Findings
- **Product form:** analyzes GitHub pull requests for exploitable vulnerabilities before deployment. Most teams start with a pilot and then expand to full CI/CD coverage. Pricing depends on repo scope and workflow, so no public rate is published — [Octane FAQ](https://www.octane.security/post/faq). An on-demand analysis product also exists — [Octane on-demand](https://www.octane.security/products/on-demand-analysis)
- **Coverage:** 10 languages (Solidity, Rust, Go, C++ and others) across EVM, Solana, Aptos, Sui and Cosmos, plus bridges, validator software and node clients. Integrates with GitHub, GitLab and CI/CD — [Cecuro (competitor, Nov 2026)](https://cecuro.ai/compare/best-ai-smart-contract-auditors)
- **Approach (vendor, Feb 9, 2026 blog by CEO Giovanni Vignone):**
  - Full data-flow analysis across contracts
  - Exploit-scenario modeling
  - Transparent severity scoring (impact × likelihood)
  - Reinforcement learning for detection
  - Detection tuned per ecosystem
  - "Octane v3" (Q4 2025) added language-agnostic analysis of whole protocol stacks, including off-chain infrastructure
  - Source: [Octane: What 2025 taught us](https://www.octane.security/post/what-2025-taught-us-about-automated-security-for-smart-contracts)
- **Finding format:** builds a model of how the system runs, then analyzes each PR in context. Findings include the vulnerable path, root cause, severity and a suggested fix — [Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)
- **Vendor accuracy and scale claims:**
  - 97.4% true-positive rate
  - "$186B+ in customer assets under analysis"
  - 4 CVEs in non-crypto software (Chromium, VirtualBox ×2, QEMU)
  - Source: [Octane blog](https://www.octane.security/post/what-2025-taught-us-about-automated-security-for-smart-contracts)
  - The benchmark behind the true-positive rate is not named — [Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)
- **Customer anecdotes (vendor):**
  - Circle: multiple Highs in a USDC-related review
  - Plume: an insecure fund-loss flow
  - Avalanche: criticals found during development
  - Covenant: 2 criticals across 80+ scans and 107 fixes. A later $43K audit contest then paid only $1,600, all for informational findings, which Octane frames as $41.4K saved.
  - Button: the final manual audit's single Medium had already been flagged by Octane
  - Spark/Phoenix Labs quote: "findings on par with a world-class security researcher"
  - Source: [Octane blog](https://www.octane.security/post/what-2025-taught-us-about-automated-security-for-smart-contracts)
- **Partnerships:** Sophon (June 2025), Avalanche (July 2025), Plume (September 2025) — [Octane blog](https://www.octane.security/post/what-2025-taught-us-about-automated-security-for-smart-contracts); [Octane x Sophon](https://www.octane.security/post/octane-sophon-partnership-for-ai-code-security)
- **Human-in-the-loop:** positioned as a complement. "Most leading protocols pair Octane with human audits" as the layer that catches what is introduced between audits. Integration takes less than a day — [Octane FAQ](https://www.octane.security/post/faq)
- **Funding:** $6.75M seed (April 2025), co-led by Archetype and Winklevoss Capital, with Gemini, Circle, Legion, Druid and Duke Capital Partners — [FinSMEs](https://www.finsmes.com/2025/04/octane-raises-6-75m-in-seed-funding.html); [Yahoo Finance](https://finance.yahoo.com/news/octane-raises-6-75m-bolster-114349680.html); [CEO on X](https://x.com/giovignone/status/1909607692060201265). Tracxn lists $7M across two rounds — [Tracxn](https://tracxn.com/d/companies/octane-security/__nelYV-YWOwb6TPImOe30JXc7Mj9nKc23mj6R1Gf9jMk#founders-and-board-of-directors)
- **Team:** based in San Francisco. Grew from 4 to 14 people during 2025, mostly engineering and security — [Octane blog](https://www.octane.security/post/what-2025-taught-us-about-automated-security-for-smart-contracts)
- **Run time:** runs "immediately" on PRs, with no number given — [Octane blog](https://www.octane.security/post/what-2025-taught-us-about-automated-security-for-smart-contracts)

### Inferences
- Octane's wedge is continuous PR coverage between audits. It sells to protocol engineering teams and ecosystem foundations (Avalanche, Plume, Sophon), which subsidize scanning for their builders. Ecosystem partnerships look like a strong go-to-market channel to copy.
- The Covenant story ("contest found only informationals because the AI caught the rest") is a persuasive ROI narrative format.
- Weaknesses to exploit:
  - No standardized public benchmark
  - Opaque pricing
  - No visible contest-platform track record
- A new firm can differentiate with published EVMBench-style numbers and transparent per-scan pricing.

### Gaps
- No independent verification of the 97.4% figure or of the customer anecdotes.
- No public description of the underlying models, or of whether fuzzing, symbolic execution or PoC generation are used.
- No run-time figures. No user criticism was found on HN or Reddit.

## 3. Zellic V12

### Takeaway
V12 is Zellic's autonomous auditor, announced in September 2025. Its claim to fame is finding Highs and Criticals rather than lint-level issues. It attempts a PoC exploit and patch for each finding and is sold self-serve per run, with $100 in free credits. Code4rena runs V12 on contests and publishes its output as known issues, which is a powerful distribution and credibility mechanism. Its benchmark (62.6% recall on Zellic's own Crypto Security Bench) is vendor-run. A competitor characterizes it as sensitivity-first and noisy.

### Cited Findings
- **Launch:** "Introducing V12: the only autonomous Solidity auditor that actually finds Highs and Criticals. We'll be releasing it for free. V12 finds Crits in Zellic audits, High/Mediums in Cantina, and a bug in Pendle." (September 2025) — [Zellic on X](https://x.com/zellic_io/status/1971228712147485185)
- **Product form (Nov 2026):** a GitHub app that reviews every PR, plus a CLI, a web app and an MCP integration for coding agents — [Cecuro (competitor, Nov 2026)](https://cecuro.ai/compare/best-ai-smart-contract-auditors)
- **PoC and patch:** for each finding, V12 tries to produce a working proof-of-concept exploit and a suggested patch. It supports PR scans and full-repo scans — [Zcash Community Grants forum](https://forum.zcashcommunity.com/t/zcg-funded-v12-credits-for-ai-security-scans-applications-open/58069)
- **Scope:** now described as a general agentic security platform combining AI/LLMs and static analysis. Accepted reports go beyond Solidity, including Linux and PostgreSQL CVEs — [Bugflation](https://bugflation.com/systems/v12/). Benchmarked on Solidity, Rust, C++ and Go — [Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)
- **Pricing (published):** $100 in free credits for new accounts, then priced per run. Example: $18.40 for a 2,841-line repo, about $0.0065 per line — [Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors). Zcash Community Grants funds V12 credits for Zcash ecosystem projects — [ZCG forum](https://forum.zcashcommunity.com/t/zcg-funded-v12-credits-for-ai-security-scans-applications-open/58069)
- **Benchmark (vendor):** Crypto Security Bench (June 2026), 181 of 289 known issues found (62.6%), against 36.0% for a Claude Code harness. Vendor-run on its own dataset. No EVMBench score — [Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)
- **Contest integration:** Code4rena contest repos state "All issues found by V12 will be judged as out of scope and ineligible for awards." V12 output is published upfront as known issues. Examples: Megapot (Nov 2025), Garden (Nov 2025), Olas (Jan 2026), Chainlink (Mar 2026), Monetrix (Apr 2026), K2 (Apr 2026) — [C4 Megapot](https://github.com/code-423n4/2025-11-megapot); [C4 Olas](https://github.com/code-423n4/2026-01-olas); [C4 Chainlink](https://github.com/code-423n4/2026-03-chainlink); [C4 K2](https://github.com/code-423n4/2026-04-k2)
- **K2 contest (Stellar Soroban lending, $135K):**
  - V12 submitted 106 findings and self-validated 85: 3 Critical, 26 High, 20 Medium, 36 Low.
  - The judged outcome was unknown when TestMachine wrote its post (July 7, 2026).
  - TestMachine, a competitor, called V12 "sensitivity-first" (flags more and leaves filtering to judges). Its own Azimuth tool matched 3/3 C, 24/26 H, 17/20 M and 11/36 L. This is AI-to-AI agreement, not verified bugs.
  - Source: [TestMachine blog (competitor)](https://testmachine.ai/blog/zellic-v12-vs-azimuth-ai-security)
- **Customer use:** Monolith used a "Zellic v12 AI-assisted review" in April 2026 — [Monolith docs](https://docs.monolith.market/security/audits)
- **Criticism:** public detail on V12's architecture and validation metrics is limited — [TechBullion](https://techbullion.com/top-8-ai-auditing-tools-for-web3-smart-contracts-in-2026/). Unsourced third-party claims (e.g. 6/7 Highs in a C4 Phi contest, a $5M USDT inline-assembly overflow) could not be verified — [GitHub tools research list](https://github.com/Monisha02045/smartcontract-audit-tool/blob/main/TOOLS_RESEARCH_2025_2026.md)

### Inferences
- **Most copyable move: getting a contest platform to run your tool as the "known issues" baseline.**
  - Every contest then advertises your tool.
  - It also creates a public, adversarial measurement: human wardens find what V12 missed.
  - This is the closest thing in this group to independent evaluation, although nobody has aggregated the data. A new firm could mine the C4 repos (V12 output vs. final reports) to compute V12's real recall. This is a concrete research task.
- Requiring a PoC for each finding is the main noise-reduction lever. Even so, 106 findings per contest suggests the noise problem remains. Precision plus a PoC that runs is the place to differentiate.
- Per-run, transparent pricing with free credits sets the market price point. At roughly $18 for 3K LOC, pure-scan revenue is cheap, so a firm's money will come from human-confirmed audits layered on top.
- Zellic is a top human audit firm. V12 drives audit demand and supplies first-pass findings, which is the same hybrid model the user plans.

### Gaps
- No Zellic primary technical write-up on V12's architecture (models, agents, static analyzers) was retrieved.
- Judged K2 results and aggregate C4 recall are unknown.
- Run time per scan was not found.

## 4. Nethermind AuditAgent

### Takeaway
AuditAgent is the most transparent of the five. It has published architecture, per-BLoC pricing, recall on 29 real audits (about 30%) and EVMBench numbers (74% raw recall, 67% after validation). It frames itself as a "pair auditor" used alongside Nethermind's human auditors. Its three-phase pipeline (context, then detect, then critique), with persistent memory, invariants and symbolic execution, is a close reference design for the planned long-running agent.

### Cited Findings
- **Positioning:** "a rapid, automated first pass — complementing comprehensive expert audits" (April 2025) — [NethermindSec on X](https://x.com/NethermindSec/status/1915285100344008712). Its docs call it "a pair auditor and not a replacement for a skilled human reviewer" — [Cecuro summary](https://cecuro.ai/compare/best-ai-smart-contract-auditors)
- **Languages:** Solidity (EVM), Cairo (Starknet), Rust (Solana) — [AuditAgent docs](https://docs.auditagent.nethermind.io/)
- **Product forms:** web app; GitHub (public repos with no app install); REST API with JSON or PDF output; GitHub Actions and GitLab CI; MCP integration; Team Mode — [AuditAgent docs](https://docs.auditagent.nethermind.io/). A Claude Code plugin uploads code, runs a scan and pulls the findings back into the session — [GitHub: auditagent-plugin](https://github.com/NethermindEth/auditagent-plugin)
- **Output:** a ranked list of findings, an architecture diagram, generated invariants and a security score — [AuditAgent docs](https://docs.auditagent.nethermind.io/). Reports are delivered by email. Scans run up to 5 hours — [Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)
- **Pricing (published):** $50 in free credits for new accounts, about 1,000 BLoC, and credits never expire — [AuditAgent docs](https://docs.auditagent.nethermind.io/). A full-depth scan costs $0.05 per BLoC — [Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)
- **Architecture (vendor blog, Oct 28, 2026):**
  - **Pipeline:** three phases, run in order: build context, find candidates, critique candidates.
  - **Execution:** isolated ephemeral worker containers, a queue that separates analysis from the app and API, and checkpoints after the context and detection phases.
  - **Detection:**
    - Static analysis for known patterns
    - Context-driven LLM analysis through Nethermind's LLM gateway
    - Multi-agent analysis of entry points and assumptions
    - Variant analysis
    - Agentic testing with build, test and symbolic-execution tools to produce executable evidence
  - **Retrieval:** a deterministic structural repo index (callers, symbols, tests), bounded retrieval and curated security examples.
  - **Persistent Memory:** stores architecture, invariants, hypotheses, contradictions and threat-model assumptions across scans. Changes are proposals until the team accepts them.
  - **Docs vs. code:** documentation is linked to flows, and doc-vs-code mismatches are recorded as "contradictions".
  - **Critique phase:** dedupe, re-check against code, severity adjustment, and a cap on informational findings.
  - Source: [AuditAgent blog: How AI detects...](https://auditagent.nethermind.io/blog/how-ai-detects-smart-contract-vulnerabilities)
- **EVMBench (self-run, 40 repos, 120 vulnerabilities):**
  - Validation cut findings from 3,230 to 798. Recall fell from 74% to 67%, i.e. 80/120 after validation.
  - The vendor notes the cut is not a measured false-positive rate.
  - Source: [AuditAgent blog](https://auditagent.nethermind.io/blog/how-ai-detects-smart-contract-vulnerabilities); [Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)
  - That is still about 20 reported findings per repo, and recall only reaches 74% with about 4× more findings to review.
- **Lido pilot (about 19K LOC, 4 weeks), with custom docs and detectors:**
  - One contract cluster went from catching about a third of issues to all issues. The other went from none to all.
  - Report output fell about 40%, and false positives dropped from about a third of the report to under a fifth.
  - The vendor says a standard scan won't match this.
  - Source: [AuditAgent blog](https://auditagent.nethermind.io/blog/how-ai-detects-smart-contract-vulnerabilities)
- **Real-audit study (Oct 1, 2025, Nethermind's own audits):**
  - 29 audits (mean 11.6 contracts and 725 LOC).
  - Valid AuditAgent findings in 62% of projects.
  - Caught 30% of all auditor findings, including 42% of Criticals and 43% of Highs. Some projects reached 50%.
  - Workflow: auditors do the manual review first, then run AuditAgent and filter its noise.
  - ResupplyFi ($9.8M hack, June 27, 2025): a retroactive scan on July 16, 2025 flagged the exchange-rate bug.
  - Source: [Nethermind blog](https://www.nethermind.io/blog/how-nethermind-security-uses-auditagent-alongside-manual-audits)
- **Distribution:** listed as a security AI agent on HackenProof and as an Avalanche integration — [HackenProof](https://hackenproof.com/security-ai-agents/nethermind-auditagent); [Avalanche Builder Hub](https://build.avax.network/integrations/nethermind-auditagent)
- **Backing:** Nethermind is a large established Ethereum infrastructure and security company. AuditAgent is an internal product, with no separate funding.

### Inferences
- AuditAgent's pipeline is a near-template for the planned agent:
  - context and invariants
  - multi-method detection (static analysis, LLM agents, variant analysis, symbolic execution)
  - a critique/validation pass
  - persistent per-client memory gated by human acceptance
- The honest numbers (30% recall on real audits, a 7-point recall loss from validation, about 4× noise before validation) are useful baselines for setting internal targets.
- The Lido pilot shows that **per-client context (docs, custom detectors) gives large gains**. That argues for an engagement model where the firm's humans tune the agent per client, which a pure SaaS can't easily do.
- Up to 5-hour scans with email delivery show that long-running agent scans are accepted by buyers.

### Gaps
- No independent replication of the EVMBench numbers. Precision is not reported.
- The 120-vulnerability EVMBench set differs from the 117-vulnerability set used by others, which limits comparability (per Cecuro).
- Subscription plan prices are not retrieved.

## 5. Sherlock AI and Sherlock Audit Engine

### Takeaway
Sherlock, the contest and audit platform, launched Sherlock AI as an open-beta GitHub app in September 2025. It was built around the techniques of top researcher 0x52 and trained on "thousands of real vulnerabilities". In August 2026 Sherlock pivoted up-stack to **Audit Engine**, an orchestration layer that runs multiple AI auditors, frontier models and AI-enabled human researchers on the same scope, then validates, clusters, dedupes and AI-judges findings. Self-serve credit pricing followed in October 2026. Sherlock publishes no benchmarks or prices.

### Cited Findings
- **Sherlock AI launch (Sept 22–23, 2025, open beta):**
  - A GitHub app that monitors commits and PRs in real time. It normalizes the codebase and applies static analysis, auditor-informed heuristics and ML models "trained on thousands of real vulnerabilities and findings". It maps contracts and dependencies, logic flows, storage patterns and interactions.
  - Built from the techniques of 0x52 together with Sherlock's auditors and ML specialists. It improves from user feedback.
  - Output: severity, references, remediations, optional unit tests to validate fixes, a dashboard with trends, and reruns after patches. GitHub only.
  - Used by "several of the biggest projects in Web3", including top-50 TVL protocols. Centrifuge gave a testimonial.
  - No accuracy numbers and no pricing.
  - Source: [Sherlock: Introducing Sherlock AI](https://sherlock.xyz/post/introducing-sherlock-ai); [Sherlock on X](https://x.com/sherlockdefi/status/1970490623762297249); [Crypto Briefing](https://cryptobriefing.com/ai-smart-contract-security-sherlock-beta/)
- **Unverified anecdote:** Sherlock AI flagged a bug before deployment that could have drained about $2M from a lending protocol — [MEXC news](https://www.mexc.com/news/ai-auditor-flags-2m-smart-contract-bug-before-launch/116508)
- **Audit Engine launch (Aug 18, 2026):**
  - Combines frontier LLMs, purpose-built AI auditors and AI-enabled human researchers on the same scoped code.
  - Validates, clusters and deduplicates their findings into one audit result.
  - Built privately and tested against high-stakes code for months.
  - Source: [Chainwire press release (sponsored)](https://chainwire.org/2026/08/18/sherlock-unveils-audit-engine-as-ai-security-race-accelerates/); [Sherlock on X](https://x.com/sherlockdefi/status/2089714782454653244); [Decrypt](https://decrypt.co/375876/sherlock-unveils-audit-engine-as-ai-security-race-accelerates)
  - Third-party AI auditors plug in: ack3 is a launch partner — [ack3](https://ack3.ai/research/ack3-ai-scan-in-sherlock-audit-engine/)
  - First major public use: Aero's (Aerodrome) three-week, $400K public contest — [Outposts](https://outposts.io/project/aerodrome/article/hundreds-of-researchers-sign-up-for-aero-s-sherlock-audit-cmt1neiau009o04kyzgcvgtju)
- **October 2026 update (Oct 21, 2026):**
  - **Self-serve reviews:** scope (repo or PR), then lineup (Light, Standard or Deep preset, or custom), then credit quote and launch.
  - **Compute:** per-model compute budgets sized automatically.
  - **AI judge:** applies the protocol's trust model (privileged-role assumptions) and checks the customer's earlier engagements and known issues.
  - **PR reviews:** the diff is the scope, with the full repo as context.
  - **Organization:** a Projects/Issues view consolidates findings. Finding numbers stay stable when findings are merged, and findings export as Markdown to Jira, Linear or GitHub.
  - **Pricing:** credit-based, with bundle discounts on unmodified presets. No dollar prices are published.
  - **Models:** presets include "Sherlock-optimized GPT-6 Sol and GPT-5.6 Sol". Restricted frontier models are pending customer-facing approval.
  - Source: [Sherlock: Audit Engine October 2026 update](https://sherlock.xyz/post/audit-engine-october-2026-update); [Sherlock on X](https://x.com/sherlockdefi/status/2113616955957731362)
- **Third-party figure (unverified):** one Audit Engine engagement reportedly had 217 valid findings — [Guardian (competitor)](https://guardian.security/blog/best-ai-tools-smart-contract-auditing/)
- **Criticism:** no benchmark or pricing for either product. The Audit Engine launch source is a sponsored press release — [Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)

### Inferences
- Sherlock's strategic answer is to be the **orchestrator and judge**, not the best single model. It aggregates competing AI auditors and its human researcher network, then dedupes and judges with AI. Its contest-judging data and its 0x52-style researcher expertise are the moat.
- The "trust-model-aware AI judge" directly targets the biggest noise source in AI findings: "admin can rug" style issues. A new firm's triage layer should encode the client's trust assumptions explicitly.
- Preset tiers (Light, Standard, Deep) with credit quotes before launch are a good pricing UX to copy.
- Differentiation for a new firm:
  - Sherlock remains opaque on accuracy, so publish metrics.
  - Sherlock is a marketplace/aggregator. A firm owning a single accountable agent plus named human confirmers can sell accountability.

### Gaps
- Supported languages for Sherlock AI and Audit Engine are not stated publicly (likely Solidity-first; unconfirmed).
- No precision or recall numbers, no run times, and no dollar prices.
- The Decrypt article could not be fetched (HTTP 403).
- No independent user reviews found.

## Cross-cutting: what a new AI-first audit firm should copy and where to differentiate

### Takeaway
All five products position AI as a first pass or continuous layer next to humans, not a replacement. Published, comparable accuracy data is rare: only AuditAgent publishes real-audit recall and EVMBench numbers, while V12 and Almanax publish self-run benchmarks. Pricing splits into transparent per-LOC or per-run (V12, AuditAgent) and sales-gated (Octane, Sherlock, Almanax). Noise (findings volume) is the main criticism across the category.

### Cited Findings
- **Human-in-the-loop positioning:**
  - AuditAgent: a pair auditor; Nethermind's humans run it after manual review and filter its noise — [Nethermind blog](https://www.nethermind.io/blog/how-nethermind-security-uses-auditagent-alongside-manual-audits)
  - V12: "built to enhance security teams — not replace them" — [TestMachine](https://testmachine.ai/blog/zellic-v12-vs-azimuth-ai-security)
  - Octane: paired with human audits — [Octane FAQ](https://www.octane.security/post/faq)
  - Sherlock: mixes AI auditors with human researchers — [Chainwire](https://chainwire.org/2026/08/18/sherlock-unveils-audit-engine-as-ai-security-race-accelerates/)
- **Price points:**
  - V12: about $18 per 2.8K LOC
  - AuditAgent: $0.05 per BLoC, about $50 per 1K BLoC
  - Source: [Cecuro](https://cecuro.ai/compare/best-ai-smart-contract-auditors)
- **Noise evidence:**
  - AuditAgent: 3,230 raw findings across 40 repos — [AuditAgent blog](https://auditagent.nethermind.io/blog/how-ai-detects-smart-contract-vulnerabilities)
  - V12: 106 findings in one contest — [TestMachine](https://testmachine.ai/blog/zellic-v12-vs-azimuth-ai-security)

### Inferences
- **Copy:**
  - AuditAgent's context, detect and critique pipeline with persistent memory and invariants
  - V12's per-finding PoC and patch
  - Sherlock's multi-model orchestration and trust-model-aware judge
  - Octane's PR-level CI integration and ecosystem/foundation partnerships
  - Almanax's open per-ecosystem benchmarks
  - V12's contest-platform "known issues" placement
  - MCP / Claude Code plugins (V12, AuditAgent) as a cheap developer-distribution channel
- **Differentiate:**
  - Human-confirmed findings with an explicit precision SLA
  - Independently verified benchmarks: third-party-run EVMBench, plus retrospective recall against public contest reports
  - Transparent pricing
  - Underserved languages: Move (Aptos/Sui) and Cairo are covered by few of these; Soroban by only Almanax (now absorbed) and V12 (K2 contest)
  - Per-client tuning as a service, which the Lido pilot shows gives large gains
- **Market signal:** consolidation has begun (Almanax into depthfirst, June 2026), and platform incumbents (Sherlock, Code4rena + V12) are absorbing AI tooling. A standalone scanner without an audit-services or distribution moat is a weak position.

### Gaps
- No Hacker News or Reddit user discussions with substantive criticism of any of the five were found in this pass.
- Most "comparisons" are published by competing vendors (Cecuro, TestMachine, Guardian, Firepan). Truly independent evaluations of these five tools appear not to exist as of December 2026.
