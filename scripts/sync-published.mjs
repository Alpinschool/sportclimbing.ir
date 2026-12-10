#!/usr/bin/env node
/**
 * Copy Astro `dist/` into the repo root so legacy GitHub Pages
 * (Settings → Deploy from a branch → main /) can serve the site and
 * re-bind the custom domain from the root CNAME file.
 */
import { cpSync, mkdirSync, rmSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");
if (!existsSync(dist)) {
  console.error("dist/ missing — run `npm run build` first");
  process.exit(1);
}

const reserved = new Set([
  ".git",
  ".github",
  ".astro",
  "src",
  "packages",
  "node_modules",
  "tests",
  "docs",
  "scripts",
  "public",
  "dist",
  "package.json",
  "package-lock.json",
  "astro.config.mjs",
  "tsconfig.json",
  "vitest.config.ts",
  "README.md",
  "LICENSE",
  "AGENTS.md",
  ".gitignore",
  ".env",
  ".env.example",
]);

for (const name of readdirSync(dist)) {
  if (reserved.has(name)) continue;
  const from = join(dist, name);
  const to = join(root, name);
  if (existsSync(to)) {
    rmSync(to, { recursive: true, force: true });
  }
  cpSync(from, to, { recursive: true });
  console.log("published", name);
}

writeFileSync(join(root, "CNAME"), "sportclimbing.ir\n");
writeFileSync(join(root, ".nojekyll"), "");
mkdirSync(join(root, "public"), { recursive: true });
writeFileSync(join(root, "public", "CNAME"), "sportclimbing.ir\n");
writeFileSync(join(root, "public", ".nojekyll"), "");
console.log("CNAME + .nojekyll ensured at repo root");
