#!/usr/bin/env node
/**
 * Cross-platform GitHub Pages build.
 * - Sets export env vars
 * - Removes middleware (unsupported with output: 'export')
 * - Forces localeDetection off for static routing
 * - Restores those files after the build
 *
 * Contact form is client-side Web3Forms (no server actions), so no swap needed.
 */
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const stashDir = join(root, ".pages-build-stash");

const middleware = join(root, "middleware.ts");
const routing = join(root, "i18n/routing.ts");

mkdirSync(stashDir, { recursive: true });

const stashed = [];

function stash(path, name) {
  if (!existsSync(path)) return;
  const dest = join(stashDir, name);
  copyFileSync(path, dest);
  stashed.push({ path, dest });
}

function restore() {
  for (const { path, dest } of stashed) {
    copyFileSync(dest, path);
  }
  rmSync(stashDir, { recursive: true, force: true });
}

stash(middleware, "middleware.ts");
stash(routing, "routing.ts");

if (existsSync(middleware)) {
  rmSync(middleware);
}

const routingSource = readFileSync(routing, "utf8");
writeFileSync(
  routing,
  routingSource
    .replace(
      /localeDetection:\s*process\.env\.GITHUB_PAGES\s*!==\s*"true"/,
      "localeDetection: false",
    )
    .replace(/localeDetection:\s*true/, "localeDetection: false"),
);

// Do not inject NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY here. If the shell already
// exported it, process.env carries it; otherwise Next.js loads .env.local /
// .env. A hardcoded fallback would override a rotated key in .env.local and
// would also send fork deployments to the upstream Web3Forms inbox.
const env = {
  ...process.env,
  GITHUB_PAGES: "true",
  NEXT_PUBLIC_STATIC_EXPORT: "true",
  NEXT_PUBLIC_SITE_URL:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://linamandresy.github.io/ics-website",
};

let status = 1;
try {
  const result = spawnSync(
    "npx",
    ["next", "build", "--turbopack"],
    { cwd: root, env, stdio: "inherit", shell: process.platform === "win32" },
  );
  status = result.status ?? 1;
} finally {
  restore();
}

process.exit(status);
