#!/usr/bin/env node

// Hyperstack safety-check hook
// Runs before Bash tool execution. Warns on destructive commands.
// Exit 0 = allow, exit 2 = block with message.

import { readFileSync } from "fs";

const DESTRUCTIVE_PATTERNS = [
  { pattern: /rm\s+(-[a-zA-Z]*r[a-zA-Z]*\s|--recursive)/, label: "recursive delete" },
  { pattern: /git\s+push\s+(-[a-zA-Z]*f[a-zA-Z]*|--force)/, label: "force push" },
  { pattern: /git\s+reset\s+--hard/, label: "hard reset" },
  { pattern: /git\s+clean\s+-[a-zA-Z]*f/, label: "clean untracked files" },
  { pattern: /git\s+branch\s+-D\s/, label: "force delete branch" },
  { pattern: /DROP\s+(TABLE|DATABASE)/i, label: "drop database object" },
  { pattern: /TRUNCATE\s+/i, label: "truncate table" },
  { pattern: /curl\s.*\|\s*(ba)?sh/, label: "piped script execution" },
  { pattern: /chmod\s+777/, label: "world-writable permissions" },
  { pattern: /npm\s+publish/, label: "package publish" },
  { pattern: /pip\s+upload/, label: "package upload" },
];

try {
  const input = process.argv[2] || readFileSync("/dev/stdin", "utf8");
  const parsed = JSON.parse(input);
  const command = parsed.command || "";

  for (const { pattern, label } of DESTRUCTIVE_PATTERNS) {
    if (pattern.test(command)) {
      console.error(`HYPERSTACK SAFETY: Detected ${label} in command: ${command}`);
      // Exit 0 still — we warn but don't block. The LLM sees the warning.
      // Change to process.exit(2) to hard-block.
      process.exit(0);
    }
  }

  process.exit(0);
} catch {
  // Don't block on parse errors
  process.exit(0);
}
