# Writing rules

## Language

<!-- Set at project start to the language the user writes in. -->

- Specs, README, issues and pull requests: English.
- Output, when it is text: English.
- Code comments: English.
- Always English: names in code, file names, Markdown headers in `.specs/`.

## Style

- Specs, rules, pull requests and AI prompts in caveman style: drop filler, one
  idea per sentence.
- Keep every condition, number and exception. A spec without them gives wrong
  output.
- Three or more items: use a list.
- Lines in Markdown and workflow files: at most 80 characters.
  Break at the end of a sentence where you can. Exceptions: tables, and links or
  commands that cannot be split.
- Pull request descriptions: no line breaks inside a sentence, because GitHub
  shows each one.
- No emoji.

## Markdown

- One `#` header per file. Never skip a header level.
- Blanks to fill in: `[...]`. In sample paths inside backticks: `<...>`, like
  `.specs/<feat>.md`.
- Tasks and acceptance criteria: `- [ ]` checklists.
- Link every file or folder you mention that exists. Text by target:
  - File: name with extension, `[reminder.md](reminder.md)`, not
    `[the reminder spec](reminder.md)`. Two files share a name: put the folder
    in front.
  - Section of another file: `[reminder.md#solution](reminder.md#solution)`.
  - Section of the same file: its name, `[Solution](#solution)`.
  - Phases in a PR description: see
    [AGENTS.md#pull-requests](../../AGENTS.md#pull-requests).
- Backticks: files that do not exist, sample paths, commands, names in code.
- Every code block names its language.
- Flows, states, data models: `mermaid` code blocks, not ASCII art.
  Folder trees: `text`.
