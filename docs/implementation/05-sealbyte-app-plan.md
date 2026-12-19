# SealByte app implementation plan

**19 December 2026 · Product proposal for the first paid engagements · Repository snapshot `b38afd1`**

[Market evidence and 16 provider profiles](../../reports/sealbyte-market-research.md) · [Sequenced engineering backlog and acceptance criteria](06-delivery-backlog.md)

**Reading guide**

For a buying conversation, start with [the offer](#the-first-paid-offer), [the client handoff](#the-record-the-client-takes-away) and [pilot criteria](#the-first-three-engagements). For product and engineering, see [the application](#the-full-application), [architecture](#architecture-and-ownership) and [release order](#what-to-build-and-when).

## The decision

Build one workspace for delivering a human-led Solidity audit. Give clients a private view of their engagement, with scope approval, questions, released findings, reports and fix submissions. Give the audit team a separate view of the same records, with assignments, coverage, evidence, reviewer decisions and costs.

**The first offer to test is a fixed-fee review of a scheduled Solidity upgrade, including one defined fix round.** The buyer is the engineering or security lead at a protocol with a previous audit. The buyer's problem is the handoff to whoever must approve the release. That person needs to know exactly which changes were reviewed, which fixes were verified and what still sits outside the review.

The product should answer that question from a single signed record. Its first page should be useful to a governance delegate or engineering director. The underlying evidence must be useful to the engineer making a fix. The client owns the deployment decision.

The strongest reason to doubt this strategy is that an incumbent auditor may already have the context, reputation and retest rights the buyer needs. [OpenZeppelin's UMA report](https://www.openzeppelin.com/news/uma-dispute-router-legacy-oracle-fallback-diff-audit) shows that sophisticated change reviews already exist. SealByte needs to demonstrate that a buyer can book two credible reviewers, get an answer in a useful window and spend less effort coordinating the handoff. The first three engagements are designed to find out.

**Before committing to the full build**, run the first sales conversations with an actual reviewer roster, a proposed scope and a written fee. Use the buyer's last release to see whether matching changes to approvals really cost them time. A paid review can be delivered with an approved private document exchange and a manually maintained record while the app is being built. If the desired recipient would reject a new firm's report, solve that sales constraint first.

## What exists today

The working application is a Next.js 16.5.1 and React 19.3.1 [marketing site](../../web/package.json) with company, privacy, terms and refund pages. The [home page](../../web/app/page.tsx) composes the offer from [shared copy](../../web/lib/content.ts). The repository contains plans for the engine, operating model and portal. It has no implemented engagement backend, authenticated client area, job runner, report service or invoice integration.

| What the repository says or does | Decision proposed for the first release |
|---|---|
| The [hero](../../web/components/hero-scan.tsx) pre-fills a topic and scope. The [contact form](../../web/components/contact-form.tsx) opens an email draft. Neither creates a request. | Keep the short entry path. Save a request with an owner and receipt. Offer a private-project option that needs no repository URL. Do not start a job on submission. |
| The [audit card](../../web/components/audit-card.tsx) and [report card](../../web/components/report-card.tsx) animate illustrative results and a signature. | Keep sample data confined to clearly labelled marketing illustrations. Derive all counts, status and sign-offs from released records. In the app, an unreviewed project has no verdict. |
| The [business plan](../business-plan.md) describes six service lines. The site quotes multiple chains, free triage, a paid pre-audit and packages. | Take Solidity engagements with an agreed build process and available reviewers. Direct other enquiries to manual qualification. Show real availability. Keep broad service and turnaround promises out of automated booking until there is capacity. |
| The [README](../../README.md) envisages a portal by day 60. The [engine roadmap](04-roadmap.md) reserves it for days 61–90, with the CLI first. | Bring request capture, approvals, delivery and fix review into the pilot. Keep the CLI as a staff client of the same service. Defer general self-service scanning. |
| The homepage prices fix reviews separately at 15–25% while Launch Ready includes one. | The proposed upgrade quote explicitly prices in one round. Additional changes need a written decision. Preserve existing terms for existing agreements. |
| The [terms](../../web/app/terms/page.tsx) default to 50% on signing and 50% on draft delivery. The [refund policy](../../web/app/refunds/page.tsx) distinguishes cancellation before start, work in progress and a delivered draft. | Capture the signed override, if any. Otherwise require a confirmed deposit to start, record actual start and dated auditor effort, and trigger the balance once on documented draft delivery. Keep the final release decision and any refund approval separate. |
| The [company record](../../web/lib/legal.ts) names Helion Studio LLC in Wyoming. The [company page](../../web/app/company/page.tsx) and [terms](../../web/app/terms/page.tsx) name BitPay. The README leaves the entity open and the [feature catalogue](02-feature-catalog.md) anticipates Coinbase. | Confirm the actual contracting entity and enabled payment account before issuing invoices. Record the accepted terms and processor per engagement. Begin with an external invoice reference and manual reconciliation. Site copy alone does not prove account approval. |
| The FAQ promises an NDA before receipt. The form and terms describe one on request. The homepage promises anchoring for every final, while the terms require consent. | Collect only nonconfidential details publicly. Resolve the NDA before private collection. Make all public use opt-in, separately for the client name, report and public verification. |
| The [privacy page](../../web/app/privacy/page.tsx) and [engine plan](../audit-agent-plan.md) use different retention triggers and describe model retention differently. | Bind processing and deletion rules to the agreement, enforce them at collection and dispatch, and make an audit with no external AI possible. See the data controls below. |

These are proposed product decisions. The business plan, customer terms, landing page and prior roadmap remain source documents. Before taking orders, the founder should reconcile the offer, identity, payment method, privacy statements and staffing with what can actually be delivered.

## The first paid offer

### Qualify the release before accepting the work

Start with an engineering team that can identify the prior reviewed revision, the proposed release, the changed components, the intended launch window and a person who can explain the business rules. Ask for the intended recipient of the report and any approved-firm requirement before promising dates. Prioritize referrals from engineers and prior reviewers serving these teams. A narrow upgrade with a named technical owner is easier to scope and repeat than an entire protocol under active redesign.

The lead auditor decides whether changed and affected modules can be bounded. A missing baseline, a new trust model, a major redesign, unavailable dependencies or a requirement for a specific approved firm can change the offer. Quote a broader assessment, arrange an appropriate referral with the client's agreement or decline. A previous report provides context. SealByte must stand behind only the work its own team performed.

### Put the boundaries in the quote

| Item | Proposed pilot terms for discussion |
|---|---|
| Subject | One release candidate in one Solidity repository. Identify the previous report and source version, included changes, unchanged dependencies to examine, exclusions and required client inputs. |
| Staffing | Named lead, distinct senior peer, partner authorized to sign and an emergency contact on both sides. Reserve both review and retest time. |
| Fee and schedule | Fixed fee in USD. Put start conditions, dates, pause rules, effort rates for cancellation, payment milestones and change rules in the written scope. Confirm the actual payment route. |
| Included delivery | Approved scope, review updates, private decision log for client questions, confirmed findings, a walkthrough, signed report and one fix appendix. |
| Fix allowance | As a pilot default, accept a single consolidated revision within 14 calendar days of draft delivery, limited to agreed findings and affected code. State the promised turnaround separately in the quote. Budget for the round even if unused. |
| Changes | Give the client an explicit decision on extras. They can remove unrelated changes, accept a documented exclusion where defensible, or approve a revised scope, fee and date. Escalate if the change undermines the original conclusions. |
| Limits | The deliverable covers named code and assumptions. Deployment matching, operational configurations, monitoring and ongoing updates require their own evidence and scope. |

**Free intake.** Provide a short readiness assessment with missing inputs and a proposed scope. If the current free 48-hour offer is retained, give it a separate, capacity-limited queue, explicit acceptance with a start time, agreed processing terms and a human-reviewed summary. Keep existing commitments. Hold the separately priced automated pre-audit until customers can explain why they would buy it alongside the other offers.

## The record the client takes away

Design this deliverable before building the dashboard. The same approved data should generate the private web view, a downloadable signed PDF and a small version manifest for the client's release files.

| Reader's question | What the record must show |
|---|---|
| Which release does this cover? | Project, review dates, exact source identifiers, prior baseline and its origin, included paths and excluded areas. Distinguish the version examined from each later fix or release reference. |
| What changed and what was checked? | An inventory of changes and affected components. For each, show review method, completion state, named owner and any limitation. Keep unchecked dependencies visible. |
| What matters before release? | Confirmed issues ordered by impact, responsible owner, remaining exposure, mitigation and next action. Include unresolved and accepted risks in the summary. |
| What did the fix round establish? | Per finding, show the prior conclusion, submitted revision, evidence considered, technical verdict, reviewer, date and residual risk. List unrelated changes separately. |
| Can the reader rely on this copy? | Report ID, version, scope revision, signers, issue date, current or superseded state and a means to verify the exact document. A hash checks integrity. An authenticated signature and recorded signer establish authorship. |
| What does the report say about production? | Default to “Deployment not assessed.” A separately commissioned check identifies the network, deployment evidence, configuration covered, verification date and limits. |

**A useful quality bar** is whether the intended reader can identify the reviewed version, the highest remaining risk and the unexamined changes in under two minutes without a call. Time this on real handoffs. A clean report still needs coverage, methodology and exclusions.

### Handling a change after the audit starts

Use the prior revision as a reference **A**, the agreed review target **B**, the fix submission **C** and an optional release candidate **D**. These letters describe roles in a review, not branch names. Store exact identifiers.

1. Freeze the review of B against the relevant baseline A. The lead may include dependencies outside the changed paths. Record any use of a prior firm's work.
2. When C arrives, map each change to a finding, a necessary related edit, or an unrelated change. If the last category could affect a conclusion, pause that conclusion until coverage is agreed.
3. Retest on C. A failed build or unavailable evidence produces an inconclusive outcome. Client acceptance of a residual risk leaves the technical verdict intact.
4. If the buyer identifies D, show whether it matches a reviewed source snapshot, differs, or is unverified. Even a matching source snapshot leaves production configuration undecided. A later release never silently acquires a previous signature.

The [UMA](https://www.openzeppelin.com/news/uma-dispute-router-legacy-oracle-fallback-diff-audit) and [Brickken](https://www.openzeppelin.com/news/brickken-protocol-v2-audit) reports show why the record needs these distinctions.

## The full application

### What each person sees

| Area | Primary user and first useful action | Information and controls |
|---|---|---|
| Request an audit | Prospect submits a nonconfidential brief | Organization, contact, release target, technology, prior audit availability, timing and optional public link. Return a durable reference and next step. Private work starts by invitation. |
| Work queue | Operations assigns a request or resolves a blocker | Unassigned requests, overdue responses, reviewer capacity, approaching milestones, exceptions and open retests. Each item has an owner and next action. |
| My engagements | Client identifies what needs attention | Upcoming deadlines, unanswered questions, versions awaiting agreement, latest deliverables and fix submissions. A new client sees the request status and its owner. |
| Scope and terms | Technical lead and client signatory agree a revision | Baseline, exact target, source manifest, assumptions, included and excluded work, delivery dates, processing permissions, quote and changes since the previous version. |
| Review workspace | Auditor works through assigned components | Coverage by component, readiness failures, dependencies, questions, evidence, internal candidates, rejected items and peer decisions. A senior reviewer can add a finding directly. |
| Questions | Client engineer supplies an answer | Thread attached to a specific assumption or component, required respondent, due date and effect on timing. Keep internal discussion in a separate channel. |
| Findings | Client engineer assigns a released issue | Severity rationale, affected revision and source reference, impact, evidence safe to share, recommendation, assigned owner, dispute and fix submission. Private candidates stay in the review workspace. |
| Fix review | Lead or peer resolves a submitted change | Reviewed and proposed versions side by side, mapped fixes, unrelated edits, evidence, current verdict, remaining risk and decisions awaiting review. |
| Reports | Partner signs and client retrieves a version | Changes since last draft, missing approvals, recipients, release history, signed copies and appendices. A superseded version links to its replacement. |
| Billing | Finance reconciles an external invoice | Currency and amount, due date, provider reference, deposit, balance, disputed amounts, refunds and confirmation history. Billing access alone exposes no source or findings. |
| People and data | Client admin and operations manage authorized access | Per-engagement grants, expiry, notification contacts, handling rules, retention deadlines, deletion receipts and any public consent. |
| Service operations | Designated staff resolve technical interruptions | Failed or stalled work, retry status, cost limits, cleanup, notification failures, provider availability and escalation owner. Avoid sensitive payloads in operations views. |

Keep the landing page's typography, restrained palette and monospace treatment for identifiers. In the app, reserve the accent for actions and confirmed states. Make severity and resolution readable independently of color. Give long technical tables filters, keyboard navigation and stable links. Make approvals, questions and downloads usable on mobile. Every empty or blocked screen should explain the next action and who can take it. An unknown count appears as pending until review establishes the number.

### Who can make a decision

| Person | Authority within the assigned engagement | Boundary |
|---|---|---|
| Client signatory | Accept a quoted scope or change, record risk acceptance and approve specific public uses | Cannot verify a technical fix |
| Client engineer | Answer questions, assign remediation work, submit fixes and dispute a conclusion | Cannot change the reviewer record or publish an internal draft |
| Billing contact | View the agreement's commercial milestones and reconcile invoices | No implicit access to source, questions or issues |
| Lead auditor | Own scope coverage, confirm findings, review evidence and propose verdicts | Cannot provide the peer decision on the same item |
| Senior peer | Review the exact revision, reopen a conclusion or approve it | Cannot approve their own newly authored revision |
| Signing partner | Sign the frozen edition and authorize delivery to agreed recipients | Cannot waive missing technical approvals |
| Operations and support | Manage schedules, grant expiry, delivery records and handling tasks | Access to technical content needs a separate grant |

Assign multiple duties to one person only where the required independence survives. Enforce separation by the person's identity across all their roles. Record what a contractor may access and when it expires.

### How work moves

1. **Request and qualify.** Persist one request per submission, even on retry. Confirm contact ownership before disclosing details. Assign operations, record whether the buyer can use the result and either open a private engagement, request information or decline with a reason.
2. **Agree access and scope.** Confirm authority, confidentiality and permitted processing before private collection. Acquire a constrained read-only snapshot or accept an encrypted upload. Record enough metadata for scoping under the agreed permission. Do not treat a pasted URL as authorization.
3. **Quote and reserve.** A partner approves a versioned scope and fee. The client signatory accepts that revision. Reserve a lead, a different peer and a retest slot. Capture the payment milestone required by the agreement and the actual start event separately.
4. **Establish readiness.** Confirm the source version, build inputs, documentation and prior review. Record blockers and ask about critical assumptions. The lead signs the coverage plan. Material questions remain visible until answered or covered by a written limitation.
5. **Review independently.** Assign each component. Preserve an auditor's independent notes before showing optional automated suggestions. Group duplicate observations with their origins intact. Reviewers can confirm, reject with a reason, merge, request evidence or ask the client a scoped question.
6. **Resolve disagreements.** Each reportable item needs a named primary confirmation and a distinct peer approval of the same revision. A dispute reopens it. Peer review includes dismissed high-impact items and a sample of other dismissals, as proposed in the [existing review specification](../audit-agent-plan.md). Make edits invalidate affected decisions.
7. **Release deliberately.** Operations and the lead see unreviewed scope, open disagreements and incomplete evidence before delivery. Release only a reviewed client edition. Draft delivery creates the agreed billing milestone once. A separate partner action signs the final edition. Preserve all issued versions.
8. **Verify fixes and close.** The customer submits the agreed revision with a finding map. Review changes, sign the appendix, walk through residual risks, revoke access, schedule deletion and agree whether another release is expected.

**Urgent route.** At kickoff designate primary and backup security contacts. When there is an urgent concern, the senior lead promptly verifies enough to send a restricted, clearly qualified notice. Record recipients, time, acknowledgement and escalation. Keep sensitive details inside the workspace. The urgent route operates independently of billing and routine report scheduling. Formal findings still require the regular approvals.

## Architecture and ownership

**Start with one application service and separate background workers.** Reuse the existing Next.js and TypeScript site for public intake and authenticated views. Keep marketing examples and customer content in separate modules and cache boundaries. Place authenticated routes behind a shared authorization layer, with private responses excluded from public and shared caches. Keep credentials and all decisions on the server. The [web project instructions](../../web/AGENTS.md) require consulting the installed Next.js guidance when implementation starts.

Use a modular service for access, engagement state, coverage, findings, documents, billing and notifications. Give it one transactional PostgreSQL database, private encrypted object storage and a durable queue with an outbox for events created by database writes. A managed identity service, document signing provider and transactional email are reasonable purchases. Keep the rules for scope, review and release under SealByte's control. Start with separate worker processes for document generation, imports, reminders and cleanup. A separate isolated environment handles any client code execution.

The [proposed vx engine](../audit-agent-plan.md) can plug into this model later. Its CLI and web UI should call the same authorized operations. Mastra and the suggested worker stack remain engineering options. Decide on them after measuring recovery, costs and data handling. A manual audit can complete while a worker or provider is unavailable, if the contracted methods are fulfilled and the limitations are recorded.

### Records and invariants

| Domain | Records to own | Rule that protects the customer |
|---|---|---|
| Identity and access | Organization, user, membership, engagement grant, invitation, security contact | Organization membership alone never grants access to all engagements. Check grants on every read, export and download. |
| Sale and agreement | Request, engagement, quote revision, statement of work, terms snapshot, processing policy, consent, change request | Store the actual accepted content and authorized actor. Amending the scope creates a successor and identifies impacted work. |
| Subject and coverage | Repository, source snapshot, scope revision, scope item, comparison, review assignment, coverage decision | Multiple snapshots and inputs may belong to one review. Store exact paths, source identities, manifest digest, relevant build inputs and comparison basis. Each included item needs a reviewer and disposition. |
| Context | Document version, question, answer revision, assumption, dependency link | Link assumptions to affected components and conclusions. A material answer change marks impacted work for review. |
| Work and evidence | Run, step attempt, artifact, evidence link, cost event | Bind every result to its scope, source version, producing person or process and time. A manually supplied observation needs no fabricated run. |
| Judgment | Candidate, duplicate link, finding, finding revision, reviewer decision | Give the finding a durable engagement ID across runs and fixes. Preserve aliases for imported or merged IDs. Store immutable decisions against exact revisions. |
| Remediation | Client response, fix submission, changed item, retest decision | Link a finding to multiple submissions over time. Store both the original and later evidence. One submission can address multiple findings. |
| Release | Report version, content manifest, approval, signature, delivery, acknowledgement, withdrawal | Freeze the input set before signing. A new version preserves the old document. A client release uses an explicit recipient list and curated content. |
| Operations | Invoice, settlement, refund, time entry, milestone, activity event, deletion task | Commercial events have their own state and actor. Record activity without duplicating private material into permanent logs. |

The engine design currently associates findings and reports directly with runs. Add the engagement and scope revision above those records. One engagement can have several runs, zero automated runs, multiple drafts and a report using evidence from several sources. Keep the engine's candidate identifiers as provenance. Use the stable engagement finding ID in discussions, exports and retests.

### State that must stay separate

| Dimension | Values and authority |
|---|---|
| Delivery stage | Requested, scoping, awaiting acceptance, scheduled, in review, draft delivered, final delivered, fix review, closed. Preserve pause reason, cancellation and previous milestone history. Operations owns the schedule. |
| Scope coverage | Planned, in progress, reviewed, blocked, agreed limitation, excluded. The lead owns coverage. A material reduction needs an accepted scope change. |
| Finding review | Proposed, primary confirmed, peer approved, reopened, rejected or merged. Only authorized people can decide. A service account can create a proposal. |
| Client visibility | Internal, released to selected recipients, superseded or withdrawn. Internal confirmation alone grants no access. |
| Client response | Awaiting response, disputed, fixing, submitted, acknowledged or risk accepted. Record who accepted any residual risk, on which version and why. |
| Technical result | Open, awaiting verification, verified fixed, partially fixed, still present or inconclusive. The reviewing team owns the verdict. |
| Document and delivery | Working, frozen, approved, signed, superseded or withdrawn. Track actual draft and final delivery and receipt as events, separately from document state. |
| Payment | Pending, partial, confirmed, expired, disputed, refund pending or refunded. A provider event never grants a role or changes a technical conclusion. |

**Enforce transitions in the service and database transaction.** Require the expected revision and a unique request key on consequential writes. Recheck role, scope and dependencies inside the transaction. When an approver has an old tab open, return the changed material for review. Record the state change and notification intent together. A replay returns the original outcome. Restrict direct database writes so a worker or CLI cannot skip these rules.

### Privacy and operating controls

- **Who may see the work.** Require MFA for staff and privileged client actions. Separate client signatories, technical members and billing contacts. Expire invitations and contractor access. Grant contractors the minimum assigned material only where the agreement permits. Require a reason, short expiry and review for emergency staff access. Keep support access off by default.
- **Private inputs.** Accept explicit repository selections with short-lived read permission or a bounded upload. Quarantine imports, validate contents and prevent arbitrary URL fetching. Keep each tenant's files and cached results separate. Never run client builds in the web service. Use fresh isolated workers with strict resource limits, no standing secrets and restricted network access. Destroy temporary storage on success, failure or cancellation.
- **Optional AI.** For each engagement, record permitted providers, features, retention terms and any exceptions. If a provider's documented or contractual exception conflicts with the client promise, block that route. Offer a manual path or obtain an amended agreement before processing. Treat repository text and output as untrusted data. The model receives only necessary permitted content and cannot authorize actions, publish findings or change scope.
- **Release control.** Render from an allowlist of reviewed fields, including allowed attachments. Keep raw traces, dismissed items, internal notes and unrelated files outside the client view, notifications, search results and counts. Check authorization again when serving content. Revoke further access on removal and record prior downloads.
- **Data life cycle.** The [site policy](../../web/app/privacy/page.tsx) describes up to 24 months for unconverted enquiries, 30 days for server logs, revocation of credentials at the end of testing, deletion of engagement material within 90 days after final report or fix review unless extended, and normally five years for reports and commercial records. The [engine proposal](../audit-agent-plan.md) describes 30 days from final for code and some derived data. These are internal documents, not verified retention practice. Set the applicable trigger and deadline for each class at intake. A shorter period may remove evidence before a contracted retest. Plan for authorized resubmission if needed.
- **Deletion.** Inventory extracts, prompts, quoted source in findings, support tickets, caches, derived indexes, temporary files and backups. Minimize quoted code in long-lived reports. Delete copies on schedule, record any exception, expire backup copies and reapply deletion records on restore. Keep minimal evidence of deletion without retaining the source itself. Require separate permission for reuse outside the engagement. Default to no cross-client learning.
- **Failure recovery.** Give jobs a lease, bounded retries, a budget, cancellation and a named escalation owner. Resume from recorded steps. Label incomplete work and block unsupported coverage claims. Monitor stalled reviews, expiring access, failed deliveries and overdue deletion. Rehearse restoration and access revocation before handling confidential pilot data.

## Can the offer support the business?

The [business plan](../business-plan.md) assumes an average $28,000 fee and 65–75% gross margin. The [engine estimate](../audit-agent-plan.md) assumes about $45 in tokens plus two senior hours per free review. These are planning inputs. The following arithmetic illustrates constraints, without proposing a market price.

- At $28,000, the available direct delivery cost is **$7,000 to $9,800**. At an illustrative 2% payment cost and $400 in total compute, that leaves $6,040 to $8,840 for all other direct costs. At a hypothetical fully loaded $100 per staff hour, that buys at most **60 to 88 combined hours** before other expenses. Include lead, peer, partner, reporting, communications and the promised retest.
- A cohort of 20 free scans consumes **40 senior hours plus $900** in tokens under the plan. Using the same hourly assumption, the cohort costs $4,900 before additional infrastructure or sales effort. Two wins imply $2,450 per win. With no wins it remains $4,900 of unrecouped acquisition spend.
- To price an actual scope, add role hours at loaded rates, expected compute, third-party costs and the retest reserve. Divide that sum by **1 minus the target gross margin minus the fee charged as a fraction of revenue**. Record acquisition cost separately. Compare the resulting floor with the buyer's budget and the price actually accepted. If they do not meet, change scope or decline.
- Check the capacity of each role separately. Weekly volume cannot exceed the smallest of available lead hours divided by hours per lead assignment, available peer hours divided by hours per peer assignment, and available partner hours divided by signing time. Deduct existing fix obligations first. Two auditors on each report do not double throughput.

For the first cohort, track time per activity and amounts actually collected. Keep professional service margin, acquisition cost and engineering investment separate. A faster automated pass is only useful if it reduces total effort or improves the quality of a real review.

## The first three engagements

Treat these as proposed decision rules for a small pilot. They have no statistical significance on their own. Nothing in this research establishes that pilot clients are already committed.

### Recruit and measure

1. Ask for introductions to engineering leads with planned Solidity upgrades, previous independent reviews and a real release date. Include at least one team that already uses continuous security tooling. Find the person whose acceptance determines whether the review is usable.
2. Reconstruct each team's previous handoff. Ask which report revision was trusted, who reconciled later changes, what evidence was rejected, how long approval took and whether the incumbent includes a retest. Record the previous coordination hours, follow-up messages and approval delay where known.
3. Show the proposed deliverable structure, fee, named team, exclusions and schedule. Ask whether the approver will accept it and whether the buyer will fund the engagement. Record declined quotes and specific objections. Count a paid deposit separately from an expression of interest.
4. On each accepted job, capture working hours by role, interruptions, review time awaiting the buyer, dates promised and met, actual cost, rework, unresolved scope questions and the recipient's ability to explain the final record. Follow up at the next release planning window.

| Measure | How to compute it | What to do with it |
|---|---|---|
| Buyer acceptance | Number of qualified proposals with a deposit and a named recipient who accepts the evidence | Keep signed, paid, delivered and accepted milestones distinct. Interview lost prospects about firm reputation, scope, timing and payment friction. |
| Coordination burden | Client hours spent gathering evidence and answering status requests compared with the preceding release | If requests still happen in chat, locate the first missing fact. Improve that handoff before adding more dashboard views. |
| Delivery reliability | Actual delivery against agreed date, showing client waits and firm delays separately | Revise staffing or quote boundaries before promising a faster window. |
| Review integrity | Missing coverage decisions, stale approvals used at release, accidental disclosures and unresolved evidence errors | Any breach stops the relevant release path until corrected. A small sample cannot establish overall security. |
| Contribution and repeat demand | Collected fee minus direct costs, and a follow-up paid request or booked next review | Reprice work that consumes more review time than forecast. Build repeat features when demand recurs. |

**Proceed** if at least two of the first three qualified teams pay and their recipients accept the handoff, at least one requests another paid review, and measured costs support a sustainable quote. Until there is repeat evidence, keep the service available on a limited basis. **Change the offer** if teams value the review but prefer their own tracker, or if the original auditor is the only acceptable signer. Prioritize secure exports in the first case and a delivery partnership in the second. **Pause expansion** if nobody pays, reviewers cannot be staffed or quality controls fail.

## What to build and when

Begin with the written offer, acceptance rules and readiness checklist. Use approved existing tools to conduct discovery and prepare the service. The first software milestone replaces the email handoff. The first full pilot must go all the way from a real request to a signed fix decision, with the option of a manual assessment throughout.

| Phase | Deliverable | Evidence needed to advance |
|---|---|---|
| Foundation | Request capture, authenticated invitations, data boundaries, agreement and scope history | A legitimate request can become a scoped engagement. A revoked user cannot see it or its files. |
| First paid workflow | Auditor workspace, coverage, questions, independent review, private delivery, external invoice records and retest | A lead, peer, partner and client can complete an actual engagement and retrieve a consistent signed record. |
| Repeat delivery | Reuse of client-approved context, comparison with prior coverage, client-approved exports and measured automation | Buyers return and the same repeated work is consuming enough time to justify a specific integration. |
| Continuous service | Optional review of proposed changes alongside the existing engineering process, with human escalation under contract | Paying teams want ongoing service, and operating costs, accuracy, permissions and response times support it. |
| Further products | Separately labelled automated scan, opt-in public verification, other chains or additional service lines | Each has a qualified owner, tested demand, a credible delivery method and data controls. Evaluate each independently. |

The [delivery backlog](06-delivery-backlog.md) maps these decisions to build order, named responsibilities, implementation boundaries and release checks. It supersedes no existing commitments. It proposes a narrower first investment than the engine roadmap and gives the team a way to learn from paid delivery before funding the whole catalogue.
