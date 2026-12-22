---
category: convention
subject: issues-and-commits
---

Issue titles and commits use Conventional Commits prefixes mapped to semver: feat = minor, fix = patch, feat! = major, docs/chore = no bump. Issue forms live in .github/ISSUE_TEMPLATE. A commit that completes an issue ends with "close #N"; this is optional, quick fixes without an issue omit it (user's decision, 2026-12-22), so do not add a hook enforcing it. .gitmessage is the commit template and needs `git config --local commit.template .gitmessage` in each clone.
