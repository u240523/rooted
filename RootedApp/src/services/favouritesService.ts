import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  getDoc,
  getDocs,
  serverTimestamp
} from 'firebase/firestore';

import { db } from './firebase';

// Save a producer to a user's favourites
export const addFavourite = async (
  userId: string,
  producerId: string
): Promise<void> => {

  const favouriteRef = doc(
    db,
    'users',
    userId,
    'favourites',
    producerId
  );

  await setDoc(favouriteRef, {
    producerId,
    savedAt: serverTimestamp()
  });
};

// Remove a producer from favourites
export const removeFavourite = async (
  userId: string,
  producerId: string
): Promise<void> => {

  const favouriteRef = doc(
    db,
    'users',
    userId,
    'favourites',
    producerId
  );

  await deleteDoc(favouriteRef);
};

// Check whether a producer is saved
export const isFavourite = async (
  userId: string,
  producerId: string
): Promise<boolean> => {

  const favouriteRef = doc(
    db,
    'users',
    userId,
    'favourites',
    producerId
  );

  const snapshot = await getDoc(favouriteRef);

  return snapshot.exists();
};

// Retrieve all saved producer IDs
export const getFavouriteIds = async (
  userId: string
): Promise<string[]> => {

  const snapshot = await getDocs(
    collection(db, 'users', userId, 'favourites')
  );

  return snapshot.docs.map(document => document.id);
};