# PRD Additions

## Personas
1. **New contributor:** needs orientation to a repository and safe next steps.
2. **Senior engineer:** needs precise cross-file traces and change-impact analysis.
3. **QA engineer:** needs evidence, repeatable prompts, and versioned results.
4. **Tech lead:** needs onboarding and investigation governance across a team.

## User stories
- As a new contributor, I want a repository overview so I can identify entry points and tests.
- As an engineer, I want cited answers so I can verify conclusions.
- As an engineer, I want to trace a request end-to-end so I can assess dependencies.
- As a QA engineer, I want repeatable test prompts so I can compare behavior across versions.
- As a tech lead, I want index status so I know whether answers reflect the current branch.
- As a user, I want clear workspace errors so I do not receive fabricated repository facts.

## Primary flow
1. Open repository.
2. Code0 detects workspace and displays branch/index status.
3. Select a template or enter a prompt.
4. Choose repository scope.
5. Review the answer, evidence panel, and assumptions.
6. Open cited files or rerun with a narrower scope.

## Wireframe
```text
┌─────────────────────────────────────────────────────┐
│ Repository: express | branch: main | Indexed 2m ago  │
├───────────────┬─────────────────────────────────────┤
│ Templates     │ Prompt [trace the middleware stack]  │
│ • Overview    │ [Run]                               │
│ • Trace       ├─────────────────────────────────────┤
│ • Impact      │ Answer                               │
│ • Security    │ Evidence: app.js:...; router/*.js    │
│               │ Confidence: Verified                  │
└───────────────┴─────────────────────────────────────┘
```

## Functional requirements
- P0: index active workspace and report status.
- P0: return answer with existing file/symbol citations.
- P0: no repository claims outside indexed scope.
- P1: templates for overview, trace, impact, and dependencies.
- P1: stale-index warning and re-index action.
- P2: team export of prompt, sources, branch, and result.

## Non-functional requirements
- Citation links must resolve to existing repository paths.
- Stale index warning accuracy must be measurable.
- Cross-file answers must identify uncertainty rather than infer hidden sources.
- No source code or prompts should leave the authorized environment beyond configured policy.
- Evidence export must redact secrets and personal data.
