# ⚙️ Reglas de API y Backend

## 🏗️ Arquitectura Express

### Estructura de Backend

```
backend/src/
├── index.ts                # Configuración de Express
├── config/
│   ├── database.ts         # Conexión MongoDB
│   └── passport.ts         # Estrategias de autenticación
├── controllers/
│   ├── authController.ts
│   ├── trabajoController.ts
│   └── clienteController.ts
├── middleware/
│   ├── auth.ts             # Autenticación
│   ├── validation.ts       # Validación de datos
│   └── errorHandler.ts     # Manejo de errores
├── models/
│   ├── User.ts
│   ├── Trabajo.ts
│   └── Cliente.ts
├── routes/
│   ├── index.ts            # Router principal
│   ├── auth.ts
│   ├── trabajos.ts
│   └── clientes.ts
└── services/
    ├── EmailService.ts
    └── GoogleDriveService.ts
```

---

## 🔌 Configuración de Express

### index.ts

```typescript
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import rateLimit from 'express-rate-limit';

const app = express();

// Middlewares de seguridad
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));

// Middlewares básicos
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Session
app.use(session({
  secret: process.env.JWT_SECRET!,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000
  }
}));

// Logging
app.use(morgan('dev'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api', limiter);

// Rutas
app.use('/api/v1', apiRoutes);

// Manejo de errores
app.use(errorHandler);
```

---

## 🎯 Controladores

### Patrón de Controlador

```typescript
// controllers/trabajoController.ts
import { Request, Response, NextFunction } from 'express';
import { Trabajo } from '../models';
import { AuthRequest, asyncHandler, createError } from '../middleware/errorHandler';

export const getTrabajos = asyncHandler(
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    const { page = 1, limit = 10, search } = req.query;
    
    const query: any = {};
    if (search) {
      query.$or = [
        { direccion: { $regex: search, $options: 'i' } },
        { estado: { $regex: search, $options: 'i' } }
      ];
    }
    
    const trabajos = await Trabajo.find(query)
      .populate('clienteId')
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .sort({ createdAt: -1 });
    
    const total = await Trabajo.countDocuments(query);
    
    res.json({
      success: true,
      data: trabajos,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  }
);

export const createTrabajo = asyncHandler(
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    const trabajo = new Trabajo({
      ...req.body,
      creadoPor: req.user._id
    });
    
    await trabajo.save();
    
    res.status(201).json({
      success: true,
      data: trabajo
    });
  }
);
```

### Reglas de Controladores

1. **Usar asyncHandler** para capturar errores
2. **Validar datos** antes de procesar
3. **Response consistente** (success, data, error)
4. **Códigos HTTP apropiados** (200, 201, 400, 401, 404, 500)
5. **No lógica compleja** (mover a services)

---

## 🛣️ Rutas

### Patrón de Rutas

```typescript
// routes/trabajos.ts
import { Router } from 'express';
import { body, query } from 'express-validator';
import { 
  getTrabajos, 
  createTrabajo, 
  updateTrabajo, 
  deleteTrabajo 
} from '../controllers/trabajoController';
import { requireAuth } from '../middleware/auth';
import { handleValidationErrors } from '../middleware/validation';

const router = Router();

// Todas las rutas requieren autenticación
router.use(requireAuth);

// GET /api/v1/trabajos
router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('search').optional().isString()
], handleValidationErrors, getTrabajos);

// POST /api/v1/trabajos
router.post('/', [
  body('clienteId').isMongoId().withMessage('Cliente inválido'),
  body('direccion').notEmpty().withMessage('Dirección requerida'),
  body('fechaTrabajo').isISO8601().withMessage('Fecha inválida'),
  body('estado').isIn(['sin iniciar', 'en progreso', 'completado', 'cancelado'])
], handleValidationErrors, createTrabajo);

// PUT /api/v1/trabajos/:id
router.put('/:id', [
  body('direccion').optional().notEmpty(),
  body('fechaTrabajo').optional().isISO8601(),
  body('estado').optional().isIn(['sin iniciar', 'en progreso', 'completado', 'cancelado'])
], handleValidationErrors, updateTrabajo);

// DELETE /api/v1/trabajos/:id
router.delete('/:id', deleteTrabajo);

export default router;
```

---

## 🛡️ Middleware

### Error Handler

```typescript
// middleware/errorHandler.ts
import { Request, Response, NextFunction } from 'express';

export interface AuthRequest extends Request {
  user?: any;
}

export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export const createError = (message: string, statusCode: number = 400) => {
  const error: any = new Error(message);
  error.statusCode = statusCode;
  return error;
};

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Error:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
  });

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Error interno del servidor';

  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};
```

### Validation Middleware

```typescript
// middleware/validation.ts
import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';

export const handleValidationErrors = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg
      }))
    });
  }
  
  next();
};
```

---

## 📡 Response Format

### Formato Estándar

```typescript
// Success Response
{
  success: true,
  data: {...} | [...]
}

// Success con Paginación
{
  success: true,
  data: [...],
  pagination: {
    page: 1,
    limit: 10,
    total: 100,
    pages: 10
  }
}

// Error Response
{
  success: false,
  error: "Mensaje de error"
}

// Validation Errors
{
  success: false,
  errors: [
    { field: "email", message: "Email inválido" }
  ]
}
```

---

## ✅ Mejores Prácticas

1. **Usar asyncHandler** en todos los controladores
2. **Validar con express-validator**
3. **Response format consistente**
4. **Logging apropiado**
5. **Manejo de errores centralizado**
6. **Rate limiting en rutas sensibles**
7. **CORS configurado correctamente**
8. **Helmet para seguridad**

---

## 🚫 Anti-Patrones

### ❌ NO Hacer

```typescript
// ❌ Sin manejo de errores
app.get('/trabajos', (req, res) => {
  const data = await Trabajo.find(); // Puede fallar
  res.json(data);
});

// ❌ Response inconsistente
res.json(data); // vs
res.json({ success: true, data });

// ❌ Lógica en rutas
router.post('/trabajos', async (req, res) => {
  // 100 líneas de lógica...
});
```

### ✅ Hacer

```typescript
// ✅ Con asyncHandler y formato consistente
export const getTrabajos = asyncHandler(async (req, res) => {
  const data = await Trabajo.find();
  res.json({ success: true, data });
});

// ✅ Controladores separados
router.post('/trabajos', validations, createTrabajo);
```

---

## 📚 Recursos

- [Express Docs](https://expressjs.com/)
- [Express Validator](https://express-validator.github.io/)
- Ver: [Base de Datos](./rules-database.md)
- Ver: [Autenticación](./rules-auth.md)

---

**Última actualización:** 2025-10-03

