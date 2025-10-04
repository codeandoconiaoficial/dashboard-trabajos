# 🧭 Reglas de Routing y Navegación

## 🎯 React Router v6

Usamos **React Router v6** para toda la navegación de la aplicación.

---

## 📂 Estructura de Rutas

### Archivo Principal

```typescript
// components/Routing/AppRoutes.tsx
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';

const AppRoutes = () => (
  <Routes>
    {/* Rutas públicas */}
    <Route path="/login" element={<LoginPage />} />
    <Route path="/aceptar-invitacion" element={<AcceptInvitationPage />} />
    
    {/* Rutas protegidas */}
    <Route element={<ProtectedRoute />}>
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/trabajos" element={<TrabajosPage />} />
      <Route path="/clientes" element={<ClientesPage />} />
      <Route path="/usuarios" element={<UsuariosPage />} />
    </Route>
    
    {/* Redirect por defecto */}
    <Route path="/" element={<Navigate to="/dashboard" replace />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);
```

---

## 🔒 Rutas Protegidas

### ProtectedRoute Component

```typescript
// components/Routing/ProtectedRoute.tsx
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { AppLayout } from '../Layout/AppLayout';

export const ProtectedRoute = () => {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
};
```

### Rutas con Roles

```typescript
// components/Routing/AdminRoute.tsx
export const AdminRoute = () => {
  const { user } = useAuth();

  if (user?.rol !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

// Uso
<Route element={<AdminRoute />}>
  <Route path="/usuarios" element={<UsuariosPage />} />
</Route>
```

---

## 🧭 Navegación

### useNavigate Hook

```typescript
import { useNavigate } from 'react-router-dom';

const Component = () => {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate('/trabajos');
  };
  
  const handleGoBack = () => {
    navigate(-1);
  };
  
  return (
    <Button onClick={handleClick}>Ir a Trabajos</Button>
  );
};
```

### Link Component

```typescript
import { Link } from 'react-router-dom';

<Link to="/trabajos">Ver Trabajos</Link>

// Con estado
<Link 
  to="/trabajos/123" 
  state={{ fromDashboard: true }}
>
  Ver Detalle
</Link>
```

---

## 📍 Parámetros de URL

### useParams

```typescript
import { useParams } from 'react-router-dom';

const TrabajoDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: trabajo } = useTrabajo(id);
  
  return <TrabajoDetail trabajo={trabajo} />;
};

// Ruta
<Route path="/trabajos/:id" element={<TrabajoDetailPage />} />
```

### useSearchParams

```typescript
import { useSearchParams } from 'react-router-dom';

const TrabajosPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const search = searchParams.get('search') || '';
  const page = searchParams.get('page') || '1';
  
  const handleSearch = (value: string) => {
    setSearchParams({ search: value, page: '1' });
  };
  
  return <TrabajosFilters onSearch={handleSearch} />;
};

// URL: /trabajos?search=test&page=1
```

---

## 🌍 useLocation

### Obtener Ubicación Actual

```typescript
import { useLocation } from 'react-router-dom';

const Component = () => {
  const location = useLocation();
  
  // Pathname actual
  console.log(location.pathname); // "/trabajos"
  
  // Search params
  console.log(location.search); // "?page=1"
  
  // Estado pasado desde navegación
  const { from } = location.state || { from: '/' };
  
  return <div>Current path: {location.pathname}</div>;
};
```

---

## 🔐 Redirect después de Login

### Patrón Recomendado

```typescript
// LoginPage.tsx
import { useNavigate, useLocation } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = location.state?.from?.pathname || '/dashboard';
  
  const handleLoginSuccess = () => {
    navigate(from, { replace: true });
  };
  
  return <LoginForm onSuccess={handleLoginSuccess} />;
};
```

---

## 📱 Navegación con Material-UI

### Drawer Navigation

```typescript
import { List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';

const NavDrawer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const menuItems = [
    { text: 'Dashboard', path: '/dashboard' },
    { text: 'Trabajos', path: '/trabajos' },
    { text: 'Clientes', path: '/clientes' },
  ];
  
  return (
    <List>
      {menuItems.map((item) => (
        <ListItem key={item.path} disablePadding>
          <ListItemButton
            selected={location.pathname === item.path}
            onClick={() => navigate(item.path)}
          >
            <ListItemText primary={item.text} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
};
```

---

## 🚀 Lazy Loading de Rutas

### Code Splitting

```typescript
import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Lazy imports
const DashboardPage = lazy(() => import('../../pages/DashboardPage'));
const TrabajosPage = lazy(() => import('../../pages/Trabajos/TrabajosPage'));
const ClientesPage = lazy(() => import('../../pages/Clientes/ClientesPage'));

const AppRoutes = () => (
  <Suspense fallback={<LoadingScreen />}>
    <Routes>
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/trabajos" element={<TrabajosPage />} />
      <Route path="/clientes" element={<ClientesPage />} />
    </Routes>
  </Suspense>
);
```

---

## ✅ Mejores Prácticas

### 1. Rutas Consistentes
```typescript
// ✅ Usar paths descriptivos
/dashboard
/trabajos
/trabajos/:id
/clientes
/usuarios

// ❌ Evitar rutas confusas
/d
/t/:id
/list
```

### 2. State en Navegación
```typescript
// ✅ Pasar estado útil
navigate('/trabajos/123', {
  state: { fromDashboard: true, filters: {...} }
});

// ❌ No pasar datos grandes
navigate('/trabajos', {
  state: { allTrabajos: [...] } // Mejor usar React Query
});
```

### 3. Replace vs Push
```typescript
// ✅ Replace para redirects
navigate('/dashboard', { replace: true });

// ✅ Push (default) para navegación normal
navigate('/trabajos');
```

---

## 🚫 Anti-Patrones

### ❌ NO Hacer

```typescript
// ❌ window.location.href (pierde estado de React)
window.location.href = '/dashboard';

// ❌ Rutas hardcodeadas repetidas
<Link to="/trabajos">...</Link>
<Link to="/trabajos">...</Link>
// Mejor: Constante centralizada

// ❌ No proteger rutas
<Route path="/admin" element={<AdminPage />} />
// Falta verificación de permisos
```

### ✅ Hacer

```typescript
// ✅ Usar navigate
navigate('/dashboard');

// ✅ Rutas centralizadas
const ROUTES = {
  DASHBOARD: '/dashboard',
  TRABAJOS: '/trabajos',
  CLIENTES: '/clientes',
};

// ✅ Proteger rutas
<Route element={<AdminRoute />}>
  <Route path="/admin" element={<AdminPage />} />
</Route>
```

---

## 📚 Recursos

- [React Router v6 Docs](https://reactrouter.com/)
- Ver: [Componentes](./rules-components.md)

---

**Última actualización:** 2025-10-03

