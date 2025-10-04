import React from "react";

import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
} from "@mui/icons-material";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Box,
} from "@mui/material";
import { Cliente } from "@pwa-dashboard/shared";

interface ClientesTableContentProps {
  clientes: Cliente[];
  onEditCliente: (cliente: Cliente) => void;
  onDeleteCliente: (cliente: Cliente) => void;
}

const ClientesTableContent: React.FC<ClientesTableContentProps> = ({
  clientes,
  onEditCliente,
  onDeleteCliente,
}) => {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Nombre</TableCell>
          <TableCell>Email</TableCell>
          <TableCell>DNI</TableCell>
          <TableCell>Dirección</TableCell>
          <TableCell>Estado</TableCell>
          <TableCell align="right">Acciones</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {clientes.map((cliente) => (
          <TableRow key={cliente._id}>
            <TableCell>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <PersonIcon fontSize="small" />
                {cliente.nombre}
              </Box>
            </TableCell>
            <TableCell>{cliente.email}</TableCell>
            <TableCell>{cliente.dni}</TableCell>
            <TableCell>{cliente.direccion}</TableCell>
            <TableCell>
              <Chip
                label="Activo"
                color="success"
                size="small"
              />
            </TableCell>
            <TableCell align="right">
              <IconButton onClick={() => onEditCliente(cliente)} size="small">
                <EditIcon />
              </IconButton>
              <IconButton
                onClick={() => onDeleteCliente(cliente)}
                size="small"
                color="error"
              >
                <DeleteIcon />
              </IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ClientesTableContent;
