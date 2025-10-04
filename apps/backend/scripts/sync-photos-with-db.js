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

async function syncPhotosWithDB() {
  try {
    console.log('🔄 Iniciando sincronización de fotos con BD...');
    
    const publicDir = path.join(__dirname, '../public');
    const trabajoDirs = await fs.readdir(publicDir);
    
    console.log(`📁 Encontrados ${trabajoDirs.length} directorios de trabajos`);
    
    for (const trabajoId of trabajoDirs) {
      if (trabajoId === '.gitignore') continue;
      
      const trabajoDir = path.join(publicDir, trabajoId);
      const stats = await fs.stat(trabajoDir);
      
      if (stats.isDirectory()) {
        const files = await fs.readdir(trabajoDir);
        const imageFiles = files.filter(file => /\.(jpg|jpeg|png|gif|webp|heic)$/i.test(file));
        
        if (imageFiles.length > 0) {
          console.log(`📸 Trabajo ${trabajoId}: ${imageFiles.length} fotos encontradas`);
          
          // Buscar el trabajo en la BD
          let trabajo = await Trabajo.findById(trabajoId);
          if (!trabajo) {
            console.log(`⚠️ Trabajo ${trabajoId} no encontrado en BD, creando...`);
            trabajo = new Trabajo({ _id: trabajoId, fotosIniciales: [] });
          }
          
          // Verificar si las fotos están en la BD
          const fotosEnBD = trabajo.fotosIniciales?.map(f => f.filename) || [];
          const fotosFaltantes = imageFiles.filter(file => !fotosEnBD.includes(file));
          
          if (fotosFaltantes.length > 0) {
            console.log(`🔧 Agregando ${fotosFaltantes.length} fotos faltantes a la BD`);
            
            for (const filename of fotosFaltantes) {
              const filePath = path.join(trabajoDir, filename);
              const stats = await fs.stat(filePath);
              
              // Generar nombre original basado en el filename
              const originalName = filename.replace(/^\d{8}_\d{6}_/, '').replace(/_/g, ' ');
              
              const fotoMetadata = {
                filename,
                originalName,
                url: `/public/${trabajoId}/${filename}`,
                mimeType: 'image/png', // Asumir PNG por ahora
                size: stats.size,
                uploadedBy: null,
                createdAt: stats.birthtime
              };
              
              trabajo.fotosIniciales.push(fotoMetadata);
              console.log(`✅ Agregada: ${filename}`);
            }
            
            await trabajo.save();
            console.log(`💾 Trabajo ${trabajoId} actualizado en BD`);
          } else {
            console.log(`✅ Trabajo ${trabajoId} ya está sincronizado`);
          }
        }
      }
    }
    
    console.log('🎉 Sincronización completada');
    
  } catch (error) {
    console.error('❌ Error durante la sincronización:', error);
  } finally {
    mongoose.connection.close();
  }
}

syncPhotosWithDB();

