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

- **Accounts, recovery codes and the second trusted adult:** see section 7, *Help: the continuity list*. The real details go on the private form, never in this public file.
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
| Yearly | Check the continuity list (section 7). Owner console → Parent permission → delete under-13 accounts unused for 2 years. Review the privacy policy, terms, DPA and accessibility statement. Update the continuity list. Consider an outside security review if usage has grown a lot. |

## 7. Help: the continuity list
**This file is public:** anyone can read it on GitHub and at bose.academy/docs/. So the real details are never written here. That means where the recovery codes are kept, sign-in names, and the second trusted adult's name and phone. Fill them in on the private printable form, **Bose Academy continuity list**, which Claude prepared outside the repository. Keep the filled-in copy on paper or in a password manager, somewhere the second trusted adult knows about. Never commit it, email it unencrypted or photograph it into a shared album.

### The accounts Bose Academy depends on
| Account | What it is for | If it is lost |
|---|---|---|
| Domain registrar for bose.academy | The site's address; renews yearly | The site goes offline when the domain expires. Note the renewal date. |
| GitHub (the repository) | All code and content; GitHub Pages serves bose.academy; the weekly checks run here | No changes can be published. |
| Google account that owns Firebase | Sign-in, the database, the security rules; the owner Gmail is also the site's owner account | Nobody can run the Owner console, answer parents or delete data. |
| Stripe | Membership payments (optional) | Payments stop; refunds can't be made. |
| Contact email (the one on the privacy policy) | Parents, schools, legal and privacy requests | Requests go unanswered. The policy promises a reply within 45 days. |
| Get Briefed LLC records | The company that is legally responsible: state filings and the registered agent | Contracts and legal notices can't be handled. |

### For each account, write down on the private form
1. The sign-in name (never the password; that belongs in a password manager).
2. The two-factor method, for example a phone app or a security key.
3. **Where the recovery codes are kept.**
4. Renewal or billing dates.

### The second trusted adult
Write down, on the private form only:
- their name and phone;
- that they know where the form and the recovery codes are;
- what they may do: pause the site, answer parents and schools, renew the domain.

Gourab Basu, as owner of Get Briefed LLC, decides who this is. A written note of that authority, kept with the LLC's records, makes it formal.

### Check it
Once a year, alongside the yearly checklist above, make sure that:
- every sign-in on the form still works;
- the recovery codes are still where the form says;
- the second trusted adult still agrees to the role.
