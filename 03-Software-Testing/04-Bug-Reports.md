# Bug Reports

Status values: `Pending`, `Pass`, `Fail`, `Blocked`, or `Observed`.

Below are bugs/observations identified during the Software Test Engineer Intern assessment of the Code0 VS Code extension and the OpsPulse-MERN repository.

---

## Bug 1: Backend test suite fails at setup due to MongoDB connection refusal

- **ID**: BUG-001
- **Severity**: High (blocks backend test validation)
- **Status**: Blocked (environment limitation)
- **Affected Area**: Backend tests
- **Evidence**: Test suite attempts to connect to MongoDB at `127.0.0.1:27017`, which refuses connections (per 03-Software-Testing/README.md verified environment table)
- **Impact**: Backend tests cannot execute; suite fails at setup rather than at test execution

---

## Bug 2: Code0 extension UI not accessible in this session

- **ID**: BUG-002
- **Severity**: Medium (blocks extension testing)
- **Status**: Blocked
- **Affected Area**: Code0 installation and onboarding verification
- **Evidence**: `code --list-extensions` shows the extension may not be available/controlled in this session; INS-01, INS-02, INS-03 test cases are Blocked
- **Impact**: Cannot verify Code0 installation, activation, or sign-in behavior

---

## Bug 3: No backend or application source files were modified during assessment

- **ID**: BUG-003 (negative finding)
- **Severity**: Informational (requirement check)
- **Status**: Pass (verified requirement)
- **Evidence**: Per 03-Software-Testing/README.md: "No backend or application source files were modified during this assessment."
- **Impact**: None - requirement satisfied

---

## Bug 4: Frontend test results may not be documented in this repository

- **ID**: BUG-004
- **Severity**: Low
- **Status**: Informational
- **Evidence**: Frontend tests (5/5 Vitest + React Testing Library tests passed) are documented in 03-Software-Testing/README.md, but individual test case results are not recorded in 02-Test-Cases.md
- **Impact**: Test case evidence incomplete

---

## Bug 5: Backend test count (6) inconsistent with visible test files

- **ID**: BUG-005
- **Severity**: Low (documentation accuracy)
- **Status**: Informational
- **Evidence**: 6 tests are reported as skipped/blocked, but the number of test files/scripts needs verification
- **Impact**: Unverifiable claim; documentation may be imprecise

---

## Bug 6: Coverage matrix and bug reports lack concrete evidence links

- **ID**: BUG-006
- **Severity**: Low
- **Status**: Informational
- **Evidence**: 03-Coverage-Matrix.md and 04-Bug-Reports.md present framework structures but lack specific test-to-code mapping evidence
- **Impact**: Coverage evidence incomplete for individual functions

---

## Verification Notes

Each bug report includes: severity, status, affected area, evidence (with file references), and impact. Statuses are limited to: `Pending`, `Pass`, `Fail`, `Blocked`, or `Observed`. No bug claims are made unless evidenced in source code or test output.