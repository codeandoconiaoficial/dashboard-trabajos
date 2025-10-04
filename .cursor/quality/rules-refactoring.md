# 🔄 Reglas de Refactorización

## 🎯 Objetivo

Transformar componentes monolíticos en estructuras modulares, mantenibles y escalables siguiendo las mejores prácticas.

---

## 📋 Patrón de Refactorización Establecido

### Estructura Final

```
ComponentName/
├── index.ts                    # Exports limpios
├── ComponentName.tsx           # Componente principal (<100 líneas)
├── ComponentName.css           # Estilos propios
├── useComponentName.ts         # Custom hook con lógica
├── SubComponent1.tsx           # Subcomponentes reutilizables
└── SubComponent2.tsx           # Componentes auxiliares
```

---

## 🔍 Identificación de Componentes a Refactorizar

### Señales de Alerta

Un componente necesita refactorización si:

- ❌ **Más de 100 líneas** en un solo archivo
- ❌ **Lógica mezclada con UI**
- ❌ **Múltiples responsabilidades**
- ❌ **Código duplicado**
- ❌ **Difícil de testear**
- ❌ **Props con muchos parámetros**

---

## 📝 Proceso de Refactorización

### Paso 1: Análisis

```bash
# Identificar archivos grandes
find src -name "*.tsx" -exec wc -l {} \; | sort -rn | head -20
```

Crear lista priorizada:
1. Componentes > 200 líneas (Prioridad Alta)
2. Componentes 150-200 líneas (Prioridad Media)
3. Componentes 100-150 líneas (Prioridad Baja)

### Paso 2: Crear Estructura

```bash
# Crear carpeta del componente
mkdir -p src/components/ComponentName
```

### Paso 3: Extraer Custom Hook

**Antes:**
```typescript
const Component = () => {
  const [data, setData] = useState({});
  const [errors, setErrors] = useState({});
  
  const validate = () => { /* 30 líneas */ };
  const handleChange = () => { /* 20 líneas */ };
  const handleSubmit = () => { /* 25 líneas */ };
  
  // 50 líneas más de JSX...
}
```

**Después:**
```typescript
// useComponent.ts
export const useComponent = () => {
  const [data, setData] = useState({});
  const [errors, setErrors] = useState({});
  
  const validate = () => { /* lógica */ };
  const handleChange = () => { /* lógica */ };
  const handleSubmit = () => { /* lógica */ };
  
  return { data, errors, validate, handleChange, handleSubmit };
};

// Component.tsx
const Component = () => {
  const { data, errors, handleChange, handleSubmit } = useComponent();
  return (/* JSX limpio */);
};
```

### Paso 4: Extraer Subcomponentes

**Identificar secciones reutilizables:**

```typescript
// Antes: Todo en un componente
<Box>
  <TextField name="field1" />
  <TextField name="field2" />
  <TextField name="field3" />
  <TextField name="field4" />
  {/* 20 campos más... */}
</Box>

// Después: Subcomponente
// FormFields.tsx
const FormFields = ({ data, errors, onChange }) => (
  <Box className="form__fields">
    <TextField name="field1" value={data.field1} onChange={onChange('field1')} />
    {/* resto de campos */}
  </Box>
);
```

### Paso 5: Extraer Estilos

**Mover estilos inline complejos a CSS:**

```css
/* ComponentName.css */
.component-name__container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.component-name__header {
  padding: 16px;
  background-color: var(--primary-color);
}
```

### Paso 6: Crear index.ts

```typescript
export { default } from './ComponentName';
export { useComponentName } from './useComponentName';
```

---

## 🏗️ Patrones Comunes de Refactorización

### 1. Formularios Grandes

**Problema:** Formulario de 200+ líneas

**Solución:**
```
FormComponent/
├── FormComponent.tsx       # Estructura del Dialog
├── useFormComponent.ts     # Lógica y validación
├── FormFields.tsx          # Campos del formulario
├── RoleSelect.tsx          # Selectores específicos
└── StatusSelect.tsx
```

