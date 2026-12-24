import assert from "node:assert/strict";
import { test } from "node:test";
import { checkDocs } from "./docs-rules.ts";

const SPEC =
  "## Yêu cầu\n\n## Design\n\n## Tiêu chí hoàn thành\n\n- [ ] Xong\n";

function decision(fields: string) {
  return `---\n${fields}\n---\n\n# X\n\n## Bối cảnh\n\n## Quyết định\n`;
}
const ACCEPTED = decision("status: accepted\ndate: 2026-01-31");

function check(files: Record<string, string>) {
  const docs = new Map(Object.entries(files));
  return checkDocs(docs, (path) => docs.has(path));
}

test("accepts valid docs", () => {
  const problems = check({
    "README.md": "[spec](docs/spec-a.md#design) [web](https://example.com)",
    "docs/brief.md": "",
    "docs/spec-a.md": `${SPEC}\n[lý do](decision-0002-b.md)`,
    "docs/decision-0001-a.md": decision(
      "status: superseded\nsuperseded-by: 0002\ndate: 2026-01-30",
    ),
    "docs/decision-0002-b.md": ACCEPTED,
  });
  assert.deepEqual(problems, []);
});

test("rejects a spec without acceptance criteria", () => {
  assert.deepEqual(
    check({ "docs/spec-a.md": SPEC.replace("- [ ] Xong\n", "") }),
    ["docs/spec-a.md: cần ít nhất một tiêu chí hoàn thành"],
  );
  assert.deepEqual(check({ "docs/spec-a.md": "## Yêu cầu\n\n## Design\n" }), [
    'docs/spec-a.md: thiếu mục "## Tiêu chí hoàn thành"',
  ]);
});

test("rejects a decision with a bad status or date", () => {
  const problems = check({
    "docs/decision-0001-a.md": decision("status: done\ndate: hôm qua"),
  });
  assert.deepEqual(problems, [
    "docs/decision-0001-a.md: date phải có dạng YYYY-MM-DD",
    "docs/decision-0001-a.md: status phải là accepted hoặc superseded",
  ]);
});

test("rejects a superseded decision that names no replacement", () => {
  const problems = check({
    "docs/decision-0001-a.md": decision(
      "status: superseded\nsuperseded-by: 0009\ndate: 2026-01-30",
    ),
  });
  assert.equal(problems.length, 1);
});

test("rejects two decisions with the same number", () => {
  const problems = check({
    "docs/decision-0001-a.md": ACCEPTED,
    "docs/decision-0001-b.md": ACCEPTED,
  });
  assert.deepEqual(problems, [
    "docs/decision-0001-b.md: trùng số 0001 với docs/decision-0001-a.md",
  ]);
});

test("rejects unknown file names and broken links", () => {
  const problems = check({
    "docs/notes.md": "[a](spec-gone.md) `[b](spec-in-code.md)`",
  });
  assert.deepEqual(problems, [
    "docs/notes.md: tên file phải là spec-<tên>.md hoặc decision-NNNN-<tên>.md",
    "docs/notes.md: link hỏng: spec-gone.md",
  ]);
});
