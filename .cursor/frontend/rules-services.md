# 🔧 Reglas de Servicios y API

## 📋 Principios de Servicios

### Reglas Obligatorias

1. ✅ **SIEMPRE usar Axios**
2. ✅ **Headers en instancia de Axios**
3. ✅ **Try-Catch en todos los métodos**
4. ✅ **Manejo centralizado de errores**

---

## 🏗️ Arquitectura de Servicios

### Estructura

```
services/
├── api.ts              # Instancia principal de Axios
├── apiMethods.ts       # Métodos HTTP con try-catch
└── interceptors.ts     # Interceptores de request/response
```

---

## 🔌 Instancia de Axios

### Configuración (`api.ts`)

```typescript
import axios, { AxiosInstance } from 'axios';
import { setupRequestInterceptor, setupResponseInterceptor } from './interceptors';
import { ApiMethods } from './apiMethods';

class ApiService extends ApiMethods {
  private api: AxiosInstance;

  constructor() {
    const api = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api/v1',
      withCredentials: true,  // IMPORTANTE: Envía cookies
      headers: {
        'Content-Type': 'application/json',
      },
    });

    super(api);
    this.api = api;
    this.setupInterceptors();
  }

  private setupInterceptors() {
    setupRequestInterceptor(this.api);
    setupResponseInterceptor(this.api);
  }

  getAxiosInstance(): AxiosInstance {
    return this.api;
  }
}

// Instancia única (Singleton)
export const apiService = new ApiService();
```

### Características Clave

- ✅ Base URL configurable por entorno
- ✅ Headers centralizados
- ✅ Credenciales incluidas (cookies)
- ✅ Interceptores configurados
- ✅ Singleton pattern

---

## 📡 Métodos HTTP

### Implementación con Try-Catch (`apiMethods.ts`)

```typescript
import { AxiosInstance, AxiosError } from 'axios';
import { ApiResponse, PaginatedResponse } from '@pwa-dashboard/shared';

export class ApiMethods {
  constructor(private api: AxiosInstance) {}

  /**
   * Maneja errores de forma consistente
   */
  private handleError(error: unknown, url: string, method: string): never {
    if (error instanceof AxiosError) {
      const errorMessage = error.response?.data?.error || error.message || 'Error desconocido';
      console.error(`[API Error] ${method} ${url}:`, errorMessage);
      throw new Error(errorMessage);
    }
    console.error(`[API Error] ${method} ${url}:`, error);
    throw error;
  }

  // GET con try-catch
  async get<T = any>(url: string, config?: any): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.get(url, config);
      return response.data;
    } catch (error) {
      this.handleError(error, url, 'GET');
    }
  }

  // POST con try-catch
  async post<T = any>(url: string, data?: any, config?: any): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.post(url, data, config);
      return response.data;
    } catch (error) {
      this.handleError(error, url, 'POST');
    }
  }

  // PUT con try-catch
  async put<T = any>(url: string, data?: any, config?: any): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.put(url, data, config);
      return response.data;
    } catch (error) {
      this.handleError(error, url, 'PUT');
    }
  }

  // PATCH con try-catch
  async patch<T = any>(url: string, data?: any, config?: any): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.patch(url, data, config);
      return response.data;
    } catch (error) {
      this.handleError(error, url, 'PATCH');
    }
  }

  // DELETE con try-catch
  async delete<T = any>(url: string, config?: any): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.delete(url, config);
      return response.data;
    } catch (error) {
      this.handleError(error, url, 'DELETE');
    }
  }

  // GET paginado
  async getPaginated<T = any>(url: string, config?: any): Promise<PaginatedResponse<T>> {
    try {
      const response = await this.api.get(url, config);
      return response.data;
    } catch (error) {
      this.handleError(error, url, 'GET (Paginated)');
    }
  }
}
```

### Reglas de Métodos

- ✅ **Cada método tiene try-catch**
- ✅ **Manejo de errores centralizado**
- ✅ **Logging consistente**
- ✅ **Tipos TypeScript genéricos**
- ✅ **Retornar siempre ApiResponse**

---

## 🔄 Interceptores

### Request Interceptor

```typescript
export const setupRequestInterceptor = (api: AxiosInstance) => {
  api.interceptors.request.use(
    (config) => {
      // Agregar headers dinámicos si es necesario
      // const token = localStorage.getItem('token');
      // if (token) {
      //   config.headers.Authorization = `Bearer ${token}`;
      // }
      return config;
    },
    (error) => Promise.reject(error)
  );
};
```

### Response Interceptor

```typescript
export const setupResponseInterceptor = (api: AxiosInstance) => {
  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;

      // Refresh token automático en 401
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
          await api.post('/auth/refresh-token');
          return api(originalRequest);
        } catch (refreshError) {
          // Redirigir a login solo si no estamos en login
          const isLoginPage = window.location.pathname === '/login';
          const isAuthMe = originalRequest.url?.includes('/auth/me');
          const isRefreshToken = originalRequest.url?.includes('/auth/refresh-token');
          
          if (!isLoginPage && !isAuthMe && !isRefreshToken) {
            window.location.href = '/login';
          }
          return Promise.reject(refreshError);
        }
      }

      // Logging de errores 403
      if (error.response?.status === 403) {
        console.warn('Permisos insuficientes:', originalRequest.url);
      }

      return Promise.reject(error);
    }
  );
};
```

### Características de Interceptores

- ✅ Refresh token automático
- ✅ Prevención de loops infinitos
- ✅ Redirección inteligente a login
- ✅ Logging de errores de permisos

---

## 🎯 Uso con React Query

### GET Request

```typescript
import { useQuery } from '@tanstack/react-query';
import { apiService } from '../services/api';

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
```

### POST Request

```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from '../services/api';

export const useCreateTrabajo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateTrabajoRequest) => {
      const response = await apiService.post('/trabajos', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trabajos'] });
    },
    onError: (error: Error) => {
      console.error('Error creando trabajo:', error.message);
    },
  });
};
```

---

## 🔒 Manejo de Errores en 4 Niveles

### 1. Método de Servicio (`apiMethods.ts`)
```typescript
try {
  const response = await this.api.get(url);
  return response.data;
} catch (error) {
  this.handleError(error, url, 'GET');  // Logging + throw
}
```

### 2. Interceptores (`interceptors.ts`)
```typescript
// Manejo global de 401 con refresh token
// Redirección a login si falla autenticación
```

### 3. React Query (hooks)
```typescript
onError: (error: Error) => {
  console.error('Error:', error.message);
  // Mostrar notificación al usuario
}
```

### 4. Componente
```typescript
if (error) {
  return <Alert severity="error">{error.message}</Alert>;
}
```

---

## ✅ Checklist de Servicios

- [ ] ✅ Usa axios
- [ ] ✅ Instancia con headers configurados
- [ ] ✅ Base URL desde variables de entorno
- [ ] ✅ `withCredentials: true`
- [ ] ✅ Try-catch en cada método
- [ ] ✅ Método `handleError` centralizado
- [ ] ✅ Logging de errores
- [ ] ✅ Tipos TypeScript genéricos
- [ ] ✅ Interceptores configurados
- [ ] ✅ Refresh token automático
- [ ] ✅ Manejo en React Query
- [ ] ✅ Feedback al usuario en UI

---

## 📚 Recursos

- [Axios Docs](https://axios-http.com/)
- [React Query Docs](https://tanstack.com/query/latest)
- Ver: [Estado Global](./rules-state.md)

---

**Última actualización:** 2025-10-03

