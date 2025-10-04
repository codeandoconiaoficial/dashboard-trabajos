require('dotenv').config({ path: '../../.env' });
const mongoose = require('mongoose');

const { Trabajo } = require('../dist/models/Trabajo');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pwa-dashboard';

async function migratePhotoIds() {
  console.log('🔄 Iniciando migración de IDs de fotos...');

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB para migración.');

    const trabajos = await Trabajo.find({ 'fotosIniciales.0': { $exists: true } });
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
          ...foto.toObject(),
          _id: new mongoose.Types.ObjectId()
        };

        newFotosIniciales.push(newFoto);
        hasChanges = true;
        migratedCount++;
        
        console.log(`✅ Agregado _id a foto: ${foto.filename} -> ${newFoto._id}`);
      }

      if (hasChanges) {
        trabajo.fotosIniciales = newFotosIniciales;
        await trabajo.save();
        console.log(`💾 Trabajo ${trabajo._id} actualizado con ${migratedCount} fotos migradas`);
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
