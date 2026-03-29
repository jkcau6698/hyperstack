# /ship — Ship Pipeline

Complete shipping workflow: validate, test, commit, push, PR.

## When to Use
- When implementation and review are complete
- After `/review` gives a "SHIP IT" verdict
- To create a clean PR from your working branch

## Process

### Step 1: Pre-flight Checks

Run these in parallel:
1. `git status` — Check for untracked files, unstaged changes
2. `git diff` — Review what will be committed
3. `git log --oneline -5` — Check recent commit style

Abort if:
- There are unrelated changes mixed in (ask user to stash or split)
- There are files that look like secrets (.env, credentials, keys)
- The working tree has merge conflicts

### Step 2: Run Tests

```bash
# Run the project's test suite
# Adapt command to project (pytest, npm test, cargo test, etc.)
```

- If tests PASS: proceed
- If tests FAIL with NEW failures: stop and report. Do NOT ship broken code.
- If tests FAIL with KNOWN pre-existing failures only: proceed (note them in PR)

### Step 3: Commit

1. Stage relevant files (prefer specific files over `git add -A`)
2. Write a commit message following the repo's existing convention
3. The message should explain WHY, not just WHAT
4. Include `Co-Authored-By` trailer

### Step 4: Push

1. Check if branch tracks a remote — if not, set upstream
2. Push to remote
3. Verify push succeeded

### Step 5: Create PR

Create a pull request with:
```
## Summary
- Bullet points of what changed and why

## Test Plan
- [ ] Unit tests pass
- [ ] Manual testing done (describe what was tested)
- [ ] Edge cases covered

## Notes
- Any caveats, follow-up work, or known limitations
```

### Step 6: Post-Ship

1. Confirm PR URL is accessible
2. Report final status to user

## Rules

- NEVER force-push to main/master
- NEVER commit .env, credentials, or secrets
- NEVER skip running tests before shipping
- ALWAYS check for merge conflicts with the target branch
- If the PR is large (>500 lines), suggest splitting it
- Ask the user before pushing — they may want to review first

## Model Routing Suggestion
Use **Sonnet** — shipping is process execution, not deep reasoning.
