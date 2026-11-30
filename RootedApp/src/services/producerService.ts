import {
  collection,
  getDocs,
  getDoc,
  doc
} from 'firebase/firestore';

import { db } from './firebase';
import type { Producer } from '../types/Producer';

// Retrieve all producers from Firestore
export const getProducers = async (): Promise<Producer[]> => {

  console.log('Fetching producers from Firestore...');
  console.log('Firebase project:', db.app.options.projectId);

  const snapshot = await getDocs(
    collection(db, 'producers')
  );

  console.log('Number of producers:', snapshot.size);

  snapshot.docs.forEach(document => {
    console.log('Producer:', document.id, document.data());
  });

  return snapshot.docs.map(document => ({
    ...document.data(),
    id: document.id
  } as Producer));
};

// Retrieve an individual producer
export const getProducerById = async (
  id: string
): Promise<Producer | null> => {

  const documentRef = doc(db, 'producers', id);
  const snapshot = await getDoc(documentRef);

  if (!snapshot.exists()) {
    return null;
  }

  return {
    ...snapshot.data(),
    id: snapshot.id
  } as Producer;
};