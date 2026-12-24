/** Markdown files by path from the repository root. */
export type Docs = ReadonlyMap<string, string>;

const DECISION = /^docs\/decision-(\d{4})-[a-z0-9-]+\.md$/;
const SPEC = /^docs\/spec-[a-z0-9-]+\.md$/;
const OTHER = /^docs\/(brief|template-[a-z0-9-]+)\.md$/;

const DECISION_SECTIONS = ["Bối cảnh", "Quyết định"];
const SPEC_SECTIONS = ["Yêu cầu", "Design", "Tiêu chí hoàn thành"];

/** Returns one line for each problem; an empty list means the docs are fine. */
export function checkDocs(
  docs: Docs,
  exists: (path: string) => boolean,
): string[] {
  const numbers = new Map<string, string>();
  const problems: string[] = [];

  for (const path of docs.keys()) {
    const number = DECISION.exec(path)?.[1];
    if (number === undefined) continue;
    const other = numbers.get(number);
    if (other) problems.push(`${path}: trùng số ${number} với ${other}`);
    else numbers.set(number, path);
  }

  for (const [path, text] of docs) {
    const report = (problem: string) => problems.push(`${path}: ${problem}`);

    if (DECISION.test(path)) {
      checkDecision(text, numbers).forEach(report);
    } else if (SPEC.test(path)) {
      checkSpec(text).forEach(report);
    } else if (path.startsWith("docs/") && !OTHER.test(path)) {
      report("tên file phải là spec-<tên>.md hoặc decision-NNNN-<tên>.md");
    }

    for (const target of localLinks(text)) {
      if (!exists(resolve(path, target))) report(`link hỏng: ${target}`);
    }
  }
  return problems;
}

function checkDecision(
  text: string,
  numbers: ReadonlyMap<string, string>,
): string[] {
  const problems = missingSections(text, DECISION_SECTIONS);
  const fields = frontMatter(text);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.get("date") ?? "")) {
    problems.push("date phải có dạng YYYY-MM-DD");
  }
  switch (fields.get("status")) {
    case "accepted":
      break;
    case "superseded": {
      const next = fields.get("superseded-by") ?? "";
      if (!numbers.has(next)) {
        problems.push("superseded-by phải là số của một decision đang có");
      }
      break;
    }
    default:
      problems.push("status phải là accepted hoặc superseded");
  }
  return problems;
}

function checkSpec(text: string): string[] {
  const problems = missingSections(text, SPEC_SECTIONS);
  const criteria = section(text, "Tiêu chí hoàn thành");
  if (criteria !== undefined && !/^- \S/m.test(criteria)) {
    problems.push("cần ít nhất một tiêu chí hoàn thành");
  }
  return problems;
}

function missingSections(text: string, names: readonly string[]): string[] {
  return names
    .filter((name) => section(text, name) === undefined)
    .map((name) => `thiếu mục "## ${name}"`);
}

function section(text: string, name: string): string | undefined {
  return text
    .split(/^## /m)
    .slice(1)
    .find((part) => part.split("\n", 1)[0]?.trim() === name);
}

function frontMatter(text: string): Map<string, string> {
  const block = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? "";
  return new Map(
    block.split("\n").map((line) => {
      const colon = line.indexOf(":");
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
    }),
  );
}

function localLinks(text: string): string[] {
  const prose = text
    .replace(/^```[\s\S]*?^```/gm, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/`[^`\n]*`/g, "");
  return [...prose.matchAll(/\]\(([^)\s]+)\)/g)]
    .map((match) => match[1]?.split("#")[0] ?? "")
    .filter((target) => target !== "" && !/^[a-z]+:/i.test(target));
}

function resolve(from: string, target: string): string {
  return new URL(target, `file:///${from}`).pathname.slice(1);
}
