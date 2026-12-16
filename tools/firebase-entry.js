// The parts of the Firebase SDK that assets/account/account.js uses, bundled into assets/account/firebase.js.
// Rebuild (needs Node): see "Accounts" in tools/README.md.
export { initializeApp } from "firebase/app";
export { initializeAuth, browserLocalPersistence, indexedDBLocalPersistence, browserPopupRedirectResolver, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, sendEmailVerification, signOut, deleteUser, updateProfile, verifyBeforeUpdateEmail } from "firebase/auth";
export { getFirestore, doc, getDoc, setDoc, deleteDoc, collection, getDocs, serverTimestamp } from "firebase/firestore/lite";
