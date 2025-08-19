 import admin from 'firebase-admin';

    // Check if Firebase Admin SDK is already initialized
    if (!admin.apps.length) {
        admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: process.env.FIREBASE_PRIVATE_KEY, // Handle newline characters
        }),
      });
    }
export const adminAuth = admin.auth()