# SealByte market research

**19 December 2026 · 16 providers · 2 published audit reports · 1 protocol's own engineering documentation**

[Product and implementation plan](../docs/implementation/05-sealbyte-app-plan.md) · [Delivery backlog](../docs/implementation/06-delivery-backlog.md)

## What a customer already has

A Solidity team can get an automated scan with a visible budget, buy a senior review with a client portal and fix verification, or continuously check changes before merging. Several providers combine these services. **AI assistance and expert review are already sold together.** The harder commercial question is why an engineering lead would trust a new firm with the next release.

The best first hypothesis for SealByte is a team that has already paid for an audit and needs to explain what changed before a scheduled upgrade. Offer a fixed review of agreed changes and affected dependencies, a defined fix round, and a short record that the release owner can hand to another decision maker. The record should say what was examined at each version, what remains open, who made each decision and which later changes still need review.

This hypothesis is vulnerable to competition. OpenZeppelin already publishes detailed change reviews. Guardian and Hacken sell expert remediation work. Olympix sells continuous checks. A new firm has to win on the availability of credible reviewers, predictable turnaround, useful evidence and how much coordination the buyer avoids. Public websites cannot establish willingness to switch.

### How to read the evidence

I reviewed public company pages and documentation in Dia, including a follow-up on Olympix beyond the initial 15. This is a mix of startups, products owned by security firms and established audit practices that compete for the same budget. One provider counts once even where it sells several products. IPOR is a buyer example, outside the count.

The product descriptions and prices below are first-party statements observed on that date. They do not establish actual detection performance, compliance, customer outcomes or live commercial terms. A missing price or workflow means the reviewed page did not establish it. Private workspaces, paid scans and sales demos were outside this review. The linked reports show what clients can actually receive. The buyer's documentation describes a process in use. None of these sources substitutes for interviewing buyers.

## Three records that changed the plan

### A private review can have several source versions

