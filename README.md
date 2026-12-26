# sdd-template

[Tiếng Việt](README.vi.md)

A template for building software with AI, with git as the source of truth. You describe the idea and review pull requests; the AI writes the specs, code and tests. It holds no code, so it works with any language and any AI tool that reads [AGENTS.md](AGENTS.md).

```text
AGENTS.md              how people and AI work here (CLAUDE.md just imports it)
.specs/
  foundation/          what the project is, its stack, shared choices
  rules/               rules for code, tests, security, language, Markdown
  <feat>/              one folder per feature
    requirements.md    what is needed, when it is done
    design.md          how, decisions and reasons
  _template/           the two files to copy
.github/               PR template, AI review
```

## Start a new project

1. **Create the repo.** Click **Use this template** on GitHub, or run:

   ```sh
   gh repo create my-project --private --clone --template longdpisme/sdd-template
   ```

2. **Open your AI tool in the repo and describe the idea**, in your own language:

   > Read `AGENTS.md` and start the project. The idea: ...

   The AI asks a few questions, turns on squash merge and opens a draft PR for the foundation and the first feature.

   If the AI may not change the repo settings, turn on squash merge yourself: under Settings > General > Pull Requests, allow only squash merging and pick "Pull request title and description" as the default message. The PR description then becomes the commit on `main`.

3. **Approve one phase at a time.** Comment on what you want changed. When it is right, say "ok requirements", then "ok design", then "ok tasks".

4. **Merge the PR** when the code is done and the tests pass. Now `main` has a first version that runs.

## Build a feature

```mermaid
flowchart LR
  subgraph pr["One draft PR, feat/reminder"]
    direction LR
    r["requirements.md"] -- "ok requirements" --> d["design.md"] -- "ok design" --> t["tasks in the PR"] -- "ok tasks" --> c["code, tests"]
  end
  c -- "you merge" --> main["main"]
```

| Step | You | The AI |
| --- | --- | --- |
| 1 | "I want ...", then answer the questions | Asks what is missing, then opens a draft PR with `requirements.md` |
| 2 | Comment, or "ok requirements" | Revises it, then adds `design.md` |
| 3 | Comment, or "ok design" | Revises it, then adds the tasks to the PR description |
| 4 | Comment, or "ok tasks" | Revises it, then writes the code and tests |
| 5 | Mark the PR ready and merge it | |

Change your mind at any point: the AI fixes that file first, then every file after it, then the code.

The PR description shows where the feature stands: a short summary, then one line per phase. A ticked phase is one you approved.

`main` gets spec and code in one commit, so it never holds a spec that was not built. If you drop the idea, close the PR and `main` stays as it was.

Bugs and small work take one PR and no spec.

## Example spec

A small feature, `.specs/reminder/`, shortened to one block. The tasks are in the PR description:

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
```

```markdown
Set a reminder for a note and get a browser notification.

---

- [x] [requirements.md](...)
- [x] [design.md](...)
- [ ] tasks
  - [ ] Add the table, and delete reminders together with their note.
  - [ ] Add the form, with the check for past times.
  - [ ] Show due reminders once.
- [ ] code
```

## Add a rule

Tell the AI: "Add a rule: ...". It goes into [.specs/rules/](.specs/rules/), and the AI review checks every PR against it.

Delete the rules that do not fit your project.

## Turn on AI review

On every push to a PR, Claude compares design with requirements, tasks with design, and code with tasks, acceptance criteria and rules, and writes what it finds in one comment. It never blocks a merge: AI can be wrong, so you decide. Nothing else checks the process.

Without a secret it skips itself and the check stays green. To turn it on:

1. Run `claude setup-token` on your computer. It needs a Claude plan, and each review counts toward the limits of that plan.
2. Add the result as `AI_REVIEW_TOKEN` under Settings > Secrets and variables > Actions.

It runs on drafts too, so that each phase gets a review, and skips PRs from forks. Large PRs and frequent pushes cost more. In private repos it also uses your GitHub Actions minutes. To turn it off, delete the secret.

## License

[MIT](LICENSE). Projects made from this template may delete the license file and use any license.
