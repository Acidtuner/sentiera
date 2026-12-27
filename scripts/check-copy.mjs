#!/usr/bin/env node
/**
 * Sentiera copy & metadata consistency check.
 * Wire into package.json as:  "check:copy": "node scripts/check-copy.mjs"
 *
 * Flags retired phrases, positioning drift, doubled <title> suffixes,
 * retired eyebrow tags, and tone regressions across src/, content/, and public/llms.txt.
 * Pass --include-resources to also scan src/lib/resources.ts.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const INCLUDE_RESOURCES = process.argv.includes("--include-resources");

const SCAN_TARGETS = ["src/app", "src/components", "src/lib", "src/middleware.ts", "content", "public/llms.txt"];
const EXTENSIONS = new Set([".ts", ".tsx", ".md", ".json", ".txt"]);

const SKIP_PATHS = new Set([
  "src/app/privacy/page.tsx",
  "src/app/terms/page.tsx",
  "src/app/api",
  "src/app/engagements/page.tsx",
  "src/app/packages/page.tsx",
]);

const BANNED_PATTERNS = [
  {
    id: "venture-studio",
    regex: /\bventure studio\b/i,
    message: 'Retired positioning ("venture studio"). Use "AI-native digital marketing services company that also builds and deploys technology products".',
  },
  {
    id: "bangalore-narrative",
    regex: /\b(bangalore|bengaluru)\b/i,
    message: "Retired Bangalore delivery narrative. Keep Bangalore out of public site copy and chat prompts.",
  },
  {
    id: "retired-readiness-build",
    regex: /\b(website readiness build|readiness build|ai infrastructure and readiness)\b/i,
    message: 'Retired service name. Use "AI-ready website build".',
  },
  {
    id: "a-ai-ready",
    regex: /\ba\s+AI-ready\b/,
    message: 'Grammar slip: use "an AI-ready website build".',
  },
  {
    id: "boardroom-review",
    regex: /\bboardroom review\b/i,
    message: 'Retired CTA copy ("boardroom review"). Use "Complimentary Visibility Review".',
  },
  {
    id: "retired-eyebrow-tag",
    regex: /\[\[eyebrow\|/i,
    onlyContentMd: true,
    message: "Retired [[eyebrow|...]] kicker tag. Remove faint eyebrow labels.",
  },
  {
    id: "retired-partnership-retainer",
    regex: /\b(partnership retainer|ai integration programme)\b/i,
    message: "Retired engagement name. Use current Services names.",
  },
  {
    id: "unapproved-entities",
    regex: /\b(wismay|the crew dubai|adipec|nidec|td power systems|murata india)\b/i,
    message: "Entity excluded from public Sentiera copy per BRAND_TRUTH.md.",
  },
  {
    id: "unconfirmed-paid-cortex",
    regex: /gemini and claude are expected with the paid version/i,
    message: "Unconfirmed Cortex paid-tier claim. Remove.",
  },
  {
    id: "meek-best-agency",
    regex: /we do not claim to be the single ['"]best['"]/i,
    message: "Meek v1 hedging copy. Replace with assertive v2 copy.",
  },
];

function walk(targetPath, out = []) {
  const full = path.join(ROOT, targetPath);
  if (!fs.existsSync(full)) return out;
  const stat = fs.statSync(full);
  if (stat.isFile()) {
    out.push(targetPath);
    return out;
  }
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    const rel = path.join(targetPath, entry.name);
    if (SKIP_PATHS.has(rel)) continue;
    const RESOURCE_FILES = new Set([
      "src/lib/resources.ts",
      "content/get-cited-in-google-ai-overviews.md",
      "content/make-your-website-easier-for-ai-to-cite.md",
      "content/why-chatgpt-doesnt-mention-my-company.md",
    ]);
    if (!INCLUDE_RESOURCES && RESOURCE_FILES.has(rel)) continue;
    if (entry.isDirectory()) {
      walk(rel, out);
    } else if (EXTENSIONS.has(path.extname(entry.name))) {
      out.push(rel);
    }
  }
  return out;
}

const files = [];
for (const target of SCAN_TARGETS) {
  walk(target, files);
}

const issues = [];

for (const rel of files) {
  const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    const lineNo = idx + 1;

    for (const rule of BANNED_PATTERNS) {
      if (rule.onlyContentMd && !(rel.startsWith("content/") && rel.endsWith(".md"))) continue;
      if (rule.regex.test(line)) {
        issues.push({ file: rel, line: lineNo, id: rule.id, message: rule.message, snippet: line.trim().slice(0, 120) });
      }
    }

    // Check doubled <title> suffixes in child page/layout metadata (excluding root layout.tsx and home page.tsx)
    if (
      rel.startsWith("src/app/") &&
      rel !== "src/app/layout.tsx" &&
      rel !== "src/app/page.tsx" &&
      (rel.endsWith("page.tsx") || rel.endsWith("layout.tsx"))
    ) {
      const m = line.match(/^\s*title:\s*["'`](.+?)["'`],?\s*$/);
      if (m && /\|\s*Sentiera(\s+Technologies(\s+Limited)?)?\s*$/i.test(m[1])) {
        // Ignore openGraph/twitter titles by checking if previous non-empty line is metadata start or alternates
        const prev = lines.slice(Math.max(0, idx - 4), idx).join("\n");
        if (!/openGraph|twitter/.test(prev)) {
          issues.push({
            file: rel,
            line: lineNo,
            id: "doubled-title-suffix",
            message: 'Child metadata.title already ends with "| Sentiera..." and will double with layout.tsx template.',
            snippet: line.trim().slice(0, 120),
          });
        }
      }
    }

    // Check exclamation marks and em-dashes in markdown content files
    if (rel.startsWith("content/") && rel.endsWith(".md")) {
      if (/!/.test(line) && !/!\[/.test(line)) {
        issues.push({
          file: rel,
          line: lineNo,
          id: "exclamation-mark",
          message: "Exclamation mark in marketing copy (avoid per assertive v2 tone).",
          snippet: line.trim().slice(0, 120),
        });
      }
      if (/—/.test(line)) {
        issues.push({
          file: rel,
          line: lineNo,
          id: "em-dash",
          message: "Em-dash in marketing copy (avoid per assertive v2 tone).",
          snippet: line.trim().slice(0, 120),
        });
      }
    }
  });
}

if (issues.length === 0) {
  console.log(`check:copy passed (${files.length} files scanned, 0 issues).`);
  process.exit(0);
}

console.error(`check:copy found ${issues.length} issue(s) across ${files.length} files:\n`);
for (const issue of issues) {
  console.error(`- ${issue.file}:${issue.line} [${issue.id}] ${issue.message}`);
  console.error(`    ${issue.snippet}`);
}
process.exit(1);
