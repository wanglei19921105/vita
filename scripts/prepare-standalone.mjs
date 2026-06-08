import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const projectRoot = process.cwd();
const standaloneRoot = join(projectRoot, ".next", "standalone");
const publicSource = join(projectRoot, "public");
const publicTarget = join(standaloneRoot, "public");
const staticSource = join(projectRoot, ".next", "static");
const staticTarget = join(standaloneRoot, ".next", "static");

if (!existsSync(standaloneRoot)) {
  throw new Error("未找到 .next/standalone，请先执行 next build。");
}

mkdirSync(join(standaloneRoot, ".next"), { recursive: true });

for (const [source, target] of [
  [publicSource, publicTarget],
  [staticSource, staticTarget],
]) {
  if (existsSync(source)) {
    rmSync(target, { recursive: true, force: true });
    cpSync(source, target, { recursive: true });
  }
}
