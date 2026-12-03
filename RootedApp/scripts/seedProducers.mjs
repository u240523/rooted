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

// Verify the correct Firebase project
if (serviceAccount.project_id !== 'rooted-27cf0') {
  throw new Error('Incorrect Firebase project');
}

// Initialise Firebase Admin
const app = initializeApp({
  credential: cert(serviceAccount)
});

const db = getFirestore(app);

// Load producer dataset
const producers = JSON.parse(
  fs.readFileSync(
    new URL('../data/producers.json', import.meta.url),
    'utf8'
  )
);

// Upload producers to Firestore
const seedDatabase = async () => {
  try {
    console.log('Starting producer upload...');

    for (const producer of producers) {

      const { id, ...data } = producer;

      await db
        .collection('producers')
        .doc(id)
        .set(data, { merge: true });

      console.log(`Uploaded: ${producer.name}`);
    }

    console.log(
      `Successfully uploaded ${producers.length} producers!`
    );

  } catch (error) {
    console.error('Upload failed:', error);
    process.exitCode = 1;
  } finally {
    await deleteApp(app);
  }
};

seedDatabase();