# Breadcrumbs Component

Componente de breadcrumbs con botón de refresh integrado.

## Uso básico

```tsx
import Breadcrumbs from "@/components/Breadcrumbs/Breadcrumbs";

// Uso básico con refresh por defecto (recarga la página)
<Breadcrumbs 
  items={[
    { label: "Trabajos" },
    { label: "Detalle", path: "/trabajos/123" }
  ]} 
/>
```

## Uso con refresh personalizado

```tsx
import Breadcrumbs from "@/components/Breadcrumbs/Breadcrumbs";
import { useQueryClient } from "@tanstack/react-query";

const MyPage = () => {
  const queryClient = useQueryClient();

  const handleCustomRefresh = () => {
    // Invalidar consultas específicas en lugar de recargar la página
    queryClient.invalidateQueries({ queryKey: ["trabajos"] });
    queryClient.invalidateQueries({ queryKey: ["trabajoStats"] });
  };

  return (
    <Breadcrumbs 
      items={[{ label: "Trabajos" }]}
      onRefresh={handleCustomRefresh}
    />
  );
};
```

## Props

- `items`: Array de elementos del breadcrumb
- `showHome`: Mostrar enlace al dashboard (default: true)
- `showRefresh`: Mostrar botón de refresh (default: true)
- `onRefresh`: Función personalizada de refresh (default: window.location.reload())

## PageLayout

El componente `PageLayout` pasa automáticamente las props de refresh:

```tsx
import PageLayout from "@/components/PageLayout/PageLayout";

<PageLayout 
  breadcrumbs={[{ label: "Trabajos" }]}
  onRefresh={() => {
    // Refresh personalizado
    queryClient.invalidateQueries({ queryKey: ["trabajos"] });
  }}
>
  {/* Contenido de la página */}
</PageLayout>
```

