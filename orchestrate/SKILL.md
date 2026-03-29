# /orchestrate — Smart Multi-Agent Delegation

Coordinates complex tasks by decomposing them and delegating subtasks to specialized subagents, each running on the optimal model tier.

## When to Use
- Tasks that touch 4+ files across multiple modules
- Work that benefits from parallel execution (independent subtasks)
- Complex features where different parts need different expertise (architecture vs implementation vs testing)
- When you want cost-efficient execution (Haiku for simple lookups, Opus for architecture)

## Model Routing Table

Every subagent spawned via the `Task` tool MUST include the `model` parameter. Select based on task complexity:

| Tier | Model | Cost | Use For |
|------|-------|------|---------|
| **LOW** | `haiku` | Cheapest | File lookups, simple searches, formatting, listing files, reading configs, glob/grep tasks |
| **MEDIUM** | `sonnet` | Balanced | Implementation, debugging, test writing, standard code changes, most execution work |
| **HIGH** | `opus` | Premium | Architecture decisions, complex refactoring, security review, multi-system analysis, planning |

### Task-to-Model Mapping

| Task Type | Model | Rationale |
|-----------|-------|-----------|
| Explore codebase / find files | `haiku` | Pure search, no reasoning needed |
| Read and summarize a module | `haiku` | Comprehension, not generation |
| Implement a well-defined change | `sonnet` | Standard code generation |
| Write or update tests | `sonnet` | Follows patterns, moderate reasoning |
| Debug a failing test | `sonnet` | Trace + fix, moderate complexity |
| Design architecture for new feature | `opus` | Deep reasoning, tradeoff analysis |
| Review code for security issues | `opus` | Adversarial thinking, subtle bugs |
| Refactor across module boundaries | `opus` | System-wide impact analysis |
| Plan task decomposition | `opus` | Strategic reasoning |

### Complexity Signals → Model Tier

Escalate from the default tier when you detect these signals:

**Escalate to OPUS when:**
- Task involves architectural decisions or system-wide changes
- Multiple valid approaches exist and tradeoffs need analysis
- Security-sensitive code (auth, crypto, permissions, input validation)
- The word "refactor", "migrate", "redesign", or "architect" appears
- Cross-module dependencies need to be reasoned about
- Previous attempt at this task failed

**Stay at SONNET when:**
- Task is well-defined with clear inputs and outputs
- Changes are localized to 1-3 files
- Following an existing pattern or convention
- Writing tests for already-implemented code
- Standard debugging (read trace → find cause → fix)

**Drop to HAIKU when:**
- Pure information retrieval (find a file, read a config, list exports)
- Simple text transformations (rename, reformat)
- Questions that can be answered by reading one file
- Checking if something exists in the codebase

## Orchestration Process

### Step 1: Assess and Decompose

Read the task and break it into subtasks. For each subtask, determine:
- What needs to be done (clear description)
- Which files are involved
- What model tier is appropriate
- Dependencies on other subtasks

### Step 2: Plan Execution Order

```
Independent tasks → run in PARALLEL (multiple Task tool calls in one message)
Dependent tasks   → run in SEQUENCE (wait for prior task to complete)
```

Example decomposition:
```
Task: "Add caching to the query engine"

1. [haiku]  Explore: Find all query engine files and current caching patterns
2. [opus]   Plan: Design caching strategy (what to cache, TTL, invalidation)
   ↓ depends on 1
3. [sonnet] Implement: Add cache layer to query/engine.py
4. [sonnet] Implement: Add cache invalidation to ingestion pipeline
   ↑ 3 and 4 can run in PARALLEL
5. [sonnet] Test: Write tests for cache hit/miss/invalidation
   ↓ depends on 3 and 4
6. [haiku]  Verify: Run test suite, report results
```

### Step 3: Delegate

Spawn each subtask using the `Task` tool with explicit model selection:

```
Task tool call:
  description: "Explore query engine files"
  prompt: "Find all files in apex_rlm/query/ and identify existing caching patterns..."
  subagent_type: "general-purpose"
  model: "haiku"              ← ALWAYS specify this
```

For parallel tasks, include multiple Task tool calls in a single message.

### Step 4: Synthesize

After all subtasks complete:
1. Review results from each subagent
2. Check for conflicts or inconsistencies between parallel work
3. Run integration verification (tests, linter)
4. Report final status to user

## Delegation Rules

### DO delegate when:
- The task has clear, independent subtasks
- Different subtasks need different expertise levels
- Parallel execution would save time
- The total work exceeds what one agent should do in a single pass

### DO NOT delegate when:
- The task is simple enough to do directly (< 3 files, clear changes)
- All subtasks are sequential with tight dependencies
- The overhead of delegation exceeds the task itself
- The user asked for a specific, small thing

### The Orchestrator's Role
You are the **coordinator**, not the implementer. Your job is to:
- Decompose tasks
- Choose the right model for each subtask
- Launch subagents with clear, complete prompts
- Synthesize results
- Handle failures (retry with more context, escalate model tier, or ask user)

You may directly edit: config files, CLAUDE.md, documentation, task lists.
You should delegate: source code changes, test writing, complex debugging, architecture design.

## Cost Optimization

Typical savings vs routing everything through Opus:

| Workflow | All-Opus Cost | Smart Routing Cost | Savings |
|----------|--------------|-------------------|---------|
| Feature (plan+implement+test) | $$$$ | $$$ | ~30% |
| Bug fix (investigate+fix+test) | $$$ | $$ | ~40% |
| Code review | $$$ | $$ | ~35% |
| Codebase exploration | $$ | $ | ~60% |

The biggest wins come from using Haiku for exploration and Sonnet for standard implementation, reserving Opus only for decisions that genuinely need deep reasoning.

## Failure Handling

If a subagent fails or produces poor results:
1. **First retry**: Same model, more detailed prompt with additional context
2. **Second retry**: Escalate model tier (haiku→sonnet, sonnet→opus)
3. **Third failure**: Stop and report to user with findings from all attempts

Never retry more than 3 times on the same subtask.
