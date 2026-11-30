# Operations runbook

Bose Academy is a product of Get Briefed LLC, owned by the responsible adult, and is run by Arin Bose. Legal letters, contracts and privacy requests go to the LLC.

What to do, and who does it, for the things the November 2026 independent review said a small, minor-led project
must be ready for. The responsible adult (named in `tools/legal/legal.json` and on the privacy policy) handles
everything here. The creator, who is a minor, never answers legal, privacy or payment matters. This is practical
guidance, not legal advice: for anything formal, talk to a lawyer.

## 1. A letter or email about the name or a legal claim
For example a trademark letter from Bose Corporation, a copyright notice, a subpoena or a regulator's inquiry.

1. **Don't ignore it, and don't reply the same day.** Note the date it arrived and any deadline in it.
2. **The responsible adult reads it and keeps a copy.** Save it in a private folder together with every later message.
3. **Talk to a lawyer before answering anything formal.** For a trademark letter, ask about the options:
   - a clearer disclaimer (already on every page);
   - a more distinctive secondary name or tagline;
   - a planned rename. The site's content doesn't depend on the name.
4. **A copyright notice about specific content:** take the material down while you check. The content is meant to be original, so ask the `sentinel` agent to compare it and to rewrite anything too close.
5. **Keep a short log:** the date, who wrote, what they asked, what you did and when.

The brand decision so far (README, "Brand name"): keep "Bose Academy", say on every page that it is not affiliated
with Bose Corporation, and never use the Bose logo or audio imagery. A distinctive tagline or visual mark is the
owner's decision; revisit it if any letter arrives.

## 2. Continuity: if the responsible adult is unavailable
Write these down and keep them offline, for example printed in a safe place:

- **Accounts the site depends on:**
  - the domain registrar for bose.academy;
  - GitHub (the repository and Pages);
  - Firebase (Google account);
  - Stripe (payments);
  - the contact email.
- **Recovery for each account:** two-factor sign-in is on, and the recovery codes are stored with this list.
- **A second trusted adult** who knows where the list is and may act if the responsible adult can't. Before school contracts, consider making this formal, for example as an LLC member or a written authority.
- **Where the backups are:** Owner console → Backup, weekly. Keep the last four files in a private folder.
- **If the site must pause:**
  - stop new sign-ups in Firebase console → Authentication → Settings → User actions;
  - if needed, take the site offline in GitHub → the repository's Settings → Pages;
  - tell schools with classes by email;
  - keep answering privacy requests, which must still be handled within 45 days.

## 3. Privacy requests (parents, students, schools)
The privacy policy promises an answer within 45 days.

- **A parent wants to see, download or delete their child's data:** point them to `app.html?parent=me`. They get a sign-in link by email and can do it themselves. If they write instead, check that they are the parent the learner listed (their email must match), then use the same tools.
- **A school asks to delete students or classes:** confirm the request came from the school's own email domain, then delete them in the Owner console or ask the teacher to. Reply when it is done.
- **Someone asks what we hold:** send them their export (Settings → Download my data, or the parent page).
- **Keep a log:** the date of the request, who asked, what was done, and the date of the answer.

## 4. A data incident
For example a leaked password, a wrong database rule, a lost backup file, or someone seeing data they shouldn't.

1. **Stop it:**
   - change passwords and revoke keys;
   - fix or tighten the rule;
   - turn off the feature if needed.
2. **Find out what was exposed, whose data, and for how long.** Firestore and GitHub keep logs, and the `guardian` agent can review the code and the rules.
3. **Talk to a lawyer about notification.** California law requires telling the affected people when certain personal information is exposed, and also the Attorney General when more than 500 Californians are affected. Schools with a DPA (`dpa.html`) must be told quickly, as the agreement says.
4. **Write down what happened and what changed so it can't happen again.**

## 5. Membership and payments
- Only adults pay. Learners see a grown-up check before the membership page.
- Prices show before payment, payments are one-time and never renew on their own, and learning never needs a membership.
- If a parent says they were confused or charged by mistake, refund through Stripe and write down why. If the same confusion comes up twice, change the page.

## 6. Routine checklist
| When | What |
|---|---|
| Every push and every Monday | GitHub Actions runs every check (`.github/workflows/checks.yml`, the same as `bash tools/ci.sh`). A failed run emails the repository owner: fix it before the next release. |
| Weekly | Open the Owner console. Opening it once a day removes unanswered parent requests after 14 days and consent records after 3 years; the "Remove unanswered requests" button does the same at any time. Owner console → Parent permission → "Sign-ins left to remove": delete each listed user ID in Firebase console → Authentication, then press Done. (Once the Cloud Function in `functions/` is deployed, it does this automatically; see the README.) The privacy policy promises this within 7 days. Owner console → ⚑ Reports: fix real mistakes, aiming for 2 days. Owner console → Backup. |
| Monthly | Run the `guardian` agent over the last month's changes. Check `python3 tools/coverage.py`. Read the Community moderation queue. |
| Every 3 months | Try the parent-permission flow yourself with a test account, from sign-up to the parent's yes to deleting the account. Make sure the published Firebase rules match `firestore.rules`. |
| Yearly | Owner console → Parent permission → delete under-13 accounts unused for 2 years. Review the privacy policy, terms, DPA and accessibility statement. Update the continuity list. Consider an outside security review if usage has grown a lot. |
