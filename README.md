# sdd-template

A template for making things with AI, with git as the source of truth. You describe the idea and review pull requests; the AI writes the specs and makes the output. It fits any project whose product lives in files, with or without code, and any AI tool that reads [AGENTS.md](AGENTS.md).

| Project | A feature | The output | A check |
| --- | --- | --- | --- |
| App | A reminder | Code and tests | A test passes |
| Handbook | A chapter on days off | Markdown pages | A new colleague finds the answer in the text |
| Comic | An episode | Script and pages | Every scene of the script is on a page |
| Research | One question | A report with its data | Every number names its source |

```text
AGENTS.md              how people and AI work here (CLAUDE.md just imports it)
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
   gh repo create my-project --private --clone --template longdpisme/sdd-template
   ```

2. **Set up the repo, before the first merge.**

   - [ ] Settings > General > Pull Requests: allow only squash merging, with "Pull request title and description" as the default message. The PR description then becomes the commit on `main`.
   - [ ] In the same place: turn on "Automatically delete head branches".
   - [ ] Settings > Rules > Rulesets: add a branch ruleset for the default branch, set it to Active, and turn on "Require a pull request before merging". Leave the approvals at 0 if you work alone, because you cannot approve your own PR. Private repos need a paid GitHub plan for this.
   - [ ] Optional: [turn on the AI review](#turn-on-the-ai).

   After the first PR has run its checks, add them to the ruleset, as in [Checks on GitHub](#checks-on-github).

3. **Open your AI tool in the repo and describe the idea**, in your own language:

   > Read `AGENTS.md` and start the project. The idea: ...

   The AI asks a few questions and opens a draft PR for the foundation and the first feature.

4. **Take the PR through the phases** in [Build a feature](#build-a-feature), then merge it. Now `main` has a first version.

## Build a feature

```mermaid
flowchart LR
  subgraph pr["One draft PR, feat/reminder"]
    direction LR
    g["goals"] -- "ok goals" --> s["solution"] -- "ok solution" --> p["plan in the PR"] -- "ok plan" --> o["output"]
  end
  o -- "you merge" --> main["main"]
```

Say "I want ..." and answer the questions. After each phase, comment on what you want changed, or say the words on the arrow and the AI writes the next phase. When the output is done and the checks pass, mark the PR ready and merge it.

Change your mind at any point: the AI fixes that part first, then every part after it, up to the output.

The PR description shows where the feature stands: a short summary, then one line per phase. A ticked phase is one you approved.

`main` gets spec and output in one commit, so it never holds a spec without its output. If you drop the idea, close the PR and `main` stays as it was.

Mistakes and small work take one PR and no spec.

## Several repos

Server and web app, or a book and its translation, in separate repos? Make each one from this template, and tell the AI which repo leads: the one that the others build on. A feature then takes one PR per repo, and you merge the lead repo first. The rules are in [AGENTS.md#several-repos](AGENTS.md#several-repos).

## Example spec

A small feature of an app, `.specs/reminder.md`. A chapter or an episode has the same sections:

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
- [ ] When the chosen time is in the past, then the form shows an error and saves nothing.
- [ ] When the note is deleted, then its reminder never fires.

## Solution

### Approach

A `reminders` table with `noteId` and `dueAt`. The page checks for due reminders every 30 seconds.

### Decisions

- **Check while the page is open.** Why: no push server to run. Rejected: Web Push, which needs keys and a service worker for a feature nobody has tried yet.
```

The description of its PR, once the solution is approved:

```markdown
Set a reminder for a note and get a browser notification.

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

Tell the AI: "Add a rule: ...". It goes into [.specs/rules/](.specs/rules/), and the AI review checks every PR against it.

Delete the rules that do not fit your project.

## Checks on GitHub

| When | What runs | Uses AI |
| --- | --- | --- |
| On a PR, draft or ready | [ai-review.yml](.github/workflows/ai-review.yml): looks for holes, unspoken costs and conflicts between specs, compares output with spec and plan, and writes one comment | Yes |
| On a PR and on `main` | [links.yml](.github/workflows/links.yml): finds broken links between the Markdown files of the repo | No |

The AI review never blocks a merge: AI can be wrong, so you decide. It runs on each push, not when only the PR description changes, so it sees a new plan at the next push.

To block a merge on the checks that are always right, open the ruleset for `main` under Settings > Rules > Rulesets, turn on "Require status checks to pass", and pick `links`, and in a code project the job of its own `ci.yml`. Do not pick `review`.

### Turn on the AI

Without a secret, `review` shows as skipped, not as passed. To turn the AI on:

1. Run `claude setup-token` on your computer. It needs a Claude plan, and each run counts toward the limits of that plan.
2. Add the result as `AI_REVIEW_TOKEN` under Settings > Secrets and variables > Actions.

The AI review skips PRs from forks. Large PRs and frequent pushes cost more. In private repos the checks also use your GitHub Actions minutes. To turn the AI off, delete the secret.

## License

[MIT](LICENSE). Projects made from this template may delete the license file and use any license.
