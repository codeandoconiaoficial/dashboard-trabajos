const mongoose = require('mongoose');
const fs = require('fs').promises;
const path = require('path');

// Conectar a MongoDB
mongoose.connect('mongodb://localhost:27017/pwa-dashboard', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const TrabajoSchema = new mongoose.Schema({
  fotosIniciales: [{
    filename: String,
    originalName: String,
    url: String,
    mimeType: String,
    size: Number,
    uploadedBy: mongoose.Schema.Types.ObjectId,
    createdAt: Date
  }]
}, { collection: 'trabajos' });

const Trabajo = mongoose.model('Trabajo', TrabajoSchema);

// Función para generar nombre legible
function generateReadableFilename(originalName) {
  const timestamp = new Date().toISOString().slice(0, 19).replace(/[-:]/g, '').replace('T', '_');
  const baseName = path.parse(originalName).name;
  const extension = path.extname(originalName);
  
  // Limpiar el nombre base de caracteres especiales
  const cleanBaseName = baseName
    .replace(/[^a-zA-Z0-9\s]/g, '') // Remover caracteres especiales
    .replace(/\s+/g, '_') // Reemplazar espacios con guiones bajos
    .substring(0, 30); // Limitar a 30 caracteres
  
  return `${timestamp}_${cleanBaseName}${extension}`;
}

async function migratePhotoNames() {
  try {
    console.log('🔄 Iniciando migración de nombres de fotos...');
    
    const trabajos = await Trabajo.find({ 'fotosIniciales.0': { $exists: true } });
    console.log(`📊 Encontrados ${trabajos.length} trabajos con fotos`);
    
    let totalMigrated = 0;
    
    for (const trabajo of trabajos) {
      let trabajoMigrated = false;
      
      for (let i = 0; i < trabajo.fotosIniciales.length; i++) {
        const foto = trabajo.fotosIniciales[i];
        
        // Verificar si el nombre ya es legible (contiene fecha en formato YYYYMMDD_HHMMSS)
        if (!/^\d{8}_\d{6}_/.test(foto.filename)) {
          const oldFilename = foto.filename;
          const newFilename = generateReadableFilename(foto.originalName);
          
          // Renombrar archivo físico
          const trabajoDir = path.join(__dirname, '../public', trabajo._id.toString());
          const oldPath = path.join(trabajoDir, oldFilename);
          const newPath = path.join(trabajoDir, newFilename);
          
          try {
            await fs.access(oldPath);
            await fs.rename(oldPath, newPath);
            
            // Actualizar en la base de datos
            foto.filename = newFilename;
            foto.url = `/public/${trabajo._id}/${newFilename}`;
            
            trabajoMigrated = true;
            totalMigrated++;
            
            console.log(`✅ Migrado: ${oldFilename} → ${newFilename}`);
          } catch (error) {
            console.log(`⚠️ No se pudo migrar ${oldFilename}: ${error.message}`);
          }
        }
      }
      
      if (trabajoMigrated) {
        await trabajo.save();
        console.log(`💾 Trabajo ${trabajo._id} actualizado en BD`);
      }
    }
    
    console.log(`🎉 Migración completada: ${totalMigrated} fotos migradas`);
    
  } catch (error) {
    console.error('❌ Error durante la migración:', error);
  } finally {
    mongoose.connection.close();
  }
}

migratePhotoNames();

