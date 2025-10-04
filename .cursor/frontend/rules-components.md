# 🎨 Reglas de Componentes React

## 📂 Estructura de Componentes

### Organización Obligatoria

Cada componente **DEBE** estar en su propia carpeta con la siguiente estructura:

```
ComponentName/
├── index.ts                    # Export principal
├── ComponentName.tsx           # Componente principal (<100 líneas)
├── ComponentName.css           # Estilos específicos
├── useComponentName.ts         # Custom hook (si es necesario)
├── SubComponent1.tsx           # Subcomponentes
└── SubComponent2.tsx           # Componentes auxiliares
```

### Ejemplo Real

```
EditUserForm/
├── index.ts
├── EditUserForm.tsx           # 77 líneas
├── EditUserForm.css
├── useEditUserForm.ts         # Lógica del formulario
├── RoleSelect.tsx             # Selector de rol
└── StatusSelect.tsx           # Selector de estado
```

---

## 📏 Límites y Restricciones

### ⚠️ REGLA CRÍTICA: Máximo 100 Líneas por Archivo

- **Cada archivo .tsx DEBE tener máximo 100 líneas**
- Si excede, dividir en:
  - Custom hooks (lógica)
  - Subcomponentes (UI)
  - Archivos de utilidades

### Separación de Responsabilidades

1. **Componente Principal** (`ComponentName.tsx`)
   - Estructura del UI
   - Orquestación de subcomponentes
   - Props y types
   - < 100 líneas

2. **Custom Hook** (`useComponentName.ts`)
   - Estado del componente
   - Lógica de negocio
   - Validaciones
   - Efectos secundarios
   - Handlers de eventos

3. **Subcomponentes** (`SubComponent.tsx`)
   - Secciones reutilizables del UI
   - Formularios específicos
   - Selectores complejos
   - Cada uno < 100 líneas

4. **Estilos** (`ComponentName.css`)
   - Estilos específicos del componente
   - Nomenclatura BEM
   - No usar `sx` inline excesivamente

---

## 🎨 Patrón de Componente

### Componente Principal

```typescript
import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';
import { useComponentName } from './useComponentName';
import SubComponent from './SubComponent';
import './ComponentName.css';

interface ComponentNameProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  isLoading?: boolean;
}

const ComponentName: React.FC<ComponentNameProps> = ({
  open,
  onClose,
  onSubmit,
  isLoading = false,
}) => {
  const { formData, errors, handleChange, handleSubmit } = useComponentName();

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Título</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <SubComponent
            data={formData}
            errors={errors}
            onChange={handleChange}
            disabled={isLoading}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={isLoading}>
            Cancelar
          </Button>
          <Button type="submit" variant="contained" disabled={isLoading}>
            Guardar
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default ComponentName;
```

### Custom Hook

```typescript
import { useState, useEffect } from 'react';

interface FormData {
  field1: string;
  field2: string;
}

export const useComponentName = () => {
  const [formData, setFormData] = useState<FormData>({
    field1: '',
    field2: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.field1.trim()) {
      newErrors.field1 = 'Campo requerido';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Lógica de submit
    }
  };

  return { formData, errors, handleChange, handleSubmit };
};
```

### Archivo CSS

```css
/* Usar nomenclatura BEM */
.component-name__container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.component-name__header {
  padding: 16px;
  background-color: var(--primary-color);
}

.component-name__content {
  padding: 24px;
}

.component-name__button--primary {
  background-color: var(--primary-color);
  color: white;
}

.component-name__button--primary:hover {
  background-color: var(--primary-dark);
}
```

---

## 🧩 Material-UI

### Uso de Componentes

- **SIEMPRE usar Material-UI** para componentes visuales
- Importar solo lo necesario
- Usar `sx` prop para estilos inline cuando sea simple
- Para estilos complejos, usar archivos CSS

```typescript
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
} from '@mui/material';

// Estilos simples con sx
<Button sx={{ mt: 2, mb: 1 }}>Click</Button>

// Estilos complejos con className
<div className="component-name__complex-section">
  {/* contenido */}
</div>
```

### Componentes Recomendados

- **Dialogs**: `Dialog`, `DialogTitle`, `DialogContent`, `DialogActions`
- **Forms**: `TextField`, `Select`, `MenuItem`, `FormControl`, `InputLabel`
- **Buttons**: `Button`, `IconButton`, `ButtonGroup`
- **Layout**: `Box`, `Stack`, `Grid`, `Container`
- **Feedback**: `Alert`, `Snackbar`, `CircularProgress`
- **Data Display**: `Table`, `TableHead`, `TableBody`, `TableRow`, `TableCell`

---

## 🪝 Custom Hooks

### Cuándo Crear un Hook

- Lógica compleja que excede 30 líneas
- Estado que necesita ser compartido
- Efectos secundarios complejos
- Validaciones de formularios
- Llamadas a APIs (con React Query)

### Convenciones

- Nombre: `use` + descripción (`useAuth`, `useTrabajos`)
- Un archivo por hook
- Retornar objetos con propiedades nombradas
- Documentar parámetros y retorno

---

## 📦 Exports e Imports

### index.ts

```typescript
// Siempre incluir en cada carpeta de componente
export { default } from './ComponentName';
export { useComponentName } from './useComponentName';
```

### Imports en Otros Archivos

```typescript
// Importar desde la carpeta
import ComponentName from './components/ComponentName';
import { useComponentName } from './components/ComponentName';
```

---

## ✅ Checklist de Componente

Antes de considerar un componente completo, verificar:

- [ ] ✅ Componente en su propia carpeta
- [ ] ✅ Archivo principal < 100 líneas
- [ ] ✅ Tiene archivo CSS propio
- [ ] ✅ Lógica extraída a custom hook (si es complejo)
- [ ] ✅ Subcomponentes separados (si es necesario)
- [ ] ✅ TypeScript con tipos explícitos
- [ ] ✅ Props interface bien definida
- [ ] ✅ Usa Material-UI
- [ ] ✅ index.ts con exports
- [ ] ✅ Sin console.logs
- [ ] ✅ Sin variables no utilizadas
- [ ] ✅ Sin errores de lint

---

## 🚫 Anti-Patrones a Evitar

### ❌ NO Hacer

```typescript
// ❌ Componente monolítico de 200 líneas
const BigComponent = () => {
  // 200 líneas de código...
}

// ❌ Lógica compleja inline
<Button onClick={() => {
  // 30 líneas de lógica...
}}>
  
// ❌ Estilos inline complejos
<div style={{
  display: 'flex',
  flexDirection: 'column',
  // 20 propiedades más...
}}>
```

### ✅ Hacer

```typescript
// ✅ Componente dividido
const Component = () => {
  const { handleClick } = useComponent();
  
  return (
    <div className="component__container">
      <SubComponent onClick={handleClick} />
    </div>
  );
};
```

---

## 📚 Recursos Adicionales

- [Material-UI Docs](https://mui.com/)
- [React Hooks Guide](https://react.dev/reference/react)
- [Patrón de Refactorización](../quality/rules-refactoring.md)

---

**Última actualización:** 2025-10-03

