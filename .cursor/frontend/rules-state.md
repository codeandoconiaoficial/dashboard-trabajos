# 📊 Reglas de Estado Global y Servidor

## 🎯 Filosofía de Estado

- **Zustand** → Estado global de la aplicación (auth, UI)
- **React Query** → Estado del servidor (datos de API)
- **useState** → Estado local del componente

---

## 🗃️ Zustand - Estado Global

### Cuándo Usar Zustand

Usar Zustand para:
- ✅ Autenticación (usuario, tokens)
- ✅ Configuración UI (tema, idioma, drawer abierto)
- ✅ Estados compartidos entre múltiples componentes
- ✅ Datos que persisten entre navegaciones

### Estructura de Store

```typescript
// stores/authStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
```

### Reglas de Zustand

1. **Un store por dominio** (auth, ui, etc.)
2. **Acciones simples** (no lógica compleja)
3. **Usar persist** solo cuando sea necesario
4. **No almacenar datos de API** (usar React Query)

---

## 🔄 React Query - Estado del Servidor

### Cuándo Usar React Query

Usar React Query para:
- ✅ Todas las llamadas GET a la API
- ✅ Mutaciones (POST, PUT, DELETE)
- ✅ Cache de datos del servidor
- ✅ Refetch automático
- ✅ Sincronización de datos

### Query (GET)

```typescript
// hooks/useTrabajos.ts
import { useQuery } from '@tanstack/react-query';
import { apiService } from '../services/api';

export const useTrabajos = (filters?: TrabajoFilters) => {
  return useQuery({
    queryKey: ['trabajos', filters],
    queryFn: async () => {
      const response = await apiService.get('/trabajos', {
        params: filters,
      });
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutos
    cacheTime: 10 * 60 * 1000, // 10 minutos
    refetchOnWindowFocus: false,
    retry: 2,
  });
};
```

### Mutation (POST, PUT, DELETE)

```typescript
// hooks/useCreateTrabajo.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from '../services/api';
import { useUIStore } from '../stores/uiStore';

export const useCreateTrabajo = () => {
  const queryClient = useQueryClient();
  const { addNotification } = useUIStore();

  return useMutation({
    mutationFn: async (data: CreateTrabajoRequest) => {
      const response = await apiService.post('/trabajos', data);
      return response.data;
    },
    onSuccess: () => {
      // Invalidar cache para refetch automático
      queryClient.invalidateQueries({ queryKey: ['trabajos'] });
      
      // Notificación de éxito
      addNotification({
        type: 'success',
        message: 'Trabajo creado exitosamente',
      });
    },
    onError: (error: Error) => {
      addNotification({
        type: 'error',
        message: error.message || 'Error al crear trabajo',
      });
    },
  });
};
```

### Configuración de Query Client

```typescript
// config/queryClient.ts
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutos
      cacheTime: 10 * 60 * 1000, // 10 minutos
      refetchOnWindowFocus: false,
      retry: 2,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    },
    mutations: {
      retry: 1,
    },
  },
});
```

---

## 🎨 Estado Local - useState

### Cuándo Usar useState

Usar useState para:
- ✅ Estado UI local (modals abiertos/cerrados)
- ✅ Formularios controlados
- ✅ Estados temporales
- ✅ Datos que no necesitan persistir

```typescript
const Component = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  
  return (
    <Dialog open={isOpen} onClose={() => setIsOpen(false)}>
      {/* contenido */}
    </Dialog>
  );
};
```

---

## 🔗 Integración: Zustand + React Query

### Ejemplo Completo

```typescript
// Componente que usa ambos
const TrabajosPage = () => {
  // Estado global (Zustand)
  const { user } = useAuthStore();
  const { addNotification } = useUIStore();
  
  // Estado del servidor (React Query)
  const { data: trabajos, isLoading } = useTrabajos();
  const createMutation = useCreateTrabajo();
  
  // Estado local (useState)
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  const handleCreate = async (data: CreateTrabajoRequest) => {
    await createMutation.mutateAsync(data);
    setIsFormOpen(false);
  };
  
  if (isLoading) return <Loading />;
  
  return (
    <Box>
      <Button onClick={() => setIsFormOpen(true)}>
        Nuevo Trabajo
      </Button>
      <TrabajosList trabajos={trabajos} />
      <TrabajoForm
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreate}
        isLoading={createMutation.isLoading}
      />
    </Box>
  );
};
```

---

## ✅ Mejores Prácticas

### React Query

1. **Query Keys descriptivas**: `['trabajos', 'list', filters]`
2. **Invalidar queries** después de mutaciones
3. **Usar enabled** para queries condicionales
4. **Configurar staleTime** según necesidad
5. **Manejar errores** en onError

### Zustand

1. **Stores pequeños y enfocados**
2. **No lógica compleja en stores**
3. **Usar persist con cuidado** (solo datos necesarios)
4. **Acciones claras y simples**

### useState

1. **Solo para estado local**
2. **No duplicar datos de API**
3. **Resetear al desmontar** si es necesario

---

## 🚫 Anti-Patrones

### ❌ NO Hacer

```typescript
// ❌ Duplicar datos de API en Zustand
const useDataStore = create((set) => ({
  trabajos: [],
  setTrabajos: (trabajos) => set({ trabajos }),
}));

// ❌ Lógica compleja en store
const useStore = create((set) => ({
  calculate: async () => {
    // 50 líneas de lógica...
  }
}));

// ❌ No invalidar queries después de mutaciones
const mutation = useMutation({
  mutationFn: createTrabajo,
  // onSuccess vacío - cache desactualizado
});
```

### ✅ Hacer

```typescript
// ✅ React Query para datos de API
const { data: trabajos } = useTrabajos();

// ✅ Lógica en hooks custom
const { calculate } = useCalculations();

// ✅ Invalidar queries
const mutation = useMutation({
  mutationFn: createTrabajo,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['trabajos'] });
  },
});
```

---

## 📚 Recursos

- [Zustand Docs](https://zustand-demo.pmnd.rs/)
- [React Query Docs](https://tanstack.com/query/latest)
- Ver: [Servicios](./rules-services.md)

---

**Última actualización:** 2025-10-03

