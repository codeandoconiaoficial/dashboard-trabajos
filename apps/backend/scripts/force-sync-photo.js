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

async function forceSyncPhoto() {
  try {
    const trabajoId = '68e0b01f60fdfbb6d62123ff';
    const filename = '20251004_064032_Captura_de_pantalla_20250922_a.png';
    
    console.log(`🔧 Forzando sincronización de ${filename} para trabajo ${trabajoId}`);
    
    // Buscar el trabajo
    let trabajo = await Trabajo.findById(trabajoId);
    if (!trabajo) {
      console.log('❌ Trabajo no encontrado');
      return;
    }
    
    console.log('📊 Estado actual del trabajo:', {
      fotosCount: trabajo.fotosIniciales?.length || 0,
      fotos: trabajo.fotosIniciales?.map(f => f.filename) || []
    });
    
    // Verificar si la foto ya existe
    const fotoExists = trabajo.fotosIniciales?.some(f => f.filename === filename);
    
    if (!fotoExists) {
      const filePath = path.join(__dirname, '../public', trabajoId, filename);
      const stats = await fs.stat(filePath);
      
      const fotoMetadata = {
        filename,
        originalName: 'Captura de pantalla 2025-09-22 a la(s) 1.21.57 p. m. (2).png',
        url: `/public/${trabajoId}/${filename}`,
        mimeType: 'image/png',
        size: stats.size,
        uploadedBy: null,
        createdAt: stats.birthtime
      };
      
      // Inicializar array si es null
      if (!trabajo.fotosIniciales) {
        trabajo.fotosIniciales = [];
      }
      
      trabajo.fotosIniciales.push(fotoMetadata);
      await trabajo.save();
      
      console.log('✅ Foto agregada exitosamente');
    } else {
      console.log('✅ Foto ya existe en la BD');
    }
    
    // Verificar resultado final
    const trabajoActualizado = await Trabajo.findById(trabajoId);
    console.log('📊 Estado final del trabajo:', {
      fotosCount: trabajoActualizado.fotosIniciales?.length || 0,
      fotos: trabajoActualizado.fotosIniciales?.map(f => f.filename) || []
    });
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    mongoose.connection.close();
  }
}

forceSyncPhoto();