### 2. Filtros Complejos

**Problema:** Filtros con versiones mobile y desktop

**Solución:**
```
FiltersComponent/
├── FiltersComponent.tsx    # Componente principal (decide versión)
├── useFilters.ts           # Hook de estado
├── DesktopFilters.tsx      # Versión desktop
├── MobileFilters.tsx       # Versión mobile
├── SearchField.tsx         # Campo reutilizable
└── DateFilters.tsx         # Filtros de fecha
```

### 3. Tablas con Acciones

**Problema:** Tabla con muchas columnas y acciones

**Solución:**
```
TableComponent/
├── TableComponent.tsx      # Estructura principal
├── TableRow.tsx            # Fila reutilizable
├── TableActions.tsx        # Botones de acción
└── TableFilters.tsx        # Filtros de la tabla
```

---

## ✅ Checklist de Refactorización Completada

Al terminar una refactorización, verificar:

- [ ] ✅ Componente principal < 100 líneas
- [ ] ✅ Lógica extraída a custom hook
- [ ] ✅ Subcomponentes < 100 líneas cada uno
- [ ] ✅ Estilos en archivo CSS separado
- [ ] ✅ index.ts con exports
- [ ] ✅ TypeScript sin errores
- [ ] ✅ No hay console.logs
- [ ] ✅ Sin variables no utilizadas
- [ ] ✅ Imports organizados
- [ ] ✅ Nombres descriptivos
- [ ] ✅ Componente funciona igual que antes
- [ ] ✅ Sin errores de lint

---

## 📊 Métricas de Éxito

### Antes vs Después

**Antes:**
```
EditUserForm.tsx (213 líneas)  ❌
```

**Después:**
```
EditUserForm/
├── EditUserForm.tsx (77 líneas)       ✅
├── useEditUserForm.ts (65 líneas)     ✅
├── RoleSelect.tsx (36 líneas)         ✅
├── StatusSelect.tsx (36 líneas)       ✅
└── EditUserForm.css (7 líneas)        ✅
Total: 221 líneas distribuidas         ✅
```

### Beneficios Obtenidos

1. ✅ **Mantenibilidad** - Código más fácil de entender
2. ✅ **Reutilización** - Subcomponentes pueden usarse en otros lugares
3. ✅ **Testing** - Cada pieza es testeable independientemente
4. ✅ **Performance** - Posibilidad de lazy loading granular
5. ✅ **Escalabilidad** - Fácil agregar nuevas funcionalidades
6. ✅ **Onboarding** - Nuevos desarrolladores entienden más rápido

---

## 🚀 Refactorización en Batch

### Para Múltiples Componentes

1. **Crear lista priorizada** de componentes
2. **Refactorizar de mayor a menor**
3. **Validar cada uno** antes de continuar
4. **Documentar patrones** encontrados
5. **Compartir aprendizajes** con el equipo

### Ejemplo de Progreso

```
✅ EditUserForm (213 → 6 archivos)
✅ TrabajosFilters (210 → 7 archivos)
✅ ClienteForm (184 → 5 archivos)
✅ QuickClienteForm (185 → 5 archivos)
✅ InviteUserForm (179 → 5 archivos)
✅ TrabajoForm (170 → 6 archivos)

Progreso: 6/19 componentes (31.5%)
```

---

## 🎯 Principios Clave

1. **Un archivo, una responsabilidad**
2. **Máximo 100 líneas por archivo**
3. **Lógica separada de presentación**
4. **Componentes reutilizables**
5. **Nombres descriptivos**
6. **Código limpio y mantenible**

---

## 📚 Referencias

- [Reglas de Componentes](../frontend/rules-components.md)
- [Reglas de Servicios](../frontend/rules-services.md)
- [TypeScript](../shared/rules-typescript.md)

---

**Última actualización:** 2025-10-03

