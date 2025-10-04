require('dotenv').config();
const fs = require('fs');
const path = require('path');
const admin = require('firebase-admin');

// Inicializar Firebase Admin
admin.initializeApp({
  credential: admin.credential.applicationDefault(),
});

const bucket = admin.storage().bucket();

async function migratePhotosToFirebase() {
  console.log('📸 Iniciando migración de fotos a Firebase Storage...');

  try {
    const publicDir = path.join(__dirname, '../public');
    
    if (!fs.existsSync(publicDir)) {
      console.log('❌ Directorio public no existe');
      return;
    }

    const trabajosDir = path.join(publicDir, 'trabajos');
    
    if (!fs.existsSync(trabajosDir)) {
      console.log('❌ Directorio de trabajos no existe');
      return;
    }

    const trabajoDirs = fs.readdirSync(trabajosDir);
    let totalPhotos = 0;

    for (const trabajoId of trabajoDirs) {
      const trabajoPath = path.join(trabajosDir, trabajoId);
      
      if (!fs.statSync(trabajoPath).isDirectory()) {
        continue;
      }

      console.log(`📁 Procesando trabajo: ${trabajoId}`);
      
      const photos = fs.readdirSync(trabajoPath);
      
      for (const photo of photos) {
        if (photo.startsWith('.')) {
          continue; // Skip hidden files
        }

        const localPath = path.join(trabajoPath, photo);
        const remotePath = `trabajos/${trabajoId}/${photo}`;
        
        console.log(`📤 Subiendo: ${photo}`);
        
        try {
          await bucket.upload(localPath, {
            destination: remotePath,
            metadata: {
              metadata: {
                trabajoId: trabajoId,
                originalName: photo,
                uploadedAt: new Date().toISOString(),
              },
            },
          });
          
          totalPhotos++;
          console.log(`✅ Subida exitosa: ${photo}`);
          
        } catch (error) {
          console.error(`❌ Error subiendo ${photo}:`, error.message);
        }
      }
    }

    console.log(`🎉 Migración completada: ${totalPhotos} fotos migradas`);

  } catch (error) {
    console.error('❌ Error durante la migración de fotos:', error);
  }
}

migratePhotosToFirebase();

