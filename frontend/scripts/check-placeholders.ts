// Lists every unfilled [PLACEHOLDER] in the content (brief §3 rule 8).
//   npm run check:placeholders            list them
//   npm run check:placeholders -- --strict  also fail if any remain (pre-deploy)
import { ALL_CONTENT } from "@/content";
import { findPlaceholders } from "@/lib/content-checks";

const found = findPlaceholders(ALL_CONTENT, "content");
const strict = process.argv.includes("--strict");

if (found.length === 0) {
  console.log("No placeholders left.");
  process.exit(0);
}

const width = Math.max(...found.map((f) => f.placeholder.length));
for (const { placeholder, path } of found) {
  console.log(`${placeholder.padEnd(width)}  ${path}`);
}

const distinct = new Set(found.map((f) => f.placeholder)).size;
console.log(
  `\n${found.length} unfilled value(s), ${distinct} distinct placeholder(s).`,
);
if (strict) process.exit(1);
