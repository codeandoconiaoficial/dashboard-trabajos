# PWA Dashboard - Monorepo

Un dashboard PWA mobile-first construido con React + Material UI (frontend) y Node.js + Express + MongoDB (backend). Incluye autenticación con Google OAuth, RBAC (admin/empleado), subida de fotos a Google Drive organizadas por cliente y fecha, e invitaciones por email para empleados.

## 🚀 Características

- **PWA Mobile-First**: Aplicación web progresiva optimizada para móviles
- **Autenticación Google OAuth**: Login seguro con Google
- **RBAC**: Control de acceso basado en roles (admin/empleado)
- **Google Drive Integration**: Subida automática de fotos organizadas por cliente y fecha
- **Invitaciones por Email**: Sistema de invitación para nuevos empleados
- **Monorepo con Turborepo**: Gestión eficiente de múltiples paquetes
- **Docker Compose**: Desarrollo local simplificado
- **CI/CD**: Pipelines automáticos con GitHub Actions

## 📋 Requisitos

- Node.js 18+
- Docker Desktop
- MongoDB (incluido en Docker Compose)
- Cuenta de Google Cloud Platform
- Cuenta de SendGrid (para emails)

## 🛠️ Tech Stack

### Frontend
- React 18 + TypeScript
- Material UI (MUI) v5
- Vite (build tool)
- Zustand (state management)
- React Query (data fetching)
- React Router (routing)
- PWA con Workbox

### Backend
- Node.js 18 + TypeScript
- Express.js
- MongoDB + Mongoose
- Google OAuth 2.0
- Google Drive API
- Nodemailer (emails)
- Passport.js (autenticación)

### DevOps
- Turborepo (monorepo)
- Docker + Docker Compose
- GitHub Actions (CI/CD)
- ESLint + Prettier

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone <tu-repo-url>
cd pwa-dashboard-monorepo
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Google Cloud Platform

#### 3.1 Crear proyecto en Google Cloud Console
1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita las siguientes APIs:
   - Google+ API
   - Google Drive API
   - Gmail API (opcional)

#### 3.2 Configurar OAuth 2.0
1. Ve a "APIs & Services" > "Credentials"
2. Crea credenciales OAuth 2.0
3. Configura las URIs de redirección:
   - `http://localhost:4000/api/v1/auth/google/callback` (desarrollo)
   - `https://tu-dominio.com/api/v1/auth/google/callback` (producción)

#### 3.3 Crear Service Account para Google Drive
1. Ve a "APIs & Services" > "Credentials"
2. Crea una "Service Account"
3. Descarga el archivo JSON de credenciales
4. Comparte la carpeta raíz de Google Drive con el email de la Service Account

### 4. Configurar variables de entorno

#### Backend (`apps/backend/.env`)
```bash
# Copiar desde env.example
cp apps/backend/env.example apps/backend/.env
```

Editar `apps/backend/.env`:
```env
# Server
PORT=4000
NODE_ENV=development

# Database
MONGO_URI=mongodb://mongo:27017/pwa_dashboard

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d

# Google OAuth
GOOGLE_CLIENT_ID=tu-google-client-id
GOOGLE_CLIENT_SECRET=tu-google-client-secret
GOOGLE_OAUTH_CALLBACK_URL=http://localhost:4000/api/v1/auth/google/callback

# Google Drive Service Account
GOOGLE_SERVICE_ACCOUNT_EMAIL=tu-service-account@project.iam.gserviceaccount.com
GOOGLE_SERVICE_ACCOUNT_KEY=-----BEGIN PRIVATE KEY-----\nTU_PRIVATE_KEY_AQUI\n-----END PRIVATE KEY-----
DRIVE_ROOT_FOLDER_ID=tu-root-folder-id

# Email
EMAIL_FROM="Soporte App <no-reply@tu-dominio.com>"
EMAIL_PROVIDER_API_KEY=tu-sendgrid-api-key

# Frontend
FRONTEND_URL=http://localhost:5173
CORS_ORIGIN=http://localhost:5173
```

#### Frontend (`apps/frontend/.env`)
```bash
# Copiar desde env.example
cp apps/frontend/env.example apps/frontend/.env
```

Editar `apps/frontend/.env`:
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:4000/api/v1

# Google OAuth
VITE_GOOGLE_CLIENT_ID=tu-google-client-id
```

### 5. Ejecutar con Docker Compose

```bash
# Desarrollo
docker-compose up --build

# Producción
docker-compose -f docker-compose.prod.yml up --build
```

### 6. Ejecutar en modo desarrollo (sin Docker)

```bash
# Terminal 1 - Backend
cd apps/backend
npm run dev

# Terminal 2 - Frontend
cd apps/frontend
npm run dev
```

## 📱 Uso de la Aplicación

### 1. Primer Usuario (Admin)
1. El primer usuario que se registre será automáticamente admin
2. Accede a `/usuarios` para invitar empleados
3. Los empleados recibirán un email con link de invitación

### 2. Flujo de Trabajo
1. **Admin**: Crea clientes en `/clientes`
2. **Admin**: Crea trabajos en `/trabajos` asociando un cliente
3. **Empleado**: Ve trabajos asignados en el dashboard
4. **Empleado**: Sube fotos al trabajo (se organizan automáticamente en Google Drive)

### 3. Organización de Fotos en Google Drive
```
AppFotos/
├── cliente-nombre-clienteId/
│   ├── 2024/
│   │   ├── 01/
│   │   │   ├── 15/
│   │   │   │   ├── foto1.jpg
│   │   │   │   └── foto2.jpg
│   │   │   └── 16/
│   │   │       └── foto3.jpg
│   │   └── 02/
│   └── 2025/
```

## 🧪 Testing

```bash
# Ejecutar todos los tests
npm run test

