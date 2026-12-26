# Code rules

## Style

- Indent with tabs, 8 wide. Python and Rust use 4 spaces; YAML, JSON and Markdown use 2. The project's formatter gets the same settings.
- A function does one thing and fits on two screens, about 50 lines. A flat `switch` with many simple cases may be longer.
- Control flow nests at most 3 levels deep in a function. Return early or split the function.
- A name says what the thing is or does. Short names like `i` are for small local scopes only. No `data2`, `tmp`, `handleStuff`.
- Comments say why, never how the code works. If the how needs explaining, rewrite the code.
- Comments are terse, caveman style: drop filler, keep the reason or the trap.
  - Do: `// proxy drops idle at 60s, ping every 30s`
  - Don't: `// This code is responsible for sending a ping message to keep the connection alive`
- State is a union with a `kind`, and every branch is handled. No piles of separate flags.
- Logic is pure functions. A class only holds a resource, such as a connection or a timer.
- An interface needs two implementations.
- No dead code, commented-out code or merge conflict markers.

## Tests

- Every acceptance criterion has at least one test.
- A bug fix comes with a test that catches the bug.
- Tests check what the user sees, not internals.
- Never edit, skip or delete a test just to get green. If the requirement changed, change the spec first.
- No `.only` left in a test.
- Tests do not depend on the real clock, the real network or the order they run in.

## Security

- No keys, tokens or passwords in the repo or in logs.
- No private user content in logs.
- Validate data from outside before using it.
- A new dependency needs a reason in the PR description.

Committed a key by mistake? Revoke it right away. Deleting the line is not enough, because git keeps it.
