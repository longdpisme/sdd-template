# Code rules

- Comments are terse, caveman style: drop filler, keep the reason or the trap. No comment when the code already says it.
  - Do: `// proxy drops idle at 60s, ping every 30s`
  - Don't: `// This code is responsible for sending a ping message to keep the connection alive`
- State is a union with a `kind`, and every branch is handled. No piles of separate flags.
- Logic is pure functions. A class only holds a resource, such as a connection or a timer.
- An interface needs two implementations.
- No dead code, commented-out code or merge conflict markers.

<!-- forbid: ^(<{7}|>{7}) -->
