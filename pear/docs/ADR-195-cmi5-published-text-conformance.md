# ADR-195 — cmi5/xAPI rules checked against the published texts (#144)

Stacked on ADR-194 / #272. A reading of cmi5 Quartz, its CourseStructure.xsd and
xAPI 1.0.3 (Data and Communication) found rules Pear broke. Each fix has a
regression in `tests/cmi5-conformance.test.ts`.

| Rule | Before | Now |
| --- | --- | --- |
| cmi5 9.5.2, 9.5.3, 9.6.2.2: `waived` carries success, completion and the moveOn category | LMS statement had only the reason | All three. Already stored statements are immutable and unchanged |
| Communication 3.3: accept `1.0` and any `1.0.x` version header | Only `1.0.3` | 1.0.x. Missing, older and 1.1+ rejected. About ignores the header |
| Communication 3.3: version header on every response | Missing on early rejections | Set before Host/credential checks |
| Data 2.4.8–2.4.10: client `version`, `stored`, `authority` | Rejected as unknown | `version` must be 1.0.x, is retained (default `1.0.0`) and ignored by retry comparison; `stored`/`authority` validated then overwritten |
| Data 4.5: timestamp precision and UTC spelling | At most 3 fraction digits, `Z` only | Any precision within 40 characters (ordering keeps ms); `+00:00`, `+0000`, `+00`. `-00:00` and non-UTC statement times rejected |
| Data 2.2: no null values | `result: null` accepted | Rejected |
| RFC 2046 5.1.1: preamble, epilogue, delimiter padding; other media type parameters | Rejected | Accepted |
| XSD / cmi5 13.1: optional `langstring/@lang`, trimmed values, `.5` decimals | Rejected | Accepted; `xml:lang` is read when `lang` is absent, otherwise text is `und` and the first untagged string wins |

Stored statements now report version `1.0.0` instead of `1.0.3`, as Data 2.4.10
requires. No schema change.

Statements keep their timestamp text, but cmi5 9.3 ordering compares
milliseconds: two statements within one millisecond count as simultaneous. Data
4.5 allows an LRS to truncate to 3 decimal digits.

Known differences left open:

- Alternate Request Syntax (Communication 1.3), a MUST for a 1.0.3 LRS, is not
  implemented. It moves Authorization into a form body for IE8/9 and needs its
  own security review.
- About still requires the session credential (the specification SHOULD allow
  anonymous access).
- Folded MIME headers, non-UTF-8 course XML, objective references without
  `idref` and non-browser `url` schemes remain unsupported.

This is a reading of the texts, not a run of the ADL or CATAPULT conformance
suites. Licensed/native/platform, partner and production gates stay open.
