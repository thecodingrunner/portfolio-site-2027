// Fails if anything secret reached the browser's JavaScript: the Resend
// key's name or value, or the module that holds them. Run after a build,
// ideally with RESEND_API_KEY set so its value is searched for too:
//   RESEND_API_KEY=re_canary npm run build && npm run check:bundle
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const STATIC = join(process.cwd(), ".next", "static");

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)],
  );
}

const needles = [
  "RESEND_API_KEY",
  "api.resend.com",
  "CONTACT_TO_EMAIL",
  process.env.RESEND_API_KEY,
  process.env.CONTACT_TO_EMAIL,
].filter((n): n is string => Boolean(n));

const scanned = files(STATIC).filter((f) => /\.(js|css|json|html)$/.test(f));
const leaks = scanned.flatMap((file) => {
  const text = readFileSync(file, "utf8");
  return needles
    .filter((n) => text.includes(n))
    .map(
      (n) =>
        `${file}: contains ${n === process.env.RESEND_API_KEY ? "the API key's value" : n}`,
    );
});

if (leaks.length > 0) {
  console.error(leaks.join("\n"));
  process.exit(1);
}
console.log(
  `No secrets in ${scanned.length} client files (searched for ${needles.length} values${
    process.env.RESEND_API_KEY ? ", including the key itself" : ""
  }).`,
);
