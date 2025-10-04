# Firebase Setup Guide

## 1. Crear proyecto en Firebase Console

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto llamado `pwa-dashboard-mati`
3. Habilita los siguientes servicios:
   - Authentication (Google)
   - Firestore Database
   - Storage
   - Functions

## 2. Configurar variables de entorno

Crea el archivo `apps/frontend/.env.firebase` con:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=pwa-dashboard-mati.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=pwa-dashboard-mati
VITE_FIREBASE_STORAGE_BUCKET=pwa-dashboard-mati.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here

# API URL para Firebase Functions
VITE_API_URL=https://us-central1-pwa-dashboard-mati.cloudfunctions.net/api
```

## 3. Configurar Authentication

1. En Firebase Console > Authentication > Sign-in method
2. Habilita Google
3. Configura el dominio autorizado: `localhost:3000`

## 4. Configurar Firestore

1. En Firebase Console > Firestore Database
2. Crea la base de datos en modo de prueba
3. Las reglas ya están configuradas en `firestore.rules`

## 5. Configurar Storage

1. En Firebase Console > Storage
2. Las reglas ya están configuradas en `storage.rules`

## 6. Deploy

```bash
# Deploy hosting (frontend)
npx firebase-tools deploy --only hosting

# Deploy functions (backend)
npx firebase-tools deploy --only functions

# Deploy rules
npx firebase-tools deploy --only firestore:rules,storage
```

