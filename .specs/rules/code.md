# Code rules

- Indent as `.editorconfig` says: tabs, 8 wide, unless it names the file type. A formatter gets the same settings.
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

<!-- forbid: ^(<{7}|>{7}) -->
