// Runs the built standalone server the way the Docker image does, so the
// e2e suite tests what production runs (`next start` isn't meant for
// standalone output).
//   npm run build && npm run start:standalone -- 3100
// The standalone server doesn't copy public/ or .next/static itself; the
// Dockerfile copies them, and so does this.
import { spawn } from "node:child_process";
import { cpSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const standalone = join(root, ".next", "standalone");
// public/ can be empty, and git doesn't keep empty folders
if (existsSync(join(root, "public"))) {
  cpSync(join(root, "public"), join(standalone, "public"), { recursive: true });
}
cpSync(join(root, ".next", "static"), join(standalone, ".next", "static"), {
  recursive: true,
});

const port = process.argv[2] ?? process.env.PORT ?? "3000";
const server = spawn(process.execPath, [join(standalone, "server.js")], {
  stdio: "inherit",
  env: { ...process.env, PORT: port, HOSTNAME: "127.0.0.1" },
});
// Pass Playwright's shutdown on to the server
for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => server.kill(signal));
}
server.on("exit", (code) => process.exit(code ?? 0));
