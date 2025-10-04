import { useLocation } from "react-router-dom";
import { BreadcrumbItem } from "../components/Breadcrumbs/Breadcrumbs";

export const useBreadcrumbs = (): BreadcrumbItem[] => {
  const location = useLocation();

  const getBreadcrumbsFromPath = (pathname: string): BreadcrumbItem[] => {
    const segments = pathname.split("/").filter(Boolean);
    const breadcrumbs: BreadcrumbItem[] = [];

    let currentPath = "";

    segments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === segments.length - 1;

      // Mapear segmentos a labels legibles
      let label = segment;
      let icon: React.ReactNode | undefined;

      switch (segment) {
        case "trabajos":
          label = "Trabajos";
          break;
        case "clientes":
          label = "Clientes";
          break;
        case "usuarios":
          label = "Usuarios";
          break;
        case "dashboard":
          label = "Dashboard";
          break;
        default:
          // Si es un ID (ObjectId), mostrar un label genérico
          if (segment.match(/^[0-9a-fA-F]{24}$/)) {
            label = "Detalle";
          } else {
            // Capitalizar primera letra
            label = segment.charAt(0).toUpperCase() + segment.slice(1);
          }
      }

      breadcrumbs.push({
        label,
        path: isLast ? undefined : currentPath,
        icon,
      });
    });

    return breadcrumbs;
  };

  return getBreadcrumbsFromPath(location.pathname);
};

