import mongoose, { Document, Schema } from 'mongoose';

export interface ICliente extends Document {
  nombre: string;
  direccion: string;
  dni: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const ClienteSchema = new Schema<ICliente>({
  nombre: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
    index: true
  },
  direccion: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  dni: {
    type: String,
    required: true,
    trim: true,
    maxlength: 15,
    unique: true,
    index: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    maxlength: 100
  }
}, {
  timestamps: true,
  versionKey: false
});

// Índices compuestos
ClienteSchema.index({ nombre: 1, dni: 1 });

// Métodos de instancia
ClienteSchema.methods.getDisplayName = function(): string {
  return `${this.nombre} (${this.dni})`;
};

// Middleware pre-save
ClienteSchema.pre('save', function(next) {
  if (this.isModified('email')) {
    this.email = this.email.toLowerCase().trim();
  }
  if (this.isModified('nombre')) {
    this.nombre = this.nombre.trim();
  }
  if (this.isModified('direccion')) {
    this.direccion = this.direccion.trim();
  }
  if (this.isModified('dni')) {
    this.dni = this.dni.trim();
  }
  next();
});

export const Cliente = mongoose.model<ICliente>('Cliente', ClienteSchema);

