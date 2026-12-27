# Working in this repo

Rules for people and AI. They fit any project whose product lives in files: an app, a handbook, a comic, a research report. **Output** means the files of that product. A **feature** is a part of it that is useful on its own: a screen, a chapter, an episode, a study.

Specs live in the hidden folder `.specs/`. Many search tools skip hidden folders, so open the files by path, or list them with `ls .specs/`.

- [foundation.md](.specs/foundation.md): what the project is and its shared choices, such as format, style or stack. **Read it before any work.**
- [.specs/rules/](.specs/rules/): rules for every feature. **Read all of them before you write specs or output.**
- `.specs/<feat>.md`: one file per feature, short or long, with Goals (what is needed, when it is done) and Solution (how, decisions and reasons). The plan lives in the PR description, because nobody needs it after the merge.

If [foundation.md](.specs/foundation.md) still has `[...]` blanks, the project has not started: do [Start a new project](#start-a-new-project) first.

Start every session by listing the open PRs. Work in progress lives there, not on `main`: an open PR may already hold the spec for what you are asked to do.

## When sources disagree

The order is: **spec, then rules, then existing output.**

- Existing output shows how the product is today. It does not prove that this is right.
- Output against the spec is a mistake: fix the output. If the spec looks wrong, ask; do not pick a side yourself.
- Output against the rules: do not copy it into new output. Note old cases in the PR description, and do not mix that fix into the current work.
- A spec describes the present, so edit it in place when a goal changes. Find old reasons with `git log -- .specs/<feat>.md`.

## Rules

- To add a rule, add a line to the right file in [.specs/rules/](.specs/rules/), or add a file. Word it so that a reader of the diff can tell whether it was broken.
- The AI review and the human reviewer check the rules. If a tool can check one, let it run on every PR too.
- With a good reason to break a rule, change the rule in the same PR and say so in the PR description. Do not work around it.

## Start a new project

The user only has to describe the idea. The AI does the rest:

1. Interview the user, as in step 1 of [Build a feature](#build-a-feature), about the project and its first feature. Ask too whether it lives in one repo or several, and suggest one. For several, follow [Several repos](#several-repos). For the rest, pick the simple option and note the assumption under Open questions in [foundation.md](.specs/foundation.md).
2. Open one draft PR and take it through the phases of [Build a feature](#build-a-feature), for `foundation` and the first feature together. It contains:
   - [foundation.md](.specs/foundation.md), filled in. Translate the lines that are already there, such as the acceptance criteria, into the language of the project.
   - `.specs/<feat>.md` for the first feature, the smallest one that is useful.
   - [writing.md](.specs/rules/writing.md) set to the language the user writes in, and [.specs/rules/](.specs/rules/) without the rules that do not fit the project.
   - [README.md](README.md) rewritten for this project. Delete the template's `LICENSE`.
3. Before the first merge, remind the user once of the settings that only they can make: squash merging only, deleting merged branches, a ruleset for `main`, and the optional `AI_REVIEW_TOKEN`. Link the [setup checklist](https://github.com/longdpisme/sdd-template#start-a-new-project) of the template, because the README of this project no longer has it. Do not wait for the answer.
4. Start the plan with what the rest builds on, such as an outline, a style sheet or an app that runs. For code, take the first tasks from [Code projects](#code-projects).
5. As the last task, delete this section, and the line near the top of this file that sends readers here. Nobody needs them again. A project without code also deletes [Code projects](#code-projects) and [code.md](.specs/rules/code.md).

## Small changes

Mistakes, cleanups and small work: one PR into `main`, no spec. The description says why.

## Build a feature

A new feature or a large change takes **one draft PR**, on the branch `feat/<feat>`, named after the file `.specs/<feat>.md`. It grows in four phases:

| Phase | You add | Goes on when the user says |
| --- | --- | --- |
| 1. Goals | The Goals section of `.specs/<feat>.md` | "ok goals" |
| 2. Solution | The Solution section of the same file, which covers every goal | "ok solution" |
| 3. Plan | A checklist of tasks under `plan` in the PR description, which covers the whole solution, in the order the work gets done | "ok plan" |
| 4. Output | The product files, which do every task and meet every criterion | The user merges |

**Stop after each phase and wait for the user's approval**, in the chat or in a comment by the user on the PR. Silence, green checks and comments by others are not approval. The user may approve several phases at once.

1. **Interview.** Before you write goals, ask what a good analyst would: who needs it and why, the main flow, limits and numbers, what can go wrong, what to leave out, and how to tell that it is done. Skip what the user, the specs or the output already answer. Ask at most 5 questions at once, each with the answer you suggest. Ask again only if the answers open something new. If a goal is still unclear, ask; do not guess.
2. **Write one phase.** Copy [_template.md](.specs/_template.md) to `.specs/<feat>.md` and fill in the section of the phase. Commit and push. Open the draft PR with the first one. Do not write later phases yet. When the user approves a phase, tick its line in the PR description: a ticked phase is an approved one.
3. **Take feedback.** Fix the part that got it, then bring every later part in line, in the order goals, solution, plan, output. A changed goal or decision needs the user's approval again.
4. **Make the output** after "ok plan". Tick each task in the PR description as it is done, and each criterion in the spec once you have checked it, as [output.md](.specs/rules/output.md) says. If the solution turns out wrong, change the spec first, then the output.
5. **Finish.** When every task and criterion is ticked, the checks are green and every finding of the AI review is fixed or answered, tick `output`, get the PR description ready to be the commit (see [Pull requests](#pull-requests)) and tell the user. The user marks the PR ready and merges it: one commit on `main` with spec and output.

If a feature is too large to review in one PR, split it into smaller features, each with its own spec and PR.

To change an existing feature, edit its spec in the same phases; do not add a file. Its PR gets its own checklist of phases. A choice for the whole project goes in [foundation.md](.specs/foundation.md).

## Several repos

When a project is split into repos, such as a server and a web app, or a book and its translation:

- **One repo leads**, the one that the others build on. Its `foundation.md` holds the scope of the whole project. The `foundation.md` of every other repo links to it. When specs of two repos disagree, the lead repo wins.
- The spec of a feature has the same file name in every repo that the feature touches. The lead repo holds what all of them share. The others link to that spec and add only their own part. They do not repeat what is shared.
- A feature takes one draft PR per repo, all on the same branch name, `feat/<feat>`. The phases in a description list only the spec of its own repo, so nothing is approved twice. One line above the `---` names the other PR: `Merge before <owner>/<repo>#12` in the lead repo, `Merge after <owner>/<repo>#12` in the others. Write each phase in the lead repo first. One "ok solution" covers all the PRs, unless the user names one.
- **The lead repo merges first**, once every PR of the feature is done. So its change must fit what the other repos have on `main`: add first, and remove the old part in a later PR. Then the others point their links at its `main` and merge.
- Links to another repo are full URLs. The link check does not cover them, so open them yourself before you say that a PR is done.

## Pull requests

- Every change goes through a branch and a PR. Never push to `main`, never merge on your own.
- One purpose per PR.
- Branch: `<type>/<name>`, in short English words joined by hyphens, like `fix/past-due-time`. The type is `feat`, `fix`, `docs` or `chore`. A feature uses the name of its spec: `.specs/reminder.md` is `feat/reminder`. A tool that names its own branches may keep them.
- Title: what the PR does, in plain words, like "Order dishes from a table QR code". No `feat:` or `fix:` in front.
- Label: exactly one of `feature` (color `0e8a16`), `fix` (`d73a4a`), `docs` (`0075ca`) and `chore` (`c5c5c5`). It carries the type of the change: something new, a mistake, text about the project such as specs and rules, or upkeep. Create a label only when a PR needs it and the repo does not have it: `gh api 'repos/{owner}/{repo}/labels' -f name=fix -f color=d73a4a`.
- Description: 1 to 3 sentences on what changes and why, and what is missing or not checked. If the PR solves an issue, add `Closes #12`. Small work needs nothing more. A feature adds `---` and the phases:

  ```markdown
  Set a reminder for a note and get a browser notification.

  ---

  - [x] [goals](...)
  - [x] [solution](...)
  - [x] plan
    - [x] Add the table, and delete reminders together with their note.
    - [ ] Add the form, with the check for past times.
  - [ ] output
  ```

- In the phases, the text of a link is only the section, because the title already names the feature: `[solution](https://github.com/<owner>/<repo>/blob/<branch>/.specs/reminder.md#solution)`. If the PR has two specs, such as the first one with `foundation`, each gets its own lines with the file name: `[foundation.md#solution](...)`. Link every other file you mention as [writing.md](.specs/rules/writing.md) says. The branch in the link is the one of the PR, because `main` does not have the file yet.
- PRs into `main` are squash merged, so the title and description become the commit. Before you say that a PR is done, bring them up to date, remove the tasks under `plan` so that only the four phases stay, and point the links at `main`, because the branch is deleted after the merge.

## Code projects

What a project with code adds to the rules above:

- [code.md](.specs/rules/code.md) holds the rules for code and tests.
- The first PR starts its plan with these tasks: build the smallest app skeleton that runs, add `.github/workflows/ci.yml` with lint, type check, tests and build on every PR, and fill in [Commands](#commands).
- The check of a criterion is a test, and CI runs it.
- With several repos, the one with the data and the business rules leads, and its spec holds the API.

### Commands

[The commands to install, run, lint, type check, test and build. Run every check before you push.]
