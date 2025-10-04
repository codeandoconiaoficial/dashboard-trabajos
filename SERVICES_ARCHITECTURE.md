# 🔧 Arquitectura de Servicios Frontend

## 📋 Reglas de Servicios

### 1. **Siempre usar Axios**
Todos los servicios deben usar axios como cliente HTTP.

### 2. **Instancia de Axios con Configuración Centralizada**
- Headers configurados en la instancia de axios
- Base URL configurada
- Credenciales incluidas (`withCredentials: true`)

### 3. **Manejo de Errores con Try-Catch**
Cada método de servicio debe tener su propio try-catch para manejo explícito de errores.

---

## 🏗️ Estructura de Servicios

### Arquitectura Actual

```
services/
├── api.ts              # Instancia principal de Axios
├── apiMethods.ts       # Métodos HTTP con try-catch
└── interceptors.ts     # Interceptores de request/response
```

### Flujo de una Petición

```
Componente/Hook
    ↓
apiService.get('/endpoint')
    ↓
ApiMethods.get() [try-catch]
    ↓
axios.get() con instancia configurada
    ↓
Request Interceptor (headers, auth)
    ↓
Backend API
    ↓
Response Interceptor (refresh token, errores)
    ↓
ApiMethods [catch + handleError]
    ↓
Componente/Hook [manejo de error]
```

---

## 📝 Implementación

### 1. Instancia de Axios (`api.ts`)

```typescript
import axios, { AxiosInstance } from 'axios';

class ApiService extends ApiMethods {
  private api: AxiosInstance;

  constructor() {
    const api = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api/v1',
      withCredentials: true,  // Envía cookies
      headers: {
        'Content-Type': 'application/json',
      },
    });

    super(api);
    this.api = api;
    this.setupInterceptors();
  }
}

export const apiService = new ApiService();
```

**Características:**
- ✅ Headers centralizados
- ✅ Base URL configurable por entorno
- ✅ Credenciales incluidas para cookies
- ✅ Interceptores configurados

### 2. Métodos HTTP (`apiMethods.ts`)

```typescript
export class ApiMethods {
  constructor(private api: AxiosInstance) {}

  // Manejo centralizado de errores
  private handleError(error: unknown, url: string, method: string): never {
    if (error instanceof AxiosError) {
      const errorMessage = error.response?.data?.error || error.message;
      console.error(`[API Error] ${method} ${url}:`, errorMessage);
      throw new Error(errorMessage);
    }
    throw error;
  }

  // GET con try-catch
  async get<T>(url: string, config?: any): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.get(url, config);
      return response.data;
    } catch (error) {
      this.handleError(error, url, 'GET');
    }
  }

  // POST con try-catch
  async post<T>(url: string, data?: any, config?: any): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.post(url, data, config);
      return response.data;
    } catch (error) {
      this.handleError(error, url, 'POST');
    }
  }
  
  // ... PUT, PATCH, DELETE con mismo patrón
}
```

**Características:**
- ✅ Try-catch en cada método
- ✅ Manejo de errores centralizado
- ✅ Logging consistente
- ✅ Tipos TypeScript genéricos

### 3. Interceptores (`interceptors.ts`)

```typescript
// Request Interceptor
export const setupRequestInterceptor = (api: AxiosInstance) => {
  api.interceptors.request.use(
    (config) => {
      // Agregar headers dinámicos si es necesario
      return config;
    },
    (error) => Promise.reject(error)
  );
};

// Response Interceptor
export const setupResponseInterceptor = (api: AxiosInstance) => {
  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      // Manejo de refresh token automático en 401
      if (error.response?.status === 401 && !error.config._retry) {
        error.config._retry = true;
        try {
          await api.post('/auth/refresh-token');
          return api(error.config);
        } catch (refreshError) {
          window.location.href = '/login';
          return Promise.reject(refreshError);
        }
      }
      return Promise.reject(error);
    }
  );
};
```

**Características:**
- ✅ Refresh token automático
- ✅ Redirección a login en autenticación fallida
- ✅ Prevención de loops infinitos

---

## 🎯 Uso en Componentes

### Ejemplo con React Query

```typescript
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiService } from '../services/api';

// GET con useQuery
export const useTrabajos = () => {
  return useQuery({
    queryKey: ['trabajos'],
    queryFn: async () => {
      const response = await apiService.get('/trabajos');
      return response.data;
    },
    onError: (error: Error) => {
      console.error('Error cargando trabajos:', error.message);
    },
  });
};

// POST con useMutation
export const useCreateTrabajo = () => {
  return useMutation({
    mutationFn: async (data: CreateTrabajoRequest) => {
      const response = await apiService.post('/trabajos', data);
      return response.data;
    },
    onError: (error: Error) => {
      console.error('Error creando trabajo:', error.message);
    },
  });
};
```

---

## 🔒 Manejo de Errores

### Niveles de Manejo

1. **Método de Servicio (apiMethods.ts)**
   - Try-catch en cada método
   - Logging consistente
   - Transformación de errores

2. **Interceptores (interceptors.ts)**
   - Manejo global de errores HTTP
   - Refresh token automático
   - Redirección en caso de auth fallida

3. **React Query (hooks)**
   - `onError` callbacks
   - UI feedback (notificaciones)
   - Reintentos automáticos opcionales

4. **Componente**
   - Manejo de estados de error
   - Mensajes al usuario
   - Recuperación de errores

---

## ✅ Checklist de Cumplimiento

Al crear o modificar servicios, verificar:

- [ ] ✅ Usa axios
- [ ] ✅ Instancia de axios con headers configurados
- [ ] ✅ Base URL desde variables de entorno
- [ ] ✅ withCredentials: true para cookies
- [ ] ✅ Try-catch en cada método de servicio
- [ ] ✅ Método handleError centralizado
- [ ] ✅ Logging de errores consistente
- [ ] ✅ Tipos TypeScript genéricos
- [ ] ✅ Interceptores configurados
- [ ] ✅ Refresh token automático
- [ ] ✅ Manejo de errores en React Query
- [ ] ✅ Feedback visual al usuario

---

## 🚀 Beneficios de esta Arquitectura

1. **Consistencia**: Todos los servicios siguen el mismo patrón
2. **Mantenibilidad**: Fácil de actualizar y depurar
3. **Escalabilidad**: Agregar nuevos endpoints es trivial
4. **Seguridad**: Manejo centralizado de autenticación
5. **UX**: Refresh token automático sin interrupciones
6. **Debugging**: Logging consistente de errores
7. **TypeScript**: Tipos seguros en toda la aplicación

---

**Actualizado:** 2025-10-03  
**Estado:** Implementado y funcionando

