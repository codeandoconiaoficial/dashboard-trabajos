# 🚀 Guía de Configuración Paso a Paso

Esta guía te llevará paso a paso para configurar el PWA Dashboard desde cero.

## 📋 Checklist de Requisitos Previos

- [ ] Node.js 18+ instalado
- [ ] Docker Desktop instalado y corriendo
- [ ] Cuenta de Google Cloud Platform
- [ ] Cuenta de SendGrid (para emails)
- [ ] Git instalado

## 🔧 Paso 1: Configuración de Google Cloud Platform

### 1.1 Crear Proyecto
1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Anota el **Project ID**

### 1.2 Habilitar APIs
Ve a "APIs & Services" > "Library" y habilita:
- [ ] Google+ API
- [ ] Google Drive API
- [ ] Gmail API (opcional)

### 1.3 Configurar OAuth 2.0
1. Ve a "APIs & Services" > "Credentials"
2. Clic en "Create Credentials" > "OAuth client ID"
3. Selecciona "Web application"
4. Configura las URIs de redirección:
   - `http://localhost:4000/api/v1/auth/google/callback` (desarrollo)
   - `https://tu-dominio.com/api/v1/auth/google/callback` (producción)
5. Guarda el **Client ID** y **Client Secret**

### 1.4 Crear Service Account para Google Drive
1. Ve a "APIs & Services" > "Credentials"
2. Clic en "Create Credentials" > "Service account"
3. Completa el formulario:
   - Nombre: `pwa-dashboard-drive`
   - Descripción: `Service account para acceso a Google Drive`
4. Descarga el archivo JSON de credenciales
5. Extrae estos valores del JSON:
   - `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key` → `GOOGLE_SERVICE_ACCOUNT_KEY`

