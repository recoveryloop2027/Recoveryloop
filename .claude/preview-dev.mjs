// Starts a second `next dev` for the preview pane, with its own build folder so it
// can run beside a dev server that is already open on :3000.
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "recover-loop-app");
const port = process.env.PORT || "3010";

const child = spawn(process.execPath, [path.join(app, "node_modules", "next", "dist", "bin", "next"), "dev", "-p", port], {
  cwd: app,
  stdio: "inherit",
  env: { ...process.env, NEXT_DIST_DIR: ".next-preview" },
});
child.on("exit", (code) => process.exit(code ?? 0));
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => child.kill());
