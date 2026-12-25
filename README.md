# sdd-template

[Tiếng Việt](README.vi.md)

A template for building software with AI, with git as the source of truth. You describe the idea and review pull requests; the AI writes the specs, code and tests. It holds no code, so it works with any language and any AI tool that reads `AGENTS.md`.

```text
AGENTS.md              how people and AI work here (CLAUDE.md just imports it)
.specs/
  foundation/          what the project is, its stack, shared choices
  rules/               rules for code, tests, security, language, Markdown, emoji
  <feat>/              one folder per feature
    requirements.md    what is needed, when it is done
    design.md          how, decisions and reasons
    tasks.md           the work
  _template/           the three files to copy
.github/               PR and issue templates, checks, protection for main
```

## Start a new project

1. **Create the repo.** Click **Use this template** on GitHub, or run:

   ```sh
   gh repo create my-project --private --clone --template longdpisme/sdd-template
   ```

2. **Open your AI tool in the repo and describe the idea**, in your own language:

   > Read `AGENTS.md` and start the project. The idea: ...

   The AI asks a few questions, applies the GitHub settings, and opens a draft PR for the foundation and the first feature.

3. **Approve one phase at a time.** Comment on what you want changed. When it is right, say "ok requirements", then "ok design", then "ok tasks".

4. **Merge the PR** when the code is done and the checks are green. Now `main` has a first version that runs.

## Build a feature

```mermaid
flowchart LR
  subgraph pr["One draft PR, feat/reminder"]
    direction LR
    r["requirements.md"] -- "ok requirements" --> d["design.md"] -- "ok design" --> t["tasks.md"] -- "ok tasks" --> c["code, tests"]
  end
  c -- "you merge" --> main["main"]
```

| Step | You | The AI |
| --- | --- | --- |
| 1 | "I want ...", then answer the questions | Asks what is missing, then opens a draft PR with `requirements.md` |
| 2 | Comment, or "ok requirements" | Revises it, then adds `design.md` |
| 3 | Comment, or "ok design" | Revises it, then adds `tasks.md` |
| 4 | Comment, or "ok tasks" | Revises it, then writes the code and tests |
| 5 | Mark the PR ready and merge it | |

Change your mind at any point: the AI fixes that file first, then every file after it, then the code.

`main` gets spec and code in one commit, so it never holds a spec that was not built. If you drop the idea, close the PR and `main` stays as it was.

Bugs and small work take one PR and no spec.

## Example spec

A small feature, `.specs/reminder/`, shortened to one block:

```markdown
# Requirements

## In scope

- Set a reminder for a note, at a date and time in the future.
- Get one browser notification at that time.

## Out of scope

- Repeating reminders, email.

## Acceptance criteria

- [ ] When the time comes, then one notification with the note's title appears.
- [ ] When the chosen time is in the past, then the form shows an error and saves nothing.
- [ ] When the note is deleted, then its reminder never fires.

# Design

## Approach

A `reminders` table with `noteId` and `dueAt`. The page checks for due reminders every 30 seconds.

## Decisions

- **Check while the page is open.** Why: no push server to run. Rejected: Web Push, which needs keys and a service worker for a feature nobody has tried yet.

# Tasks

- [ ] Add the table, and delete reminders together with their note.
- [ ] Add the form, with the check for past times.
- [ ] Show due reminders once.
```

## Add a rule

Tell the AI: "Add a rule: ...". It goes into `.specs/rules/` and is checked in one of two ways:

- **A regex can find it**, like "no emoji": a `<!-- forbid: REGEX -->` line in the rule file. The `SDD` check fails on the exact line, for free.
- **It takes judgment**, like "logic is pure functions": the AI review reads the diff.

Delete the rules that do not fit your project.

## Checks

| Check | What it looks at | Blocks a merge into `main` |
| --- | --- | --- |
| `SDD` | PR description, phases in order, no code before `tasks.md`, no open box when the PR is ready, links, Markdown format, regex rules | Yes |
| `Check` | Lint and tests. Fails if there is code but these were not added | Yes |
| `AI review` | Whether design matches requirements, tasks match design, code matches tasks and acceptance criteria, and all of it the rules | No. AI can be wrong, so you decide |

GitHub protects `main` in public repos, or in private repos on a paid plan. In a free private repo the checks still run, but they do not block the merge button.

## Turn on AI review

Without a secret, the AI review skips itself and stays green. To turn it on, add **one** of these under Settings > Secrets and variables > Actions:

- `CLAUDE_CODE_OAUTH_TOKEN`: uses your Claude plan. Run `claude setup-token` on your computer to get it. Each review counts toward the limits of your plan.
- `ANTHROPIC_API_KEY`: a key from the [Claude Console](https://platform.claude.com), billed by use.

It runs after every push to a PR, drafts included, so that each phase gets a review. Large PRs and frequent pushes cost more. In private repos it also uses your GitHub Actions minutes. To turn it off, delete the secret.

## Why it works this way

- **Specs live in git.** Each AI session starts without a memory of the last one, and fixing a plan is cheaper than fixing code.
- **Spec and code share one PR.** You can compare and correct both in one place before `main` changes.
- **One approval per phase.** A wrong requirement costs one edited line, not a rewrite of the design and the code.
- **Reasons live in `design.md`.** They stay next to the design they explain, and `git log` keeps the old ones.
- **No framework.** A few Markdown files and GitHub Actions are enough.

## License

[MIT](LICENSE). Projects made from this template may delete the license file and use any license.
