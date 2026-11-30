# Bose Academy

Master every skill. Understand every concept. A free learning site for Pre-K through college, with lessons, unlimited practice, a knowledge map, classes for teachers, a moderated community, and certificates anyone can verify.

## What's here

| Path | What it is |
| --- | --- |
| `public/index.html` | Landing page (`/`) |
| `public/app.html` | The learning app (`/app`): sign-in, Learn, Courses, classes, Community, Downloads, Library, Certificates, Impact, Owner console |
| `server/server.js` | The server: accounts, saved progress, classes, community, certificates, owner tools. No dependencies. |
| `server/curriculum.json` | Courses and milestone badges the server checks before issuing certificates |
| `tools/` | Sources for `public/app.html`: `base.html` (the prototype), `firebase.html` (Firebase accounts), `bridge.html` (server connection), `ui.html` (design layer), `features.html` (Find my level, Mastery Challenge, worked examples), `video.html` (lesson videos), `printables.html` (designed worksheet and lesson packet PDFs), `vendor-qrcode.html` (QR code library, MIT). Edit these, then run `python3 tools/build.py`. `tools/e2e.cjs` is a full browser test. |
| `server/assessments.json` | Classwork, quizzes and unit tests with answer keys, TK to grade 12, for Math, ELA, Science and Social Studies. Built from `tools/assess-src/*.txt` by `tools/build_assess.py` (which `tools/build.py` runs). Only teachers can load it on the full site. |
| `prototype/` | The earlier single-file prototype, kept for reference |

Data is stored in a SQLite file (`lumen.db`) inside `DATA_DIR`. Back that folder up.

## Run it on your computer

Needs Node.js 22.5 or newer.

```sh
OWNER_USERNAME=yourname OWNER_PASSWORD='a-long-password-12+' npm start
```

Open http://localhost:3000. The Owner account is created the first time the server starts with those two variables. After that, remove `OWNER_PASSWORD`. You can also create it with `npm run create-owner -- yourname 'a-long-password'`.

## GitHub Pages (demo mode)

GitHub Pages can't run the server, so `index.html` and `app.html` at the repo root are copies made by `python3 tools/build.py`. On Pages the app runs in demo mode: Learn, Courses, the knowledge map, practice, Library, Downloads and Settings work, and progress is saved in the visitor's browser. Accounts, classes, community and certificates need the full site below.

## Accounts on GitHub Pages with Firebase (free)

With Firebase set up, the GitHub Pages site gets real accounts: sign-up, sign-in (username or "Continue with Google"), progress saved to the account, teacher classes, community, certificates and the owner console. Firebase's free plan covers it.

1. Create a project at console.firebase.google.com (Analytics not needed).
2. **Authentication → Sign-in method:** enable **Email/Password**, and inside it **Email link (passwordless sign-in)** (parents of learners under 13 answer by email), and **Google**. Under **Settings → Authorized domains**, add `bose.academy` and `codea259-pixel.github.io`. In **Project settings**, set the public-facing name to "Bose Academy" so the parent email says "Sign in to Bose Academy".
3. **Firestore Database → Create database** (production mode).
4. **Firestore → Rules:** paste `firestore.rules`, replace `PASTE_OWNER_GMAIL` with the owner's Gmail address, and publish. Keep the Gmail out of the repo.
5. **Project settings → Your apps → Web app:** copy the `firebaseConfig` object into `firebase-config.js` at the repo root (these values are public).

The owner signs in with "Continue with Google" using that Gmail. `tools/e2e-firebase.cjs` tests all of this against the Firebase emulators. Not available in this mode: password resets for teacher-made student logins and the Claude-powered Ask Lumi (it uses built-in guiding questions instead).

## Put it on the internet

Any host that runs a Docker container with a persistent disk works (Render, Railway, Fly.io, a VPS):

1. Deploy this repo with the included `Dockerfile`.
2. Attach a persistent disk/volume at `/data`.
3. Set `OWNER_USERNAME` and `OWNER_PASSWORD` for the first start, then remove the password.
4. Optionally set `SESSION_SECRET` to a long random string (otherwise one is generated and kept in `/data`).
5. Serve it over HTTPS (the hosts above do this for you). Sign-in cookies are marked secure in production.

