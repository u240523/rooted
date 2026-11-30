import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';

import {
  doc,
  setDoc,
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

  // Create the user's Firestore profile
  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    name: name,
    email: email,
    createdAt: serverTimestamp()
  });

  return user;
};

// Log in an existing user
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

// Log out the current user
export const logoutUser = async () => {
  await signOut(auth);
};

// Send a password reset email
export const resetPassword = async (email: string) => {
  await sendPasswordResetEmail(auth, email);
};