# Security rules

- No keys, tokens or passwords in the repo or in logs.
- No private user content in logs.
- Validate data from outside before using it.
- A new dependency needs a reason in the `Why` of the PR.

Committed a key by mistake? Revoke it right away. Deleting the line is not enough, because git keeps it.

<!-- forbid: -----BEGIN [A-Z ]*PRIVATE KEY----- -->
<!-- forbid: \b(sk-ant-[\w-]{20,}|gh[pousr]_\w{36}|github_pat_\w{40,}|AKIA[0-9A-Z]{16})\b -->