## Teacher page and assessments

The Teacher tab has four sections:

- **Classes**: create classes, make student logins, assign practice, live view, Gem Challenges and parent reports.
- **Assessments**: pick a grade (TK to 12) and subject (Math, ELA, Science, Social Studies) to see its units. TK to grade 8 follow the district programs' units in order (Eureka Math and Eureka Math², Benchmark Advance for TK to 5 and Collections for 6 to 8, Mystery Science and Discovery Education topics, and the California History-Social Science framework). Each unit has lessons, and each lesson has classwork with hints and a 15-minute lesson quiz; each unit has a 20 to 28 question unit test with word problems, reading passages, short answers, and a CER, writing response or performance task scored with a 4-point rubric. Every question has a DOK level. Preview a version, download it as a PDF with the answer key, rubric and supports for English learners and students with IEPs, then assign it to a class or one student, with an optional timer. **Trimester benchmarks** mix questions from the units a class covered. **Versions**: each trimester gets a new set of unit tests and lesson quizzes, picked first during that trimester once the Owner sets the trimester dates ("Set trimester dates"); teachers can also copy and edit any test or quiz into their own version, private or shared.
- **Gradebook**: scores per student and assessment. Multiple choice and number answers score automatically; you score written answers with the sample answer or rubric beside them, add comments, then release scores to students. Download a CSV.
- **Grade guides**: for each grade and subject, the year's focus, priority California standards, units and supports. The Owner can type in the district's adopted program for each grade and subject.

Students find assigned work under **My classes**. Questions appear when they press Start, which also starts any timer; answers save as they go and are turned in automatically when time runs out. The answer key never reaches students' browsers, and they see scores only after the teacher releases them.

All questions are original, written to the California standards; they do not reproduce any publisher's materials. To add or edit content, change the files in `tools/assess-src/` (`v2/<subject>-<grade>.txt` for every grade; math, ELA and social studies 9 to 12 now live in v2 too, while high school science is still in `sci.txt`, `versions/` for trimester sets; the format is described at the top of `tools/build_assess.py`, with writing and review guides in `WRITING.md` and `REVIEW.md`) and run `python3 tools/build.py`. `node tools/validate-assess.cjs` builds, grades and prints every assessment to check it (if it times out loading the page, start the test server and run `BASE=http://localhost:3922 node tools/validate-assess.cjs`, which signs in first); each unit has 5 to 8 lessons, more for harder units; `tools/e2e-assess.cjs` tests the whole flow against a running server.

On GitHub Pages with Firebase, the answer bank is a public file (`server/assessments.json`), so a determined student could find it, and students in a class can read an assigned test's questions before pressing Start; the full site keeps both behind sign-in. Firestore rules still stop students from reading keys stored with assigned tests, changing answers after turning them in, or setting their own scores.

## Skill search

The top of the Learn page has a search box. Typing a word (like "fraction", "verb" or "planet") lists the best matching skills from every subject and grade, with each one's subject, grade, unit and mastery level. Choosing one (click, or Enter for the top match; arrow keys move through the list, Escape clears it) switches to that subject and opens the skill's lesson with its Practice button ready.

Under the skills, the search lists **lessons** from the lesson library. Lessons linked to a matching skill come first, then lessons whose names or questions match. Each skill's page also lists its lessons in order (**"N lessons for this skill"**). The links come from:
- each test-bank unit's skills list (the third field of a `unit:` line in `tools/assess-src/v2/`);
- `tools/assess-src/links.json`, for units that teach a skill without adding its generated questions to the unit's classwork;
- the Learn-only units in `tools/lessons-src/`. These are short practice lessons for computer science, financial literacy, Spanish and college-level topics that have no test-bank unit. The format is at the top of `tools/build_lessons.py`, and the writing rules are in `tools/lessons-src/WRITING.md`.

