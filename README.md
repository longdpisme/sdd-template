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

   The AI asks a few questions, applies the GitHub settings, and opens a spec PR with the foundation and the first feature.

3. **Read the spec.** Comment on what you want changed. When it is right, say "spec approved, build it".

4. **Merge two PRs.** The code PR into the spec PR, then the spec PR into `main`. Now `main` has a first version that runs.

## Build a feature

```mermaid
flowchart LR
  code["<b>Code PR</b><br>code, tests<br>AI compares code with spec"]
  spec["<b>Spec PR (draft)</b><br>requirements, design, tasks<br>change the plan here"]
  main["<b>main</b>"]
  code -- "you merge first" --> spec -- "you merge last" --> main
```

| Step | You | The AI |
| --- | --- | --- |
| 1 | "I want ... Write the spec.", then answer the questions | Asks what is missing, then opens the spec PR as a draft |
| 2 | Comment, or "spec approved, build it" | Revises the spec, then opens the code PR on top of it |
| 3 | Comment on the spec PR if the design turns out wrong | Fixes the spec first, then the code |
| 4 | Merge the code PR into the spec PR | Marks the spec PR ready; the AI review checks the whole result |
| 5 | Merge the spec PR into `main` | |

`main` gets spec and code in one commit, so it never holds a spec that was not built. If you drop the idea, close the spec PR and `main` stays as it was.

Bugs and small work take one PR into `main` and no spec.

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
| `SDD` | PR description, order of the two PRs, complete specs, links, Markdown format, regex rules | Yes |
| `Check` | Lint and tests. Fails if there is code but these were not added | Yes |
| `AI review` | Whether the code matches the spec and the rules | No. AI can be wrong, so you decide |

GitHub protects `main` in public repos, or in private repos on a paid plan. In a free private repo the checks still run, but they do not block the merge button.

## Turn on AI review

Without a secret, the AI review skips itself and stays green. To turn it on, add **one** of these under Settings > Secrets and variables > Actions:

- `CLAUDE_CODE_OAUTH_TOKEN`: uses your Claude plan. Run `claude setup-token` on your computer to get it. Each review counts toward the limits of your plan.
- `ANTHROPIC_API_KEY`: a key from the [Claude Console](https://platform.claude.com), billed by use.

It runs after every push to a code PR, and when a spec PR leaves draft. Large PRs and frequent pushes cost more. In private repos it also uses your GitHub Actions minutes. To turn it off, delete the secret.

## Why it works this way

- **Specs live in git.** Each AI session starts without a memory of the last one, and fixing a plan is cheaper than fixing code.
- **The code PR targets the spec PR.** You can compare and correct both in one place before `main` changes.
- **Reasons live in `design.md`.** They stay next to the design they explain, and `git log` keeps the old ones.
- **No framework.** A few Markdown files and GitHub Actions are enough.

## License

[MIT](LICENSE). Projects made from this template may delete the license file and use any license.
