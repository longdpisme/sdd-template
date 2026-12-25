# Working in this repo

Rules for people and AI. Specs live in the hidden folder `.specs/`. Many search tools skip hidden folders, so open the files by path, or list them with `ls .specs/`.

- `.specs/foundation/`: what the project is, its stack and shared choices. **Read it before any work.**
- `.specs/rules/`: rules for every feature. **Read all of them before you write code or specs.**
- `.specs/<feat>/`: one folder per feature, with `requirements.md` (what is needed, when it is done), `design.md` (how, decisions and reasons) and `tasks.md` (the work).

If `.specs/foundation/` still has `[...]` blanks, the project has not started: do Start a new project first.

## When sources disagree

The order is: **spec, then rules, then existing code.**

- Code shows how the system works today. It does not prove that this is right.
- Code against the spec is a bug: fix the code. If the spec looks wrong, ask; do not pick a side yourself.
- Code against the rules: do not copy it into new code. Note old cases in the PR description or an issue, and do not mix that fix into the current work.
- A spec describes the present, so edit it in place when a requirement changes. Find old reasons with `git log -- .specs/<feat>`.

## Rules

- To add a rule, add a line to the right file in `.specs/rules/`, or add a file. Word it so that a reader of the diff can tell whether it was broken.
- If a regex can find it, add `<!-- forbid: REGEX -->` to the end of that file, or `<!-- forbid(*.md): REGEX -->` for one kind of file. The `SDD` check picks it up; the workflow needs no change.
- If it takes judgment, leave it to the AI review and the human reviewer.
- With a good reason to break a rule, change the rule in the same PR and say so in `Why`. Do not work around it.

## Start a new project

The user only has to describe the idea. The AI does the rest:

1. Ask at most 5 questions, all at once, about what really changes the direction. For the rest, pick the simple option and note the assumption under Open questions in `.specs/foundation/requirements.md`.
2. Open the first **spec PR**, as described in Build a feature. It contains:
   - `.specs/foundation/`, filled in.
   - `.specs/<feat>/` for the first feature, the smallest one that is useful.
   - `.specs/rules/language.md` set to the language the user writes in, and without the rules that do not fit the project.
   - `README.md` rewritten for this project. Delete `README.vi.md` and the template's `LICENSE`.
3. Apply the GitHub settings with the two commands below. If one is refused, skip it and say so in one line. The process still works; GitHub just does not enforce it.

   ```sh
   gh api -X PATCH 'repos/{owner}/{repo}' \
     -F allow_merge_commit=false -F allow_rebase_merge=false -F allow_squash_merge=true \
     -F delete_branch_on_merge=true \
     -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY
   gh api -X POST 'repos/{owner}/{repo}/rulesets' --input .github/ruleset-main.json
   ```

   The AI review needs a repository secret that only the user can add: `CLAUDE_CODE_OAUTH_TOKEN` (from `claude setup-token`) or `ANTHROPIC_API_KEY`. Mention it once and do not wait for it.
4. Once the spec is approved, open the first **code PR**: the tasks of `foundation` and of the first feature.

## Small changes

Bugs, refactors and small work: one PR straight into `main` with a `Why` line. No spec.

## Build a feature

A new feature or a large change takes two stacked PRs. If a requirement is unclear, ask; do not guess.

| | Spec PR | Code PR |
| --- | --- | --- |
| Branch | `spec/<feat>` | `feat/<feat>` |
| Into | `main` | `spec/<feat>` |
| State | Draft until the code is merged into it | Open |
| Title | `feat(<feat>): ...` | `feat(<feat>): ...` |

1. **Write the spec.** Copy `.specs/_template/` to `.specs/<feat>/` and write all three files, or edit the existing spec. Open the spec PR as a draft, without code. Stop and wait for the user to approve.
2. **Revise the spec.** Fix the file that got feedback, then bring the later ones in line, in the order requirements, design, tasks.
3. **Write the code.** After approval, branch `feat/<feat>` from `spec/<feat>` and open the code PR. Tick `[x]` in `tasks.md` as work is done, and in `requirements.md` once the test for that criterion passes.
4. **Change the spec while coding.** Edit it on `spec/<feat>`, merge that branch into `feat/<feat>`, then fix the code. In the code PR, change nothing in the spec except the ticks. Ask before you change `requirements.md`.
5. **Merge the code.** The user merges the code PR into `spec/<feat>`. For large work with several code PRs, repeat from step 3.
6. **Finish.** When no box is open, update the description of the spec PR and mark it ready. The AI review compares the whole result with the spec again. Fix what it finds on `spec/<feat>`.
7. The user merges the spec PR into `main`: one commit with spec and code.

To change an existing feature, edit its spec and replace the old tasks; do not add a folder. A choice for the whole project goes in `.specs/foundation/design.md`.

## Pull requests

- Every change goes through a branch and a PR. Never push to `main`, never merge on your own.
- One purpose per PR.
- Title: `feat(server): ...`, `fix(web): ...`, `docs: ...`
- Description: `Why` / `Rejected` / `Spec` / `Closes`, as in the template. Delete unused lines. A `feat` PR needs `Spec: .specs/<feat>`, or `Spec: none, [reason]`.
- PRs into `main` are squash merged, so the title and description become the commit. Update them before the merge.

## Commands

[The first code PR fills this in: install, run, lint, type check, test, build. From then on, run every check before you push.]
