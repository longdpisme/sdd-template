# sdd-template

Make things with AI, git as the source of truth.
You describe the idea and review PRs. The AI writes specs and output.
Works with any AI tool that reads [AGENTS.md](AGENTS.md).

Fits any project whose product lives in files and can be checked.
These are only examples:

| Project | A feature | The output | A check |
| --- | --- | --- | --- |
| App | A reminder | Code and tests | A test passes |
| Handbook | A chapter on days off | Markdown pages | A new colleague finds the answer in the text |
| Comic | An episode | Script and pages | Every scene of the script is on a page |
| Research | One question | A report with its data | Every number names its source |

```text
AGENTS.md              how people and AI work here (CLAUDE.md imports it)
.specs/
  foundation.md        what the project is, shared choices
  <feat>.md            one file per feature: goals, then solution
  _template.md         the file to copy for a feature
  rules/               rules for output, writing and code
.github/               PR template, AI review, link check
```

## Start a new project

1. **Create the repo.** Click **Use this template** on GitHub, or run:

   ```sh
   gh repo create my-project --private --clone \
     --template longdpisme/sdd-template
   ```

2. **Set up the repo, before the first merge.**

   - [ ] Settings > General > Pull Requests: only squash merging, default
     message "Pull request title and description".
     The PR description becomes the commit on `main`.
   - [ ] Same place: turn on "Automatically delete head branches".
   - [ ] Settings > Rules > Rulesets: branch ruleset for the default branch,
     Active, "Require a pull request before merging" on.
     Working alone: 0 approvals, you cannot approve your own PR.
     Private repos need a paid GitHub plan.
   - [ ] Optional: [turn on the AI review](#turn-on-the-ai).

   First PR has run its checks? Add them to the ruleset, see
   [Checks on GitHub](#checks-on-github).

3. **Open your AI tool in the repo and describe the idea**, in your own
   language:

   > Read `AGENTS.md` and start the project. The idea: ...

   The AI asks a few questions, then opens a draft PR for the foundation and the
   first feature.

4. **Take the PR through the phases** in [Build a feature](#build-a-feature),
   then merge.

## Build a feature

```mermaid
flowchart LR
  subgraph pr["One draft PR, feat/reminder"]
    direction LR
    g["goals"] -- "ok goals" --> s["solution"]
    s -- "ok solution" --> p["plan in the PR"]
    p -- "ok plan" --> o["output"]
  end
  o -- "you merge" --> main["main"]
```

1. Say "I want ...". Answer the questions.
2. After each phase: comment what to change, or say the words on the arrow.
3. Output done, checks green: mark the PR ready and merge.

- Changed your mind? The AI fixes that part, then every part after it.
- The PR description shows the state: summary, then one line per phase.
  Ticked means you approved it.
- `main` gets spec and output in one commit. Drop the idea: close the PR, `main`
  stays as it was.
- Mistakes and small work: one PR, no spec.

## Several repos

Server and web app, or a book and its translation?
Make each repo from this template. Tell the AI which one leads: the one the
others build on. One PR per repo, lead repo merges first.
Rules: [AGENTS.md#several-repos](AGENTS.md#several-repos).

## Example spec

`.specs/reminder.md`, a small feature of an app.
Other projects use the same sections:

```markdown
# Reminder

## Goals

### In scope

- Set a reminder for a note, at a date and time in the future.
- Get one browser notification at that time.

### Out of scope

- Repeating reminders, email.

### Acceptance criteria

- [ ] When the time comes, then one notification with the note's title appears.
- [ ] When the chosen time is in the past, then the form shows an error and
  saves nothing.
- [ ] When the note is deleted, then its reminder never fires.

## Solution

### Approach

A `reminders` table with `noteId` and `dueAt`. The page checks for due reminders
every 30 seconds.

### Decisions

- **Check while the page is open.** Why: no push server to run.
  Rejected: Web Push, which needs keys and a service worker for a feature nobody
  has tried yet.
```

Its PR description, once the solution is approved:

```markdown
- Set a reminder for a note and get a browser notification.

---

- [x] [goals](...)
- [x] [solution](...)
- [ ] plan
  - [ ] Add the table, and delete reminders together with their note.
  - [ ] Add the form, with the check for past times.
  - [ ] Show due reminders once.
- [ ] output
```

## Add a rule

Tell the AI: "Add a rule: ...". It goes into [.specs/rules/](.specs/rules/).
The AI review checks every PR against it. Delete rules that do not fit.

## Checks on GitHub

| When | What | AI |
| --- | --- | --- |
| Every push to a PR, draft or ready | [ai-review.yml](.github/workflows/ai-review.yml): holes, unspoken costs, conflicts between specs, output against spec and plan. One comment | Yes |
| PR and `main` | [links.yml](.github/workflows/links.yml): broken links between Markdown files | No |

The AI review never blocks a merge. AI can be wrong, you decide.
Changing only the PR description does not start it; the next push does.

Block merges on checks that are always right: ruleset for `main`, "Require
status checks to pass", pick `links`. Code projects: also the job of `ci.yml`.
Never pick `review`.

### Turn on the AI

Without a secret, `review` shows as skipped, not as passed.

1. Run `claude setup-token` on your computer. Needs a Claude plan; each run
   counts toward its limits.
2. Settings > Secrets and variables > Actions: add the result as
   `AI_REVIEW_TOKEN`.

PRs from forks are skipped. Large PRs and frequent pushes cost more.
Private repos also use GitHub Actions minutes. Turn off: delete the secret.

## License

[MIT](LICENSE). Projects made from this template may delete it and use any
license.