# Tests específicos
npm run test -- --grep "auth"
npm run test -- --grep "clientes"

# Tests con coverage
npm run test -- --coverage
```

## 🚀 Deployment

### Variables de Entorno de Producción

Configurar en tu servicio de deployment (Railway, Render, Fly.io, etc.):

```env
# Backend
NODE_ENV=production
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/pwa_dashboard
JWT_SECRET=tu-jwt-secret-super-seguro
GOOGLE_CLIENT_ID=tu-google-client-id
GOOGLE_CLIENT_SECRET=tu-google-client-secret
GOOGLE_OAUTH_CALLBACK_URL=https://tu-api.com/api/v1/auth/google/callback
GOOGLE_SERVICE_ACCOUNT_EMAIL=tu-service-account@project.iam.gserviceaccount.com
GOOGLE_SERVICE_ACCOUNT_KEY=-----BEGIN PRIVATE KEY-----\nTU_PRIVATE_KEY\n-----END PRIVATE KEY-----
DRIVE_ROOT_FOLDER_ID=tu-root-folder-id
EMAIL_FROM="Soporte App <no-reply@tu-dominio.com>"
EMAIL_PROVIDER_API_KEY=tu-sendgrid-api-key
FRONTEND_URL=https://tu-app.com
CORS_ORIGIN=https://tu-app.com

# Frontend
VITE_API_BASE_URL=https://tu-api.com/api/v1
VITE_GOOGLE_CLIENT_ID=tu-google-client-id
```

### GitHub Secrets

Configurar en GitHub > Settings > Secrets:

```
# Google OAuth
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
VITE_GOOGLE_CLIENT_ID

# Google Drive
GOOGLE_SERVICE_ACCOUNT_EMAIL
GOOGLE_SERVICE_ACCOUNT_KEY
DRIVE_ROOT_FOLDER_ID

# Email
EMAIL_PROVIDER_API_KEY

# Deployment
VERCEL_TOKEN
VERCEL_ORG_ID
VERCEL_PROJECT_ID
NETLIFY_AUTH_TOKEN
NETLIFY_SITE_ID

# URLs
STAGING_API_URL
PRODUCTION_API_URL
```

## 📁 Estructura del Proyecto

```
/
├── apps/
│   ├── frontend/          # React + MUI + PWA
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── pages/
│   │   │   ├── services/
│   │   │   └── store/
│   │   ├── Dockerfile
│   │   └── package.json
│   └── backend/           # Node.js + Express + MongoDB
│       ├── src/
│       │   ├── config/
│       │   ├── controllers/
│       │   ├── middleware/
│       │   ├── models/
│       │   ├── routes/
│       │   └── services/
│       ├── Dockerfile
│       └── package.json
├── packages/
│   └── shared/            # Tipos y esquemas compartidos
│       ├── src/
│       │   ├── types/
│       │   ├── schemas/
│       │   └── utils/
│       └── package.json
├── .github/
│   └── workflows/         # GitHub Actions CI/CD
├── docker-compose.yml     # Desarrollo
├── docker-compose.prod.yml # Producción
├── turbo.json            # Configuración Turborepo
└── package.json          # Root package.json
```

## 🔧 Scripts Disponibles

### Root
```bash
npm run dev          # Ejecutar todos los servicios en desarrollo
npm run build        # Build de todos los paquetes
npm run lint         # Lint de todos los paquetes
npm run test         # Tests de todos los paquetes
npm run clean        # Limpiar builds
```

### Backend
```bash
npm run dev          # Desarrollo con hot reload
npm run build        # Build para producción
npm run start        # Ejecutar build de producción
npm run lint         # ESLint
npm run test         # Jest tests
```

### Frontend
```bash
npm run dev          # Desarrollo con Vite
npm run build        # Build para producción
npm run preview      # Preview del build
npm run lint         # ESLint
npm run test         # Vitest tests
```

## 🐛 Troubleshooting

### Error de CORS
- Verificar que `CORS_ORIGIN` en backend coincida con la URL del frontend
- En desarrollo: `http://localhost:5173`
- En producción: `https://tu-dominio.com`

### Error de Google OAuth
- Verificar que las URIs de redirección estén configuradas correctamente
- Verificar que `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET` sean correctos

### Error de Google Drive
- Verificar que la Service Account tenga permisos en la carpeta raíz
- Verificar que `DRIVE_ROOT_FOLDER_ID` sea correcto
- Verificar que `GOOGLE_SERVICE_ACCOUNT_KEY` esté bien formateado

### Error de Email
- Verificar que `EMAIL_PROVIDER_API_KEY` sea válido
- Verificar que el dominio esté verificado en SendGrid

### Error de MongoDB
- Verificar que MongoDB esté corriendo
- Verificar que `MONGO_URI` sea correcto
- En Docker: verificar que el contenedor esté corriendo

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Si tienes problemas o preguntas:

1. Revisa la sección de Troubleshooting
2. Busca en los Issues existentes
3. Crea un nuevo Issue con detalles del problema
4. Incluye logs y pasos para reproducir el error

## 🎯 Roadmap

- [ ] Notificaciones push
- [ ] Modo offline completo
- [ ] Dashboard de analytics
- [ ] Exportación de datos
- [ ] Integración con más proveedores de email
- [ ] Tests E2E con Playwright
- [ ] Monitoreo con Sentry
- [ ] Backup automático de MongoDB

---

¡Gracias por usar PWA Dashboard! 🚀

