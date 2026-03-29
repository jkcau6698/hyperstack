# /plan — Architecture Planning

Structured engineering planning that produces a clear, actionable specification before any code is written.

## When to Use
- Starting a new feature or significant change
- Unclear requirements that need decomposition
- Multi-file changes where sequencing matters
- Before `/autopilot` on complex tasks

## Process

### Phase 1: Understand (DO NOT SKIP)

1. **Read the codebase** — Search for existing patterns, conventions, and related code before proposing anything new. Use Glob, Grep, and Read tools extensively.
2. **Identify constraints** — What tests exist? What interfaces are public? What would break?
3. **Check for prior art** — Has something similar been attempted? Are there related modules?

### Phase 2: Architecture

Produce a structured plan with these sections:

```markdown
## Goal
One sentence: what are we building and why.

## Approach
Which approach and why. If multiple approaches were considered, list the rejected
alternatives with brief reasons.

## Data Flow
ASCII diagram showing how data moves through the change:
  Input → Module A → Module B → Output

## Files to Change
Ordered list of files, with what changes in each:
1. `path/to/file.py` — Add new method `foo()`, update `bar()` signature
2. `path/to/test.py` — Add tests for `foo()`, update `bar()` tests

## Edge Cases
- What happens when X is empty?
- What if Y fails?
- Concurrency concerns?

## Test Matrix
| Scenario | Input | Expected | Type |
|----------|-------|----------|------|
| Happy path | valid data | success | unit |
| Empty input | None/[] | graceful error | unit |
| Large input | 10K items | completes in <1s | perf |

## Open Questions
Anything that needs user input before proceeding.
```

### Phase 3: Validate

1. **Verify file paths exist** — Glob/Read every file mentioned in the plan
2. **Check interface compatibility** — Will proposed changes break existing callers?
3. **Estimate blast radius** — How many files/tests are affected?
4. **Present to user** — Use Claude Code's plan mode (EnterPlanMode) to get approval

## Rules

- NEVER start implementing during /plan — planning only
- ALWAYS read existing code before proposing changes
- Prefer extending existing patterns over introducing new ones
- Flag any change that touches public interfaces or test fixtures
- If the task is too large for one session, break it into numbered sub-tasks

## Model Routing Suggestion
Use **Opus** for /plan — architecture decisions benefit from deeper reasoning.
