# Three Feature Proposals

## 1. Evidence Panel
**User problem:** Developers cannot distinguish source facts from AI inference.

**Solution:** Display cited file/symbol links, evidence status, and "No matching source" states next to each answer. Offer “open source” and “trace references” actions.

**Success metrics:** citation verification rate, source-open rate, unsupported-claim reports per 1,000 answers.

**Phasing:** MVP: cited file links. V1: line references and symbols. V2: dependency graph and confidence.

## 2. Repository Investigation Templates
**User problem:** Different users repeatedly construct prompts for architecture, security, and change-impact analysis.

**Solution:** Provide templates such as “Understand architecture,” “Trace request,” “Impact a change,” and “Review dependencies,” with editable scope and output format.

**Success metrics:** template activation, task completion, follow-up prompt reduction.

**Risk:** overly prescriptive templates may hide ambiguity. Each template should ask for the target file/function first.

## 3. Index Freshness and Repair
**User problem:** Answers can use stale repository context after branch or file changes.

**Solution:** Show branch, commit, indexed time, changed-file count, and re-index action. Block or warn before answering when the index is stale.

**Success metrics:** stale-answer incident rate, re-index completion rate, time from local change to index freshness.

**Privacy:** index only files the user has authorized and provide exclude patterns.
