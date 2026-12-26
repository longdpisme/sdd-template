# Markdown rules

- One `#` header per file. Never skip a header level.
- Mark blanks to fill in with `[...]`. In a sample path inside backticks use `<...>`, as in `.specs/<feat>/`.
- Tasks and acceptance criteria are `- [ ]` checklists.
- To mention a file or folder that exists, link it: `[design.md](design.md)`. Backticks are for commands, names in code and paths that do not exist yet.
- Every code block names its language.
- Draw flows, states and data models as `mermaid` code blocks, not ASCII art. Folder trees stay `text`.
- Terse: drop filler, one idea per sentence. Keep every condition, number and exception, because a spec that leaves them out gets built wrong.
- Use a list for three or more items.
