/* Optional Cloud Function for bose.academy (Firebase mode).

   When a learner's account is deleted (by the learner, a parent, or the two-year rule), the app deletes the learner's
   data from Firestore, but a browser can only delete its own sign-in, not someone else's. Without this function the
   Owner console lists those sign-ins for the owner to delete by hand in Firebase console -> Authentication.

   With it deployed, deleting users/{uid} also deletes that sign-in from Firebase Authentication and clears the
   owner's to-do entry (authCleanup/{uid}). It reads and stores nothing else.

   Deploy (needs the Blaze pay-as-you-go plan; this function's use fits easily in the free monthly allowance):
     npm i -g firebase-tools && firebase login
     cd functions && npm install && cd ..
     firebase deploy --only functions --project <your-project-id>
   Tested against the emulators by tools/test-functions.cjs (see .github/workflows/checks.yml). */
const { onDocumentDeleted } = require('firebase-functions/v2/firestore');
const { initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore } = require('firebase-admin/firestore');

initializeApp();

exports.removeDeletedSignIn = onDocumentDeleted('users/{uid}', async event => {
  const uid = event.params.uid;
  try { await getAuth().deleteUser(uid); }
  catch (e) { if (e.code !== 'auth/user-not-found') throw e; } // the learner deleted their own sign-in already
  await getFirestore().doc(`authCleanup/${uid}`).delete();
});
