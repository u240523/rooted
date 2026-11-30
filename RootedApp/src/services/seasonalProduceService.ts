import {
  collection,
  getDocs
} from 'firebase/firestore';

import { db } from './firebase';

import type { SeasonalProduce } from
  '../types/SeasonalProduce';

export const getSeasonalProduce = async ():
  Promise<SeasonalProduce[]> => {

  const snapshot = await getDocs(
    collection(db, 'seasonalProduce')
  );

  return snapshot.docs.map(document => ({
    ...document.data(),
    id: document.id
  } as SeasonalProduce));
};