# Working in this repo

Rules for people and AI. Specs live in the hidden folder `.specs/`. Many search tools skip hidden folders, so open the files by path, or list them with `ls .specs/`.

- [.specs/foundation/](.specs/foundation/): what the project is, its stack and shared choices. **Read it before any work.**
- [.specs/rules/](.specs/rules/): rules for every feature. **Read all of them before you write code or specs.**
- `.specs/<feat>/`: one folder per feature, with `requirements.md` (what is needed, when it is done), `design.md` (how, decisions and reasons) and `tasks.md` (the work).

If [.specs/foundation/](.specs/foundation/) still has `[...]` blanks, the project has not started: do Start a new project first.

Start every session by listing the open PRs. Work in progress lives there, not on `main`: an open PR may already hold the spec for what you are asked to do.

## When sources disagree

The order is: **spec, then rules, then existing code.**

- Code shows how the system works today. It does not prove that this is right.
- Code against the spec is a bug: fix the code. If the spec looks wrong, ask; do not pick a side yourself.
- Code against the rules: do not copy it into new code. Note old cases in the PR description, and do not mix that fix into the current work.
- A spec describes the present, so edit it in place when a requirement changes. Find old reasons with `git log -- .specs/<feat>`.

## Rules

- To add a rule, add a line to the right file in [.specs/rules/](.specs/rules/), or add a file. Word it so that a reader of the diff can tell whether it was broken.
- The AI review and the human reviewer check the rules. If a linter can check one, turn that on in the project's CI too.
- With a good reason to break a rule, change the rule in the same PR and say so in the PR description. Do not work around it.

## Start a new project

The user only has to describe the idea. The AI does the rest:

1. Interview the user, as in step 1 of Build a feature, about the project and its first feature. For the rest, pick the simple option and note the assumption under Open questions in [foundation/requirements.md](.specs/foundation/requirements.md).
2. Open one draft PR and take it through the phases of Build a feature, for `foundation` and the first feature together. It contains:
   - [.specs/foundation/](.specs/foundation/), filled in. Translate the lines that are already there, such as the acceptance criteria, into the language of the project.
   - `.specs/<feat>/` for the first feature, the smallest one that is useful.
   - [language.md](.specs/rules/language.md) set to the language the user writes in, and without the rules that do not fit the project.
   - [README.md](README.md) rewritten for this project. Delete `README.vi.md` and the template's `LICENSE`.
3. Make GitHub squash every PR into one commit, and create the labels, with the commands below. If one is refused, skip it and say so in one line.

   ```sh
   gh api -X PATCH 'repos/{owner}/{repo}' \
     -F allow_merge_commit=false -F allow_rebase_merge=false \
     -F delete_branch_on_merge=true \
     -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY
   gh api 'repos/{owner}/{repo}/labels' -f name=feature -f color=0e8a16 -f description='New feature'
   gh api 'repos/{owner}/{repo}/labels' -f name=fix -f color=d73a4a -f description='Bug fix'
   gh api 'repos/{owner}/{repo}/labels' -f name=docs -f color=0075ca -f description='Docs or spec only'
   gh api 'repos/{owner}/{repo}/labels' -f name=chore -f color=c5c5c5 -f description='Refactor, config, other'
   ```

   The AI review needs a repository secret that only the user can add: `AI_REVIEW_TOKEN`, from `claude setup-token`. Mention it once and do not wait for it.
4. In the code phase, do the tasks of `foundation` first, then those of the feature.

## Small changes

Bugs, refactors and small work: one PR into `main`, no spec. The description says why.

## Build a feature

A new feature or a large change takes **one draft PR**, on the branch `feat/<feat>`, named after the folder `.specs/<feat>/`. It grows in four phases:

| Phase | You add | Goes on when the user says |
| --- | --- | --- |
| 1. Requirements | `requirements.md` | "ok requirements" |
| 2. Design | `design.md`, which covers every requirement | "ok design" |
| 3. Tasks | `tasks.md`, which covers the whole design | "ok tasks" |
| 4. Code | Code and tests, which do every task and meet every criterion | The user merges |

**Stop after each phase and wait for the user's approval**, in the chat or in a comment by the user on the PR. Silence, green checks and comments by others are not approval. The user may approve several phases at once.

1. **Interview.** Before you write requirements, ask what a business analyst would: who needs it and why, the main flow, limits and numbers, what happens when things go wrong, what to leave out, and how to tell that it is done. Skip what the user, the specs or the code already answer. Ask at most 5 questions at once, each with the answer you suggest. Ask again only if the answers open something new. If a requirement is still unclear, ask; do not guess.
2. **Write one phase.** Copy its file from [.specs/_template/](.specs/_template/) to `.specs/<feat>/`, fill it in, commit and push. Open the draft PR with the first one. Do not write files of later phases yet.
3. **Take feedback.** Fix the file that got it, then bring every later file in line, in the order requirements, design, tasks, code. A changed requirement or decision needs the user's approval again.
4. **Write the code** after "ok tasks". Tick `[x]` in `tasks.md` as work is done, and in `requirements.md` once the test for that criterion passes. If the plan turns out wrong, change the spec first, then the code.
5. **Finish.** When no box is open, CI is green and every finding of the AI review is fixed or answered, update the PR description and tell the user. The user marks the PR ready and merges it: one commit on `main` with spec and code.

If a feature is too large to review in one PR, split it into smaller features, each with its own folder and PR.

To change an existing feature, edit its spec in the same phases; do not add a folder. Delete the old `tasks.md` in the requirements phase, and write the new one in the tasks phase. A choice for the whole project goes in [foundation/design.md](.specs/foundation/design.md).

## Pull requests

- Every change goes through a branch and a PR. Never push to `main`, never merge on your own.
- One purpose per PR.
- Branch: `<type>/<name>`, in short English words joined by hyphens, like `fix/past-due-time`. The type is `feat`, `fix`, `docs` or `chore`. A feature uses the name of its spec folder: `.specs/reminder/` is `feat/reminder`. A tool that names its own branches may keep them.
- Title: what the PR does, in plain words, like "Order dishes from a table QR code". No `feat:` or `fix:` in front.
- Label: exactly one of `feature`, `fix`, `docs` and `chore`. It carries the type of the change.
- Description, as in the template: 1 to 3 sentences on what changes and why, then Changes, How to test and Not done. A feature links its spec folder in those sentences. If the PR solves an issue, add `Closes #12`. Not done lists what is missing or untested, so that the reviewer does not have to find out.
- Link every file you mention, like `[requirements.md](https://github.com/<owner>/<repo>/blob/<branch>/.specs/reminder/requirements.md)`. When you finish, point the links at the last commit instead of the branch, because the branch is deleted after the merge.
- PRs into `main` are squash merged, so the title and description become the commit. Update them before the merge.

## Commands

[The first PR with code adds `.github/workflows/ci.yml` with lint, type check, tests and build, and lists the commands here: install, run, lint, type check, test, build. From then on, run every check before you push.]
