# /autopilot — Autonomous Execution

Fully autonomous implementation loop that takes a task from description to verified completion.

## When to Use
- Well-defined tasks where the goal is clear
- After `/plan` has produced an approved specification
- Multi-step implementation that would be tedious to drive manually
- When you want to step away and let Claude work

## Process

### Phase 1: Expand

Understand the full scope:
1. Read all relevant files
2. Identify every file that needs to change
3. List dependencies between changes (what must happen first)
4. Estimate total steps

Report to user:
```
Autopilot: N files to change, approximately M steps.
Starting Phase 2 (Plan)...
```

### Phase 2: Plan

Create an ordered task list:
```
1. [ ] Update models.py — Add new field to Entity class
2. [ ] Update store.py — Add migration for new column
3. [ ] Update engine.py — Use new field in query logic
4. [ ] Update test_engine.py — Add test for new behavior
5. [ ] Run tests — Verify everything passes
```

Use the TaskCreate tool to track each step.

### Phase 3: Execute

For each task in order:
1. Mark task as in_progress
2. Read the target file
3. Make the change (Edit or Write)
4. Verify the change is syntactically valid (no accidental truncation)
5. Mark task as completed
6. Move to next task

**Key rules during execution:**
- If a step fails, stop and investigate (do NOT continue blind)
- If you discover the plan was wrong, update the plan THEN continue
- Make atomic changes — each step should leave the code in a valid state
- After every 3 steps, do a quick sanity check (run linter or relevant tests)

### Phase 4: Verify

After all tasks complete:
1. Run the full relevant test suite
2. Check for regressions (compare test results before vs after)
3. Review your own changes with a quick self-review:
   - Any hardcoded values that should be config?
   - Any missing error handling on new code paths?
   - Any imports added that aren't used?

### Phase 5: Fix

If verification found issues:
1. For each failure, trace back to which step introduced it
2. Fix the root cause (not symptoms)
3. Re-run verification
4. Repeat until clean

Maximum fix iterations: **3**. If still failing after 3 rounds, stop and report to the user with findings.

### Phase 6: Report

```
## Autopilot Complete
- Tasks: N/N completed
- Tests: PASS/FAIL
- Files changed: list
- Summary: What was done and any notes

Ready for /review and /ship.
```

## Rules

- ALWAYS read files before editing them
- NEVER make changes outside the scope of the task
- Stop after 3 failed fix attempts — escalate to user
- Prefer small, incremental changes over large rewrites
- If a change requires user decision, pause and ask (AskUserQuestion)
- Track progress with TaskCreate/TaskUpdate so the user can see status

## Model Routing Suggestion
Use **Sonnet** for implementation steps. Use **Opus** if individual steps involve complex logic or architecture decisions.
