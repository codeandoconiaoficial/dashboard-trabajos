const mongoose = require('mongoose');
require('dotenv').config();

// Conectar a MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/pwadashboard', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const TrabajoSchema = new mongoose.Schema({
  clienteId: { type: mongoose.Schema.Types.ObjectId, ref: 'Cliente', required: true },
  direccion: { type: String, required: true },
  indicacionesPreliminares: { type: String },
  fotosIniciales: { type: [Object], default: [] },
  fechaTrabajo: { type: Date, default: Date.now },
  estado: { 
    type: String, 
    enum: ['sin iniciar', 'en progreso', 'completado', 'cancelado'],
    default: 'sin iniciar' 
  }
}, { timestamps: true });

const Trabajo = mongoose.model('Trabajo', TrabajoSchema);

async function migrateTrabajos() {
  try {
    console.log('Iniciando migración de trabajos...');
    
    // Actualizar todos los trabajos que no tienen estado
    const result = await Trabajo.updateMany(
      { estado: { $exists: false } },
      { $set: { estado: 'sin iniciar' } }
    );
    
    console.log(`Migración completada. ${result.modifiedCount} trabajos actualizados.`);
    
    // Verificar que todos los trabajos tienen estado
    const trabajosSinEstado = await Trabajo.countDocuments({ estado: { $exists: false } });
    console.log(`Trabajos sin estado restantes: ${trabajosSinEstado}`);
    
  } catch (error) {
    console.error('Error durante la migración:', error);
  } finally {
    mongoose.connection.close();
  }
}

migrateTrabajos();

