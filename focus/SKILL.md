# /focus — Scope Lock

Restricts file edits to a specific set of files or directories. Prevents accidental changes to unrelated code during debugging or focused work.

## When to Use
- Debugging a specific module — don't accidentally "fix" other things
- Working on a PR that should only touch certain files
- Pair with `/investigate` to enforce scope discipline
- When `/autopilot` should be constrained to specific areas

## Activation

The user invokes `/focus` with a scope:

```
/focus apex_rlm/memory/
/focus apex_rlm/query/engine.py apex_rlm/memory/recall.py
/focus tests/
```

Parse the arguments as a list of allowed paths (files or directories).

Respond:
```
FOCUS MODE ACTIVE
━━━━━━━━━━━━━━━━
Edits restricted to:
  - apex_rlm/memory/
  - (any files within this directory)

All other files: READ-ONLY (can read and search, cannot edit)

To change scope: /focus <new paths>
To deactivate: say "focus off" or "unfocus"
```

## Behavior While Active

### Allowed
- Read ANY file in the project (Read, Grep, Glob)
- Edit files WITHIN the focused scope
- Run any bash commands (tests, builds, etc.)
- Create new files WITHIN the focused scope

### Blocked
Before editing any file OUTSIDE the scope, STOP and warn:
```
FOCUS: Attempted edit outside scope
  File: apex_rlm/config.py
  Scope: apex_rlm/memory/

This file is outside your current focus. Options:
1. Skip this edit
2. Expand scope to include this file
3. Deactivate focus mode
```

Wait for user response before proceeding.

### Scope Expansion
If the user says "expand scope" or "add [path]":
```
FOCUS: Scope expanded
  - apex_rlm/memory/ (original)
  - apex_rlm/config.py (added)
```

## Deactivation

When the user says "focus off" or "unfocus":
```
Focus mode deactivated. All files are now editable.
```

## Rules

- Focus mode is SESSION-SCOPED
- Read access is never restricted — you need to read widely to understand context
- If a focused change REQUIRES editing an out-of-scope file, explain why and ask to expand
- Track the scope in your working memory so it survives context compression
