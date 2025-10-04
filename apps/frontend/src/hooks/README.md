# Hooks de Autenticación

Este directorio contiene hooks personalizados para manejar la autenticación y errores 401 de forma automática.

## Hooks Disponibles

### `useAuthErrorHandler`
Hook para manejar errores de autenticación de forma centralizada.

```typescript
import { useAuthErrorHandler } from "@/hooks/useAuthErrorHandler";

const { handleAuthError } = useAuthErrorHandler();

// Manejar error 401
handleAuthError(error);
```

### `useQueryWithAuth`
Hook que envuelve `useQuery` con manejo automático de errores 401.

```typescript
import { useQueryWithAuth } from "@/hooks/useQueryWithAuth";

const { data, isLoading, error } = useQueryWithAuth({
  queryKey: ["clientes"],
  queryFn: () => apiService.getClientes(),
  // Los errores 401 se manejan automáticamente
});
```

### `useMutationWithAuth`
Hook que envuelve `useMutation` con manejo automático de errores 401.

```typescript
import { useMutationWithAuth } from "@/hooks/useMutationWithAuth";

const mutation = useMutationWithAuth({
  mutationFn: (data) => apiService.createCliente(data),
  onSuccess: () => {
    // Manejo de éxito
  },
  // Los errores 401 se manejan automáticamente
});
```

## Migración

### Antes (useQuery normal)
```typescript
import { useQuery } from "@tanstack/react-query";

const { data } = useQuery({
  queryKey: ["data"],
  queryFn: () => apiService.getData(),
  onError: (error) => {
    if (error.response?.status === 401) {
      // Manejo manual de 401
      logout();
      navigate("/login");
    }
  }
});
```

### Después (useQueryWithAuth)
```typescript
import { useQueryWithAuth } from "@/hooks/useQueryWithAuth";

const { data } = useQueryWithAuth({
  queryKey: ["data"],
  queryFn: () => apiService.getData(),
  // Los errores 401 se manejan automáticamente
});
```

## Comportamiento

Cuando se detecta un error 401:

1. **Se limpia el estado de autenticación** automáticamente
2. **Se redirige al login** si no estamos ya en esa página
3. **Se evitan bucles infinitos** de redirección
4. **Se mantiene la funcionalidad original** de los hooks

## Interceptor de Axios

El interceptor de Axios también maneja automáticamente los errores 401:

- **Refresh automático** de tokens cuando es posible
- **Redirección automática** cuando el refresh falla
- **Limpieza de estado** de autenticación
- **Prevención de bucles** de redirección

## Notas Importantes

- Los hooks `useQueryWithAuth` y `useMutationWithAuth` son **drop-in replacements** de los hooks originales
- No necesitas cambiar la lógica de tus componentes
- Los errores 401 se manejan **automáticamente** sin intervención manual
- Mantienes el control total sobre otros tipos de errores

