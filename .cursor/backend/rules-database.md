# 🗄️ Reglas de Base de Datos MongoDB

## 🎯 MongoDB + Mongoose

---

## 📝 Definición de Modelos

### Patrón de Modelo

```typescript
// models/Trabajo.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface ITrabajo extends Document {
  clienteId: mongoose.Types.ObjectId;
  direccion: string;
  indicacionesPreliminares?: string;
  fechaTrabajo: Date;
  estado: 'sin iniciar' | 'en progreso' | 'completado' | 'cancelado';
  fotos?: string[];
  creadoPor: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const TrabajoSchema = new Schema<ITrabajo>({
  clienteId: {
    type: Schema.Types.ObjectId,
    ref: 'Cliente',
    required: [true, 'Cliente es requerido'],
    index: true
  },
  direccion: {
    type: String,
    required: [true, 'Dirección es requerida'],
    trim: true,
    maxlength: [200, 'Dirección muy larga']
  },
  indicacionesPreliminares: {
    type: String,
    trim: true
  },
  fechaTrabajo: {
    type: Date,
    required: [true, 'Fecha es requerida'],
    index: true
  },
  estado: {
    type: String,
    enum: ['sin iniciar', 'en progreso', 'completado', 'cancelado'],
    default: 'sin iniciar'
  },
  fotos: [{
    type: String
  }],
  creadoPor: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Índices compuestos
TrabajoSchema.index({ fechaTrabajo: -1, estado: 1 });
TrabajoSchema.index({ clienteId: 1, fechaTrabajo: -1 });

export const Trabajo = mongoose.model<ITrabajo>('Trabajo', TrabajoSchema);
```

---

## 🔍 Queries y Búsquedas

### Búsqueda Básica

```typescript
// Buscar todos
const trabajos = await Trabajo.find();

// Buscar con filtros
const trabajos = await Trabajo.find({
  estado: 'en progreso',
  fechaTrabajo: { $gte: new Date() }
});

// Buscar uno
const trabajo = await Trabajo.findById(id);

// Con populate
const trabajo = await Trabajo.findById(id)
  .populate('clienteId')
  .populate('creadoPor', 'nombre email');
```

### Búsqueda con Paginación

```typescript
const page = 1;
const limit = 10;

const trabajos = await Trabajo.find(query)
  .populate('clienteId')
  .limit(limit)
  .skip((page - 1) * limit)
  .sort({ fechaTrabajo: -1 });

const total = await Trabajo.countDocuments(query);
```

### Búsqueda con Agregación

```typescript
const trabajos = await Trabajo.aggregate([
  {
    $lookup: {
      from: 'clientes',
      localField: 'clienteId',
      foreignField: '_id',
      as: 'cliente'
    }
  },
  {
    $unwind: '$cliente'
  },
  {
    $match: {
      estado: 'completado'
    }
  },
  {
    $sort: { fechaTrabajo: -1 as -1 }
  }
]);
```

---

## ✏️ Operaciones CRUD

### Create

```typescript
const trabajo = new Trabajo({
  clienteId,
  direccion,
  fechaTrabajo,
  creadoPor: req.user._id
});

await trabajo.save();
```

### Update

```typescript
const trabajo = await Trabajo.findByIdAndUpdate(
  id,
  { $set: updateData },
  { new: true, runValidators: true }
);
```

### Delete

```typescript
await Trabajo.findByIdAndDelete(id);

// Soft delete (preferido)
await Trabajo.findByIdAndUpdate(id, {
  $set: { deletedAt: new Date() }
});
```

---

## 🔗 Relaciones

### Referencias

```typescript
// Modelo con referencia
{
  clienteId: {
    type: Schema.Types.ObjectId,
    ref: 'Cliente',
    required: true
  }
}

// Populate
const trabajo = await Trabajo.findById(id).populate('clienteId');
```

### Virtuals

```typescript
TrabajoSchema.virtual('cliente', {
  ref: 'Cliente',
  localField: 'clienteId',
  foreignField: '_id',
  justOne: true
});
```

---

## ✅ Validaciones

### Validación en Modelo

```typescript
{
  email: {
    type: String,
    required: [true, 'Email requerido'],
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      message: 'Email inválido'
    }
  },
  nombre: {
    type: String,
    required: true,
    minlength: [3, 'Nombre muy corto'],
    maxlength: [100, 'Nombre muy largo']
  }
}
```

---

## 🎯 Índices

### Tipos de Índices

```typescript
// Índice simple
Schema.index({ email: 1 });

// Índice único
{ email: { type: String, unique: true } }

// Índice compuesto
Schema.index({ fechaTrabajo: -1, estado: 1 });

// Índice de texto
Schema.index({ direccion: 'text', indicaciones: 'text' });
```

---

## ✅ Mejores Prácticas

1. **Siempre definir interfaces TypeScript**
2. **Usar validaciones en el modelo**
3. **Índices en campos de búsqueda frecuente**
4. **Populate solo cuando sea necesario**
5. **Usar lean() para queries de solo lectura**
6. **Timestamps automáticos**

---

## 📚 Recursos

- [Mongoose Docs](https://mongoosejs.com/)
- [MongoDB Docs](https://www.mongodb.com/docs/)

---

**Última actualización:** 2025-10-03

