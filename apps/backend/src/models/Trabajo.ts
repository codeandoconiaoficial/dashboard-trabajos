import mongoose, { Document, Schema } from 'mongoose';
import { FotoMetadata } from '@pwa-dashboard/shared';

export interface ITrabajo extends Document {
  clienteId: mongoose.Types.ObjectId;
  cliente?: {
    _id: mongoose.Types.ObjectId;
    nombre?: string;
    email?: string;
    dni?: string;
  }; // Populated reference
  direccion: string;
  indicacionesPreliminares?: string;
  fotosIniciales: FotoMetadata[];
  fechaTrabajo: Date;
  estado: 'sin iniciar' | 'en progreso' | 'completado' | 'cancelado';
  prioridad: number; // 1-10, donde 10 es la máxima prioridad
  createdAt: Date;
  updatedAt: Date;
}

const FotoMetadataSchema = new Schema({
  filename: {
    type: String,
    required: true
  },
  originalName: {
    type: String,
    required: true
  },
  url: {
    type: String,
    required: true
  },
  mimeType: {
    type: String,
    required: true
  },
  size: {
    type: Number,
    required: true
  },
  uploadedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { _id: true }); // Cambiar a true para que cada foto tenga su propio _id

const TrabajoSchema = new Schema<ITrabajo>({
  clienteId: {
    type: Schema.Types.ObjectId,
    ref: 'Cliente',
    required: true,
    index: true
  },
  direccion: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  indicacionesPreliminares: {
    type: String,
    trim: true,
    maxlength: 500
  },
  fotosIniciales: {
    type: [FotoMetadataSchema],
    default: []
  },
  fechaTrabajo: {
    type: Date,
    default: Date.now,
    index: true
  },
  estado: {
    type: String,
    enum: ['sin iniciar', 'en progreso', 'completado', 'cancelado'],
    default: 'sin iniciar',
    index: true
  },
  prioridad: {
    type: Number,
    min: 1,
    max: 10,
    default: 5,
    index: true
  }
}, {
  timestamps: true,
  versionKey: false
});

// Índices compuestos
TrabajoSchema.index({ clienteId: 1, fechaTrabajo: -1 });
TrabajoSchema.index({ fechaTrabajo: -1 });
TrabajoSchema.index({ prioridad: -1, fechaTrabajo: -1 }); // Ordenar por prioridad (descendente) y luego por fecha

// Métodos de instancia
TrabajoSchema.methods.getFotosCount = function(): number {
  return this.fotosIniciales.length;
};

TrabajoSchema.methods.getTotalPhotosSize = function(): number {
  return this.fotosIniciales.reduce((total: number, foto: FotoMetadata) => total + foto.size, 0);
};

TrabajoSchema.methods.addFoto = function(fotoMetadata: FotoMetadata): void {
  this.fotosIniciales.push(fotoMetadata);
};

// Middleware pre-save
TrabajoSchema.pre('save', function(next) {
  if (this.isModified('direccion')) {
    this.direccion = this.direccion.trim();
  }
  if (this.isModified('indicacionesPreliminares')) {
    this.indicacionesPreliminares = this.indicacionesPreliminares?.trim();
  }
  next();
});

export const Trabajo = mongoose.model<ITrabajo>('Trabajo', TrabajoSchema);

