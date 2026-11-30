import { initializeApp, cert, deleteApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import fs from 'node:fs';

// Load Firebase administrator credentials
const serviceAccount = JSON.parse(
  fs.readFileSync(
    new URL('../serviceAccountKey.json', import.meta.url),
    'utf8'
  )
);

// Verify the Firebase project
if (serviceAccount.project_id !== 'rooted-27cf0') {
  throw new Error('Incorrect Firebase project');
}

// Initialise Firebase Admin
const app = initializeApp({
  credential: cert(serviceAccount)
});

const db = getFirestore(app);

// Load seasonal produce data
const produce = JSON.parse(
  fs.readFileSync(
    new URL('../data/seasonalProduce.json', import.meta.url),
    'utf8'
  )
);

// Upload data to Firestore
const seedDatabase = async () => {
  try {
    console.log('Starting seasonal produce upload...');

    for (const item of produce) {

      const { id, ...data } = item;

      await db
        .collection('seasonalProduce')
        .doc(id)
        .set(data, { merge: true });

      console.log(`Uploaded: ${item.name}`);
    }

    console.log(
      `Successfully uploaded ${produce.length} produce items!`
    );

  } catch (error) {
    console.error('Upload failed:', error);
    process.exitCode = 1;
  } finally {
    await deleteApp(app);
  }
};

seedDatabase();