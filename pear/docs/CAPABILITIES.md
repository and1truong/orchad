# Go1 parity register

Baseline: [epic #49](https://github.com/and1truong/orchad/issues/49), public-source research 2026-10-05. SCORM source is integrated through #167 into main `0888beee461e1656f1c717cefb205923f7705a6d`, exact tree `095549250484b8a8484d8c46a79e76eb8bd01f93`; main acceptance 37738101010 passed all eight jobs. ADR-098 / #166 and ADR-099 / #167 add textual-response preservation and last-value session-time accounting, with their own exact-head checks recorded in the epic ledger. [SCORM-CONFORMANCE.md](SCORM-CONFORMANCE.md) indexes every remaining acceptance family; [SCORM-SUPPORT-MATRIX.md](SCORM-SUPPORT-MATRIX.md) and [SCORM-ACCEPTANCE.md](SCORM-ACCEPTANCE.md) retain scoped evidence. Earlier entries below are historical and do not override this register. Exact Go1 offering/plan, commercial/reference accounts and production remain unverified.

Full parity remains the target. OPEN means a required internal sub-capability or validation is unfinished; BLOCKED names an external dependency; NOT VERIFIED means evidence is insufficient. TESTED applies only to the named baseline fixture/profile. Implemented code with CI pending/failing is not PASS. Scripted Mango validates transport/policy, not model inference quality. Every row retains its unfinished scope.

| ID | Reference at baseline | Implemented capability and evidence | Remaining work/dependency | Status |
|---|---|---|---|---|
| G01 | [Search](https://help.go1.com/en/articles/10632880-find-content-with-search), Go1 Learn, plan unverified | Metadata filters, authorized comparison, controlled-concept retrieval and source-based declared-profile recommendations; ADR-018, discovery tests (#77). | Evaluated semantic relevance/model recommendation quality; commercial provider taxonomy/catalog/entitlements. | OPEN / BLOCKED licensed catalog |
| G02 | [Homepage](https://help.go1.com/en/articles/10537333-getting-the-most-from-your-go1-learn-homepage), Learn, plan unverified | Own assigned/continue/saved history; explicit profile interests/language; deterministic recommendation reasons; on-demand five-step digest (#91, exact-head CI passed). | Reference home/ranking equivalence and evaluated plan usefulness; full provider recommendations. | OPEN |
| G03 | [Content administration](https://help.go1.com/en/articles/12147083-content-administration), Learn/AI, plan unverified | Reviewed curation/promotion, retiring impact/replacement, immutable pins; ADR-016 (#75). Lifecycle event facts (#89, exact-head CI passed). | Restricted metadata-only provider feed, live entitlement/version/revocation and human review/launch passed #102–#104. Actual contracted provider mapping, full reference content preferences and partner conformance remain open. | OPEN / BLOCKED provider |
| G04 | [Content structures](https://help.go1.com/en/articles/11574240-create-custom-content), Learn, plan unverified | Standalone item/course/playlist/award, immutable reusable versions, draft/publish/retire, tenant/author collection visibility and own standalone ledger. Explicit unpublish for all four (#90, exact-head CI passed). | Tenant/author and course/item group audiences are tested (#94/#105). Tenant portal name/tagline/fixed palette passed #100. Collection/bank group scopes and revoked metadata-list rights passed #106 head 7e30fe53c92fb6bde4e3d2b580654df011c86d19. Full reference branding and cross-portal sharing remain open; no scope exception approved. | OPEN |
| G05 | [Courses](https://help.go1.com/en/articles/13262124-create-and-edit-courses), Learn, plan unverified | Original bounded immutable PDF/audio/video/HTML media, versioned reusable references, prerequisites and isolated interactive launch; ADR-002/009/010. SCORM 1.2 and 2004 editions 2–4 multi-file packages, immutable pins and trusted sequencing (ADR-075–099); legacy inline profile remains independent. | Production storage/scanning policy/adapter; broader provider content/runtime formats and scale evidence. | OPEN / BLOCKED production media |
| G06 | [Quizzes](https://help.go1.com/en/articles/16936766-create-and-edit-quizzes), Learn, plan unverified | MCQ/matching/blanks, weighted partial credit, randomized presentation, human long-answer assessment, delegated scope, immutable failed history/retry allowance; ADR-008. | Reusable banks (#97) and fresh completed-course retakes (#99) passed exact-head CI. Group-bank containment and live metadata listing (#106) passed exact-head CI; exact reference migration/reset/recertification semantics remain open. | OPEN |
| G07 | [Submissions/events](https://help.go1.com/en/articles/13262124-create-and-edit-courses), Learn, plan unverified | Pinned submissions/evidence, scoped human review, session capacity/cutoff/time zone/booking/cancel/attendance, private ICS; ADR-010/011. | Session lifecycle in #95 passed all eight exact-head jobs (178 domain/HTTP, 30 dev/30 built). Still open: provider notification/calendar/video adapters; production media gate. | OPEN / BLOCKED connectors |
| G08 | [Awards](https://help.go1.com/en/articles/16062130-create-and-edit-awards), Learn, plan unverified | Required/elective alternatives, credits/hours, nested and ongoing immutable awards, human evidence/moderation, bounded graphs, recurring fresh proof; ADR-003/011. | Reference-specific recertification/reset/reuse and evidence-format decisions; production scanning/storage. | OPEN |
| G09 | [Assignments](https://help.go1.com/en/articles/13283815-assign-learning-to-your-organization), Learn, plan unverified | Direct-report/org and static/dynamic groups, fixed/rolling/no deadline, persisted fair bounded scheduler, daily/monthly calendar recurrence, edit/close/cancel and private in-app facts; ADR-005/014. | Real notification delivery/read/consent and exact reference schedule edges. Notification-created outbox fact (#89) is not recipient delivery. | OPEN / BLOCKED delivery accounts |
| G10 | [Progress](https://help.go1.com/en/articles/13284509-track-assignment-progress) / [learner report](https://help.go1.com/en/articles/13298163-view-and-report-on-learner-progress), Learn | Pinned authoritative progress, scoped transcript/CSV/browser PDF, cycle/report reconciliation and opt-in server timer; restricted xAPI results remain separate; accepted bound SCORM evidence projects transactionally through the authoritative ledger (ADR-078/080–099), with preview/practice unofficial. | Provider/runtime/ledger reconciliation edges and reference metric equivalence; intended, observed and official values remain distinct. | OPEN |
| G11 | [Reports](https://help.go1.com/en/articles/13284409-create-and-manage-reports), Learn | Typed ReportSpec preview/templates/filters/columns/sort, creator-owned definitions, four scoped CSV permutations/snapshot continuity; ADR-006. Trusted Lime report guidance (#87, exact-head CI passed). | Typed scoped status charts, authoritative draft reads and actual Lime report/group/curation journeys passed all eight jobs at current #98 head d1d5388 (188 domain/HTTP, 33 dev/33 built). NL accuracy/usefulness and actual delivery connectors remain open; scripted tools do not evaluate inference. | OPEN |
| G12 | [Roles](https://help.go1.com/en/articles/13191268-understand-user-roles-and-permissions), Learn | Admin/Content Admin/Manager/Learner/delegated Assessor, live tenant/direct-report/resource/channel checks, human-only official learning and revoked-session tests. | Settings/channel HTTP matrix passed all eight jobs at #93. Course/item tenant/author policies passed all eight jobs at #94 head 0975f2d; the subsequent actual HTTP regression passed in run 37511541748, while its built browser journey exceeded a total time budget. Current #94 passed all eight jobs in run 37512571688. Full reference relationships and group/portal/provider scopes remain open. | OPEN |
| G13 | [Users](https://help.go1.com/en/articles/13211547-create-and-manage-users) / [groups](https://help.go1.com/en/articles/14406040-create-a-group), Learn | Reviewed atomic CSV import/export, own preferences, custom fields, static/dynamic ALL/ANY/date group preview, retained-history deactivation; ADR-004. Restricted client-owned SCIM User/static Group profile; ADR-022 (#81). | Invitations and actual provider provisioning/groups/schema/filter/PATCH compatibility; identity account/admin approval. | OPEN / BLOCKED IdP account |
| G14 | [Learner permissions](https://help.go1.com/en/articles/13191268-understand-user-roles-and-permissions) / [plans](https://www.go1.com/plans), offering-specific | Synthetic non-accredited versioned course/award certificates, authenticated browser Print/Save PDF, voluntary version ratings, own/admin-only feedback and aggregate discovery; ADR-012; bound SCORM proof respects course quizzes, nested award/cycle requirements and certificate uniqueness (ADR-078/080). | Own ledger/declared-skill insights passed all eight jobs in #96 (181 domain/HTTP, 31 dev/31 built). Original server certificate/own-transcript/scoped-report PDF delivery is implemented (#118/#123/#124). Full reference metrics, recognized issuer/accreditation and licensed market benchmarks remain open. | OPEN / BLOCKED data/issuer |
| G15 | [Devices](https://help.go1.com/en/articles/5468374-browser-and-device-support) / [search metadata](https://help.go1.com/en/articles/10632880-find-content-with-search), Learn | Responsive semantic UI, validated original timed WebVTT and native caption cues; ADR-019 (#78). Skip link/nav focus/keyboard/mobile/tablet/desktop evidence passed exact-head #86 CI. | Manual screen reader, contrast, complete tab order, zoom and browser/device matrix; WCAG 2.2 AA audit. No compliance claim. | OPEN / NOT VERIFIED audit |
| G16 | [Languages](https://help.go1.com/en/articles/9755931-finding-content-in-the-language-of-your-choice) / [translations](https://help.go1.com/en/articles/15160310-intelligent-translations), content/offering-specific | Persisted EN/VI interface locale, independent authored content language, exact-version reviewed derivative provenance/fallback and course identity discovery; ADR-020/024. Standalone identity collapse (#88, exact-head CI passed). | Exhaustive strings/diagnostics and linguistic review; complete reference supported language list, licensed translation pipeline/quality. | OPEN / BLOCKED licensed variants |
| G17 | [SSO/profile](https://help.go1.com/en/articles/14848974-set-up-learner-profiles-to-power-personalisation-in-go1) / [SCIM](https://help.go1.com/en/articles/9775525-scim-user-provisioning-and-de-provisioning), offering-specific | Explicit reviewed OIDC Authorization Code/PKCE/signature/subject mapping and live revocation; ADR-021 (#80). Expiring scoped credentials and restricted SCIM profile; ADR-022 (#81). Actual loopback HTTP/browser protocol fixtures. | Actual IdP/provider/claims/groups/end-session compatibility and authorized secure production deployment. Configurable adapter is not a live provider integration. | BLOCKED / NOT VERIFIED provider |
| G18 | [Integrations](https://help.go1.com/en/articles/11005352-integration-partner-product-updates) / [migration](https://help.go1.com/en/articles/16978924-changes-from-mygo1-to-go1-learn), interoperability | Restricted xAPI 1.0.3 account/course statement profile with UUID reconciliation, strict JSON/source ordering/own disclosure; ADR-025 (#84). SCORM 1.2/2004 editions 2–4 import, synchronous APIs, trusted delivery/rollup, immutable ZIP export, durable ACK/resume, system shared data/objectives, asset/selection/duration and Unicode/interaction profiles (ADR-075–099). Legacy inline records remain separate. | Full SCORM 1.2/2004/LRS/cmi5 conformance and partner LMS/HRIS/license mappings; explicit legacy LTI compatibility decision. | OPEN / BLOCKED partner conformance |
| G19 | [Webhooks](https://developers.go1.com/api/rest/2025-01-01/webhooks/) / [security](https://developers.go1.com/docs/developer-tools/webhooks/security/), REST | Scoped client-owned integration credential/SCIM/xAPI APIs, transactional signed ordered outbox and real loopback receiver/lease/retry/reconciliation; ADR-022/023. Item/award/assignment/notification facts (#89) and unpublish facts (#90) passed exact-head CI. | Actual partner/Go1 wire compatibility, receiver authorization/deployment, retention/compaction and recipient notification delivery. | OPEN / BLOCKED live receiver |
| G20 | [AI discovery](https://help.go1.com/en/articles/17228184-search-content-with-the-ai-assistant) / [curation](https://www.go1.com/go1-ai), AI, entitlements unverified | Actual Lime/shared Pi/Pear tool transport and host approvals; source IDs/license gates, controlled-concept/declared-profile baseline. Trusted discovery/curation/report/group modes (#87, exact-head CI passed); actual Lime admin workflows passed at current #98 head d1d5388. | Inference-quality benchmark, no-match/recommendation usefulness, actual model-quality evidence beyond scripted typed-report/group/curation transport. | OPEN |
| G21 | [Knowledge Checks](https://help.go1.com/en/articles/14118571-knowledge-checks), Learn | Official learning cannot be supplied by agent tools. Optional unofficial practice, explicitly consented source reads, Skip/generation guards and transcript isolation passed actual unpacked-extension #87 CI. | Grounded question/hint/explanation quality, role-context usefulness and linguistic review with an authorized model. Tutor is a Pear design proposal. | TESTED transport / OPEN quality |
| G22 | [Morgan](https://help.go1.com/en/articles/14685020-about-morgan-by-go1) / [learner flows](https://help.go1.com/en/articles/15595003-how-morgan-by-go1-works-for-learners), Morgan, offering-specific | Lime discover/save/enroll/read/progress, private calendar exports, own on-demand time-zone/budget digest (#91, exact-head CI passed). Shared Pi durable + actual HostPolicy/Pear HTTP committed-response recovery and live revalidation tests (#92, exact-head CI passed). | Durable guidance/admission passed #101 (25 actual durable checks). Own reviewed in-app schedules, retention, current-rights reads and bounded deterministic delivery passed #107 head d840ab7276447aedcc2231ab472ddb8743c3a3b3 (224 domain; 40 dev/40 built). Evaluated planning usefulness, real consented Slack/Teams DM isolation/installs/delivery and calendar provider links remain open. | OPEN / BLOCKED channel accounts |
| G23 | [Discovery MCP release](https://help.go1.com/en/articles/11005352-integration-partner-product-updates), integration | Actual Tauri WebView → built Pear bridge/backend and external client → real Coconut MCP facade in #76/#85 CI; strict native consent/approval/denial/revocation. Actual unpacked Lime and native Pear/MCP passed integrated source `05d0bf4` in all-eight acceptance run 37566694622; snapshot `ca11e0f2` evidence is retained historically. | Manual native Chrome Side Panel container and comprehensive reference integration matrix. Page bridge itself is not a standalone MCP server. | TESTED integrated source / OPEN manual surface |

## Current integrated delivery acceptance

Integrated runtime source `05d0bf4087e25250b0f9be19cfdc7c3be1b64907` passed all eight jobs in [acceptance 37566694622](https://github.com/and1truong/orchad/actions/runs/37566694622). Clean CI includes the actual Lime extension and native Tauri Pear/external Coconut MCP lanes; it is not model-quality, standards or production parity evidence.

ADR-074 implements exact nested criterion pins, completed-course requalification and separately reviewed award-cycle child migration. Immutable issued snapshots, live nested/root/group rights, exact cycle freshness, CAS/audit rollback and populated migration/reopen are accepted under the original bounded policy. Local 369 domain, 65 dev/65 built and 2 host-browser checks match that source. Full reference parity remains open in DELIVERY-STATUS; final documentation-head and actual merge evidence are linked from epic #49.

## Historical exact-head evidence accounting

The remainder is historical evidence by commit. Later additions supersede earlier pending/not-implemented scope statements; use the current gap table for present status. No historical FAIL is relabelled by a descendant success.
A source/test file is a regression definition, not proof of a passing run. CI artifacts contain actual screenshots, traces and fixture reports. Full CI means all eight jobs at the named head, including strict browser/Lime/native lanes.

| Layer | Evidence status |
|---|---|
| Through #85, head `1be0bd6de0cf50b99786a8314b348d51b215953e` | [Run 37500672982](https://github.com/and1truong/orchad/actions/runs/37500672982): eight jobs successful; 162 domain/HTTP tests, 25 dev and 25 built journeys, three HostPolicy/domain tests, two browser shared-Pi journeys, actual unpacked Lime and actual native/MCP lanes. Applies to the restricted synthetic profiles at that head. |
| Historical #64 head | Native counter lane timed out in run 37454726356. Subsequent #66/#69/#76 descendants fixed specific transport/native harness defects; the historical #64 failure is retained and does not become PASS merely because descendants pass. |
| #86 keyboard/reflow | Head `793722eaabe1a2aaddb88967c65ed9b8c3599c3d`, [run 37504352293](https://github.com/and1truong/orchad/actions/runs/37504352293): all eight jobs successful, 162 domain/HTTP tests, 26 dev/26 built journeys, three HostPolicy tests, two shared-Pi browser journeys, actual unpacked Lime baseline and native/MCP. Prior failures exposed disabled-button focus race, asynchronous webhook pause assertion and xAPI fixture teardown connections; fixes were authored and restacked. This is not a WCAG audit. |
| #87 Lime workflows | Head `31c04f8aae393aa0e792fd989fd1d814a68130fe`, [run 37508126950](https://github.com/and1truong/orchad/actions/runs/37508126950): all eight jobs passed, 162 domain/HTTP, 26 dev/26 built, three HostPolicy, two shared-Pi browser tests, actual unpacked practice/Skip/transcript isolation and native/MCP. Fixed nullable call transport with bounded JSON data and copied production-dispatcher regression. This is scripted transport/integrity evidence, not inference quality. |
| #88 reviewed standalone identity | Head `81281b07d9b7adbde8eadb256c9a668bb5fb47b4`, [run 37508930306](https://github.com/and1truong/orchad/actions/runs/37508930306): all eight jobs successful; 163 domain/HTTP, 26 dev and 26 built browser journeys, actual unpacked Lime and native/MCP. |
| #89 lifecycle facts | Head `a745faf7ba9333badeec8d862b1b92316064c6ca`, [run 37508937308](https://github.com/and1truong/orchad/actions/runs/37508937308): all eight jobs successful; 165 domain/HTTP, 26 dev and 26 built browser journeys, actual unpacked Lime and native/MCP. |
| #90 unpublish | Head `b92d60edcb33c7b889670c2bd0e3bf3d7eb3b45b`, [run 37508943115](https://github.com/and1truong/orchad/actions/runs/37508943115): all eight jobs successful; 167 domain/HTTP, 27 dev and 27 built browser journeys, actual unpacked Lime and native/MCP. |
| #91 digest | Head `fec169194a2b6d64256e1fb772cfa3746f72285a`, [run 37508950631](https://github.com/and1truong/orchad/actions/runs/37508950631): all eight jobs successful; 169 domain/HTTP, 28 dev and 28 built browser journeys, actual unpacked Lime and native/MCP. |
| #92 durable Pear recovery | Head `a3347217f7a994dab9fdb00d7f35c513475ed62b`, [run 37508960516](https://github.com/and1truong/orchad/actions/runs/37508960516): all eight jobs successful; 169 domain/HTTP, 28 dev and 28 built browser journeys, actual unpacked Lime and native/MCP. All 24 durable checks passed. |

| #93 settings matrix | Head `e595d27ab16f48510ff8417da7dfe397bd072afe`, [run 37508969285](https://github.com/and1truong/orchad/actions/runs/37508969285): all eight jobs successful; 170 domain/HTTP, 28 dev and 28 built browser journeys, actual unpacked Lime and native/MCP. All 24 durable checks passed. |
| #94 author audience | Head `0975f2de7b5064fddbac4bff7070f1d236518769`, [run 37510361615](https://github.com/and1truong/orchad/actions/runs/37510361615): all eight jobs successful; 173 domain/HTTP, 29 dev/29 built journeys and all 24 durable checks. Subsequent head `14568262a558b850b9f7ff2f0f6fb1703dba97ce` passed the added actual HTTP regression (174 total) and 29 dev/28 built journeys, but one built audience journey timed out. Current head `2e11c9558ce583a49123567b985b4b8c49491407`, [run 37512571688](https://github.com/and1truong/orchad/actions/runs/37512571688): all eight jobs successful; 174 domain/HTTP, 29 dev/29 built, actual Lime/native/MCP and all 24 durable checks. Legitimate public pins remain readable; this is not commercial license revocation. |
| #95 session lifecycle | Head `dca5bce24a34e269f2a9fbfd62d82edf18b69576`, [run 37516094704](https://github.com/and1truong/orchad/actions/runs/37516094704): all eight jobs successful; 178 domain/HTTP, 30 dev/30 built, actual Lime/native/MCP and all 24 durable checks. |
| #96 own insights | Head `ef771de6da135e9ade020b10c3f8d1ff9a8b6d82`, [run 37518087239](https://github.com/and1truong/orchad/actions/runs/37518087239): all eight jobs successful; 181 domain/HTTP, 31 dev/31 built, actual Lime/native/MCP and all 24 durable checks. |
| #97 question banks | Head `c7f4033f75ca9b21752a93af11d5aae08a879413`, [run 37519095730](https://github.com/and1truong/orchad/actions/runs/37519095730): all eight jobs successful; 185 domain/HTTP, 32 dev/32 built browser, actual unpacked Lime/native/MCP and 24 durable checks; authoritative draft read and prompt labels. |
| #98 report charts/admin workflows | Head `d1d5388bc793550193b9b51ef0c7b7086a8d39a4`, [run 37519103801](https://github.com/and1truong/orchad/actions/runs/37519103801): all eight jobs successful; 188 domain/HTTP, 33 dev/33 built browser, actual unpacked Lime/native/MCP and 24 durable checks; actual manager-report/admin-group/admin-playlist. |
| #99 completed-course retakes | Head `37c1cedae00485fed237961ec3c01726fd56b5e3`, [run 37519110201](https://github.com/and1truong/orchad/actions/runs/37519110201): all eight jobs successful; 192 domain/HTTP, 34 dev/34 built browser, actual unpacked Lime/native/MCP and 24 durable checks; native job retried after cancellation on the same SHA. |
| #100 portal presentation | Head `48ecb6b934526740cd8814fa7abecfa13e3f039e`, [run 37520504081](https://github.com/and1truong/orchad/actions/runs/37520504081): all eight jobs successful; 195 domain/HTTP, 35 dev/35 built browser, actual unpacked Lime/native/MCP and 24 durable checks. |
| #101 durable guidance/admission | Head `1cdf7737331f424060ba1381edd19e082a185c7f`, [run 37520510261](https://github.com/and1truong/orchad/actions/runs/37520510261): all eight jobs successful; 195 domain/HTTP, 35 dev/35 built browser, actual unpacked Lime/native/MCP and 25 actual durable checks. |
| #102 provider metadata ledger | Head `dc8b815f2d7d5843e4bbcc3827c5b80399119b4c`, [run 37521417728](https://github.com/and1truong/orchad/actions/runs/37521417728): all eight jobs successful; 200 domain/HTTP, 35 dev/35 built browser, actual unpacked Lime/native/MCP and 25 actual durable checks; restricted metadata-only fixture, no actual commercial partner. |
| #103 provider discovery/launch | Head `03125b954f22dc22e14960702550ad9ef9f5aac1`, [run 37522917609](https://github.com/and1truong/orchad/actions/runs/37522917609): all eight jobs successful; 203 domain/HTTP, 36 dev/36 built browser, actual unpacked Lime/native/MCP and 25 actual durable checks; loopback launch revalidation, no actual remote provider account. |
| #104 provider review/channel isolation | Head `c7fc164390edd2f60aad0381bf0188dff0d287f2`, [run 37522926743](https://github.com/and1truong/orchad/actions/runs/37522926743): all eight jobs successful; 207 domain/HTTP, 37 dev/37 built browser, actual unpacked Lime/native/MCP and 25 actual durable checks; human review and catalog-only credential isolation. |
| #105 course/item groups | Head `1c48c1bf54ec7dee1e9a4a0a2b115edff0f1a47d`, [run 37525393419](https://github.com/and1truong/orchad/actions/runs/37525393419): all eight jobs successful; 211 domain/HTTP, 38 dev/38 built browser, actual unpacked Lime/native/MCP and 25 actual durable checks; actual successful HTTP enrollment awaited before pinned-ledger assertion. |
| #106 collection/bank groups | Head `7e30fe53c92fb6bde4e3d2b580654df011c86d19`, [run 37528254022](https://github.com/and1truong/orchad/actions/runs/37528254022): all eight jobs successful, 217 domain/HTTP, 39 dev/39 built browser, actual Lime/native/MCP and 25 durable checks. Current live bank metadata-list gate is covered; prior adddeb11 head also passed but did not contain that correction. |
| #107 reviewed in-app digest | Head `d840ab7276447aedcc2231ab472ddb8743c3a3b3`, [run 37528261311](https://github.com/and1truong/orchad/actions/runs/37528261311): all eight jobs successful, 224 domain/HTTP, 40 dev/40 built browser, actual Lime/native/MCP and 25 durable checks. Actual SQLite close/reopen, independent bounded delivery and inherited live bank-list gate. |

The stack is unmerged. Every PR targets the preceding feature branch. Updating a predecessor carries its changes into descendants through controlled fast-forward merge commits without force-pushing or merging PRs. A passing descendant does not relabel a failing historical parent.

## Historical remaining-work observations
- Restricted trusted provider metadata/grants/revocation/discovery/human launch and review passed #102–#104; actual provider/license contract, wire mapping and catalog taxonomy remain BLOCKED/NOT VERIFIED.
- Course/item current group rights passed #105. Collection/bank containment, live metadata listing and scheduled-award recipients passed current #106 exact-head CI. Cross-portal sharing remains OPEN.
- Banks, fresh completed-course retakes and portal presentation passed #97/#99/#100. Exact reference reset/award recertification/reuse policies remain OPEN. Session reschedule/cancel passed #95.
- Settings/channel role matrix passed #93. Own insight definitions passed #96; full reference metrics/relationships and integration audits remain OPEN.
- Actual scripted Lime report/group/curation passed current #98 head. Durable guidance/admission passed #101. Evaluated inference quality, grounded usefulness, translation and planning remain OPEN.
- Own reviewed scheduled in-app digest lifecycle passed current #107 exact-head CI. External notification/digest delivery adapters, installation/consent/recipient reconciliation and selected calendar integration remain BLOCKED/NOT VERIFIED.
- Manual accessibility/linguistic audits and full supported reference formats/languages remain OPEN.
These are not erased by the restricted profiles or the number of open PRs.

## External dependencies and decisions (still current; see milestone dependency table)
Actual Go1 plan/account entitlements and licensed content/taxonomy/translations; accredited issuer and benchmark datasets; production scan/storage/retention policy; IdP/provider/partner sandboxes; Slack/Teams/email/calendar recipients, installs and consent; deployment. Missing access is BLOCKED/NOT VERIFIED, not evidence that the reference lacks a feature. No owner-approved exception reduces epic scope.

Gamification, commerce, native/offline mobile and proctoring are not added as verified Go1 requirements. LTI legacy behavior requires an explicit compatibility decision.

## Architecture and profiles
Pear remains deterministic and owns catalog, versioned learning, roles, official grades/completion, reports and administration. Lime/shared Pi/Mango owns model execution. Provider keys, host consent and mutation approvals stay outside Pear. Human official answer/submission/attendance/evidence-confirmation tools remain absent from agent catalogs. Observed timers, reported xAPI/SCORM values, AI practice and official outcomes remain separate.

Bridge 0.1 remains canonical and byte-identical across applications, with bounded complete domain catalogs, 64 KiB envelopes and whole-row pagination. No arbitrary SQL/JS/fetch/admin proxy or raised message cap is introduced.

ADRs 001–042 record each implementation layer, its bounded profile and remaining limits. In particular: ADR-021/022 identity/provisioning, ADR-023/030 signed events, ADR-024/029 reviewed language identity, ADR-025 xAPI, ADR-026 SCORM, ADR-027 keyboard/reflow evidence, ADR-028 trusted Lime workflows, ADR-031 unpublish, ADR-032 own digest and ADR-033 durable Pear recovery, ADR-034 settings/channel matrix and ADR-035 content audience.

P0 register/architecture and substantial P1/P2 domain layers exist. P3/P4 remain partly implemented, partly blocked and partly unverified. No automatic epic closure, production release or full-parity declaration follows from this register.

## G07 session lifecycle extension

Future sessions support scoped explicit cancellation/rescheduling through human controls and the bounded operations catalog. Existing bookings are cancelled with retained history and own in-app notices; learners explicitly rebook. Attendance and immutable published course versions remain unchanged. Own cancelled calendar records are downloadable; external calendar update/delivery remains NOT VERIFIED. See ADR-036. Exact-head #95 verification passed all eight jobs.

## G14 own insight extension

#96 adds own-only, on-demand ledger metrics and pinned author-declared skill exposure, with typed definitions and source IDs. Intended durations, observed timers, official completion and self-confirmed reading remain separate. No mastery, accreditation or external benchmark is inferred. Three domain/HTTP and one browser regression passed #96 exact-head CI. See ADR-037.

## G06 question-bank extension

#97 adds scoped immutable self-authored question banks, explicit version/question selection into a draft and verified provenance with explicit manual detachment. Published course/attempt/grading history stays pinned. Four domain/HTTP and one browser regression passed #97 head c7f4033f75ca9b21752a93af11d5aae08a879413 (run 37519095730), all eight jobs. Completed-learning retake/reset and exact reference policies remain open. See ADR-038.

## G11/G20 scoped chart and actual admin-workflow extension

#98 adds entire-filtered-authorized-report status counts tied to the preview snapshot, an accessible chart with explicit metric/scope labels, and actual unpacked Lime manager-report/admin-group/admin-playlist journeys. Three domain/HTTP and one browser regression plus expanded actual Lime passed #98 head d1d5388bc793550193b9b51ef0c7b7086a8d39a4 (run 37519103801), all eight jobs. Scripted Mango is not inference-quality evidence. See ADR-039.

## G06/G10 completed-course retake extension

#99 implements explicit human-only enrolled/latest-version retakes as fresh linked self-directed records. Prior official completion, attempts, certificates and assignment history remain immutable; no automatic progress transfer. Four domain/HTTP and one mobile EN/VI browser regression passed exact #99 head 37c1cedae00485fed237961ec3c01726fd56b5e3, all eight jobs after a same-SHA native-job retry (192 domain; 34 dev + 34 built browser). Exact reference reset/recertification semantics remain OPEN. See ADR-040.

## G04 organization portal presentation extension

#100 adds tenant-admin-only signed-in portal name/tagline/fixed palette, scoped to current authenticated tenant and cleared on identity change. Three domain/real HTTP and one mobile EN/VI browser regression are authored; exact-head 48ecb6b934526740cd8814fa7abecfa13e3f039e passed all eight jobs (195 domain, 35 dev + 35 built browser). Cross-portal sharing and complete reference branding/settings remain OPEN. See ADR-041.

## G22 durable recovery guidance and new-request admission

#101 explains persisted run state and original-outcome reconciliation in Lime. Authoritative runner admission denies a new input while an uncertain mutation remains unresolved, including after cancel/reopen. One additional actual Pi/Mango/Lime HostPolicy/Pear HTTP regression passed current head 1cdf7737331f424060ba1381edd19e082a185c7f, run 37520510261, with all eight jobs and 25 durable regressions. This is not evaluated planning or channel/background delivery. See ADR-042.

## G02/G03 provider metadata ledger extension

#102 adds a disabled-by-default trusted provider/client binding, strict metadata-only ordered feed, canonical dedup, whole-page reconciliation and atomic per-person grants/revocations/retirement. Five backend/domain/real HTTP regressions passed #102 head dc8b815f2d7d5843e4bbcc3827c5b80399119b4c, all eight jobs (200 domain; 35 dev + 35 built browser). Metadata read primitives require live own rights and explicit model metadata permission. Reviewed admin UI and human launch/discovery/history continue in #103–#104. No actual Go1 license, partner wire conformance, licensed body, provider launch or official learning outcome is claimed. See ADR-043.

## Provider discovery and human launch extension

#103 adds own live-entitled metadata discovery, model metadata egress gates, separate launch history and a confirmed human-only exact-version 60-second launch with an explicit second-click link. Cookie/auth-version and live rights revalidate the local redirect; external provider session handling is not controlled. Three domain/actual HTTP and one mobile EN/VI browser regression passed #103 head 03125b954f22dc22e14960702550ad9ef9f5aac1, all eight jobs (203 domain; 36 dev + 36 built browser). No official learning or actual commercial provider conformance is inferred. Reviewed configuration/binding UI continues in #104; actual contracted provider conformance remains open. See ADR-044.

## Reviewed provider settings and channel isolation extension

#104 makes the configured provider disabled until explicit same-owner tenant-admin human review, bound to current auth-version and exact server policy. It adds settings UI, catalog-only credential issuance without enabling SCIM and secure startup configuration. Four domain/actual HTTP and one mobile EN/VI admin/learner browser regression passed #104 head c7fc164390edd2f60aad0381bf0188dff0d287f2, all eight jobs (207 domain; 37 dev + 37 built browser). Actual contracted provider connection/launch/conformance and retention remain BLOCKED/NOT VERIFIED. See ADR-045.

## G04/G12/G13 live course/item group audience extension

#105 adds explicit same-tenant static/dynamic group audiences for original courses/items, bounded group-set-safe reusable references, and current membership gates for pinned content/media/answers/completion/timers without deleting history. Four domain/actual HTTP and one EN/VI mobile author/learner browser regression passed #105 head 1c48c1bf54ec7dee1e9a4a0a2b115edff0f1a47d, all eight jobs (211 domain; 38 dev + 38 built browser). Collection/bank group sharing continues in #106; cross-portal/reference entitlement policies remain OPEN. See ADR-046.

## Group collections/banks/scheduled obligations extension

#106 extends current group audiences to playlists, awards and staff-only question banks with conservative reuse containment, immutable quiz provenance and current recipient scheduling/withdraw/rejoin checks. Six domain/actual HTTP/scheduler and one EN/VI mobile author/learner browser regression passed #106 head 7e30fe53c92fb6bde4e3d2b580654df011c86d19, run 37528254022, all eight jobs (217 domain; 39 dev + 39 built browser). Cross-portal sharing and exact reference/provider lifecycle/recertification semantics remain OPEN. See ADR-047.


## Reviewed own scheduled in-app digest extension

#107 adds opt-in own timezone/weekday/DST/retention preferences, independent bounded restart-safe delivery, current group rights at generation/history read, notification read/delete controls and whole-row pagination. Seven domain/actual SQLite restart/HTTP and one EN/VI mobile browser regression passed #107 head d840ab7276447aedcc2231ab472ddb8743c3a3b3, run 37528261311, all eight jobs (224 domain; 40 dev + 40 built browser). This does not install or send external channels, run an assistant loop, or change official learning. Operational retention/model quality/external channel parity remain OPEN/BLOCKED/NOT VERIFIED. See ADR-048.


## G06 reviewed quiz settings extension

#108 adds bounded 50-question quizzes/banks, zero pass threshold, explicit unlimited configuration with a separate 2500-attempt operational quota, human-only graded-submission key release and literal custom result messages. Four domain/actual HTTP and one EN/VI mobile browser regression authored; exact-head CI pending. 16 KiB quiz and canonical envelope caps remain unchanged. Current 2026-10-06 guide review identifies still-open multiple-correct choices/option feedback, correct-before-continuing, incorrect-only retries, dropdown blanks, interactive preview and latest-quiz migration. See ADR-049; current source review supplements the retained 2026-10-05 baseline without declaring any missing feature unsupported by Go1.


## G06 original question forms extension

#109 adds multiple-answer exact/explicit-partial MCQ, gated option feedback, shuffled dropdown/free-text blank forms and separate manual correctness thresholds. Four domain/actual HTTP and one EN/VI mobile author/learner browser regression authored; exact-head CI pending. The partial formula and optional weighted mode are declared Pear policies pending exact reference fixtures. Keys/feedback remain absent from learner model context. Per-question progression/release, incorrect-only retry, preview/migration and full rich formatting/title support remain OPEN. See ADR-050.

## Human question progression (PR #110)
Optional original objective correct-before-continuing and after-question key release, ordered immutable presentation, saved-response version fingerprints, atomic audited human checks and persistence. A check never submits or completes learning. Essays require final human assessment and cannot use the objective gate. Learner bridge gets no responses, correctness/check states, fingerprints or keys. Five domain/HTTP/reopen and one EN/VI mobile fixture authored; exact-head CI pending. Incorrect-only retries/previous-response preferences, author preview and latest-quiz migration remain OPEN.

## Interactive unsaved author quiz preview (PR #111)
Author practice snapshot now accepts original multi/single choices, matching, dropdown/free blanks and written responses, with explicit restart, bounded shape validation, optional objective progression and practice-only calculation. Backend and preview share pure validation/projection/objective scoring. No invocation or persistence path; essays show pending human review and no synthetic score. Four domain/equivalence regressions and one zero-mutation EN/VI browser fixture authored; exact-head CI pending. Attempt-exhaustion history is not simulated; remaining rich authoring/incorrect retries/latest migration stay OPEN.

## Previous response hints and incorrect-only objective retries (PR #112)
Human-only optional previous response comparison; objective incorrect-only retries carry immutable prior successful answers into a freshly permuted attempt, and require explicit human submission for any official score. Retained responses cannot be changed, wrong responses are not prefilled, current rights precede receipts, and initialization rolls back atomically. Learner bridge withholds retained retry content; no human answers/hints enter model context. Five domain/HTTP/reopen and one EN/VI browser fixture authored; exact-head CI pending. Incorrect-only plus essays is NOT VERIFIED/unsupported, and correct-before-continuing cannot combine. Latest migration/rich authoring/reference audits remain OPEN.

## Original question titles and bounded formatting (PR #113)
Optional literal 255-character question title and flat original formatting profile for bold/italic/underline/paragraph/list prompts; selection toolbar, shared preview/player React renderer, explicit parser bounds and literal HTML/URL fallback. Existing 400-character prompt/16KiB quiz/schema/message caps unchanged. Three parser/schema/pinned-domain and one author/learner EN/VI browser fixture authored; exact-head CI pending. Original grammar is not provider HTML/import/editor equivalence; broader rich-text parity remains NOT VERIFIED. Latest-quiz migration/award/reference/production/audit gaps stay OPEN.

## One-criterion awards and custom units (PR #114)
Optional complete-one-configured-criterion policy alongside existing target-plus-required and ongoing rules; pending/rejected/partial evidence gives no completion. Bounded original singular/plural quantity labels render literally in progress and synthetic certificate text/print, with no unit conversion/accreditation claim. Editor disables incompatible required/target settings; immutable prior versions and current ACL/CAS/audit/receipt bounds preserved. Five domain/reopen and one EN/VI browser fixture authored; exact-head CI pending. Reference grouping/required semantics, actual nested credit accumulation, primary assessor reassignment/crossportal/commercial/production audits remain OPEN.


## Primary assessor assignment (PR #115)
Optional pinned primary policy, explicit admin assignment/reassignment to existing delegated active same-tenant assessor, live queue/file/decision ACL and version CAS. Own in-app notices have human acknowledgment and omit revoked record identity; no external messages or official grading from assignment. Eight domain/file/nested/reopen/rollback regressions and one EN/VI browser fixture authored; exact-head CI pending. Original bounded profile; provider notifications/crossportal/retention/manual audits remain OPEN.


## Actual child award quantities (PR #116)
Optional identical-unit child-only quantity mode accumulates actual partial accepted child credits, counts greatest alternative once and independently requires child completion for required criteria. Immutable pins, legacy fixed criteria and graph/capacity bounds retained. Six domain/alternative/ongoing/reopen and one actual EN/VI browser fixture authored; exact-head CI pending. Reference/provider/crossportal/manual audits remain OPEN.


## Explicit latest objective quiz upgrade (PR #117)
Optional human-reviewed quiz-only successor for unfinished self-directed objective courses with identical nonquiz content. New answers reset, identical lessons retained, old immutable responses/results preserved and withdrawn from new official writes. Five domain/CAS/reopen and one EN/VI browser fixture authored; exact-head CI pending. Assigned/essay/event/submission/nonquiz migrations remain OPEN. No automatic upgrade or official progress manufacture.


## Server certificate PDF (PR #118)
Authenticated read-only original course/award PDF from authoritative own completed records, actual embedded-font Vietnamese text extraction and literal markup; private no-store attachment, no active PDF content. Explicit production font configuration and bounded Latin/Vietnamese profile; unsupported scripts/missing fonts retain text/browser exports. Five font/PDF reader/HTTP/config tests and one actual EN/VI browser download fixture authored; exact-head CI pending. Accreditation, PDF/A/tagged-PDF and manual accessibility/provider/production deployment audits remain NOT VERIFIED.


## Reviewed original collection configuration sharing (PR #119)
Two explicit administrators offer/review one published original configuration; receiver maps current authorized local references and creates an author-private draft. No media/licenses/users/history/groups/assessor grants/publication transfer. Current source/destination authority, version CAS, expiry, redacted audit/counterpart revisions and definition withholding on revocation. Seven domain/live-rights/HTTP/reopen regressions and one actual EN/VI two-admin browser fixture authored; exact-head CI pending. Live/provider crossportal equivalence, retention/invitation/user synchronization/production audits remain OPEN/NOT VERIFIED.


## Verified continuation through #119; #120 candidate
All eight workflow jobs passed at the following exact heads. These are original scoped capabilities, not full reference parity. Historical #64 native failure remains FAIL.

| PR | Exact verified head | Scoped addition |
|---|---|---|
| #114 | 7876b199ecb6d7743370cbd7c4fffce0f69a17c5 | One-criterion completion and custom units |
| #115 | c449e19e326504a71cacea02af45de697df13d55 | Human primary assessor assignment/current evidence rights |
| #116 | f85978a6348d4d1b29eb8d39f3a8e1a603785cf7 | Actual nested earned quantities |
| #117 | 5aec03b973beb5f9ebf113533a94b25b97c999e0 | Explicit unfinished self-directed objective-quiz restart |
| #118 | eb25f20e8e09412f6ea3baae67d3d9808d964f9a | Authenticated original EN/VI server PDF |
| #119 | 06827902edd75d000a8f6026be3a7ce4395c97d3 | Two-admin review of original cross-tenant collection configuration |

#120 (ADR-061) adds 522 exact known human diagnostic translations and unknown-write-outcome guidance; all eight jobs passed at fb795562360c4b77fb7f510bc9c3aef7b2b3207a (run 37539891720), 289 domain / 53 dev + 53 built-browser journeys. Dynamic/unknown strings remain original. Bridge wire is unchanged. G16 remains OPEN for exhaustive runtime and professional linguistic validation. G06 remains OPEN for assigned/cycle/essay/nonquiz version migration. G08 remains OPEN for exact reference grouping/required semantics and recertification. G04 remains OPEN for cross-portal resources, licensing, users and retention. G14 original local PDF is tested at #118; accreditation/PDF/A/tagged/reference equivalence remain NOT VERIFIED. Semantic/model-quality and full standards-conformance validation remain OPEN, alongside named external dependencies.


## #121 coordinated direct-assignment objective quiz restart candidate
ADR-062: separate current coordinator offer and addressed learner confirmation; pinned prior history preserved, due date/assigner copied, identical lessons retained and answers reset in a new successor. Exact-head CI PENDING. G06 remains OPEN for cycle/essay/submission/nonquiz changes, expired-offer renewal and exact reference migration semantics. No model may offer or accept these human-only actions. Migration 037 preserves existing delivery state.


## #122 assignment review lifecycle candidate
ADR-063 closes the bounded internal expired/cancelled same-version review renewal gap left in ADR-062: explicit latest-predecessor review, human cancellation, preserved historical records, no automatic replay or official completion changes. Migration 038 is tested from actual 037 records. CI PENDING; G06 remains OPEN for cycle/essay/submission/nonquiz and exact reference migration semantics.


## #123 authenticated original own-transcript server PDF candidate
ADR-064: current own-ledger snapshot, bounded multi-page PDF with Latin/Vietnamese trusted font, epoch/owner/no-store checks and guarded real download. Existing CSV/browser-print export remains available. Exact-head CI PENDING. G10 original PDF is implemented but reference layout/production font and unrestricted admin PDF remain NOT VERIFIED/OPEN; G14 accreditation/PDF/A/tagged conformance remains NOT VERIFIED.


## #124 scoped original administrator/direct-report server PDF candidate
ADR-065: the four filtered/all-within-current-access × visible/all columns export modes use the original authoritative report snapshot and current roles/relationship/tenant checks, with CSRF/epoch guarded real downloads. CI PENDING. This closes the bounded internal admin server-download gap; document limits, production font, reference layout/PDF conformance and real delivery remain OPEN/NOT VERIFIED.


## #125 original quality calibration candidate
ADR-066 supplies 12 original bounded discovery/practice/report/group/curation cases and offline structured-recording evaluation, with exact hashes, missing-case accounting, negative calibration and redacted output. CI PENDING. Actual Lime/Mango inference, independent human quality, production traces and broad relevance/reference parity remain NOT RUN/NOT VERIFIED. A synthetic checked profile cannot make any model-quality row PASS. No credentials/provider calls or official mutations occur.


## #126 reviewed fresh latest self-directed course candidate
ADR-067 implements a human-only full-change fresh restart, including resolved essay/submission/event formats; no lesson/answer/result/attendance/timer progress is copied. Pending human assessment and booked events explicitly block, preserving official work. CI PENDING. G06 original self-directed full-change restart is implemented; assigned/cycle full-change and exact reference/reset/recertification semantics remain OPEN. Original objective-only retention remains a distinct explicit choice.


## #127 reviewed full direct-assignment candidate
ADR-068/Migration 039 adds an immutable reviewed mode and exact-mode learner acceptance; full changes start from zero, preserving due/assigner and prior official history. New or existing pending assessment/bookings gate both humans. Legacy objective-only calls/receipts retain their mode. CI PENDING. G06 original self-directed and direct-assigned full-change restarts are implemented; cycles and exact reference/reset/recertification remain OPEN.

## #128 reviewed original root course-cycle candidate
ADR-069/Migration 040 provides separately confirmed objective/full-course version changes for one active root course delivery, preserving original cycle/future pins and due/assigner. Scheduler membership/cancellation/completion follows the current pointer and keeps archived ancestors withdrawn. CI PENDING. Original G06 self-directed/direct/root-course-cycle modes are implemented candidates; award-cycle/reference/reset/recertification semantics remain OPEN/NOT VERIFIED.

## #129 pinned original standalone item award proof candidate
ADR-070 adds exact versioned item alternatives and derives only real human-confirmed reading under current rights. Required/elective/ongoing/one-item/nested rules and cycle freshness remain enforced, with no assessment grade inferred. CI PENDING. Fresh same-version standalone retakes for recurring awards, exact reference/item assessment/reset/recertification and external-learning availability remain OPEN/NOT VERIFIED.

## #130 fresh original same-version standalone reading candidate
ADR-071/Migration 041 adds a separately confirmed new reading record with no copied completion/time/proof, preserving original IDs/history/FKs. Ordinary tracking resumes the current successor; current rights and exact-source receipts remain enforced. Real new confirmation can satisfy a later award cycle's chronological freshness policy. CI PENDING. Exact reference item assessment/accreditation/reset/recertification semantics remain OPEN/NOT VERIFIED.


## #131 exact course award proof candidate
ADR-072 closes the internal course-ID-only proof defect: pinned course version, own completed authoritative ledger, active learner, pinned/current audiences and existing cycle freshness are required. Four real domain regressions authored; exact-head CI PENDING. Existing original course/award history is preserved. G08 reference equivalence/recertification and external dependencies remain OPEN/NOT VERIFIED.


## #132 authorized exact award course opening candidate
ADR-073 adds live pinned/current audience checks before returning existing enrollment or receipt, exact newest active same-cycle version, conflict/mismatch human diagnostics and visible course pins. Three domain and one EN/VI browser regressions authored; exact-head CI PENDING. Multiple explicit nested pins, completed-course requalification and award-cycle child version migration remain OPEN; no implicit reset or copied progress.


## G05/G10/G14/G18 SCORM engine expansion (#133)

#144 / ADR-195 corrects waived results, 1.0.x version acceptance, client
statement properties, UTC timestamp forms, MIME framing and XSD-valid course
structures against the published texts. External conformance suites, Alternate
Request Syntax and production remain open.

#144 / ADR-194 adds validated allowed Agent/Group/SubStatement/StatementRef
objects, atomic scoped references, recursive per-filter Statement queries and
ISO duration metadata. Exact/ids/canonical work inside nested objects; defined
AU rules and official completion gates retain their existing authority. The
remote browser combines a SubStatement with raw attachment transport. Exhaustive
external standards/partner/platform/production evidence remains open.

#144 / ADR-193 adds bounded raw multipart Statement attachments with verified
SHA-2, exact binary bytes, registration-bound immutable storage, conditional
JSON/fileUrl transport, deduplication and transactional quota/audit protection.
The actual remote browser round-trip uses the same scoped CORS/Basic credential.
Broader allowed objects and exhaustive external conformance/production remain open.

#144 / ADR-192 adds exact cmi5 course/item enrollment proofs with immutable
package/policy pins and shared live prerequisite/audience/award/cycle/retake
resolution. Accepted Normal termination plus every AU's moveOn gates official
completion; permitted human waivers remain distinct from reported outcomes.
Course quiz/certificate rules are preserved. The built enrolled journey issues
one package proof before the real quiz certificate. Partner mappings, exhaustive
LRS/cmi5 and external production/platform evidence remain open.

#144 / ADR-191 adds human administrative waivers with explicit reason/confirmation,
CAS/receipt/audit rollback, dedicated capability-free LMS sessions and durable
learner reports. Waived AUs reopen in Review mode within the registration, and
retain distinct reported completion/pass/score. This does not grant official
credit or close external conformance/production gates.

#144 / ADR-190 adds scoped Statement filters, stored-time ordering and snapshot
pagination, exact/ids/canonical language-selected formats, validated Activity
and interaction metadata and HTTP consistency headers. General document/query
timestamps accept offsets; cmi5 source timestamps remain UTC. Multipart/object
and exhaustive conformance, official bindings and production are subsequent work.

#144 / ADR-189 adds byte-preserving binary/JSON State and scoped Agent/Activity
Profiles, cross-registration document scopes, scoped Person/Activity metadata,
SHA-1 ETags, HEAD/conditional writes and JSON POST merge. Populated schema-52
State migrates without losing registration identity. Actual browser CORS checks
include binary Profile bytes and exposed ETag/304. Statement interoperability,
official bindings and external production/conformance remain subsequent work.

#144 / ADR-188 adds remote AU launch from reviewed immutable XML/ZIP metadata.
Server-configured exact origins and per-session CORS/fetch/Basic authorization
prevent cross-origin credential reuse; current configuration revocation closes
existing capabilities. A real browser AU at a separate origin initializes,
reports results and terminates into its scoped Pear report. Full LRS, official
bindings, commercial/native and production evidence remain subsequent work.

#144 / ADR-187 supplements independent cmi5 support with immutable standalone XML
and ZIP32/ZIP64 imports, mixed local/remote AU metadata, safe extension positions
and typed export. ZIP64 fixtures pass an independent Python CRC/read check and
the real runtime quotas. Remote execution, general LRS, official bindings and
production/platform conformance remain subsequent work; original SCORM profiles
are unchanged.

Independent cmi5 follow-up #144 / ADR-186 adds `pear-cmi5-quartz-local/1`: reviewed immutable local-AU ZIP import/export, namespace-aware course/block/AU handling, encoded launch and protected LaunchData, single-use fetch/Basic session credentials, defined/allowed xAPI statements with durable UUID reconciliation, JSON State/ETags/preferences, registration/session lifecycle, five moveOn policies and scoped learner/admin results. AUs speak cmi5 directly; the SCORM adapters and restricted ADR-025 client profile remain separate. Results do not grant official Pear credit. [CMI5-ACCEPTANCE.md](CMI5-ACCEPTANCE.md) maps the independent checks and open requirements. Standalone XML/remote/commercial content, full XSD/LRS/cmi5 conformance, official bindings and production remain OPEN/BLOCKED; no external conformance or production gate is closed.

S1–S8 (#134–#141) are merged into main `f7d30b45f968dbaf52199cb35021d7aee6cc5600`, tree `159d24bd1178633d82f15cc7ee34bcf89538bf7e`; [main acceptance 37675973833](https://github.com/and1truong/orchad/actions/runs/37675973833) passed all eight jobs. Integrated pre-merge evidence at the same tree includes 445 domain tests, 90 dev + 90 built journeys, actual unpacked Lime SCORM 1/1 and real Linux Tauri/WebKit SCORM 9/9. See ADR-075–082 and SCORM-SUPPORT-MATRIX.md.

G05 now includes immutable multi-file ZIP import/review/publish and isolated reviewed-fixture playback for 1.2/2004 editions 2–4. G10 includes transactional accepted per-SCO evidence, durable resume/time/navigation and exact course/module/standalone/nested-award/version/cycle bindings. G14 integrates published completion/pass policy with existing quiz and certificate rules; practice/preview stays unofficial and credentials remain synthetic. G18 includes edition-aware runtime adapters and a tested sequencing profile; the legacy inline profile and xAPI behavior are separate. The successor CAM slice adds manifest-local collections/IDRef with whole-group overrides (ADR-083). This entry supplements historical rows; it does not close their gaps.

OPEN: missing semantics in #133 checklist B; exhaustive standards/reference/commercial interoperability; actual additional OS/mobile and native Side Panel; production credentialless isolation, strict egress, scanning/storage/privacy/archival/retention and load/recovery acceptance. Full SCORM/LRS/cmi5, provider/partner, issuer/accreditation and unrelated #49 parity gates remain open.

SCORM calendar delivery successor (ADR-088) enforces bounded explicit-timezone begin/end windows using the trusted host clock, including stale client navigation rollback and snapshot reconstruction across 2004 editions 2–4. It does not close duration, selection/global/shared-data, production or full conformance gaps.

The fourth-edition local shared-data successor (ADR-089) adds mapped read/write stores, durable transactional deltas/receipts, retake preservation and current-SCO backing-state redaction. System-global shared data and objectives remain open, alongside other #133 code/conformance/deployment gaps.

System shared-data successor (ADR-090) admits fourth-edition default/global shared-data maps with persistent tenant/learner working stores and current-SCO permissions. Schema-49 migration, concurrency/receipt, capacity, revocation, reopen/backup and unofficial-isolation evidence supplement G05/G10/G14/G18. System-global objectives, remaining semantics and full interoperability/production gates remain open.


SCORM #133 / ADR-091 supplements G05/G10/G14/G18 with tenant/learner system objective persistence, cross-package prerequisites and local/system/unofficial scope separation. Inherited objective state does not create course/award completion proof; these capability supplements do not close external reference/platform/conformance/production gates.

SCORM #133 / ADR-092 supplements G05/G10/G14/G18 with host-owned selected pool/order, selected-subtree proof and explicit pinned behavior provenance. Presentation-hidden/zero-weight SCOs remain required when selected; disabled/uncompleted selected SCOs cannot produce proof. Static eligible menus do not spend a random choice; actual host delivery/authorization stays authoritative.

SCORM ADR-098/099 supplement G05/G10/G14/G18 with shared browser/server textual
pattern validation and last-value session-time replacement. Earlier sessions and
initial total_time remain fixed; receipt retry, rollback and actual DB reopen
preserve authority. Reported time remains distinct from trusted host duration
and official completion proof. Full URI/response/lifecycle/error/time/sequence
conformance, licensed reference/commercial evidence, additional actual platforms
and production egress/scanning/retention/load/DR remain OPEN/BLOCKED.


## G13 original reviewed SSO invitations (ADR-103)

Additive schema 51 and human-only invitation review/send/revoke/expiry/reissue
connect provisioned accounts to the existing signed, browser-bound OIDC flow.
Only the exact admin-reviewed issuer subject can accept; live admin/account
auth versions, duplicate identity constraints, callback authority and atomic
audit/session/mapping checks preserve original learning. Optional HTTPS mail
relay has explicit addressed confirmation, stable retry keys and bounded failure
handling; no default email provider or automatic recipient delivery is enabled.
EN/VI mobile-width built-browser and real loopback HTTP/OIDC/mail evidence are
original profile evidence. Public Go1 expiry guidance is inconsistent, so Pear's
1–30-day reviewed expiry is not exact-reference acceptance. Bulk/automatic
welcome notifications, password/cross-portal onboarding, actual authorized IdP
and mailbox delivery remain OPEN/NOT VERIFIED; G13 and M1/M6 are not closed.
See ADR-103 and invitations tests.
