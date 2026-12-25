# Testing rules

- Every acceptance criterion has at least one test.
- A bug fix comes with a test that catches the bug.
- Tests check what the user sees, not internals.
- Never edit, skip or delete a test just to get green. If the requirement changed, change the spec first.
- Tests do not depend on the real clock, the real network or the order they run in.

<!-- forbid(*.[jt]s*): \b(describe|it|test)\.only\( -->
