/* Tests functions/index.js against the Firebase emulators: deleting a learner's users/{uid} document must remove the
   learner's sign-in and the owner's to-do entry, and must not touch anyone else's sign-in.
     cd functions && npm install && cd ..
     then, from a folder with a firebase.json that points "functions.source" at this repository's functions folder and
     has a "firestore" section (the repository's own firebase.json has none, so deploying never touches the rules):
     npx firebase emulators:exec --only auth,firestore,functions --project demo-bose "node <repo>/tools/test-functions.cjs"
   .github/workflows/checks.yml does exactly this. The admin SDK ignores security rules, so any rules file will do. */
const path = require('path');
const fa = p => require(require.resolve('firebase-admin/' + p, { paths: [path.join(__dirname, '..', 'functions')] }));
const { initializeApp } = fa('app'), { getAuth } = fa('auth'), { getFirestore } = fa('firestore');
initializeApp({ projectId: 'demo-bose' });
const auth = getAuth(), db = getFirestore();
const wait = async (test, what) => { for (let i = 0; i < 60; i++) { if (await test()) return; await new Promise(r => setTimeout(r, 500)); } throw new Error('timed out waiting for ' + what) };
const exists = uid => auth.getUser(uid).then(() => true, () => false);
(async () => {
  for (const uid of ['kid1', 'kid2', 'other']) { await auth.createUser({ uid, email: uid + '@accounts.bose.academy', password: 'password123' }); await db.doc('users/' + uid).set({ username: uid }) }
  await db.doc('authCleanup/kid1').set({ at: Date.now() });
  // a parent deletes kid1; kid2 deletes their own sign-in first (as the app does), then their data goes
  await db.doc('users/kid1').delete();
  await auth.deleteUser('kid2'); await db.doc('users/kid2').delete();
  await wait(async () => !(await exists('kid1')), "kid1's sign-in to be removed");
  await wait(async () => !(await db.doc('authCleanup/kid1').get()).exists, "the owner's to-do entry to clear");
  await new Promise(r => setTimeout(r, 3000)); // give the kid2 trigger time to run (it must not fail or touch others)
  if (!(await exists('other'))) throw new Error("another learner's sign-in was removed");
  console.log('✓ deleting users/{uid} removes that sign-in and the to-do entry; a sign-in already gone is fine; others are untouched');
})().catch(e => { console.error('FAIL', e.message); process.exit(1) });
