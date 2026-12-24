import assert from "node:assert/strict";
import { test } from "node:test";
import { checkPullRequest } from "./pr-rules.ts";

const check = (title: string, body: string) =>
  checkPullRequest({ title, body }, (path) => path === "docs/spec-a.md");

test("accepts a small change that only says why", () => {
  assert.deepEqual(check("fix(web): nút bị lệch", "Why: khó bấm"), []);
});

test("accepts a feature with a spec, or a reason for having none", () => {
  assert.deepEqual(check("feat: a", "Why: b\r\nSpec: docs/spec-a.md\r\n"), []);
  assert.deepEqual(check("feat: a", "Why: b\nSpec: không cần, một dòng"), []);
});

test("rejects a free-form title", () => {
  assert.equal(check("Sửa nút", "Why: khó bấm").length, 1);
});

test("rejects an empty Why, also when a comment or the next line has text", () => {
  assert.equal(check("fix: a", "").length, 1);
  assert.equal(check("fix: a", "Why:\nRejected: b").length, 1);
  assert.equal(check("fix: a", "<!--\nWhy: ví dụ\n-->").length, 1);
});

test("rejects a feature whose spec is absent or does not exist", () => {
  assert.equal(check("feat: a", "Why: b").length, 1);
  assert.equal(check("feat: a", "Why: b\nSpec: không cần").length, 1);
  assert.deepEqual(check("feat: a", "Why: b\nSpec: docs/spec-gone.md"), [
    "Không có file docs/spec-gone.md",
  ]);
});
