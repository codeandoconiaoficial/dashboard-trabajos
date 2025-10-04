# Configuración de Email con SendGrid

## 🔍 Problema Identificado

**Error:** `550 The from address does not match a verified Sender Identity`

**Causa:** SendGrid requiere que verifiques la identidad del remitente antes de poder enviar emails.

## 🚀 Soluciones

### Opción 1: Verificar Email Individual (Recomendado para desarrollo)

1. **Ve a tu cuenta de SendGrid**
2. **Settings > Sender Authentication > Single Sender Verification**
3. **Agrega el email** que quieres usar como remitente
4. **Verifica el email** siguiendo las instrucciones
5. **Configura en tu `.env`:**
   ```env
   EMAIL_FROM=tu-email-verificado@ejemplo.com
   ```

### Opción 2: Verificar Dominio (Recomendado para producción)

1. **Ve a tu cuenta de SendGrid**
2. **Settings > Sender Authentication > Domain Authentication**
3. **Agrega tu dominio** (ej: `tudominio.com`)
4. **Configura los registros DNS** según las instrucciones
5. **Configura en tu `.env`:**
   ```env
   EMAIL_FROM=noreply@tudominio.com
   ```

### Opción 3: Usar Email por Defecto de SendGrid

Si no configuras `EMAIL_FROM`, el sistema usará `noreply@sendgrid.com` que debería estar verificado por defecto.

## 📋 Variables de Entorno Requeridas

```env
# API Key de SendGrid (requerida)
EMAIL_PROVIDER_API_KEY=SG.tu-api-key-aqui

# Email remitente (opcional, por defecto usa noreply@sendgrid.com)
EMAIL_FROM=tu-email-verificado@ejemplo.com

# URL del frontend (opcional, por defecto usa localhost:5173)
FRONTEND_URL=http://localhost:5173
```

## 🧪 Probar la Configuración

### 1. Verificar al Iniciar el Servidor
Al iniciar el backend, verás en la consola:
```
📧 Verificando servicio de email...
✅ Servicio de email funcionando correctamente
```

### 2. Probar con Endpoint de Test
```bash
curl -X POST http://localhost:4000/api/v1/auth/test-email \
  -H "Content-Type: application/json" \
  -d '{"email": "tu-email@ejemplo.com", "nombre": "Tu Nombre"}'
```

### 3. Revisar Logs Detallados
El sistema ahora muestra logs detallados que te ayudarán a identificar problemas:

```
📧 Iniciando envío de email de invitación...
📋 Datos de la invitación:
  - Email destino: usuario@ejemplo.com
  - Nombre: Juan Pérez
  - Token: abc1234567...
🔗 URL de invitación generada: http://localhost:5173/aceptar-invitacion?token=...
📤 Configuración del email:
  - From: tu-email-verificado@ejemplo.com
  - To: usuario@ejemplo.com
  - Subject: Invitación para unirte a la aplicación
  - Frontend URL: http://localhost:5173
💡 Nota: Asegúrate de que el email "From" esté verificado en SendGrid
🚀 Enviando email...
✅ Invitation email sent successfully to usuario@ejemplo.com
```

## ❌ Errores Comunes y Soluciones

### Error: `550 The from address does not match a verified Sender Identity`
**Solución:** Verifica el email en SendGrid o usa `noreply@sendgrid.com`

### Error: `401 Unauthorized`
**Solución:** Verifica que `EMAIL_PROVIDER_API_KEY` sea correcta

### Error: `ECONNECTION`
**Solución:** Verifica tu conexión a internet

### Error: `ETIMEDOUT`
**Solución:** El servidor de SendGrid tardó demasiado, reintenta

## 🔧 Configuración Rápida para Desarrollo

1. **Obtén tu API Key de SendGrid**
2. **Agrega al `.env`:**
   ```env
   EMAIL_PROVIDER_API_KEY=SG.tu-api-key-aqui
   ```
3. **Reinicia el servidor**
4. **Prueba con el endpoint de test**

El sistema usará `noreply@sendgrid.com` como remitente por defecto, que debería funcionar sin verificación adicional.

