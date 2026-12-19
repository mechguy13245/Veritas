# SealByte delivery backlog

**Proposed sequencing · 19 December 2026**

[Product decisions and scope](05-sealbyte-app-plan.md) · [Market evidence](../../reports/sealbyte-market-research.md) · [Existing engine work breakdown](03-work-breakdown.md)

The acceptance criteria below describe future work. Start with [intake and access](#a-real-intake-and-access), then [book a review](#b-a-bookable-review), [deliver it privately](#c-review-and-private-delivery) and [verify fixes](#d-retest-and-operational-readiness). The [engine roadmap mapping](#what-happens-to-the-existing-engine-roadmap) identifies which parts of the earlier proposal to bring forward.

## People, effort and order

Plan for a product engineer, a backend engineer responsible for infrastructure and data isolation, a lead auditor, a distinct senior reviewer and a signing partner. The founder can own operations and commercial setup initially. Reserve time for the two auditors to define the method, review the product and do client work. A staffing spreadsheet should reserve retest windows as well as kickoff dates.

The prior work breakdown assigns approximately 74 engineer-days to the first engine release. An eight-week window supplies about 40 weekdays for one engineer, or 65 for one full-time engineer plus a second starting in week four, before overhead. Treat that estimate as a separate investment. The plan below moves delivery work forward and initially accepts manually collected evidence.

| Milestone | Work included | Proposed combined engineer-days | Main dependency |
|---|---|---|---|
| A. Real intake and access | 01–03 | 9–14 | Product owner, identity choice, handling rules |
| B. A bookable review | 04–06 | 12–18 | Access, agreement structure, lead availability |
| C. Review and private delivery | 07–10 | 18–26 | Scope model, two reviewers, report format and signing method |
| D. Retest and operational readiness | 11–13 | 12–18 | Signed version model, operations owner, storage policy |
| **First complete workflow** | **01–13** | **51–76** | **Excludes building the proposed full AI engine, pilot delivery hours and procurement lead time** |

These ranges are planning judgments for the proposed scope. With two engineers and about eight combined delivery days per week, the arithmetic suggests 7–10 working weeks. Allow roughly 8–12 calendar weeks for sequencing, review and rework if external dependencies are ready. Re-estimate after A using actual throughput. Run discovery and offer design in parallel. Do not schedule three client deliveries against an unmeasured estimate.

### Before the first sprint

- The founder and lead select the first buyer profile, define one paid scope and identify the intended report recipient. Agree the actual engagement letter, contracting party, invoice route, rush terms, cancellation rates and capacity for any promised free work.
- The lead and peer define a review checklist, severity rationale, minimum evidence, coverage dispositions, emergency contacts and what constitutes a material change. The partner defines who can sign and how a recipient verifies that signature.
- The product engineer reviews the landing flows and site terms with operations. Document which service requests are bookable, which require manual qualification, and the earliest point at which private material is accepted.
- The backend engineer inventories every place customer data will appear. Resolve the NDA, processing permissions, retention triggers, recovery procedure and provider exceptions. Begin with a manual processing path if external AI terms are unresolved.

## A. Real intake and access

| ID and owner | Implement | Acceptance criterion |
|---|---|---|
| 01 · Product | Replace the email-only handoff behind the current hero and form with a server intake action. Keep topic selection, add validation, request deduplication, rate limits, nonconfidential guidance and a private-project path. | A retry returns the same reference. The prospect sees what happens next even if email is down. No source is fetched and no job starts from a public form. |
| 02 · Backend | Configure identity, MFA, invitations, tenant and engagement grants, server-side authorization, audit events and a private file boundary. Default access is closed. | A newly invited user can see only the intended engagement. A forwarded invite cannot be redeemed by the wrong account. Revocation takes effect on the next read, export or download. |
| 03 · Product | Build the staff inbox and a minimal client home. Add owner, first response due, eligibility, prior audit availability, timeline, consent status, decline reason and next action. | Operations can turn a request into one private engagement. An unknown prospect sees no organization or request details by guessing a reference. The buyer can identify a responsible person. |

**Parallel work.** Start 01 and 02 together. Wire 03 into both. Use the same domain operations for every client, including a future CLI.

## B. A bookable review

| ID and owner | Implement | Acceptance criterion |
|---|---|---|
| 04 · Backend | Create private document intake with a bounded archive or assisted transfer, quarantine, manifest, exact source identity, optional prior report and file-level inclusion decisions. Add read-only repository import when needed. | A moving branch cannot change a frozen scope. An uploaded archive without an independently verified commit is labelled by its digest and origin. A missing dependency or incomplete upload is visible. |
| 05 · Product and founder | Build scope comparison, quote versions, change requests, signed agreement references, named reviewer reservations, payment milestones, processing permissions and start conditions. | A client cannot accept a superseded quote. A changed scope shows fee, coverage and schedule implications before acceptance. Payment, actual start and agreement acceptance remain separate events. |
| 06 · Product and lead | Add readiness checks, assigned scope items, assumptions, targeted client questions, responses, blocking reasons and deadlines. Begin with human-recorded readiness and evidence. | The lead can name an owner and outcome for every component. A changed answer marks linked coverage and review decisions stale. The client sees the blocker and how to clear it. |

**Bookability gate.** Demonstrate a request through an accepted scope. The operations owner must be able to reconstruct who authorized access, what the client bought, how the material may be processed, when work can start and who will perform it. Keep confidential work inside an approved environment throughout.

## C. Review and private delivery

| ID and owner | Implement | Acceptance criterion |
|---|---|---|
| 07 · Backend and lead | Create the internal evidence and candidate queue. Support manually authored issues, provenance, source locations, reasoned dismissal, duplicate links, client-safe summaries and assignment. | An issue can originate from a human without an engine job. Merging duplicates preserves sources, evidence and aliases. Dismissed high-impact items enter peer review. |
| 08 · Product and peer | Add independent review, version-bound decisions, disagreement handling, coverage completion and urgent private notices with backup and acknowledgement. | Self-approval fails even after switching roles. A stale approval fails. A peer objection reopens the item. A critical notice reaches only designated recipients and remains separate from normal delivery. |
| 09 · Backend and partner | Generate a frozen manifest from approved revisions. Produce a client edition, PDF, signature record, version lineage and controlled download. Record who authorized release and for whom. | The PDF and web totals reconcile. Missing coverage or approvals block release. Internal notes cannot leak through attachments, summaries or search. Reissuing creates a successor. The prior signed file is preserved. |
| 10 · Product and operations | Implement draft delivery, notifications, receipt, balance due, invoice references, settlement status, time entries, cancellation and dispute handling. Release the final to eligible recipients under the agreement. | A draft generated internally has no delivery effect. A retry creates one delivery and one balance milestone. Staff can reconstruct dates, agreed rates and work done at cancellation. Urgent notices remain usable during a commercial dispute. |

**Minimum release checks.** The lead owns scope completeness and technical judgment. The peer independently approves reportable revisions and the client edition. The partner signs the exact final content. Any change to the signed material creates a new revision and routes affected items back for approval. A zero-finding report still needs the coverage record and peer approval. A report can accurately describe open issues.

## D. Retest and operational readiness

| ID and owner | Implement | Acceptance criterion |
|---|---|---|
| 11 · Product and lead | Allow one fix submission to address multiple finding IDs. Compare against the approved target, separate unrelated changes, record the evidence and capture independent retest decisions. | A partial fix can carry client risk acceptance. A failed build stays inconclusive. A version containing an unrelated change cannot inherit full-scope approval. The client can find both the original conclusion and the new signed appendix. |
| 12 · Backend | Implement expiry and deletion by data class, access revocation, backup expiry, cleanup receipts, recovery, notification retry, cost limits and incident procedures. Design these into storage in 02 and 04. | A failed deletion is assigned and retried. Restoring a backup respects prior deletions. Late retests require authorized re-upload where data has expired. Failed work never displays as successful. |
| 13 · Both engineers and operations | Provide the first pilot with real onboarding, a named support contact, a walkthrough, controlled export, closure checklist, handoff timing and cost measurements. | An intended recipient can identify the assessed version, remaining risk, excluded changes and next action without staff translating the report. The team can reconstruct the full decision history and direct cost. |

**Dependency order.** After 06, build 07 and the milestone ledger from 10 in parallel. Complete 08 before allowing release through 09. Finish 10 and 11 against the frozen manifest. Work on 12 throughout. Before using private client data in the new system, confirm access boundaries, deletion, recovery and incident handling for the features already enabled. Use a reviewed manual process for unavailable steps and record the evidence under the same agreement.

## Service contract for the engineering team

These are domain operations. The implementation can expose them through internal server functions or a private API. A public API is unnecessary for the pilot.

| Operation | Required input or permission | Durable result |
|---|---|---|
| Submit request | Public fields, request key and abuse controls | Receipt, assigned queue item, notification intent |
| Freeze and accept scope | Source manifests, exact quote and policy versions, authorized lead and client signatory | Immutable scope and acceptance history. New versions retain their predecessor. |
| Record a decision | Personal identity, eligible role, expected revision and evidence references | Append-only decision or a conflict showing why the reviewed material changed |
| Prepare client edition | Scope, coverage, approved findings, limitations and recipient policy | Frozen allowlisted manifest and draft artifact with a content digest |
| Deliver draft | Approved edition, eligible recipients and agreed delivery method | Timestamped delivery evidence and one balance event. Track actual receipt separately. |
| Sign and release | Current manifest, valid peer decisions, authorized partner and agreed commercial conditions | Signed version, restricted recipient grants and recorded release |
| Submit and resolve fixes | Submitted revision, change map, linked findings, evidence and reviewer decisions | Separate technical verdicts, client responses, limitations and approved appendix |
| Close and dispose | Final milestones, contractual retention class and unresolved obligations | Revoked temporary access, expiry jobs, exception queue and disposal record |

Require organization and engagement context from verified grants. Constrain record references to that same context. Use transactional writes and unique operation keys for retries. A successful email send, job callback or billing redirect cannot serve as a substitute for a signed decision.

## What happens to the existing engine roadmap

Retain the [feature catalogue](02-feature-catalog.md) as an option list. Use the mapping below when planning increments. The proposal keeps the core quality rules and moves the client experience earlier.

| Existing area | Disposition | Why |
|---|---|---|
| E2 data records, E3 recovery, E4 source handling, E10 named decisions, E11 retention, E16 portal | Bring selected parts into 01–13 | These support every engagement. Keep review and delivery records independent of the execution engine. |
| E5–E9 engine work and E19 measurement | Run separately, starting with approved material and human comparison | Measure actual reviewer time saved, additional confirmed issues, unsupported conclusions, missed reference items, cost and incomplete work. The pilot can succeed without depending on automated judgment. |
| E11 memory and E12 client rules | Add approved carry-forward for a returning customer | A copied assumption needs its owner, origin, validity period and explicit reconfirmation against the new revision. |
| E14 free scans and E15 scores, public badges and exports | Separate demand decisions | Fund a bounded intake experiment only if acquisition cost works. Prefer a requested private export over automatic publication. A public verification page needs explicit permission, version identity, withdrawal and supersession. |
| E17–E18 continuous service and integrations | Start with the client workflow most often requested by paying teams | Begin with a read-only comparison and human escalation. Add tenant-controlled sharing and restricted exports before any automatic action in an external system. |
| E20–E22 languages, training and monitoring | Require an accountable specialist, a client need and a new operating budget | A capability demonstrated on one chain provides no evidence for another. Long-term monitoring also requires ongoing response staffing. |

### The first integration with the audit engine

The service creates a scoped work order containing the engagement ID, approved scope revision, immutable source reference, permitted processing mode, operator, time limit and cost ceiling. A worker receives limited access for that order. Its result identifies the source and method version, completed and skipped items, artifact references, cost and any candidate observations. The worker has no authority to approve an item or notify a client.

Attach observations to the right review only after checking the work order, tenant, scope revision and artifact ownership. If the scope changed while a job was running, preserve the result against the older version and flag it for the lead. If work stopped early, affected items remain incomplete. A retry may add a new attempt while preserving a single logical task. The lead decides whether to resume, continue manually or agree a limitation with the client.

### How to measure automation

1. Measure the manual effort in intake, review, documentation, retest and delivery. Automate the largest repetitive task for which the team can verify quality. Source inventories and assembling approved report sections are early candidates.
2. Run optional automated assistance against the same approved scope as the human assessment. Preserve independent human observations before comparing outputs. Track the exact tool and version, run budget, incompleteness and added work. Keep all machine output internal until reviewed.
3. Compare the two processes on matched material. Count distinct accepted suggestions divided by adjudicated suggestions for queue precision. Track unresolved items separately. Measure missed reference items only against a defined reference set. Record time spent dismissing duplicates, reviewing suggestions and correcting drafts. A rise in raw counts has no value on its own.
4. Use the [existing evaluation gates](04-roadmap.md) as proposed internal thresholds. Before depending on automation, confirm that it saves net staff time or adds independently validated value, keeps confidentiality commitments and handles interruption without losing coverage. Keep an explicit manual fallback. Any future public benchmark needs a documented sample, limitations, review method and publication rights.

### Definition of a complete pilot

The buyer holds a signed account of the review and can identify what changed afterward. The auditor can reconstruct every released conclusion. A second reviewer can explain the limitations. Operations can reconcile the invoice, time spent, remaining obligations and deletion deadlines. The founder can decide whether to sell the next engagement at the same price and staffing level.
