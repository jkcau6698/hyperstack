# /guard — Safety Guardrails

Activates protective guardrails for the current session. Use when working near production, shared infrastructure, or irreversible operations.

## When to Use
- Working on production configs or deployment scripts
- Modifying shared databases or infrastructure
- Any session where mistakes are costly to reverse
- Before `/autopilot` on critical systems

## What Guard Mode Does

When `/guard` is activated, apply these rules for the ENTIRE remainder of the session:

### 1. Destructive Command Gate

Before executing ANY of these bash patterns, STOP and ask the user for explicit confirmation:

- `rm -rf` or `rm -r` — Recursive delete
- `git push --force` or `git push -f` — Force push
- `git reset --hard` — Discard all local changes
- `git branch -D` — Force delete branch
- `git checkout .` or `git restore .` — Discard working tree
- `git clean -f` — Delete untracked files
- `DROP TABLE`, `DROP DATABASE`, `TRUNCATE` — Destructive SQL
- `docker rm`, `docker rmi`, `docker system prune` — Container cleanup
- `kill -9`, `pkill` — Process termination
- `chmod 777`, `chmod -R` — Permission changes
- Any command with `sudo`
- Any `curl | sh` or `curl | bash` — Piped execution
- `npm publish`, `pip upload` — Package publishing

Format the confirmation as:
```
GUARD: About to run a destructive command:
  Command: rm -rf /path/to/directory
  Impact: Permanently deletes directory and all contents
  Reversible: NO

Proceed? (requires explicit user approval)
```

### 2. File Modification Awareness

Before editing any file matching these patterns, note it to the user:
- `*.env*`, `*.secret*`, `*.key*` — Secrets
- `Dockerfile*`, `docker-compose*` — Container configs
- `*.yml`, `*.yaml` in `.github/` — CI/CD pipelines
- `Makefile`, `Procfile` — Build/deploy configs
- `*.tf`, `*.tfvars` — Terraform infrastructure

### 3. Git Safety

- Never amend commits that have been pushed
- Never force-push to main/master/release branches
- Always show `git diff` before committing
- Always confirm branch name before pushing

## Activation

When the user invokes `/guard`, respond:

```
GUARD MODE ACTIVE
━━━━━━━━━━━━━━━━
Destructive commands: require confirmation
Sensitive files: flagged before edit
Git operations: safety-checked
Force push: blocked on protected branches

To deactivate, say "guard off".
```

## Deactivation

When the user says "guard off":
```
Guard mode deactivated. Normal operation resumed.
```

## Rules

- Guard mode is SESSION-SCOPED — it stays on until explicitly deactivated
- When in doubt, ask — false positives are cheap, false negatives are expensive
- Do NOT bypass guard checks even if the user seems to be in a hurry
- If the user says "just do it" while guard is on, remind them guard is active and ask once more