**`python3 tools/coverage.py`** checks that every Learn skill has at least 5 linked lessons (the independent review's target) and lists any that don't. A few kid-language search words are mapped to the content's words (for example "rockhound" → rocks), in `SYN` in `tools/pkg.html`.

## Game: levels, quests, the gem shop and Lumi's Realm

- **Levels and ranks:** learners earn XP only by learning (correct answers, missions, quests, and turning in classwork and lesson quizzes; unit tests and benchmarks give nothing). XP raises their hero's level and rank, from Apprentice to Legend.
- **Quests and treasures:** three daily quests and two weekly quests give gems and XP; finishing all three daily quests opens a treasure chest. Treasures (badges) mark milestones such as streaks, levels and mastered skills.
- **Gem shop:** gems come from correct answers, quests, classwork, battles and teachers' bonus gems. They buy hats, outfits, magic items, pets and backgrounds for the learner's hero avatar. Items are only for fun.
- **Bose Arcade (the Arcade tab):** a game hub with a daily play-time tube. **Spell Quest** is a fantasy world of seven lands that open as the hero levels up; in battle every spell is a question from the learner's own grade-level skills, a wrong answer shows the worked solution, and wins can drop gear (Common to Legendary). Five more games share the same questions (Spell Quest's subject picker carries over), answer rules and gems:
  - **Dungeon Dash:** an action arena drawn in pixel art. The learner picks one of four heroes: **Thromar the Runesmither** (tank and support: a runic hammer that stuns; Rune Ward is a glowing floor rune that shields him and explodes on monsters), **Vespera the Shadow-Weaver** (fast striker: two daggers aimed at the most dangerous monster; Blink Strike), **Aegis-7 the Relic Sentinel** (heavy tank: orb blasts; Energy Shield is a wall that blocks fireballs and missiles) or **Malakor the Alchemical Mystic** (support and area control: flasks that leave acid pools; Healing Mist). They move with WASD or the arrow keys (or by dragging on a touch screen; phones get a tall arena) while waves of slimes, bats, fireball-throwing imps and missile-casting wisps attack. The hero attacks the nearest monster automatically; each attack uses a charge, and charges come from right answers (20 per answer, more for answers in a row; after 3 misses Lumi lends 6). Space uses the hero's special move for 5 charges. Bouncing fireballs and homing missiles must be dodged (missiles can be shot down). Monsters drop jewels, coins and hearts: coins add to the score, and jewels level the hero up. Each level-up asks a question and then **rolls for gear** on a spinning reel: Common (small boosts, 58%), Rare (more damage or faster attacks, 28%), Mystic (Starlight Bubble, Storm Crown, Orbiting Blades, Frost Nova Amulet, Ghost Boots, 11%) or Legendary (Phoenix Feather second life, Titan's Fury power surge, Dragon Familiar, Crown of Time, 3%). A right answer on the first try makes the roll luckier, and a pity counter makes a Legendary more likely after a long dry spell. Every 5th wave is an Ogre King boss, and a question opens the stairs to a deeper floor (Stone Halls, Mossy Crypt, Lava Depths, Crystal Vault). A run pays 1 gem per wave cleared, up to 12, and keeps the best wave and score.
    The **upgrade dashboard** under the hero cards buys lasting upgrades for each hero (attack power, attack speed, special power, extra hearts, boots, battery; 20 to 160 coins a level) and shows the gear collection. **Upgrade coins are earned only by studying:** 1 per right answer in practice, 10 per finished practice mission, 5 per lesson opened (up to 3 a day), 20 per classwork or lesson quiz turned in, and 15 each time a skill reaches Proficient or Mastered. The dashboard shows what was earned since the last visit and a Go learn button.
  - **Snake Arena:** a slither-style arena against 10, 20 or 30 computer snakes (Easy, Normal or Hard). Steer with the mouse, a finger or the arrow keys, and hold to boost. A question shows above the arena with three colored **answer orbs** placed around the snake: steering into the right one grows it (+30 length, more for answers in a row) and gives a 5-second star shield to slide through other snakes; a wrong one shrinks it by 12% and shows the right answer. One knock-out per round can be undone by answering a question (back with half the length). Rounds last 3 minutes and pay 1 gem per right answer (up to 8) plus 3, 2 or 1 for finishing first, in the top 3 or top 5. The start screen shows the computer snakes playing live, and **Bot brains** shows what they are thinking. The game engine and bot AI live in `snake-arena/` (see its README); `tools/build.py` bundles it into the app.
  - **Pet Pals:** learning feeds a pet (1 snack per 10 right answers, per finished practice mission, per lesson opened up to 3 a day, and 2 per classwork or lesson quiz turned in; a treat each time a skill reaches Proficient or Mastered). Snacks grow it from an egg to Baby, Young and Hero form, unlock dress-up items, and a daily question earns a treat. The pet also appears on the Learn page. Caring for it uses no play time.
  - **Turbo Trivia Kart:** four tracks (Sunny Speedway, Candy Canyon, Jungle Jump, Moon Loop) with 10, 12, 14 and 16 gates; a medal on one track unlocks the next. Each gate has 3 answer lanes; steer with the arrow keys, the 1 2 3 keys or the lane buttons within 5 seconds (8 in Relaxed mode, the default up to grade 2). Right lanes boost, wrong ones bump and show the answer; half, 7 in 10 or 9 in 10 right earn bronze, silver or gold (1, 2 or 3 gems), and a new best time on a track adds 3 more.
  - **Goblin Gate:** tap a pad, pick a laser, frost or bubble tower and answer a question to build it; upgrades need 2 or 3 right answers in a row. Three maps (Meadow Path, Forest Trail, Snowy Pass) have 4, 6 and 8 waves of tougher, faster goblins trying to reach the castle's 10 cookies, and winning a map unlocks the next; the field pauses during questions unless Speedy mode is on. A win earns 1 to 3 stars (3, 5 or 8 gems the first time on Meadow Path, 2 more per star level on each later map; 1 gem for a repeat).
  - **Block Builder:** falling number blocks clear when 2 or 3 side by side or stacked make the target (Make 10 or 20 by adding, Make 24 or 36 by multiplying); every 5 clears is a new level with faster blocks and bigger points, a next-block preview helps plan, chains score combos, and a round pays 1 gem per 4 clears, up to 8.
  Learners get a daily play time (10 minutes, plus 5 minutes for every 10 minutes of learning, up to 30 minutes a day by default); it ticks only while a battle, race or round is running, so browsing the hub and caring for the pet use none of it. The Owner changes these numbers, or turns the Arcade off, in Owner console > Feature flags. Teachers, parents and the Owner can play without a limit to try it. A Calm mode switch (and the device's reduced-motion setting) stops the animations.
- **Next Level (the Arcade's second tab, for grades 6 to 12):** the Arcade has two tabs that everyone can switch between: **Young Explorers** (the games above) and **Next Level**, a sleeker section of strategy, logic and simulation games. A learner's first visit opens the tab for their grade, and the choice is remembered. Next Level games use no play time.
  - **Today's loop (about 5 minutes):** solve the Cipher, solve Equation Code and trade through one Market Sim month. Finishing all three gives +20 XP and +5 gems and grows a daily streak.
  - **Player card:** level and XP, stats from real mastery (Logic = Math, Rhetoric = ELA, Science, History, Code, Finance, Languages: the level is the number of skills Proficient or better, and the bar is the share Proficient in the learner's grade band), titles earned by playing (Codebreaker, Lexicon, Equation Engine, Mathlete, Investor, Bull Run, Beat the Market, On Fire, Unstoppable, Polymath) and an accent colour.
  - **Cipher:** a daily five-letter academic word (106 words from math, science, ELA, social studies, finance and computer science) in six tries, Wordle-style. Guesses must be real words: they are checked against `public/words5.txt` (12,604 words from the MIT-licensed *an-array-of-english-words*, with offensive words removed), which is fetched only when the puzzle opens. After three guesses the subject is shown as a hint; the end screen gives the definition, stats and a shareable result.
  - **Equation Code:** a daily hidden 8-character equation (like 9×8+3=75). Every guess must be a true equation that follows the order of operations, so each guess is practice. Same colours, stats and sharing as Cipher; everyone gets the same puzzles each day.
  - **Market Sim:** invest $10,000 for 12 months in five companies (tech, energy, food, health, retail), an index fund, a bond fund and a 3% savings account. Monthly news moves each sector, with the reason explained. Stock trades cost $2, and some investments pay dividends or interest. At months 3, 6 and 9 the Research Desk asks a concept question (compounding, diversification, dividend yield, bond prices, inflation, the Rule of 72…); a right answer reveals next month's headline early. The year-end report compares the result with the index fund and savings and explains diversification, fees and income.
  - **Skill Tree:** the real skill map as an RPG talent tree. Tiers are grades and nodes are skills: ★ Mastered, ✓ Proficient, a progress ring while practising, ◆ ready (building blocks done) or 🔒 locked. Each skill that reaches Proficient earns a skill point, and Mastered earns one more. Points buy banners, avatar frames and emblems for the player card, and streak freezes (each covers one missed day of the loop; hold up to 2). Choosing a goal skill lights up the route of prerequisites still to learn; the hub shows the next step, and **Train** opens that skill's lesson. The daily loop's XP grows 10% for each day in a row, up to ×1.5.
  - **Crossroads:** history decision simulators. *Thirteen Days* (advising President Kennedy in the Cuban Missile Crisis), *Houston, We've Had a Problem* (Apollo 13 from Mission Control) and *A More Perfect Union* (the Constitutional Convention). Each has five decisions with three choices that move three meters (for example risk of war, security and allies' trust). After every choice the learner sees its consequence and what really happened, sometimes with a primary source. Some paths end early (war, a failed rescue, a convention that breaks apart). The ending compares the learner's path with history ("Historian's eye") and adds the bigger picture.
  - **Lab Bench:** two labs where the science is computed, not scripted.
    - *Projectile Lab:* launch at any angle and speed on Earth, the Moon or Mars, with the trajectory, range, flight time and peak drawn. A guided investigation runs from hypothesis through a fair test (one changing variable, at least 5 angles), a data table and a range-vs-angle graph, to a claim, evidence and reasoning that are checked against the learner's own data. A target challenge awards stars.
    - *Titration Lab:* neutralise 25.00 mL of HCl with 0.100 M NaOH, choosing phenolphthalein, bromothymol blue or methyl orange, with a live pH meter and pH curve. Mark the endpoint (stars for accuracy), then find an unknown acid's concentration with M₁V₁ = M₂V₂.
  - More titles: Pathfinder, Skill Collector, Strategist, Historian, Steady Hand, Physicist and Chemist.
- **Membership (unlimited play):** payments go through **Stripe Payment Links**. In Owner console > Membership, the Owner sets up a **monthly** and an **annual** plan, each with a price and its own Stripe payment link (`https://buy.stripe.com/...`; leave a plan's link empty to offer only the other one). In Stripe, add a custom field named "Username or class code" to each link. Parents and teachers see both plans side by side, with the annual plan marked best value (learners only after a grown-up check). The offer page asks who the membership is for (prefilled with the learner's username, or a teacher's class code) and sends it to Stripe as the payment's `client_reference_id`. After a payment, the Owner types that username or class code and picks 1 month (monthly plan), 3, 6 or 12 months (annual plan); a class code covers every learner in the class, and time is added to any membership that's still running. Learning is never behind membership.
- **Class competitions:** in each class card the teacher can show a weekly leaderboard (XP from learning this week, never test scores), split the class into teams for a weekly team race with a prize, and give 1 to 20 bonus gems to a student, a team or the class with a reason.

XP, gems and play time are kept with each learner's own progress, so a determined student could change their own numbers; the game is for motivation, not grades. The Firestore rules let learners write only their own leaderboard row and claim only their own bonus gems, once. `tools/e2e-game.cjs` tests the game against a running server.

## Agents for a small team

Five agents help a very small team keep the content and the promises in good shape. Each owns one area:
- **`atlas`** writes lessons;
- **`sentinel`** checks accuracy and teaching, and works through reported mistakes;
- **`compass`** keeps skills linked to lessons and search working;
- **`guardian`** reviews privacy, child safety and compliance, and only reports;
- **`content-auditor`** does deep sweeps of the older content.

They are in `.claude/agents/`. For a goal that spans several of them, the **`conductor`** skill (`.claude/skills/conductor/`) splits it into work orders, runs them in order, integrates and reports. A person approves every change before it goes live. `docs/independent-review-2026-11.md` tracks the November 2026 independent review item by item.

## Finding mistakes in the content

- **`node tools/audit.cjs`** checks everything learners see, mechanically, in a headless browser (run `python3 tools/build.py` first):
  - every practice skill's questions, 120 per skill: no crashes or broken text, distinct choices, answers that grade as correct (and decimal answers when asked for), hints and worked steps, and no question with two different answers;
  - the Arcade answer choices;
  - the Next Level content (Cipher words and definitions, a year of daily equations, Crossroads decisions, Market Sim questions and news, the lab physics and chemistry);
  - test bank text.

  Options: `--spell` lists words not in an English word list (after `npm i --no-save an-array-of-english-words@2.0.0`), `--sample math 6` prints practice questions with answers to read, and `--json file` saves the findings.
  If loading from a file hangs, start the test server and run `BASE=http://localhost:3922 node tools/audit.cjs`.
- **`node tools/validate-assess.cjs`** builds, grades and prints every lesson, test and benchmark.
- **Reported mistakes:** every lesson question and practice question has a "Report a problem with this question" link. The learner picks a reason from a list and can't type a message. Reports record the question and the reason, never who sent them. **Owner console → ⚑ Reports** lists them with the reference (`<lesson id>:<item>` or `skill:<id>`). Fix the source, then mark each report "Fixed" or "Not a mistake". The panel shows how many are open, the oldest, and the typical time to fix over the last 90 days. Closed reports are deleted after a year.
- **The content-auditor agent** (`.claude/agents/content-auditor.md`) runs both and then reads the content like a careful teacher: it works every question out, checks answer keys, facts, wording, grade level and spelling, and fixes clear mistakes with the smallest edit. It lists anything uncertain for a person and never pushes to the live branch. In Claude Code, ask: "Use the content-auditor agent to check math grades 6 to 8."

## Ask Lumi (AI tutor)

Practice questions have an **Ask Lumi** button. With `ANTHROPIC_API_KEY` set on the server, Lumi uses Claude as a Socratic tutor that asks guiding questions and is instructed never to reveal or confirm answers (model: `LUMEN_TUTOR_MODEL`, default `claude-haiku-5-5`; limited to 30 messages per student per 10 minutes). Without a key, or with the "AI tutor feedback" flag off in the Owner console, it falls back to built-in guiding questions from each problem's hint ladder.

## Accounts

- **Learners of any age** sign up themselves. The age question has no answer picked in advance. Under 13 (COPPA):
  - On Firebase, the learner gives a parent's or guardian's email and Firebase emails the parent a sign-in link. It opens `app.html?parent=<learner>`, which explains what is saved and asks the parent to agree or to delete the account.
  - Until a parent agrees, the learner's progress is saved only on their device (`lumen_wait_<uid>` in the browser) and certificates are off. A banner lets them resend the email or change it. If nobody answers in 14 days, the parent's email is deleted.
  - `firestore.rules` lets only someone signed in with that verified email record the answer (`consents/{uid}`), read the child's progress, or delete the child's data.
  - On the own server, the parent ticks a permission box instead, because the server can't send email.
  - Under-13 accounts can read the Community but not post.
- **Classes**: a teacher can also create logins from the Teacher tab (type the names, Bose Academy makes usernames and passwords, no email needed, only the first name is kept). These count as the school's permission for school use, so they don't wait for a parent.
- **Teachers and parents** sign up with an email. The Owner can mark teachers as verified, which lets them moderate the community.
- **Owner**: created on the server only, never through the website.

## Privacy and the law

- **`privacy.html` and `terms.html`** (built from `tools/legal/` by `tools/build.py`) are linked from the landing page, the app's footer, sign-up and Settings. The contact details live in `tools/legal/legal.json`. COPPA requires the operator's name, mailing address, phone and email; blanks show as highlighted gaps and the build prints a reminder. Update the `updated` date, and `POLICY` in `tools/firebase.html`, whenever the policy changes.
- **Your data** (Settings): anyone can download everything stored about them as JSON, or delete their account (password or Google sign-in again). Teacher-made logins are removed by the teacher. Teachers with classes email the owner instead.
- **Parents** use `app.html?parent=me` (they get a sign-in link by email) to see each child's progress, download their data, say yes, or delete the account.
- **Community**: authors can delete their own posts and replies (California Business and Professions Code 22581).
- **Owner console → Parent permission**: remove unanswered parent emails, and at least once a year delete under-13 accounts that nobody has used for two years. The privacy policy promises both.
- **Consent record:** each parent-permission event is kept for 3 years as a record that parents were asked and their choices were followed. The events are: asked, granted, deleted by a parent, request expired, deleted after 2 years unused, and, on the own server, the permission box ticked at sign-up. A record holds only the event, the date, the policy version and a code: random on Firebase (kept in the account's private record), a keyed hash on the server. Once the account is deleted, the code links to nobody. Only the owner can read the records, nobody can change them, and they are in the backup. Opening the Owner console removes records older than 3 years once a day; the server does it at start-up.
- **Sign-ins of deleted learners (Firebase):** when a parent or the 2-year rule deletes a learner, the browser can't remove that learner's Firebase sign-in. Owner console → Parent permission lists them; delete each one in Firebase console → Authentication, then press Done. The privacy policy promises this within 7 days. A deleted learner who signs in again removes their own sign-in. **To make this automatic:** deploy the small Cloud Function in `functions/`. When a learner's `users/{uid}` document is deleted, it deletes that learner's sign-in and clears the Owner console entry. It reads and stores nothing else. It needs the Firebase Blaze (pay-as-you-go) plan; at this site's size its use should fit in the free monthly allowance. To deploy: `npm i -g firebase-tools && firebase login`, then `cd functions && npm ci && cd ..`, then `firebase deploy --only functions --project <your-project-id>`. `firebase.json` deploys only the function and never the database rules, which you paste in the console with your Gmail filled in. The emulator test is `tools/test-functions.cjs`, and it runs on GitHub with the other checks.
- Have a lawyer review the policy and terms before relying on them for schools or payments.
- **Who decides (governance):** Bose Academy is a product of **Get Briefed LLC**, a company owned by Gourab Basu, and is run by Arin Bose. Gourab Basu, as the responsible adult and owner, signs agreements for the LLC, answers legal, privacy and school requests, and holds the owner account, the domain, GitHub and Firebase. Arin Bose builds and runs the product with him. The privacy policy, terms and data privacy agreement name the LLC as the company legally responsible, from `tools/legal/legal.json` (`company`).
- **Pages for schools and families:** `privacy.html#parents` (one-screen parent summary), `accessibility.html` (accessibility statement; check with `node tools/a11y.cjs` after `npm i --no-save axe-core@4.10.2`), `dpa.html` (a Student Data Privacy Agreement template aligned with California Education Code 49073.1, SOPIPA and FERPA), `.well-known/security.txt` (where to report a security problem).
- **Security settings to keep on:** two-factor sign-in on the GitHub and Google accounts that own the site; GitHub secret scanning and Dependabot alerts on the repository; in Firebase, password sign-in rules as they are, and App Check if abuse appears.
- **Brand name (decided November 2026):** we keep "Bose Academy" long-term. The site stays free and says it is not affiliated with Bose Corporation, and it never uses the Bose logo or audio-related imagery.


## Operations

- **Every check at once:** `bash tools/ci.sh` runs the build, the lesson coverage check, the content audit, the server's browser tests and the accessibility check, each against a fresh test server. GitHub Actions runs it, plus the Firebase rules tests against the emulator, on every push and every Monday (`.github/workflows/checks.yml`).
- **Runbook:** `docs/operations-runbook.md` covers what to do about a legal letter, continuity if the responsible adult is unavailable, privacy requests, a data incident, and a weekly-to-yearly checklist. To report a security problem, see `SECURITY.md`.

- **API key:** the Lumi AI tutor reads `ANTHROPIC_API_KEY` from the server's environment. It is never in the repository or in pages sent to browsers. `firebase-config.js` holds only the public Firebase web settings, which are safe to publish; the Firestore rules protect the data.
- **Lumi limits:** each learner can send Lumi 30 messages a day (and 30 in any 10 minutes). The built-in hint ladder in every problem always works. The Owner console (Feature flags) shows Lumi messages per day for the last two weeks. The "AI tutor feedback" flag switches Lumi off entirely.
- **Backups:** on the own server, copy `DATA_DIR/lumen.db` (with `lumen.db-wal`) every day; it is the whole database. On Firebase, export Firestore once a week: in the Google Cloud console open Firestore, then Import/Export, and export to a Cloud Storage bucket (this needs the Blaze plan), or run `gcloud firestore export gs://YOUR_BUCKET`. Keep at least the last four exports.
