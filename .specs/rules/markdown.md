# Markdown rules

- One `#` header per file. Never skip a header level.
- Mark blanks to fill in with `[...]`. In a sample path inside backticks use `<...>`, as in `.specs/<feat>.md`.
- Tasks and acceptance criteria are `- [ ]` checklists.
- Link every file or folder you mention that exists. The text is its name with the extension: `[reminder.md](reminder.md)`, not `[the reminder spec](reminder.md)`. To point at a section, add its anchor to both: `[reminder.md#design](reminder.md#design)`. When two files share a name, put the folder in front.
- Backticks are for files that do not exist, sample paths, commands and names in code.
- Every code block names its language.
- Draw flows, states and data models as `mermaid` code blocks, not ASCII art. Folder trees stay `text`.
- Terse: drop filler, one idea per sentence. Keep every condition, number and exception, because a spec that leaves them out gets built wrong.
- Use a list for three or more items.
