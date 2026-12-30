# cmi5 acceptance — #144

ADR-195 fixes rules Pear broke when read against cmi5 Quartz, its XSD and xAPI
1.0.3: waived results, 1.0.x version headers, client version/stored/authority,
UTC timestamp forms, null result, MIME framing and XSD-valid course structures.
Local evidence: 53 cmi5 cases, build/typecheck/vendor and seven built Chromium
journeys PASS; the full Pear regression was not rerun (only cmi5 sources changed).
Alternate Request Syntax, the ADL/CATAPULT suites and the gates below stay open.

ADR-194 adds validated Agent/Group/StatementRef/SubStatement allowed objects,
scoped recursive reference filtering and general ISO duration metadata. Outer
cmi5 identity/context/lifecycle and defined AU/outcome rules remain enforced;
nested results cannot grant credit. Local evidence: 47 cmi5 cases, seven built
journeys and build/typecheck/vendor PASS. Schema-55 regression: all 1,135 existing
Pear cases PASS, zero failed/cancelled/skipped. The remote browser exchanges a
SubStatement plus raw attachment. Exhaustive corpus, MIME variants, licensed/
native/platform, partner and production acceptance remain open.

ADR-193 adds scoped raw multipart POST/PUT/GET attachments, SHA-256/384/512,
immutable registration-bound bytes, JSON fileUrl metadata, quota/dedup/retry and
atomic rollback. Local evidence: 43 cmi5 cases, seven built journeys (including
actual remote browser MIME/CORS/bytes) and build/typecheck/vendor PASS. The
bounded MIME profile and remaining conformance limits are documented in ADR-193;
broader allowed statement objects remain the next implementation slice.

ADR-192 adds exact cmi5 lesson/item enrollment bindings, immutable published
package/policy pins and completion proofs, shared live prerequisite/audience/
award/cycle/successor checks, transactional official ledger projection and a
built enrolled player. Practice and Review stay unofficial. Waivers require the
authored opt-in policy; otherwise the API rejects them. Local evidence: 39 cmi5
cases, seven built journeys, build/typecheck/vendor and all 1,135 existing Pear
cases PASS. The actual browser still requires the Pear quiz after both AUs before
issuing a certificate. External partner/conformance/production remain open.

ADR-191 adds confirmed administrative AU waivers, dedicated capability-free LMS
sessions, required reason evidence, atomic audit/receipt/revocation/rollup and a
built admin/learner Review journey. Waivers remain distinct from AU completion,
pass and official credit. Local evidence: 29 cmi5 cases, six built journeys and
build/typecheck/vendor PASS. Official bindings and external gates remain open.

ADR-190 adds stored-time Statement filters, default reverse/explicit ascending
order, stable filtered snapshot pagination and exact/ids/canonical formats with
Accept-Language. Activity/interaction/context metadata is validated before atomic
acceptance; Consistent-Through/Last-Modified are exposed. Document/query timestamps
also accept explicit offsets. Local evidence: 26 cmi5 cases, five built journeys
and build/typecheck/vendor PASS. Schema-53 predecessor regression: all 1,135
existing Pear cases PASS, zero failed/cancelled/skipped, concurrency 2. Multipart
attachments, broader allowed objects and exhaustive grammar remain subsequent
implementation work; no full LRS/cmi5/production gate is closed.

ADR-189 adds binary and JSON State (with/without registration), general Agent
and Activity Profiles, scoped Person/Activity metadata, byte-exact SHA-1 ETags,
HEAD/conditional reads/writes, shallow JSON POST and durable schema-53 migration.
23 cmi5 cases and five built Chromium journeys PASS locally; the remote AU also
round-trips binary Profile bytes and ETag/304 through actual browser CORS.
State timestamps in this slice accept UTC. Broader Statement interoperability,
official bindings and external conformance/production remain subsequent work.

ADR-188 adds actual remote-AU launch with exact server-reviewed origins,
session-bound fetch/Basic CORS, constrained preflight, live config revocation and
retained evidence. `cmi5-remote.test.ts` and the actual two-origin browser AU
journey supplement packaging evidence: 18 cmi5 cases and five built journeys
PASS locally. Public deployment/commercial/native evidence remains separate.

ADR-187 adds standalone XML import/export and mixed local/remote AU metadata,
plus independently checked ZIP64 fixtures. Remote launch is deliberately handled
in its successor, with reviewed origin configuration and session CORS. New
evidence is `cmi5-packaging.test.ts` and the built standalone-XML browser case.
Original ADR-186 scope/evidence below is retained as historical baseline.

Profile: `pear-cmi5-quartz-local/1`, Quartz 1st Edition, xAPI 1.0.3. This evidence
belongs to cmi5; ADR-025 xAPI and #133 SCORM evidence do not close its gates.

