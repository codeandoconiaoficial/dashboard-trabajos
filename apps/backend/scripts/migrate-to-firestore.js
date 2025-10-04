require('dotenv').config();
const mongoose = require('mongoose');
const admin = require('firebase-admin');

// Inicializar Firebase Admin
admin.initializeApp({
  credential: admin.credential.applicationDefault(),
});

const db = admin.firestore();

// Conectar a MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pwa-dashboard';

async function migrateToFirestore() {
  console.log('🔄 Iniciando migración de MongoDB a Firestore...');

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB');

    // Migrar usuarios
    console.log('👥 Migrando usuarios...');
    const usuarios = await mongoose.connection.db.collection('users').find().toArray();
    for (const usuario of usuarios) {
      await db.collection('users').doc(usuario._id.toString()).set({
        ...usuario,
        createdAt: admin.firestore.Timestamp.fromDate(usuario.createdAt),
        updatedAt: admin.firestore.Timestamp.fromDate(usuario.updatedAt),
      });
    }
    console.log(`✅ ${usuarios.length} usuarios migrados`);

    // Migrar clientes
    console.log('👤 Migrando clientes...');
    const clientes = await mongoose.connection.db.collection('clientes').find().toArray();
    for (const cliente of clientes) {
      await db.collection('clientes').doc(cliente._id.toString()).set({
        ...cliente,
        createdAt: admin.firestore.Timestamp.fromDate(cliente.createdAt),
        updatedAt: admin.firestore.Timestamp.fromDate(cliente.updatedAt),
      });
    }
    console.log(`✅ ${clientes.length} clientes migrados`);

    // Migrar trabajos
    console.log('🔧 Migrando trabajos...');
    const trabajos = await mongoose.connection.db.collection('trabajos').find().toArray();
    for (const trabajo of trabajos) {
      await db.collection('trabajos').doc(trabajo._id.toString()).set({
        ...trabajo,
        fechaTrabajo: admin.firestore.Timestamp.fromDate(trabajo.fechaTrabajo),
        createdAt: admin.firestore.Timestamp.fromDate(trabajo.createdAt),
        updatedAt: admin.firestore.Timestamp.fromDate(trabajo.updatedAt),
        fotosIniciales: trabajo.fotosIniciales.map(foto => ({
          ...foto,
          createdAt: admin.firestore.Timestamp.fromDate(foto.createdAt),
        })),
      });
    }
    console.log(`✅ ${trabajos.length} trabajos migrados`);

    console.log('🎉 Migración completada exitosamente!');

  } catch (error) {
    console.error('❌ Error durante la migración:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado de MongoDB');
  }
}

migrateToFirestore();

