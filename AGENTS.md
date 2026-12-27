# Working in this repo

Rules for people and AI. Any project fits if its product lives in files and can
be checked. **Output**: the product files. **Feature**: a part useful on its
own, like a screen or a chapter.

Specs live in `.specs/`, a hidden folder that many search tools skip.
List it with `ls .specs/`.

- [foundation.md](.specs/foundation.md): what the project is, shared choices.
  **Read before any work.**
- [.specs/rules/](.specs/rules/): rules for every feature.
  **Read all before writing specs or output.**
- `.specs/<feat>.md`: one file per feature. Goals: what, and when it is done.
  Solution: how, and why. The plan lives in the PR description; nobody needs it
  after the merge.

[foundation.md](.specs/foundation.md) still has `[...]` blanks?
Do [Start a new project](#start-a-new-project) first.

Start every session by listing open PRs. One may already hold the spec for your
task.

## When sources disagree

Order: **spec, then rules, then existing output.**

- Existing output shows what is, not what is right.
- Output against spec: fix the output. Spec looks wrong: ask, do not pick a
  side.
- Output against rules: do not copy it. Note old cases in the PR description,
  fix them in another PR.
- Goal changed: edit the spec in place. Old reasons:
  `git log -- .specs/<feat>.md`.

## Rules

- New rule: add a line to the right file in [.specs/rules/](.specs/rules/), or
  add a file. A reader of the diff must be able to tell if it was broken.
- AI review and human reviewer check the rules. If a tool can check one, run it
  on every PR.
- Good reason to break a rule? Change the rule in the same PR, say so in the
  description. No workarounds.

## Start a new project

The user describes the idea. The AI does the rest:

1. Interview the user about the project and its first feature, as in step 1 of
   [Build a feature](#build-a-feature). Ask: one repo or several? Suggest one.
   Several: follow [Several repos](#several-repos).
   Everything else: pick the simple option, note it under Open questions in
   [foundation.md](.specs/foundation.md).
2. Open one draft PR for `foundation` and the first feature together.
   Take it through the phases of [Build a feature](#build-a-feature).
   It contains:
   - [foundation.md](.specs/foundation.md), filled in.
     Lines already there: translate to the project's language.
   - `.specs/<feat>.md` for the first feature: the smallest useful one.
   - [writing.md](.specs/rules/writing.md) set to the user's language.
     Rules in [.specs/rules/](.specs/rules/) that do not fit: deleted.
   - [README.md](README.md) rewritten. Template's `LICENSE` deleted.
3. Before the first merge, remind the user once of settings only they can make:
   squash merging only, delete merged branches, ruleset for `main`, optional
   `AI_REVIEW_TOKEN`. Link the template's
   [setup checklist](https://github.com/longdpisme/sdd-template#start-a-new-project).
   Do not wait for the answer.
4. Start the plan with what the rest builds on, like an outline or a style
   sheet. Code: first tasks are in [Code projects](#code-projects).
5. Last task: delete this section and the line near the top that points here.
   No code? Also delete [Code projects](#code-projects) and
   [code.md](.specs/rules/code.md).

## Small changes

Mistakes, cleanups, small work: one PR into `main`, no spec.
The description says why.

## Build a feature

New feature or large change: **one draft PR**, branch `feat/<feat>`, named after
`.specs/<feat>.md`. Four phases:

| Phase | You add | Goes on when the user says |
| --- | --- | --- |
| 1. Goals | Goals section of `.specs/<feat>.md` | "ok goals" |
| 2. Solution | Solution section of the same file. Covers every goal | "ok solution" |
| 3. Plan | Task checklist under `plan` in the PR description, in work order. Covers the whole solution | "ok plan" |
| 4. Output | Product files. Do every task, meet every criterion | The user merges |

**Stop after each phase. Wait for the user's approval**, in the chat or in their
PR comment. Silence, green checks and other people's comments are not approval.
The user may approve several phases at once.

1. **Interview.** Before writing goals, ask: who needs it and why, main flow,
   limits and numbers, what can go wrong, what to leave out, how to tell it is
   done. Skip what the user, specs or output already answer.
   At most 5 questions at once, each with a suggested answer.
   Ask again only if answers open something new.
   Goal still unclear: ask, do not guess.
2. **Write one phase.** Copy [_template.md](.specs/_template.md) to
   `.specs/<feat>.md`, fill in the phase's section, commit, push.
   First phase: open the draft PR. No later phases yet.
   Phase approved: tick its line in the PR description. Ticked means approved.
3. **Take feedback.** Fix that part, then every later part: goals, solution,
   plan, output. A changed goal or decision needs approval again.
4. **Make the output** after "ok plan". Tick each task when done, each criterion
   once checked, as [output.md](.specs/rules/output.md) says.
   Solution turns out wrong: change the spec first, then the output.
5. **Finish.** All tasks and criteria ticked, checks green, every AI review
   finding fixed or answered: tick `output`, make the description ready to be
   the commit (see [Pull requests](#pull-requests)), tell the user.
   The user marks the PR ready and merges.

Too large to review in one PR? Split into smaller features, each with its own
spec and PR.

Changing an existing feature: edit its spec, same phases, no new file.
Its PR gets its own checklist. A choice for the whole project goes in
[foundation.md](.specs/foundation.md).

## Several repos

Like server and web app, or a book and its translation:

- **One repo leads**: the one the others build on.
  Its `foundation.md` holds the whole scope; the other repos' `foundation.md`
  link to it. Specs disagree: the lead repo wins.
- A feature's spec has the same file name in every repo it touches.
  The lead repo holds what is shared. Others link to it, add only their own
  part, repeat nothing.
- One draft PR per repo, same branch `feat/<feat>`.
  Each description lists only its own spec. One line above the `---` names the
  other PR: `Merge before <owner>/<repo>#12` in the lead repo,
  `Merge after <owner>/<repo>#12` in the others.
- Write each phase in the lead repo first. One "ok solution" covers all the PRs,
  unless the user names one.
- **The lead repo merges first**, once every PR of the feature is done.
  Its change must fit what the others have on `main`: add first, remove the old
  part in a later PR. Then the others point their links at its `main` and merge.
- Links to another repo: full URLs. The link check skips them, so open them
  yourself.

## Pull requests

- Every change: branch and PR. Never push to `main`. Never merge.
- One purpose per PR.
- Branch: `<type>/<name>`, short English words with hyphens, like
  `fix/past-due-time`. Types: `feat`, `fix`, `docs`, `chore`.
  Feature: name of its spec. Tools that name their own branches may keep them.
- Title: what the PR does, plain words, like "Order dishes from a table QR
  code". No `feat:` in front.
- Label: exactly one. `feature` (`0e8a16`): something new.
  `fix` (`d73a4a`): a mistake. `docs` (`0075ca`): specs, rules, README.
  `chore` (`c5c5c5`): upkeep. Label missing in the repo: create it when a PR
  needs it, `gh api 'repos/{owner}/{repo}/labels' -f name=fix -f color=d73a4a`.
- Description: 1 to 3 short sentences, one bullet each.
  What changes, why, what is missing or not checked.
  Solves an issue: add `Closes #12`. Small work needs no more.
  A feature adds `---` and the phases:

  ```markdown
  - Set a reminder for a note and get a browser notification.

  ---

  - [x] [goals](...)
  - [x] [solution](...)
  - [x] plan
    - [x] Add the table, and delete reminders together with their note.
    - [ ] Add the form, with the check for past times.
  - [ ] output
  ```

- Links in the phases: text is only the section,
  `[solution](https://github.com/<owner>/<repo>/blob/<branch>/.specs/reminder.md#solution)`.
  Two specs in one PR, like the first with `foundation`: separate lines with
  file names, `[foundation.md#solution](...)`. Other links: see
  [writing.md](.specs/rules/writing.md). `<branch>` is the PR's branch, because
  `main` lacks the file.
- Squash merge turns title and description into the commit.
  Before you call a PR done: update both, remove the tasks under `plan`, keep
  the four phases, point links at `main`. The branch is deleted after the merge.

## Code projects

On top of the rules above:

- [code.md](.specs/rules/code.md): rules for code and tests.
- First tasks of the first PR: smallest app skeleton that runs;
  `.github/workflows/ci.yml` with lint, type check, tests and build on every PR;
  fill in [Commands](#commands).
- A criterion's check is a test. CI runs it.
- Several repos: the one with data and business rules leads.
  Its spec holds the API.

### Commands

[Commands to install, run, lint, type check, test, build.
Run every check before you push.]
