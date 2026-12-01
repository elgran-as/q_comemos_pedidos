
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCCaGDxcZxpEsp-12c5h7jsOwZ6tFkyPU0",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "q-comemos-pedidos.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "q-comemos-pedidos",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "q-comemos-pedidos.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "958625788436",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:958625788436:web:3f082129e5b5a11b552d01",
  measurementId: "G-WVJ59HZW42",
};

export const firebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId && firebaseConfig.appId);

let servicesPromise;
let cartServicesPromise;

const loadFirebaseModules = () => Promise.all([
  import("firebase/app"),
  import("firebase/auth"),
  import("firebase/firestore"),
]);

const getApp = (appSdk, name) => {
  const existingApp = appSdk.getApps().find((app) => app.name === name);
  return existingApp || appSdk.initializeApp(firebaseConfig, name);
};

export const getFirebaseServices = () => {
  if (!firebaseConfigured) {
    return Promise.reject(new Error("Firebase no está configurado."));
  }

  if (!servicesPromise) {
    servicesPromise = loadFirebaseModules().then(([appSdk, authSdk, firestoreSdk]) => {
      const app = getApp(appSdk, "[DEFAULT]");
      return {
        auth: authSdk.getAuth(app),
        db: firestoreSdk.getFirestore(app),
        authSdk,
        firestoreSdk,
      };
    });
  }

  return servicesPromise;
};

export const getCartServices = () => {
  if (!firebaseConfigured) {
    return Promise.reject(new Error("Firebase no está configurado."));
  }

  if (!cartServicesPromise) {
    cartServicesPromise = loadFirebaseModules().then(
      ([appSdk, authSdk, firestoreSdk]) => {
        const app = getApp(appSdk, "q-comemos-cart");
        return {
          auth: authSdk.getAuth(app),
          db: firestoreSdk.getFirestore(app),
          authSdk,
          firestoreSdk,
        };
      },
    );
  }

  return cartServicesPromise;
};
