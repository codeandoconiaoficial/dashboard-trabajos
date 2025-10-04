# 🔒 Reglas de Seguridad

## 🎯 Principios de Seguridad

- **Validar todo** - Nunca confiar en datos del cliente
- **Sanitizar inputs** - Prevenir XSS y SQL injection
- **HTTPS en producción** - Siempre
- **Headers de seguridad** - Helmet configurado
- **Rate limiting** - Prevenir ataques de fuerza bruta

---

## 🛡️ Validación de Inputs

### Frontend

```typescript
// Validación en formularios
const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) return 'Email requerido';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Email inválido';
  }
  if (email.length > 100) return 'Email muy largo';
  return undefined;
};
```

### Backend

```typescript
// Validación con express-validator
import { body, query } from 'express-validator';

router.post('/trabajos', [
  body('direccion')
    .trim()
    .notEmpty().withMessage('Dirección requerida')
    .isLength({ max: 200 }).withMessage('Dirección muy larga')
    .escape(), // Sanitizar
  body('email')
    .trim()
    .isEmail().withMessage('Email inválido')
    .normalizeEmail(),
], handleValidationErrors, createTrabajo);
```

---

## 🔐 Autenticación Segura

### Tokens

```typescript
// ✅ Tokens en cookies httpOnly
res.cookie('accessToken', token, {
  httpOnly: true,        // No accesible desde JavaScript
  secure: true,          // Solo HTTPS en producción
  sameSite: 'strict',    // Prevenir CSRF
  maxAge: 15 * 60 * 1000 // 15 minutos
});

// ❌ NO guardar en localStorage
localStorage.setItem('token', token); // Vulnerable a XSS
```

### Passwords (si se usan)

```typescript
import bcrypt from 'bcryptjs';

// Hash
const hashedPassword = await bcrypt.hash(password, 10);

// Verificar
const isValid = await bcrypt.compare(password, hashedPassword);
```

---

## 🚨 Prevención XSS

### Sanitización

```typescript
// Backend - escape HTML
import validator from 'validator';

const cleanText = validator.escape(userInput);

// Frontend - usar textContent o bibliotecas
import DOMPurify from 'dompurify';

const cleanHTML = DOMPurify.sanitize(userHTML);
```

### React Protección Automática

```typescript
// ✅ React escapa automáticamente
<div>{userInput}</div>

// ⚠️ Cuidado con dangerouslySetInnerHTML
<div dangerouslySetInnerHTML={{ __html: cleanHTML }} />
```

---

## 🔒 Headers de Seguridad

### Helmet Configuration

```typescript
import helmet from 'helmet';

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));
```

---

## 🚦 Rate Limiting

### Configuración

```typescript
import rateLimit from 'express-rate-limit';

// Global
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100,
  message: 'Demasiadas solicitudes'
});

// Auth más estricto
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  skipSuccessfulRequests: true
});

app.use('/api', limiter);
app.use('/api/auth', authLimiter);
```

---

## 🔍 CORS Seguro

```typescript
const corsOptions = {
  origin: [process.env.FRONTEND_URL].filter(Boolean),
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));
```

---

## 🔑 Variables de Entorno

### Manejo Seguro

```typescript
// ✅ Validar al inicio
if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET no configurado');
}

// ✅ No commits de .env
// Agregar a .gitignore
.env
.env.local
.env.production

// ✅ Usar .env.example
# .env.example
JWT_SECRET=your-secret-here
MONGODB_URI=mongodb://localhost:27017/db
```

---

## 🔐 Checklist de Seguridad

### Backend
- [ ] ✅ Helmet configurado
- [ ] ✅ CORS restrictivo
- [ ] ✅ Rate limiting en APIs
- [ ] ✅ Validación de inputs
- [ ] ✅ Sanitización de datos
- [ ] ✅ Cookies httpOnly
- [ ] ✅ HTTPS en producción
- [ ] ✅ Variables de entorno seguras
- [ ] ✅ Dependencias actualizadas (`npm audit`)

### Frontend
- [ ] ✅ No tokens en localStorage
- [ ] ✅ Validación de formularios
- [ ] ✅ Escape de contenido dinámico
- [ ] ✅ CSP configurado
- [ ] ✅ No console.logs con datos sensibles

---

## 📚 Recursos

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Helmet.js](https://helmetjs.github.io/)

---

**Última actualización:** 2025-10-03

