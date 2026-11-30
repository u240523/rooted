import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';

import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from 'firebase/firestore';

import { auth, db } from './firebase';

// Register a new user
export const registerUser = async (
  name: string,
  email: string,
  password: string
) => {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  const user = credential.user;

  await updateProfile(user, {
    displayName: name
  });

  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    name: name,
    email: email,
    createdAt: serverTimestamp()
  });

  return user;
};

// Log in with email and password
export const loginUser = async (
  email: string,
  password: string
) => {
  const credential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  return credential.user;
};

// Log out
export const logoutUser = async () => {
  await signOut(auth);
};

// Reset password
export const resetPassword = async (email: string) => {
  await sendPasswordResetEmail(auth, email);
};

// Sign in or register with Google
export const loginWithGoogle = async () => {
  const provider = new GoogleAuthProvider();

  provider.setCustomParameters({
    prompt: 'select_account'
  });

  const credential = await signInWithPopup(auth, provider);

  const user = credential.user;

  const userRef = doc(db, 'users', user.uid);
  const userSnapshot = await getDoc(userRef);

  if (!userSnapshot.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      name: user.displayName || 'User',
      email: user.email,
      createdAt: serverTimestamp(),
      photoURL: user.photoURL
    });
  }

  return user;
};