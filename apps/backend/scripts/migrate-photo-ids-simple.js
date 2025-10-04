require('dotenv').config({ path: '../../.env' });
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pwa-dashboard';

async function migratePhotoIds() {
  console.log('🔄 Iniciando migración de IDs de fotos...');

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB para migración.');

    const db = mongoose.connection.db;
    const trabajos = await db.collection('trabajos').find({ 'fotosIniciales.0': { $exists: true } }).toArray();
    console.log(`📊 Encontrados ${trabajos.length} trabajos con fotos`);

    let migratedCount = 0;

    for (const trabajo of trabajos) {
      let hasChanges = false;
      const newFotosIniciales = [];

      for (const foto of trabajo.fotosIniciales) {
        // Si la foto ya tiene _id, mantenerla
        if (foto._id) {
          newFotosIniciales.push(foto);
          continue;
        }

        // Generar nuevo _id para la foto
        const newFoto = {
          ...foto,
          _id: new mongoose.Types.ObjectId()
        };

        newFotosIniciales.push(newFoto);
        hasChanges = true;
        migratedCount++;
        
        console.log(`✅ Agregado _id a foto: ${foto.filename} -> ${newFoto._id}`);
      }

      if (hasChanges) {
        await db.collection('trabajos').updateOne(
          { _id: trabajo._id },
          { $set: { fotosIniciales: newFotosIniciales } }
        );
        console.log(`💾 Trabajo ${trabajo._id} actualizado con fotos migradas`);
      }
    }

    console.log(`🎉 Migración completada: ${migratedCount} fotos migradas`);

  } catch (error) {
    console.error('❌ Error durante la migración:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado de MongoDB.');
  }
}

migratePhotoIds();

