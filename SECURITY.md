# Security policy

Bose Academy is a free learning site used by children, so we take security reports seriously.

**To report a security problem,** email the address listed in [`/.well-known/security.txt`](.well-known/security.txt)
(also on the privacy policy). Please don't open a public issue. Say what you found and how to reproduce it.
Don't access, change or download other people's data while testing.

We will reply within 7 days and fix confirmed problems as fast as we can. We'll tell you when a fix is live.

What we check ourselves:
- Firestore security rules are tested against the Firebase emulator on every push and weekly
  (`.github/workflows/checks.yml`, `tools/e2e-firebase.cjs`).
- The server's account, permission, download and delete flows are tested the same way (`tools/ci.sh`).
- The `guardian` agent (`.claude/agents/guardian.md`) reviews changes that touch data, consent or accounts.
