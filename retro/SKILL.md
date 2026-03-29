# /retro — Retrospective & Pattern Extraction

Session retrospective that reviews what happened and extracts reusable patterns into persistent memory.

## When to Use
- At the end of a significant work session
- After shipping a feature or fixing a complex bug
- After any session where you learned something new about the codebase
- Periodically (weekly) to capture accumulated knowledge

## Process

### Step 1: Gather Data

Collect information about the session:

1. **Git log** — What commits were made? `git log --oneline -20`
2. **Files changed** — What was touched? `git diff --stat HEAD~N`
3. **What was the goal?** — Summarize from conversation context
4. **What happened?** — Did it go smoothly? Any detours or surprises?

### Step 2: Analyze

Produce a retrospective:

```markdown
## Session Retrospective

### Goal
What we set out to do.

### Outcome
What actually happened. Ship / partial / blocked.

### What Went Well
- Specific things that worked (tools, patterns, approaches)

### What Was Hard
- Specific friction points, unexpected issues, dead ends

### Time Sinks
- Anything that took disproportionately long and why

### Surprises
- Things about the codebase, tools, or problem that were unexpected
```

### Step 3: Extract Patterns

For each lesson learned, decide if it's worth persisting:

**Worth saving:**
- Debugging techniques that worked for this codebase
- Codebase conventions not documented elsewhere
- Common pitfalls and their solutions
- Architecture decisions and their rationale
- Tool configurations that work well

**NOT worth saving:**
- Session-specific context (task details, temporary state)
- Things already in CLAUDE.md or README
- Speculative conclusions from a single observation

### Step 4: Persist to Memory

For each pattern worth saving, write it to the project's auto-memory:

1. Read existing memory files to avoid duplicates
2. Add new patterns to the appropriate topic file
3. Keep entries concise — 2-3 lines per pattern
4. Link to source files when referencing specific code

Format:
```markdown
## [Topic]
- **Pattern name**: Brief description of what to do/avoid
  - Context: When this applies
  - Source: Where this was discovered (file, session date)
```

### Step 5: Report

Present the retrospective and extracted patterns to the user:
```
## Retro Summary
- Session goal: [goal]
- Outcome: [outcome]
- Patterns saved: N new entries
- Memory files updated: [list]
```

## Rules

- ALWAYS read existing memory before writing — avoid duplicates
- Keep pattern descriptions actionable, not narrative
- Only save things confirmed across the session, not speculations
- If memory files are getting long, consolidate related entries
- Ask the user before saving anything they might consider sensitive

## Model Routing Suggestion
Use **Sonnet** — retrospectives are summarization, not deep reasoning.
