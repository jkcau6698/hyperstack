# Hyperstack

Best-of-breed Claude Code skills combining **gstack** (sprint process) and **oh-my-claudecode** (autonomous execution).

## Install (30 seconds)

```bash
cd ~/.claude/skills 2>/dev/null || mkdir -p ~/.claude/skills && cd ~/.claude/skills
ln -sf "/path/to/hyperstack" hyperstack
```

Or run the setup script:

```bash
./setup
```

Then add this to your project's `CLAUDE.md`:

```markdown
## Hyperstack Skills
Available: /hyperstack:plan, /hyperstack:review, /hyperstack:investigate,
/hyperstack:ship, /hyperstack:autopilot, /hyperstack:guard, /hyperstack:focus,
/hyperstack:retro
```

## Skills

| Skill | Role | Origin |
|-------|------|--------|
| `/plan` | Architecture planning with structured output, test matrices, edge cases | gstack + OMC |
| `/review` | Two-pass code review (CRITICAL + INFORMATIONAL), auto-fix mechanical issues | gstack |
| `/investigate` | Root-cause debugging — no fixes without investigation | gstack |
| `/ship` | Sync, test, commit, push, PR — the full ship pipeline | gstack |
| `/autopilot` | Autonomous execution: decompose → plan → implement → verify → fix loop | OMC |
| `/guard` | Safety mode: warn before destructive commands, require confirmation | gstack |
| `/focus` | Scope lock: restrict edits to specific files/directories | gstack |
| `/retro` | Session retrospective + extract reusable patterns to memory | gstack + OMC |

## Sprint Workflow

The skills are designed to flow in order:

```
/plan  →  implement  →  /review  →  /ship
  ↑                        |
  └── /investigate ←───────┘  (if bugs found)
```

For fully autonomous work: `/autopilot` handles the entire loop.

For safety-critical work: `/guard` + `/focus` before starting.

After shipping: `/retro` to capture learnings.

## Model Routing

Skills suggest optimal model selection:

| Complexity | Model | Use For |
|-----------|-------|---------|
| Low | Haiku | Quick lookups, simple edits, formatting |
| Medium | Sonnet | Standard implementation, debugging, tests |
| High | Opus | Architecture, deep analysis, complex refactors |

## Hooks (Optional)

Copy hooks into your project:

```bash
cp hyperstack/hooks/hooks.json .claude/hooks.json
```

Provides:
- **Pre-compact**: Saves critical state before context compression
- **Safety check**: Warns on destructive bash commands

## Philosophy

1. **Search before building** — Check existing code, docs, and patterns first
2. **No fixes without investigation** — Understand the problem before changing code
3. **User sovereignty** — AI recommends, user decides
4. **Ship complete things** — Don't leave partial work behind

## Credits

Inspired by:
- [gstack](https://github.com/garrytan/gstack) by Garry Tan
- [oh-my-claudecode](https://github.com/yeachan-heo/oh-my-claudecode) by Yeachan Heo
