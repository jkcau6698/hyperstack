# /review — Two-Pass Code Review

Staff-engineer-level code review in two passes: first for critical issues, then for improvements.

## When to Use
- Before shipping any non-trivial change
- After `/autopilot` completes a task
- When refactoring or touching shared code
- Periodic codebase health checks

## Process

### Pass 1: CRITICAL (Blockers)

Review ALL changed files for issues that **must be fixed before merge**:

1. **Correctness** — Logic errors, off-by-one, wrong variable, missing return
2. **Security** — Injection, XSS, hardcoded secrets, path traversal, OWASP Top 10
3. **Data loss** — Writes without backups, irreversible operations, missing transactions
4. **Breaking changes** — Public API modifications, removed exports, changed signatures
5. **Race conditions** — Shared state without synchronization, TOCTOU
6. **Error handling** — Unhandled exceptions that crash, swallowed errors that hide bugs

Format each finding as:
```
CRITICAL: [file:line] Short description
  Problem: What's wrong
  Fix: What to do
  Impact: What happens if unfixed
```

### Pass 2: INFORMATIONAL (Improvements)

Review for issues that **improve quality but don't block merge**:

1. **Naming** — Unclear variable/function names, misleading identifiers
2. **Complexity** — Functions doing too much, deep nesting, premature abstraction
3. **Duplication** — Copy-pasted logic that should be extracted
4. **Performance** — O(n²) where O(n) is possible, unnecessary allocations
5. **Test coverage** — Missing edge cases, brittle assertions, untested error paths
6. **Conventions** — Inconsistency with project style, missing type hints

Format each finding as:
```
INFO: [file:line] Short description
  Suggestion: What to improve
  Priority: low|medium
```

### Auto-Fix

After both passes, for each CRITICAL finding:
1. Show the user the finding
2. Propose a specific fix (exact code change)
3. Apply the fix only with user approval

For INFORMATIONAL findings: list them but do NOT auto-fix unless the user requests it.

### Summary

End with a review summary:
```
## Review Summary
- Files reviewed: N
- Critical issues: N (N fixed)
- Informational: N
- Verdict: SHIP IT / NEEDS FIXES / NEEDS RETHINK
```

## Rules

- Review the ACTUAL diff, not just the files — use `git diff` to see what changed
- Check that tests cover the new/changed code paths
- Flag any TODO/FIXME/HACK introduced without a tracking issue
- Never approve code you haven't read
- If you find a security issue, mark it CRITICAL regardless of severity

## Model Routing Suggestion
Use **Sonnet** for standard reviews, **Opus** for security-sensitive or architectural changes.
