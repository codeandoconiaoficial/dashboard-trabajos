import React from "react";

import { TableContainer, Alert, CircularProgress, Box } from "@mui/material";
import { Cliente } from "@pwa-dashboard/shared";

// Components
import ClientesTableContent from "./ClientesTableContent";

interface ClientesTableProps {
  clientes: Cliente[];
  isLoading: boolean;
  error: Error | null;
  onEditCliente: (cliente: Cliente) => void;
  onDeleteCliente: (cliente: Cliente) => void;
}

const ClientesTable: React.FC<ClientesTableProps> = ({
  clientes,
  isLoading,
  error,
  onEditCliente,
  onDeleteCliente,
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
      <Alert severity="error">Error al cargar clientes: {error.message}</Alert>
    );
  }

  if (clientes.length === 0) {
    return <Alert severity="info">No hay clientes para mostrar.</Alert>;
  }

  return (
    <TableContainer>
      <ClientesTableContent
        clientes={clientes}
        onEditCliente={onEditCliente}
        onDeleteCliente={onDeleteCliente}
      />
    </TableContainer>
  );
};

export default ClientesTable;
