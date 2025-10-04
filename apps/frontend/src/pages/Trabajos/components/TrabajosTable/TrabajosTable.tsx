import React from "react";

import {
  Alert,
  CircularProgress,
  Box,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Trabajo } from "@pwa-dashboard/shared";

// Components
import TrabajosTableDesktop from "./TrabajosTableDesktop";
import TrabajosTableMobile from "./TrabajosTableMobile";

interface TrabajosTableProps {
  trabajos: Trabajo[];
  isLoading: boolean;
  error: Error | null;
  onEditTrabajo: (trabajo: Trabajo) => void;
  onDeleteTrabajo: (trabajo: Trabajo) => void;
}

const TrabajosTable: React.FC<TrabajosTableProps> = ({
  trabajos,
  isLoading,
  error,
  onEditTrabajo,
  onDeleteTrabajo,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" py={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error">Error al cargar trabajos: {error.message}</Alert>
    );
  }

  if (trabajos.length === 0) {
    return <Alert severity="info">No hay trabajos para mostrar.</Alert>;
  }

  return isMobile ? (
    <TrabajosTableMobile
      trabajos={trabajos}
      onEditTrabajo={onEditTrabajo}
      onDeleteTrabajo={onDeleteTrabajo}
    />
  ) : (
    <TrabajosTableDesktop
      trabajos={trabajos}
      onEditTrabajo={onEditTrabajo}
      onDeleteTrabajo={onDeleteTrabajo}
    />
  );
};

export default TrabajosTable;
