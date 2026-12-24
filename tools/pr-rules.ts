export interface PullRequest {
  title: string;
  body: string;
}

const TITLE =
  /^(feat|fix|docs|refactor|perf|test|build|ci|chore)(\([a-z0-9-]+\))?!?: \S/;
const NO_SPEC = /^không cần, \S/i;

/** Returns one line for each problem; an empty list means the PR is fine. */
export function checkPullRequest(
  { title, body }: PullRequest,
  exists: (path: string) => boolean,
): string[] {
  const problems: string[] = [];
  const type = TITLE.exec(title)?.[1];

  if (type === undefined) {
    problems.push('Tiêu đề phải có dạng "feat(web): ..." hoặc "docs: ..."');
  }
  if (field(body, "Why") === "") {
    problems.push('Mô tả cần dòng "Why:" nói vì sao có thay đổi này');
  }
  if (type === "feat") {
    const spec = field(body, "Spec");
    const path = /docs\/spec-[a-z0-9-]+\.md/.exec(spec)?.[0];
    if (path === undefined && !NO_SPEC.test(spec)) {
      problems.push(
        'PR feat cần "Spec: docs/spec-<tên>.md" hoặc "Spec: không cần, <lý do>"',
      );
    }
    if (path !== undefined && !exists(path)) {
      problems.push(`Không có file ${path}`);
    }
  }
  return problems;
}

function field(body: string, name: string): string {
  const text = body.replace(/<!--[\s\S]*?-->/g, "");
  return new RegExp(`^${name}:[ \\t]*(.*)$`, "m").exec(text)?.[1]?.trim() ?? "";
}
