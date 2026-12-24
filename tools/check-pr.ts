import { existsSync, readFileSync } from "node:fs";
import { checkPullRequest } from "./pr-rules.ts";

// GitHub Actions writes the event that started the workflow to this file.
const eventPath = process.env.GITHUB_EVENT_PATH;
if (eventPath === undefined) throw new Error("Run this in GitHub Actions");

const { pull_request: pr } = JSON.parse(readFileSync(eventPath, "utf8"));
const problems = checkPullRequest(
  { title: pr.title, body: pr.body ?? "" },
  existsSync,
);

for (const problem of problems) console.error(problem);
if (problems.length > 0) process.exitCode = 1;
else console.log("Mô tả PR hợp lệ.");
