import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Breadcrumbs as MuiBreadcrumbs,
  Typography,
  Link,
  Box,
  IconButton,
  Tooltip,
} from "@mui/material";
import { Home, NavigateNext, Refresh } from "@mui/icons-material";

export interface BreadcrumbItem {
  label: string;
  path?: string;
  icon?: React.ReactNode;
}

interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  showHome?: boolean;
  showRefresh?: boolean;
  onRefresh?: () => void;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ 
  items = [], 
  showHome = true,
  showRefresh = true,
  onRefresh
}) => {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const handleRefresh = () => {
    if (onRefresh) {
      onRefresh();
    } else {
      // Refresh por defecto: recargar la página
      window.location.reload();
    }
  };

  const getBreadcrumbItems = (): BreadcrumbItem[] => {
    const breadcrumbItems: BreadcrumbItem[] = [];

    // Siempre agregar Home al inicio si está habilitado
    if (showHome) {
      breadcrumbItems.push({
        label: "Dashboard",
        path: "/dashboard",
        icon: <Home fontSize="small" />,
      });
    }

    // Agregar items personalizados
    breadcrumbItems.push(...items);

    return breadcrumbItems;
  };

  const breadcrumbItems = getBreadcrumbItems();

  return (
    <Box sx={{ mb: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <MuiBreadcrumbs
        separator={<NavigateNext fontSize="small" />}
        aria-label="breadcrumb"
      >
        {breadcrumbItems.map((item, index) => {
          const isLast = index === breadcrumbItems.length - 1;

          if (isLast || !item.path) {
            return (
              <Typography
                key={index}
                color="text.primary"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                {item.icon}
                {item.label}
              </Typography>
            );
          }

          return (
            <Link
              key={index}
              component="button"
              variant="body2"
              onClick={() => handleNavigation(item.path!)}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                textDecoration: "none",
                color: "primary.main",
                cursor: "pointer",
                "&:hover": {
                  textDecoration: "underline",
                },
              }}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </MuiBreadcrumbs>
      
      {showRefresh && (
        <Tooltip title="Refrescar página">
          <IconButton
            onClick={handleRefresh}
            size="small"
            sx={{
              color: "primary.main",
              "&:hover": {
                backgroundColor: "primary.light",
                color: "primary.contrastText",
              },
            }}
          >
            <Refresh fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
};

export default Breadcrumbs;
