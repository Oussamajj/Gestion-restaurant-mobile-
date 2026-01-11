const admin = require('firebase-admin');
const path = require('path');
const fs = require('fs');

// Initialiser Firebase Admin SDK
if (!admin.apps.length) {
  console.log('🔧 Initializing Firebase Admin SDK...');
  console.log('🔍 Checking environment variables...');
  console.log('   FIREBASE_SERVICE_ACCOUNT_KEY:', process.env.FIREBASE_SERVICE_ACCOUNT_KEY ? 'SET' : 'NOT SET');
  console.log('   FIREBASE_SERVICE_ACCOUNT_PATH:', process.env.FIREBASE_SERVICE_ACCOUNT_PATH || 'NOT SET');
  
  try {
    // Option 1: Utiliser un fichier de clé de compte de service
    if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
      const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
      });
      console.log('✅ Firebase initialized from FIREBASE_SERVICE_ACCOUNT_KEY');
    } 
    // Option 2: Utiliser le chemin vers le fichier JSON (recommandé pour le développement)
    else if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
      let serviceAccountPath;
      if (path.isAbsolute(process.env.FIREBASE_SERVICE_ACCOUNT_PATH)) {
        serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
      } else {
        // Résoudre le chemin relatif depuis le dossier api/ (__dirname = src/config, donc remonter de 2 niveaux)
        // Enlever le './' du début si présent
        const relativePath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH.replace(/^\.\//, '');
        serviceAccountPath = path.resolve(__dirname, '..', '..', relativePath);
      }
      
      // Vérifier que le fichier existe
      if (!fs.existsSync(serviceAccountPath)) {
        throw new Error(`Firebase service account file not found at: ${serviceAccountPath}`);
      }
      
      const serviceAccount = require(serviceAccountPath);
      
      // Vérifier que le fichier contient les champs nécessaires
      if (!serviceAccount.project_id || !serviceAccount.private_key || !serviceAccount.client_email) {
        throw new Error('Firebase service account file is missing required fields (project_id, private_key, client_email)');
      }
      
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        projectId: serviceAccount.project_id
      });
      console.log(`✅ Firebase initialized from file: ${serviceAccountPath}`);
      console.log(`   Project ID: ${serviceAccount.project_id}`);
    }
    // Option 3: Utiliser les variables d'environnement individuelles
    else if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
        })
      });
      console.log(`✅ Firebase initialized from environment variables`);
      console.log(`   Project ID: ${process.env.FIREBASE_PROJECT_ID}`);
    }
    // Option 4: Utiliser les credentials par défaut (pour Google Cloud)
    else {
      console.warn('⚠️ No Firebase configuration found, using application default credentials');
      admin.initializeApp({
        credential: admin.credential.applicationDefault()
      });
    }
  } catch (error) {
    console.error('❌ Firebase initialization error:', error.message);
    throw error;
  }
}

// Initialiser Firestore avec le project ID explicite
let db;
try {
  db = admin.firestore();
  console.log('✅ Firestore database initialized');
} catch (error) {
  console.error('❌ Error initializing Firestore:', error.message);
  throw error;
}

// Collections
const COLLECTIONS = {
  USERS: 'users',
  RESTAURANTS: 'restaurants',
  MENU_ITEMS: 'menuItems',
  ORDERS: 'orders',
  ORDER_ITEMS: 'orderItems',
  ADDRESSES: 'addresses',
  REVIEWS: 'reviews'
};

// Helper pour générer un ID
const generateId = () => {
  return db.collection('_temp').doc().id;
};

module.exports = {
  admin,
  db,
  COLLECTIONS,
  generateId
};

