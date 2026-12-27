# sdd-template

A template for building software with AI, with git as the source of truth. You describe the idea and review pull requests; the AI writes the specs, code and tests. It holds no code, so it works with any language and any AI tool that reads [AGENTS.md](AGENTS.md).

```text
AGENTS.md              how people and AI work here (CLAUDE.md just imports it)
.specs/
  foundation.md        what the project is, its stack, shared choices
  <feat>.md            one file per feature: requirements, then design
  _template.md         the file to copy for a feature
  rules/               rules for code and for writing
.github/               PR template, AI review, link check, release notes
```

## Start a new project

1. **Create the repo.** Click **Use this template** on GitHub, or run:

   ```sh
   gh repo create my-project --private --clone --template longdpisme/sdd-template
   ```

2. **Set up the repo, before the first merge.** Run these on your own computer, in bash or zsh, with [gh](https://cli.github.com) signed in as an admin of the repo. An AI in the cloud often may not change settings.

   ```sh
   R=your-name/my-project
   ```

   - [ ] Allow only squash merging, with the PR title and description as the commit on `main`.

     ```sh
     gh api -X PATCH "repos/$R" \
       -F allow_squash_merge=true -F allow_merge_commit=false -F allow_rebase_merge=false \
       -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY
     ```

   - [ ] Delete a branch after its merge.

     ```sh
     gh api -X PATCH "repos/$R" -F delete_branch_on_merge=true
     ```

   - [ ] Let changes reach `main` only through a PR. Private repos need a paid GitHub plan for this. It asks for 0 approvals, because you cannot approve your own PR.

     ```sh
     gh api -X POST "repos/$R/rulesets" --input - <<'EOF'
     {
       "name": "main",
       "target": "branch",
       "enforcement": "active",
       "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
       "rules": [
         {
           "type": "pull_request",
           "parameters": {
             "required_approving_review_count": 0,
             "dismiss_stale_reviews_on_push": false,
             "require_code_owner_review": false,
             "require_last_push_approval": false,
             "required_review_thread_resolution": false
           }
         }
       ]
     }
     EOF
     ```

   - [ ] Optional: [turn on the AI review](#turn-on-the-ai).

   You find the same settings on GitHub under Settings > General > Pull Requests and Settings > Rules > Rulesets. After the first PR has run its checks, add them to the ruleset, as in [Checks on GitHub](#checks-on-github).

3. **Open your AI tool in the repo and describe the idea**, in your own language:

   > Read `AGENTS.md` and start the project. The idea: ...

   The AI asks a few questions and opens a draft PR for the foundation and the first feature.

4. **Approve one phase at a time.** Comment on what you want changed. When it is right, say "ok requirements", then "ok design", then "ok tasks".

5. **Merge the PR** when the code is done and the tests pass. Now `main` has a first version that runs.

## Build a feature

```mermaid
flowchart LR
  subgraph pr["One draft PR, feat/reminder"]
    direction LR
    r["requirements"] -- "ok requirements" --> d["design"] -- "ok design" --> t["tasks in the PR"] -- "ok tasks" --> c["code, tests"]
  end
  c -- "you merge" --> main["main"]
```

| Step | You | The AI |
| --- | --- | --- |
| 1 | "I want ...", then answer the questions | Asks what is missing, then opens a draft PR with the requirements |
| 2 | Comment, or "ok requirements" | Revises it, then adds the design to the same file |
| 3 | Comment, or "ok design" | Revises it, then adds the tasks to the PR description |
| 4 | Comment, or "ok tasks" | Revises it, then writes the code and tests |
| 5 | Mark the PR ready and merge it | |

Change your mind at any point: the AI fixes that part first, then every part after it, then the code.

The PR description shows where the feature stands: a short summary, then one line per phase. A ticked phase is one you approved.

`main` gets spec and code in one commit, so it never holds a spec that was not built. If you drop the idea, close the PR and `main` stays as it was.

Bugs and small work take one PR and no spec.

## Several repos

Server and web in separate repos? Make each one from this template, and tell the AI which repo leads: the one with the data and the business rules. A feature then takes one PR per repo, and you merge the lead repo first. The rules are in [AGENTS.md#several-repos](AGENTS.md#several-repos).

## Example spec

A small feature, `.specs/reminder.md`:

```markdown
# Reminder

## Requirements

### In scope

- Set a reminder for a note, at a date and time in the future.
- Get one browser notification at that time.

### Out of scope

- Repeating reminders, email.

### Acceptance criteria

- [ ] When the time comes, then one notification with the note's title appears.
- [ ] When the chosen time is in the past, then the form shows an error and saves nothing.
- [ ] When the note is deleted, then its reminder never fires.

## Design

### Approach

A `reminders` table with `noteId` and `dueAt`. The page checks for due reminders every 30 seconds.

### Decisions

- **Check while the page is open.** Why: no push server to run. Rejected: Web Push, which needs keys and a service worker for a feature nobody has tried yet.
```

The description of its PR, once the design is approved:

```markdown
Set a reminder for a note and get a browser notification.

---

- [x] [reminder.md#requirements](...)
- [x] [reminder.md#design](...)
- [ ] tasks
  - [ ] Add the table, and delete reminders together with their note.
  - [ ] Add the form, with the check for past times.
  - [ ] Show due reminders once.
- [ ] code
```

## Add a rule

Tell the AI: "Add a rule: ...". It goes into [.specs/rules/](.specs/rules/), and the AI review checks every PR against it.

Delete the rules that do not fit your project.

## Checks on GitHub

| When | What runs | Uses AI |
| --- | --- | --- |
| On a PR, draft or ready | [ai-review.yml](.github/workflows/ai-review.yml): looks for holes, unspoken costs and conflicts between specs, compares code with spec and tasks, and writes one comment | Yes |
| On a PR and on `main` | [links.yml](.github/workflows/links.yml): finds broken links between the files of the repo | No |
| On a tag like `v1.2.0` | [release-notes.yml](.github/workflows/release-notes.yml): writes a release from the commits since the last tag. Notes you wrote yourself stay | Yes |

The AI review never blocks a merge: AI can be wrong, so you decide. It runs on each push, not when only the PR description changes, so it sees new tasks at the next push.

To block a merge on the checks that are always right, open the ruleset for `main` under Settings > Rules > Rulesets, turn on "Require status checks to pass", and pick `links` and the job of the project's own `ci.yml`. Do not pick `review`.

### Turn on the AI

Without a secret, `review` shows as skipped, not as passed, and a release gets GitHub's own list of PRs. To turn the AI on:

1. Run `claude setup-token` on your computer. It needs a Claude plan, and each run counts toward the limits of that plan.
2. Add the result as `AI_REVIEW_TOKEN` under Settings > Secrets and variables > Actions.

The AI review skips PRs from forks. Large PRs and frequent pushes cost more. In private repos the checks also use your GitHub Actions minutes. To turn the AI off, delete the secret.

## License

[MIT](LICENSE). Projects made from this template may delete the license file and use any license.
