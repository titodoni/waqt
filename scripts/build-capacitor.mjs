import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const apiDir = path.join(root, "src", "app", "api");
const tmpApiDir = path.join(root, ".cap-tmp-api");

if (fs.existsSync(tmpApiDir) && !fs.existsSync(apiDir)) {
  fs.renameSync(tmpApiDir, apiDir);
}

try {
  if (fs.existsSync(apiDir)) {
    fs.renameSync(apiDir, tmpApiDir);
  }
  execSync("npx next build", {
    stdio: "inherit",
    env: { ...process.env, CAPACITOR_BUILD: "1" },
  });
  // Never bundle the downloadable APK inside itself
  const outDownloads = path.join(root, "out", "downloads");
  if (fs.existsSync(outDownloads)) {
    fs.rmSync(outDownloads, { recursive: true, force: true });
  }
} finally {
  if (fs.existsSync(tmpApiDir)) {
    if (fs.existsSync(apiDir)) {
      fs.rmSync(apiDir, { recursive: true, force: true });
    }
    fs.renameSync(tmpApiDir, apiDir);
  }
}
