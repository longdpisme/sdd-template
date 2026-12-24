import { existsSync, globSync, readFileSync } from "node:fs";
import { checkDocs } from "./docs-rules.ts";

const paths = globSync(["*.md", "docs/**/*.md"]);
const docs = new Map(
  paths.map((path) => [path, readFileSync(path, "utf8")] as const),
);
const problems = checkDocs(docs, existsSync);

for (const problem of problems) console.error(problem);
if (problems.length > 0) process.exitCode = 1;
else console.log(`${docs.size} file docs hợp lệ.`);
