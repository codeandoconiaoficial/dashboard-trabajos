import mongoose, { Document, Schema } from 'mongoose';
import { UserRole, UserStatus } from '@pwa-dashboard/shared';

export interface IUser extends Document {
  googleId: string;
  nombre: string;
  email: string;
  rol: UserRole;
  estado: UserStatus;
  invitationToken?: string;
  invitationExpiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
  googleId: {
    type: String,
    required: function() {
      return this.estado === 'activo';
    },
    unique: true,
    sparse: true,
    index: true
  },
  nombre: {
    type: String,
    required: function() {
      return this.estado === 'activo';
    },
    trim: true,
    maxlength: 100
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    maxlength: 100,
    index: true
  },
  rol: {
    type: String,
    enum: ['admin', 'empleado'],
    default: 'empleado',
    required: true
  },
  estado: {
    type: String,
    enum: ['invitado', 'activo'],
    default: 'invitado',
    required: true
  },
  invitationToken: {
    type: String,
    sparse: true,
    index: true
  },
  invitationExpiresAt: {
    type: Date,
    index: { expireAfterSeconds: 0 }
  }
}, {
  timestamps: true,
  versionKey: false
});

// Índices compuestos
UserSchema.index({ email: 1, estado: 1 });
UserSchema.index({ rol: 1, estado: 1 });

// Métodos de instancia
UserSchema.methods.isActive = function(): boolean {
  return this.estado === 'activo';
};

UserSchema.methods.isAdmin = function(): boolean {
  return this.rol === 'admin';
};

UserSchema.methods.canAccessAdminRoutes = function(): boolean {
  return this.isActive() && this.isAdmin();
};

// Middleware pre-save
UserSchema.pre('save', function(next) {
  if (this.isModified('email')) {
    this.email = this.email.toLowerCase().trim();
  }
  next();
});

export const User = mongoose.model<IUser>('User', UserSchema);