[OpenZeppelin's UMA change audit](https://www.openzeppelin.com/news/uma-dispute-router-legacy-oracle-fallback-diff-audit) describes two proposed changes based on the same starting point. The reviewers considered them together. The report maps a later private revision to a public directory and identifies which equivalence checks were performed. It excludes integration with the rest of that public repository. Of seven issues, one medium issue remained unresolved after acknowledgement.

**Design consequence.** Storing one repository URL and commit on an audit loses information. Represent a baseline, one or more inputs, the combined tree actually reviewed, fix revisions and optional release references. Record the exact basis of each comparison. A link to a public repository cannot expand scope. Acknowledgement cannot close a technical issue.

### A client can accept the risk that remains after a partial fix

[OpenZeppelin's Brickken Protocol v2 audit](https://www.openzeppelin.com/news/brickken-protocol-v2-audit) identifies the original commit, the revision containing merged fixes and the final tag. Its summary counts 29 issues, 18 resolved and one partially resolved. For that partial resolution, the report distinguishes what changed from the remaining exposure accepted by the client. It also updates the account of privileged roles after fixes.

**Design consequence.** Store technical outcome, client decision and assumptions separately. The client can accept remaining risk while the auditor preserves a partial verdict. A change to an important role should reopen the relevant assumptions and dependent decisions. The published summary and individual details must come from the same frozen revision.

### A mature buyer already combines several independent services

[IPOR Fusion's security and audit documentation](https://ipor.io/docs/build-on-fusion/developer-guide/security-and-audits) describes tests and peer review, its own AI tooling, multiple external AI tools compared on the same code, external audits and separate verification of deployed code, configuration and market parameters. The team records dates, scopes and report links, including a commit for its Three Sigma engagement. Its disclosure policy excludes scanner output that lacks demonstrated impact.

[Olympix's IPOR account](https://olympix.security/customer-stories/how-ipor-fusion-runs-olympix-alongside-its-audits) and [its Securitize account](https://olympix.security/customer-stories/adding-a-new-layer-of-security-how-securitize-complements-its-audits-with-olympix) describe continuous checks alongside independent audits. IPOR's own documentation corroborates the combination of tools. The savings claimed in vendor marketing remain unverified.

**Design consequence.** Let a client supply prior reports, accepted issues, review history and existing evidence. Preserve origin and confidence. Keep the audit of source code distinct from a check of what was actually deployed. A protocol can be sophisticated and still have to reconcile records from several providers. Whether that creates a painful enough buying problem is the pilot's central question.

## What the 16 providers sell

### Direct competitors for an expert engagement

| Provider and source | What the buyer is offered | Consequence for SealByte |
|---|---|---|
| 1 · [Guardian](https://guardian.security/smart-contract-audit/) | An expert team and a separate AI review on the same scope, human validation before delivery, evidence with findings, invariant checks, fix review and reusable material. The higher tier adds longer support and additional coverage. | The closest example for delivery quality. Name the two people doing the work, preserve independent decisions and give engineering something usable after the engagement. Reserve time for the fix round when quoting. |
| 2 · [Hacken](https://hacken.io/services/smart-contract-audit/) | Two auditors, preliminary AI scans bundled with manual work, progress and findings in a portal, evidence requirements at higher severity and a time window for retesting. | Treat the kickoff date, retest deadline and included work as parts of the product. A bundled preflight is a plausible use of spare capacity. Unrestricted free triage competes for the same senior hours. |
| 3 · [OpenZeppelin](https://www.openzeppelin.com/security-audits) | An engagement manager and multiple researchers, readiness work, expert review, a place for discussion, fix review and continuing support. [Published reports](https://www.openzeppelin.com/research#security-audits) show how both full and narrowly scoped reviews are documented. | Strongest evidence against claiming novelty. Show review readiness, assigned people, coverage and exceptions early. Make the client's next action clear even when technical review is blocked. |
| 4 · [Sherlock](https://sherlock.xyz/) and its [Audit Engine](https://sherlock.xyz/solutions/audit-engine) | Different intensities of engagement combine specialist AI reviewers, general models and researchers on a defined scope. Reports consolidate validated contributions. The wider business also offers contests and bounties. | Preserve source attribution and merge duplicate observations into one stable client issue. Start with one bounded offer and a clear staffing plan. A choice of models has little value to the proposed buyer. |
| 5 · [Cantina and Spearbit](https://cantina.security/web3) | A specialist network, AI-assisted review, competitions and managed bounty operations. The [wider platform](https://cantina.security/) addresses ongoing security work. | Client trust depends on who can see the material, who adjudicates it and who remains available afterward. Make contractor access explicit, time limited and visible to operations. Revisit ongoing support after repeat purchases. |

### Software a development team can adopt directly

| Provider and source | What the buyer is offered | Consequence for SealByte |
|---|---|---|
| 6 · [Nethermind AuditAgent](https://docs.auditagent.nethermind.io/) | Select a repository, revision and contracts, provide context, choose analysis quality, then inspect ranked results, exclusions, architecture and invariants. Team workflows, memory and developer integrations support repeats. The docs describe an initial $50 credit for roughly 1,000 billable lines. | Adopt revision and file selection, documented exclusions and explicit acceptance of reusable assumptions. A score alone cannot answer whether the next release was covered. |
| 7 · [QuillShield by QuillAudits](https://shield.quillaudits.com/) | A Foundry/Solidity workflow combines project context, documentation, review of candidate issues and validation. The site offers repository integration, PR checks, price visibility and a starting price of $49. It describes different retention for connected code and uploads. | Show scope, fee and data handling before a client commits. Route unsupported projects to a person. Make uploaded files, imported source, logs and client deliverables individually accountable. |
| 8 · [Octane](https://octane.security/) | A repository model supports on-demand and continuous review. The pitch connects a change to behavior elsewhere in the project, explains impact and suggests what engineers should change. Expert research is available. | A changed-file list alone misses affected dependencies. Give the auditor a way to add an unchanged module to the review and explain why. Delay continuous PR work until paid repeats show demand. |
| 9 · [Sigma Prime](https://sigmaprime.io/products/secstant/) and [Secstant](https://secstant.sigmaprime.io/landing/docs/) | Scans with an estimate, repository access, selected scope, repeat comparisons, web, CLI and MCP access. The [overview](https://secstant.sigmaprime.io/landing/docs/overview/) explicitly distinguishes automated results from a firm-signed audit. | Copy the clarity about the deliverable. A scan completion event must have no authority to generate a signed opinion. See the operating details below. |
| 10 · [Cyberscope's Cyberscan AI](https://www.cyberscope.io/cyberscan-ai) | Address, source and repository intake, multiple contracts, remediation guidance and a portable PDF. Its automated scanner is distinguished from specialist review. | Offer a useful initial path without granting repository access. A supplied address may help scope a request, but does not establish which source version is deployed. |
| 11 · [Olympix](https://olympix.security/) and [change verification](https://olympix.security/code-change-verification/engineering) | Pre-audit checks in development and CI, team-controlled invariants, reproducible evidence and explicit limits on what was checked. The engineering page describes blocking changes against defined properties. | A serious competitor for ongoing engineering work. Allow clients to bring their own evidence and approve changes to business assumptions. Describe unchecked areas on every handoff. Avoid automatic merge decisions in the pilot. |

### Specialist firms and broader substitutes

| Provider and source | What the buyer is offered | Consequence for SealByte |
|---|---|---|
| 12 · [Trail of Bits](https://trailofbits.com/services/blockchain/) | Design assessments, early and comprehensive reviews spanning contracts and supporting systems. Deliverables can include reusable checks, engineering guidance, a walkthrough and review of fixes. | Add an engineering handoff and a record of repeatable checks to the quote. Make off-chain dependencies visible even when reviewing them would require a new scope. |
| 13 · [Zellic](https://zellic.io/) and its [report directory](https://reports.zellic.io/) | Specialist assessments with close communication. The public directory lets readers browse by date, project, client and network and access reports. | Give the buyer a named reviewer, a question owner and an agreed update cadence. A public portfolio is valuable only with client permission. The directory was reviewed here, without drawing conclusions about private portal features. |
| 14 · [OtterSec](https://osec.io/) | Human expertise across multiple chains and infrastructure, published examples and continued collaboration after a report. | Credible individual track records matter to a new firm. Preserve a contact and a clear route for follow-up after the report is handed over. |
| 15 · [CertiK](https://www.certik.com/) | Audits, public profiles, monitoring, risk indicators, AI products and broader institutional assurance. Public examples distinguish acknowledged and resolved findings. | Keep status history useful to readers outside the immediate team. Separate report authenticity from ongoing monitoring and security quality. Avoid a single launch score. |
| 16 · [Quantstamp](https://quantstamp.com/) | A broader relationship that can include contract and infrastructure assessments, economic reviews, monitoring and incident support. | A possible destination for the business plan's wider service lines. Each one needs a qualified owner, evidence standard, deliverable and service capacity before it enters the product. |

### Three operational details worth borrowing from Secstant

1. **Show the difference between an estimate and a commitment.** The [scan documentation](https://secstant.sigmaprime.io/landing/docs/scans/) describes free estimates, reserving estimated credits, settling actual use and no charge on failed scans. It also describes the limit on cancelling a started scan. For a fixed-fee SealByte engagement, present an agreed fee and change rules to the buyer. Meter actual cost internally. Exhausting an internal budget should trigger a decision by the lead.
2. **Show the purchased unit.** The [plans page](https://secstant.sigmaprime.io/landing/docs/plans/) lists a free allowance of 10 monthly credits, Pro at $400 for 50 credits and Max at $800 for 200. Enterprise uses prepaid usage. The reviewed prices for Secstant, QuillShield and AuditAgent buy different units. None is a market quote for two senior auditors or a validation of SealByte's proposed fees.
3. **Describe each stored copy.** The [data page](https://secstant.sigmaprime.io/landing/docs/data/) distinguishes a temporary machine, model retention and short-lived read access from saved findings and logs that may contain code. The latter have no default automatic expiry according to the provider. A client asking about deletion needs an answer for derived documents, support access, logs and backups too.

## What the evidence supports

| Product decision | Strongest evidence | What could change the decision |
|---|---|---|
| Bring a small client workspace into the pilot | Hacken and OpenZeppelin offer direct client collaboration. The two reports show why revisions and fix outcomes matter. | If customers only use their own tracker, retain the internal workflow and prioritize a controlled export and secure approvals. |
| Make change and fix review the first sales experiment | UMA shows the shape of a real multi-revision review. IPOR documents multiple providers and follow-up checks. | Buyers may only accept a repeat assessment from the original firm. Seek a partner route or focus on first audits if that happens consistently. |
| Keep AI behind named decisions | Guardian sells human verification. IPOR assigns people to adjudicate automated results. Secstant separately names its automated output. | If clients pay for unattended triage, create a distinct product with separate terms, data controls, accuracy evaluation and operating costs. |
| Start with a staffed, fixed scope | Specialist firms make room for project-specific judgment. Price-visible automation already has several suppliers. | If most qualified requests cannot be bounded, offer paid scoping or a full engagement and revisit the segment. |
| Delay a public trust badge | Public reports are useful, but a public reference can describe a different tree or a limited subset. | A recurring request from the actual recipient, plus explicit consent and a withdrawal process, would justify a version-specific verification page. |

## Questions for the next buying conversation

Ask for the last upgrade's timeline, with confidential details removed. Find the old report, the review request, the actual revision handed to the team and the final record used for approval. Identify whose time was spent matching them. Ask what the recipient refused to accept and who could have resolved the dispute. Then ask what the team already pays its current firm to do after changes.

A meaningful positive signal is a scheduled upgrade with a real approver who accepts the proposed deliverable and a buyer who funds it. A compliment about the dashboard, a free scan submission or willingness to join a waitlist provides much weaker evidence. The [pilot and decision rules](../docs/implementation/05-sealbyte-app-plan.md#the-first-three-engagements) describe how to act on the answers.
