# 🧪 Reglas de Testing

## 🎯 Stack de Testing

- **Jest** - Framework de testing
- **React Testing Library** - Testing de componentes
- **@testing-library/user-event** - Simulación de interacciones
- **Cobertura objetivo: >90%**

---

## 🧩 Testing de Componentes

### Patrón AAA (Arrange, Act, Assert)

```typescript
// Component.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Component from './Component';

describe('Component', () => {
  it('debe renderizar correctamente', () => {
    // Arrange
    const props = {
      title: 'Test',
      onSubmit: jest.fn()
    };
    
    // Act
    render(<Component {...props} />);
    
    // Assert
    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  it('debe llamar onSubmit al hacer click', async () => {
    // Arrange
    const user = userEvent.setup();
    const onSubmit = jest.fn();
    render(<Component onSubmit={onSubmit} />);
    
    // Act
    await user.click(screen.getByRole('button', { name: /enviar/i }));
    
    // Assert
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });
  });
});
```

---

## 🪝 Testing de Hooks

### renderHook

```typescript
import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';

describe('useCounter', () => {
  it('debe incrementar el contador', () => {
    // Arrange
    const { result } = renderHook(() => useCounter());
    
    // Act
    act(() => {
      result.current.increment();
    });
    
    // Assert
    expect(result.current.count).toBe(1);
  });
});
```

---

## 📡 Testing con React Query

### QueryClientProvider Wrapper

```typescript
// test-utils.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';

export const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
  },
});

export const renderWithQuery = (ui: React.ReactElement) => {
  const testQueryClient = createTestQueryClient();
  
  return render(
    <QueryClientProvider client={testQueryClient}>
      {ui}
    </QueryClientProvider>
  );
};
```

### Mock de Servicios

```typescript
import { apiService } from '../services/api';

jest.mock('../services/api', () => ({
  apiService: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  }
}));

describe('useTrabajos', () => {
  it('debe cargar trabajos correctamente', async () => {
    // Mock response
    (apiService.get as jest.Mock).mockResolvedValue({
      success: true,
      data: [{ _id: '1', direccion: 'Test' }]
    });
    
    const { result } = renderHook(() => useTrabajos(), {
      wrapper: QueryWrapper
    });
    
    await waitFor(() => {
      expect(result.current.data).toHaveLength(1);
    });
  });
});
```

---

## 🎨 Testing de UI

### Queries Recomendadas

```typescript
// Preferir (en orden)
screen.getByRole('button', { name: /enviar/i })
screen.getByLabelText('Email')
screen.getByPlaceholderText('Buscar...')
screen.getByText('Título')

// Evitar
screen.getByTestId('submit-btn') // Solo si no hay alternativa
```

### Eventos de Usuario

```typescript
const user = userEvent.setup();

// Click
await user.click(screen.getByRole('button'));

// Type
await user.type(screen.getByRole('textbox'), 'texto');

// Clear
await user.clear(screen.getByRole('textbox'));

// Select
await user.selectOptions(screen.getByRole('combobox'), 'option1');
```

---

## ✅ Mejores Prácticas

1. **Tests descriptivos** - Nombres claros de lo que prueban
2. **Arrange-Act-Assert** - Estructura clara
3. **Mock solo lo necesario** - No todo el mundo
4. **Cleanup automático** - Usar afterEach
5. **Cobertura >90%** - Incluir casos límite

---

## 📊 Cobertura

### Ejecutar Tests

```bash
# Todos los tests
npm test

# Con cobertura
npm run test:coverage

# Watch mode
npm run test:watch

# Específico
npm test Component.test.tsx
```

---

## 🚫 Anti-Patrones

### ❌ NO Hacer

```typescript
// ❌ Testing de implementación
expect(component.state.value).toBe(5);

// ❌ Queries frágiles
screen.getByTestId('complex-id-123');

// ❌ Esperas arbitrarias
await new Promise(r => setTimeout(r, 1000));
```

### ✅ Hacer

```typescript
// ✅ Testing de comportamiento
expect(screen.getByText('5')).toBeInTheDocument();

// ✅ Queries semánticas
screen.getByRole('button', { name: /guardar/i });

// ✅ waitFor
await waitFor(() => {
  expect(screen.getByText('Cargado')).toBeInTheDocument();
});
```

---

## 📚 Recursos

- [React Testing Library](https://testing-library.com/react)
- [Jest Docs](https://jestjs.io/)

---

**Última actualización:** 2025-10-03

