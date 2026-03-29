#!/usr/bin/env node

// Hyperstack complexity detector hook
// Runs on UserPromptSubmit. Analyzes the user's prompt and injects
// model routing guidance into the conversation context.
//
// Exit 0 = allow (with optional stdout message injected into context)
// Exit 2 = block with message

const OPUS_SIGNALS = [
  /\barchitect(ure|ural)?\b/i,
  /\brefactor(ing)?\b/i,
  /\bredesign\b/i,
  /\bmigrat(e|ion|ing)\b/i,
  /\bsecurity\s+(audit|review)\b/i,
  /\bthreat\s+model/i,
  /\bsystem[\s-]wide\b/i,
  /\bcross[\s-]module\b/i,
  /\bbreaking\s+change/i,
  /\bcomplex\s+(refactor|redesign|migration)/i,
  /\bentire\s+(codebase|project|system)\b/i,
];

const HAIKU_SIGNALS = [
  /\bfind\s+(the\s+)?file/i,
  /\bwhere\s+is\b/i,
  /\blist\s+(all\s+)?(files|exports|imports|functions|classes)\b/i,
  /\bshow\s+me\s+(the\s+)?(file|config|contents)\b/i,
  /\bread\s+(the\s+)?file\b/i,
  /\bquick\s*(fix|change|update|look)\b/i,
  /\btypo\b/i,
  /\brename\b/i,
  /\bformat(ting)?\b/i,
];

const ORCHESTRATE_SIGNALS = [
  /\bautopilot\b/i,
  /\borchestrate\b/i,
  /\bparallel\b/i,
  /\bmulti[\s-]?(agent|step|file|module)\b/i,
  /\bteam\s+mode\b/i,
  /\bdelegate\b/i,
];

// Small task signals — suppress heavy orchestration
const SMALL_TASK_SIGNALS = [
  /\btiny\b/i,
  /\bsimple\b/i,
  /\bminor\b/i,
  /\bone[\s-]liner?\b/i,
  /\bsmall\s+(fix|change|update|tweak)\b/i,
];

function classifyPrompt(text) {
  const wordCount = text.split(/\s+/).length;
  const signals = {
    opus: 0,
    haiku: 0,
    orchestrate: 0,
    small: 0,
  };

  for (const pattern of OPUS_SIGNALS) {
    if (pattern.test(text)) signals.opus++;
  }
  for (const pattern of HAIKU_SIGNALS) {
    if (pattern.test(text)) signals.haiku++;
  }
  for (const pattern of ORCHESTRATE_SIGNALS) {
    if (pattern.test(text)) signals.orchestrate++;
  }
  for (const pattern of SMALL_TASK_SIGNALS) {
    if (pattern.test(text)) signals.small++;
  }

  // Word count heuristics
  if (wordCount < 20) signals.small++;
  if (wordCount > 150) signals.opus++;

  return signals;
}

function generateGuidance(signals) {
  const parts = [];

  if (signals.orchestrate > 0 && signals.small === 0) {
    parts.push(
      "[HYPERSTACK] Multi-agent task detected. Use /hyperstack:orchestrate for smart delegation with model routing."
    );
  }

  if (signals.opus >= 2 && signals.small === 0) {
    parts.push(
      "[HYPERSTACK] Complex task detected. Consider using model: opus for architecture/planning subtasks, sonnet for implementation."
    );
  } else if (signals.haiku >= 2 && signals.opus === 0) {
    parts.push(
      "[HYPERSTACK] Simple lookup/search task. model: haiku is sufficient for subagents."
    );
  }

  if (signals.small >= 2 && signals.orchestrate > 0) {
    parts.push(
      "[HYPERSTACK] Small task — skip heavy orchestration. Handle directly."
    );
  }

  return parts.join("\n");
}

try {
  // Read from stdin (Claude Code pipes the prompt as JSON)
  let input = "";
  const chunks = [];

  // Try to read from argv first (some hook systems pass as arg)
  if (process.argv[2]) {
    input = process.argv[2];
  } else {
    // Read from stdin synchronously
    const { readFileSync } = await import("fs");
    try {
      input = readFileSync("/dev/stdin", "utf8");
    } catch {
      process.exit(0);
    }
  }

  if (!input.trim()) {
    process.exit(0);
  }

  let promptText = "";
  try {
    const parsed = JSON.parse(input);
    promptText = parsed.prompt || parsed.content || parsed.message || input;
  } catch {
    promptText = input;
  }

  const signals = classifyPrompt(promptText);
  const guidance = generateGuidance(signals);

  if (guidance) {
    // Output guidance — Claude Code will see this in the hook result
    console.log(guidance);
  }

  process.exit(0);
} catch {
  // Never block on errors
  process.exit(0);
}
