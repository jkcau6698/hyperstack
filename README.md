# Hyperstack

Best-of-breed Claude Code skills combining **gstack** (sprint process) and **oh-my-claudecode** (autonomous execution + smart model routing).

## Install (30 seconds)

```bash
./setup            # Symlinks skills to ~/.claude/skills/hyperstack
./setup --hooks    # Also installs Claude Code hooks (safety + complexity detection)
./setup --uninstall  # Remove
```

Then copy the `CLAUDE.md.template` content into your project's `CLAUDE.md`.

## Skills

| Skill | Role | Default Model | Origin |
|-------|------|---------------|--------|
| `/plan` | Architecture planning with structured output | opus | gstack + OMC |
| `/review` | Two-pass code review (CRITICAL + INFORMATIONAL) | sonnet | gstack |
| `/investigate` | Root-cause debugging — no fixes without investigation | sonnet | gstack |
| `/ship` | Sync, test, commit, push, PR pipeline | sonnet | gstack |
| `/autopilot` | Autonomous execution loop with verify/fix cycles | sonnet (mixed) | OMC |
| `/orchestrate` | **Smart multi-agent delegation with model routing** | opus (coord) | OMC |
| `/guard` | Safety mode: warn before destructive commands | any | gstack |
| `/focus` | Scope lock: restrict edits to specific paths | any | gstack |
| `/retro` | Session retrospective + pattern extraction | sonnet | gstack + OMC |

## Smart Model Routing

The core idea from oh-my-claudecode: **different tasks need different models**. Hyperstack routes automatically:

```
┌──────────────┐     ┌────────────────┐     ┌──────────────┐
│    HAIKU     │     │    SONNET      │     │    OPUS      │
│  (cheapest)  │     │  (balanced)    │     │  (premium)   │
├──────────────┤     ├────────────────┤     ├──────────────┤
│ Find files   │     │ Implement code │     │ Architecture │
│ Read configs │     │ Write tests    │     │ Plan/design  │
│ Simple search│     │ Debug issues   │     │ Security     │
│ List exports │     │ Standard edits │     │ Refactoring  │
│ Rename/format│     │ Code review    │     │ Complex bugs │
└──────────────┘     └────────────────┘     └──────────────┘
         ~60% cheaper           baseline          ~3x cost
```

### How It Works

1. **Skill-level defaults** — Each skill specifies its recommended model tier
2. **Complexity detection hook** — Analyzes your prompt for keywords (architecture, refactor, security → opus; find, rename, typo → haiku)
3. **Orchestrator delegation** — `/orchestrate` decomposes tasks and assigns the optimal model to each subtask
4. **Escalation on failure** — If a subagent fails, retry with a higher model tier before giving up

### Typical Cost Savings

| Workflow | All-Opus | Smart Routing | Savings |
|----------|----------|---------------|---------|
| Feature (plan + implement + test) | $$$$ | $$$ | ~30% |
| Bug fix (investigate + fix + test) | $$$ | $$ | ~40% |
| Codebase exploration | $$ | $ | ~60% |

## Sprint Workflow

Skills flow in sprint order:

```
/plan  →  implement  →  /review  →  /ship
  ↑                        │
  └── /investigate ←───────┘  (if bugs found)
```

For fully autonomous work: `/autopilot` handles the entire loop.

For multi-agent work: `/orchestrate` decomposes and delegates with smart routing.

For safety-critical work: `/guard` + `/focus` before starting.

After shipping: `/retro` to capture learnings.

## Hooks

Two optional hooks (install with `./setup --hooks`):

| Hook | Event | What It Does |
|------|-------|-------------|
| `safety-check.mjs` | PreToolUse (Bash) | Warns on destructive commands (rm -rf, force push, DROP TABLE) |
| `complexity-detector.mjs` | UserPromptSubmit | Detects task complexity from keywords, suggests model routing |

Hooks warn but don't block — they inject guidance into the conversation context.

## Philosophy

1. **Search before building** — Check existing code, docs, and patterns first
2. **No fixes without investigation** — Understand the problem before changing code
3. **Right model for the job** — Don't pay for Opus when Haiku will do
4. **User sovereignty** — AI recommends, user decides
5. **Ship complete things** — Don't leave partial work behind

## Credits

Inspired by:
- [gstack](https://github.com/garrytan/gstack) by Garry Tan — sprint workflow, safety guardrails, two-pass review
- [oh-my-claudecode](https://github.com/yeachan-heo/oh-my-claudecode) by Yeachan Heo — model routing, orchestration, autonomous execution
