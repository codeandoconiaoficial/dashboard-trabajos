import React from "react";

import { TableContainer, Alert, CircularProgress, Box } from "@mui/material";
import { User } from "@pwa-dashboard/shared";

// Components
import UsuariosTableContent from "./UsuariosTableContent";

interface UsuariosTableProps {
  usuarios: User[];
  isLoading: boolean;
  error: Error | null;
  onEditUsuario: (usuario: User) => void;
  onDeleteUsuario: (usuario: User) => void;
}

const UsuariosTable: React.FC<UsuariosTableProps> = ({
  usuarios,
  isLoading,
  error,
  onEditUsuario,
  onDeleteUsuario,
}) => {
  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" py={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error">Error al cargar usuarios: {error.message}</Alert>
    );
  }

  if (usuarios.length === 0) {
    return <Alert severity="info">No hay usuarios para mostrar.</Alert>;
  }

  return (
    <TableContainer>
      <UsuariosTableContent
        usuarios={usuarios}
        onEditUsuario={onEditUsuario}
        onDeleteUsuario={onDeleteUsuario}
      />
    </TableContainer>
  );
};

export default UsuariosTable;