### 1.5 Configurar Google Drive
1. Ve a [Google Drive](https://drive.google.com/)
2. Crea una carpeta llamada `AppFotos`
3. Haz clic derecho > "Compartir"
4. Agrega el email de la Service Account con permisos de "Editor"
5. Copia el ID de la carpeta desde la URL → `DRIVE_ROOT_FOLDER_ID`

## 📧 Paso 2: Configuración de SendGrid

### 2.1 Crear Cuenta
1. Ve a [SendGrid](https://sendgrid.com/)
2. Crea una cuenta gratuita
3. Verifica tu email

### 2.2 Crear API Key
1. Ve a "Settings" > "API Keys"
2. Clic en "Create API Key"
3. Selecciona "Restricted Access"
4. Da permisos a "Mail Send"
5. Copia el API Key → `EMAIL_PROVIDER_API_KEY`

### 2.3 Verificar Dominio (Opcional)
Para producción, verifica tu dominio en SendGrid para evitar spam.

## 🐳 Paso 3: Configuración Local

### 3.1 Clonar el Repositorio
```bash
git clone <tu-repo-url>
cd pwa-dashboard-monorepo
```

### 3.2 Instalar Dependencias
```bash
npm install
```

### 3.3 Configurar Variables de Entorno

#### Backend
```bash
cp apps/backend/env.example apps/backend/.env
```

Edita `apps/backend/.env` con tus valores:
```env
# Server
PORT=4000
NODE_ENV=development

# Database
MONGO_URI=mongodb://mongo:27017/pwa_dashboard

# JWT
JWT_SECRET=tu-super-secret-jwt-key-cambia-esto
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d

# Google OAuth
GOOGLE_CLIENT_ID=tu-google-client-id
GOOGLE_CLIENT_SECRET=tu-google-client-secret
GOOGLE_OAUTH_CALLBACK_URL=http://localhost:4000/api/v1/auth/google/callback

# Google Drive Service Account
GOOGLE_SERVICE_ACCOUNT_EMAIL=tu-service-account@project.iam.gserviceaccount.com
GOOGLE_SERVICE_ACCOUNT_KEY=-----BEGIN PRIVATE KEY-----\nTU_PRIVATE_KEY\n-----END PRIVATE KEY-----
DRIVE_ROOT_FOLDER_ID=tu-root-folder-id

# Email
EMAIL_FROM="Soporte App <no-reply@tu-dominio.com>"
EMAIL_PROVIDER_API_KEY=tu-sendgrid-api-key

# Frontend
FRONTEND_URL=http://localhost:5173
CORS_ORIGIN=http://localhost:5173
```

#### Frontend
```bash
cp apps/frontend/env.example apps/frontend/.env
```

Edita `apps/frontend/.env`:
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:4000/api/v1

# Google OAuth
VITE_GOOGLE_CLIENT_ID=tu-google-client-id
```

## 🚀 Paso 4: Ejecutar la Aplicación

### Opción A: Con Docker Compose (Recomendado)
```bash
docker-compose up --build
```

### Opción B: Desarrollo Local
```bash
# Terminal 1 - Backend
cd apps/backend
npm run dev

# Terminal 2 - Frontend
cd apps/frontend
npm run dev
```

## ✅ Paso 5: Verificar Instalación

### 5.1 Verificar Servicios
- [ ] Backend: http://localhost:4000/api/v1/health
- [ ] Frontend: http://localhost:5173
- [ ] MongoDB Express: http://localhost:8081 (admin/admin)

### 5.2 Probar Autenticación
1. Ve a http://localhost:5173
2. Clic en "Continuar con Google"
3. Autoriza la aplicación
4. Deberías ser redirigido al dashboard

### 5.3 Crear Primer Usuario Admin
1. El primer usuario será automáticamente admin
2. Ve a `/usuarios` para invitar empleados
3. Los empleados recibirán emails de invitación

## 🚀 Paso 6: Configuración para Producción

### 6.1 Variables de Entorno de Producción
Configura estas variables en tu servicio de deployment:

```env
# Backend
NODE_ENV=production
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/pwa_dashboard
JWT_SECRET=tu-jwt-secret-super-seguro-de-produccion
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

### 6.2 GitHub Secrets
Configura en GitHub > Settings > Secrets:

```
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
VITE_GOOGLE_CLIENT_ID
GOOGLE_SERVICE_ACCOUNT_EMAIL
GOOGLE_SERVICE_ACCOUNT_KEY
DRIVE_ROOT_FOLDER_ID
EMAIL_PROVIDER_API_KEY
VERCEL_TOKEN
VERCEL_ORG_ID
VERCEL_PROJECT_ID
NETLIFY_AUTH_TOKEN
NETLIFY_SITE_ID
STAGING_API_URL
PRODUCTION_API_URL
```

## 🐛 Solución de Problemas Comunes

### Error: "CORS policy"
- Verifica que `CORS_ORIGIN` coincida con la URL del frontend
- En desarrollo: `http://localhost:5173`
- En producción: `https://tu-dominio.com`

### Error: "Google OAuth"
- Verifica las URIs de redirección en Google Cloud Console
- Verifica que `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET` sean correctos

### Error: "Google Drive"
- Verifica que la Service Account tenga permisos en la carpeta
- Verifica que `DRIVE_ROOT_FOLDER_ID` sea correcto
- Verifica el formato de `GOOGLE_SERVICE_ACCOUNT_KEY`

### Error: "Email"
- Verifica que `EMAIL_PROVIDER_API_KEY` sea válido
- Verifica que el dominio esté verificado en SendGrid

### Error: "MongoDB"
- Verifica que MongoDB esté corriendo
- Verifica que `MONGO_URI` sea correcto
- En Docker: verifica que el contenedor esté corriendo

## 📞 Soporte

Si tienes problemas:

1. Revisa esta guía paso a paso
2. Verifica que todos los requisitos estén cumplidos
3. Revisa los logs de Docker: `docker-compose logs`
4. Crea un Issue en GitHub con detalles del problema

## 🎉 ¡Listo!

Una vez completados todos los pasos, tendrás:

- ✅ PWA Dashboard funcionando localmente
- ✅ Autenticación con Google OAuth
- ✅ Subida de fotos a Google Drive
- ✅ Sistema de invitaciones por email
- ✅ CI/CD configurado con GitHub Actions
- ✅ Docker Compose para desarrollo

¡Disfruta usando tu PWA Dashboard! 🚀

