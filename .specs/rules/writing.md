# Writing rules

## Language

<!-- Set at project start to the language the user writes in. -->

- Specs, README, issues and pull requests: English.
- Output, when it is text: English.
- Code comments: English.
- Always English, whatever the lines above say: names in code, file names, Markdown headers in `.specs/`.
- No emoji in the files of this repo.

## Markdown

- One `#` header per file. Never skip a header level.
- Mark blanks to fill in with `[...]`. In a sample path inside backticks use `<...>`, as in `.specs/<feat>.md`.
- Tasks and acceptance criteria are `- [ ]` checklists.
- Link every file or folder you mention that exists. The text is its name with the extension: `[reminder.md](reminder.md)`, not `[the reminder spec](reminder.md)`. To point at a section of another file, add its anchor to both: `[reminder.md#solution](reminder.md#solution)`. For a section of the same file, the text is the name of the section: `[Solution](#solution)`. The phases in a PR description are shorter, see [AGENTS.md#pull-requests](../../AGENTS.md#pull-requests). When two files share a name, put the folder in front.
- Backticks are for files that do not exist, sample paths, commands and names in code.
- Every code block names its language.
- Draw flows, states and data models as `mermaid` code blocks, not ASCII art. Folder trees stay `text`.
- Specs and pull requests are terse: drop filler, one idea per sentence. Keep every condition, number and exception, because a spec that leaves them out leads to the wrong output.
- Use a list for three or more items.