| Requirement | Implemented evidence | Remaining gate |
| --- | --- | --- |
| Import, review and export | `cmi5.test.ts`: immutable/quarantined ZIP, exact SHA-256, tenant/role/CAS/receipt/audit checks; browser admin import/review/original ZIP export/revoke | Standalone XML, remote resources, certified ZIP64/reference fixtures; malware scanning and rights/account verification |
| Course structure | Namespace-aware local profile, nested blocks/objectives, unique publisher IDs, localized metadata, score/moveOn/launch metadata; 1,001 AUs import, final AU pagination and runtime test | Full XSD/IRI/vendor-extension/reference corpus |
| Launch | Encoded endpoint/fetch/actor/registration/activityId, original query/fragment, separate activity IDs, protected LaunchData and persisted launched statement; built iframe and OwnWindow journeys | External/non-browser content, reviewed HTTPS hosting and production isolation |
| Credentials | One-use POST fetch, Basic session token, live browser/account/tenant/version scope, expiry/logout/revoke/restart negatives | Production credentials, commercial entitlement and external host/account acceptance |
| State/preferences | JSON State and ETags, read-only LaunchData and Agent preferences; AU bookmark save/relaunch/restore in actual browser | Full binary State, Activity Profile and general LRS APIs |
| Statements/lifecycle | Defined/allowed separation; atomic UUID retry/conflict/batches, strict unique JSON, source timestamps, initialized/terminated/abandoned, terminal grace, registration-wide outcome validation; actual server-saved/lost-ACK retry | Exhaustive xAPI objects/query/result/attachment/conformance corpus and administrative waiver UI |
| Results and reconciliation | All five moveOn policies, block/course satisfied statements, separate reported completion/pass/score/duration, own/admin reports and paginated retained statement evidence | Official course/award bindings, partner mappings, production reporting/retention/DR |
| Isolation | Cookie-free separate hostname, Host/Origin/version checks, same-origin CSP, live capability invalidation; no official/xAPI/SCORM ledger writes | Strict production egress/credentialless enforcement; actual native, Safari and mobile platforms |

Run from `pear` after installing dependencies:

```sh
npm run test:cmi5
npm run build
npm run test:cmi5:browser
```

`test:cmi5` runs with Node test isolation disabled to expose every case and its
failure rather than only a subprocess summary. Browser tests use the built Pear
UI and a self-authored AU that speaks cmi5/xAPI directly, without a Pear content
shim. They own ports 4392–4397; default Playwright configuration also starts its
normal development/built lane server. Session close/relaunch uses keyboard
activation, while import/review/start/AU interactions use mouse activation.
CI runs the domain lane explicitly and includes all three browser cases in both
normal and built Pear acceptance. Screenshots/traces are in the existing Pear
artifact upload, under `artifacts/cmi5` and `test-results`.

For an explicit loopback demo, use Pear at `http://127.0.0.1:4314`:

```sh
PEAR_CMI5_CONTENT_ORIGIN=http://localhost:4316 npm run dev
```

Administration → cmi5 imports/review; Imported packages → learner activities,
saved registrations and results. Starting an AU without a registration creates
a new enrollment/retake; Resume preserves a saved registration. Results remain
separate from Pear official grades/certificates. Original bytes are retained for
admin export. State and evidence survive process restart. Backups contain State,
provenance and statements; ordinary browser-session revocation also revokes cmi5
credentials. Production retention/restore/load acceptance is not claimed.

Authenticated retained evidence API:
`GET /api/cmi5/registrations/:id/statements?after=0&limit=20`, with
`admin=true` for a same-tenant content administrator. `nextAfter` is the next
cursor. This endpoint does not reuse expired AU Basic credentials.

Full conformance, commercial/reference interoperability and production remain
OPEN. Keep #144 and #49 G18 open; do not infer readiness from the SCORM matrix.

Local verification (2026-10-12): 12 cmi5 cases and all three built Chromium 151
journeys PASS; build/typecheck/vendor PASS. The surrounding xAPI/HTTP/session/
SCORM-package lane passed 38 cases. After the schema fixture correction, the
cmi5/migration/authoring/invitation/SCORM learning lane passed all 60 cases.
The first complete Pear run was 1,131 PASS / 4 FAIL because old downgrade fixtures
left new cmi5 tables present; those failures are corrected by removing both
schema-52 tables and its marker before the real upgrade. The corrected complete
Pear run passed all 1,135 existing cases, with no failed, cancelled or skipped
cases (Node test concurrency 2); the independent cmi5 lane passed all 12 cases.
Exact-head remote CI remains pending; earlier failed runs
are not clean acceptance. Local Playwright 1.63/Chromium 151 mouse navigation
after iframe interaction did not issue requests on two parent controls; their
keyboard activation is the final tested journey. This is not native/platform
conformance evidence.
