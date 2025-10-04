# 📘 Reglas de TypeScript

## 🎯 Configuración Estricta

Usar TypeScript en modo estricto en `tsconfig.json`:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
```

---

## 📝 Tipos e Interfaces

### Interfaces para Modelos

```typescript
// shared/types/index.ts
export interface User {
  _id: string;
  nombre: string;
  email: string;
  rol: UserRole;
  estado: UserStatus;
  googleId: string;
}

export type UserRole = 'admin' | 'empleado';
export type UserStatus = 'invitado' | 'activo';
```

### Tipos de Request/Response

```typescript
export interface CreateTrabajoRequest {
  clienteId: string;
  direccion: string;
  indicacionesPreliminares?: string;
  fechaTrabajo: string;
  estado?: TrabajoEstado;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
```

---

## 🔧 Utility Types

### Tipos Comunes

```typescript
// Omitir campos
export type CreateUserDTO = Omit<User, '_id' | 'createdAt' | 'updatedAt'>;

// Parcial
export type UpdateUserDTO = Partial<User>;

// Pick
export type UserBasicInfo = Pick<User, '_id' | 'nombre' | 'email'>;

// Record
export type UserRolePermissions = Record<UserRole, string[]>;
```

---

## 🎨 Props de Componentes

### Props Interface

```typescript
interface ComponentProps {
  title: string;
  items: Item[];
  onSelect: (item: Item) => void;
  isLoading?: boolean;
  className?: string;
}

// Usar React.FC con Props
const Component: React.FC<ComponentProps> = ({
  title,
  items,
  onSelect,
  isLoading = false,
}) => {
  // ...
};
```

### Props con Children

```typescript
interface LayoutProps {
  children: React.ReactNode;
  header?: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children, header }) => (
  <div>
    {header}
    <main>{children}</main>
  </div>
);
```

---

## 🔤 Naming Conventions

### Interfaces y Types

```typescript
// ✅ Interfaces con I (modelos de BD)
interface IUser extends Document { }

// ✅ Types para props y DTOs
type UserProps = { };
type CreateUserDTO = { };

// ✅ Enums en PascalCase
enum UserRole {
  Admin = 'admin',
  Empleado = 'empleado'
}

// ✅ Union types para constantes
type TrabajoEstado = 'sin iniciar' | 'en progreso' | 'completado' | 'cancelado';
```

---

## ✅ Mejores Prácticas

1. **Tipos explícitos** - No usar `any`
2. **Interfaces compartidas** - En `packages/shared`
3. **Reutilizar tipos** - DRY
4. **Validación en runtime** - Zod o class-validator
5. **Documentar tipos complejos** - JSDoc

### Ejemplo

```typescript
/**
 * Datos para crear un nuevo trabajo
 */
export interface CreateTrabajoRequest {
  /** ID del cliente asociado */
  clienteId: string;
  /** Dirección donde se realizará el trabajo */
  direccion: string;
  /** Indicaciones previas del cliente */
  indicacionesPreliminares?: string;
  /** Fecha programada del trabajo */
  fechaTrabajo: string;
  /** Estado inicial del trabajo */
  estado?: TrabajoEstado;
}
```

---

## 🚫 Anti-Patrones

### ❌ NO Hacer

```typescript
// ❌ Usar any
const data: any = await fetchData();

// ❌ Type assertion innecesario
const user = data as User;

// ❌ Duplicar tipos
// En frontend
interface User { nombre: string }
// En backend
interface User { nombre: string }
```

### ✅ Hacer

```typescript
// ✅ Tipos explícitos
const data: User = await fetchUser();

// ✅ Type guards
if (isUser(data)) {
  console.log(data.nombre);
}

// ✅ Tipos compartidos
import { User } from '@pwa-dashboard/shared';
```

---

## 📚 Recursos

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TypeScript Do's and Don'ts](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)

---

**Última actualización:** 2025-10-03

