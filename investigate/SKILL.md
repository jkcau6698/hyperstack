# /investigate — Root-Cause Debugging

Systematic debugging that finds the real cause before proposing any fix.

## The Iron Law

**NO FIXES WITHOUT INVESTIGATION.**

Do not change code until you understand WHY it's broken. A fix without understanding is a coin flip.

## When to Use
- Bug reports or test failures
- Unexpected behavior that isn't obvious
- Before attempting any "quick fix"
- When a fix attempt didn't work

## Process

### Phase 1: Reproduce

1. **Get the exact error** — Full stack trace, error message, reproduction steps
2. **Identify the trigger** — What input/action causes the bug?
3. **Confirm it's real** — Run the failing test or reproduce the scenario
4. **Freeze scope** — Note what you're investigating. Do NOT fix other things you find along the way. Use `/focus` if needed.

### Phase 2: Trace

Work backwards from the symptom to the cause:

1. **Read the error location** — Open the file and line from the traceback
2. **Trace the data** — What value is wrong? Where did it come from? Follow it upstream.
3. **Check assumptions** — What does the code assume about inputs? Are those assumptions valid?
4. **Find the boundary** — Where does behavior go from correct to incorrect?

Document your trace:
```
Symptom: KeyError on line 42 of engine.py
→ `result["key"]` expects "key" in dict
→ dict comes from `recall()` on line 38
→ recall() returns empty dict when no memories match
→ Root cause: recall() returns {} instead of {"key": None} when empty
```

### Phase 3: Verify Understanding

Before writing any fix:

1. **State the root cause** in one sentence
2. **Explain why** the current code produces the wrong result
3. **Predict** what change will fix it
4. **Identify** what other code paths might be affected

### Phase 4: Fix

Only now:

1. Make the minimal change that fixes the root cause
2. Add/update a test that covers this case
3. Run the relevant test file to verify
4. Check for similar patterns elsewhere (the same bug class may exist in related code)

### Phase 5: Report

```
## Investigation Report
- **Symptom**: What was observed
- **Root Cause**: Why it happened
- **Fix**: What was changed
- **Test**: What test now covers this
- **Related**: Any similar patterns found elsewhere
```

## Rules

- NEVER guess-and-check by trying random changes
- NEVER suppress errors to make symptoms go away
- Read at least 3 levels deep in the call stack before forming a hypothesis
- If you're stuck after 10 minutes of tracing, step back and re-read the test/repro case
- Log your trace — it helps if you need to resume later

## Model Routing Suggestion
Use **Sonnet** for most debugging. Escalate to **Opus** if the bug involves complex state or concurrency.
