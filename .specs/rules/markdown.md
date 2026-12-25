# Markdown rules

- One `#` header per file. Never skip a header level.
- Mark blanks to fill in with `[...]`. In a sample path inside backticks use `<...>`, as in `.specs/<feat>/`.
- Tasks and acceptance criteria are `- [ ]` checklists.
- Every code block names its language.
- Short sentences, one idea each. Use a list for three or more items.

markdownlint checks the format, set up in `.markdownlint-cli2.jsonc`. The line below catches headers that are not in English letters.

<!-- forbid(*.md): ^#{2,6} .*(?![A-Za-z])\p{L} -->
