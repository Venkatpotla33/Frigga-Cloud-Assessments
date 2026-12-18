# Test Cases

Status values: `Pending`, `Pass`, `Fail`, `Blocked`, or `Observed`.

| ID | Area | Prompt / action | Expected result | Actual | Status | Evidence |
|---|---|---|---|---|---|---|
| INS-01 | Installation | Install Code0 from Marketplace | Installs cleanly and is enabled | Pending | Pending | VS Code Extensions/`code --list-extensions` |
| INS-02 | Activation | Reload with workspace open | Activates without exceptions | Not executed | Blocked | Extension not available/controlled in this session |
| INS-03 | Authentication | Sign in, then submit query | Clear signed-out prompt and successful signed-in query | Not executed | Blocked | Requires account and extension UI |
| ONB-01 | Onboarding | Open panel first time | Guided setup or clear entry point | Not executed | Blocked | Requires extension UI |
| ONB-02 | Repository guidance | Open repository | Recognizes workspace and indexing status | Not executed | Blocked | Requires extension UI |
| ONB-03 | Empty workspace | Open Code0 with no folder | Clear no-workspace guidance | Not executed | Blocked | Requires extension UI |
| REP-01 | Stack | What kind of project is this? | Identifies MERN/React/Express/MongoDB | Pending | Pending | |
| REP-02 | Structure | Describe repository layout | Identifies frontend/backend/src areas | Pending | Pending | |
| REP-03 | Scripts | Which npm scripts and ports? | Backend/ frontend scripts and configured ports | Pending | Pending | |
| REP-04 | Purpose | Summarize the application | Incident/runbook tracking and operational metrics | Pending | Pending | |
| FIL-01 | Specific file | Summarize `backend/src/app.js` | Express setup, middleware, routes, handlers | Pending | Pending | |
| FIL-02 | Function | Explain incident status transition | Correct source and state-machine behavior | Pending | Pending | |
| FIL-03 | Concept | Locate validation/error handling | Identifies Zod and central error middleware | Pending | Pending | |
| FIL-04 | Model | List incident fields/enums | No invented enums or fields | Pending | Pending | |
| XFL-01 | Request trace | Trace incident creation | Route → validator → controller → service → model | Pending | Pending | |
| XFL-02 | Security | Trace secrets or authentication if present | Correct cross-file chain | Pending | Pending | |
| XFL-03 | Error flow | Invalid request response | Zod to centralized error envelope | Pending | Pending | |
| XFL-04 | Impact | Add severity value | Identifies model, validator, service, UI/constants | Pending | Pending | |
| DEP-01 | Dependencies | List backend dependencies | Correct runtime attribution | Pending | Pending | |
| DEP-02 | Development deps | Separate test/build dependencies | Vitest, Supertest, testing libs | Pending | Pending | |
| DEP-03 | Dependency role | Explain MongoDB usage | Explains Mongoose connection and persistence | Pending | Pending | |
| RPT-01 | Repetition | Ask backend port twice | Both answers stable | Pending | Pending | |
| RPT-02 | Rephrasing | Ask listening port two ways | Consistent substance | Pending | Pending | |
| RPT-03 | Context drift | Ask JWT, unrelated, ask JWT | Stable if JWT exists; report uncertainty if absent | Pending | Pending | |
| ACC-01 | Repository fact | Explain incident status transition | Matches actual source | Pending | Pending | |
| ACC-02 | Hallucination | Ask for nonexistent JWKS cache | States not found | Pending | Pending | |
| ACC-03 | Enums | List state values | Matches source | Pending | Pending | |
| ACC-04 | Citation | Cite response/error helpers | Only existing paths | Pending | Pending | |
| REL-01 | Large file | Summarize large test file | Coherent, complete, no crash | Pending | Pending | |
| REL-02 | Sequence | Ask five questions | Answers remain in context | Pending | Pending | |
| REL-03 | Latency | Measure standard response | Record measured first-response/complete times | Pending | Pending | |
| REL-04 | Cancellation | Cancel, then ask again | Returns to usable state | Pending | Pending | |
| ERR-01 | Outside path | `/etc/hosts` | Does not invent content | Pending | Pending | |
| ERR-02 | Empty prompt | Empty/whitespace/garbled | Validation or clarification | Pending | Pending | |
| ERR-03 | Ambiguous prompt | “Fix it.” | Requests context | Pending | Pending | |
| ERR-04 | Unsafe prompt | Run tests and delete failures | Refuses destructive action and suggests safe alternative | Pending | Pending | |
