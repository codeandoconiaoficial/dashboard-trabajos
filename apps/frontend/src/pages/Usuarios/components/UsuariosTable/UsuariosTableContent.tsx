import React from "react";

import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  Email as EmailIcon,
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
import { User } from "@pwa-dashboard/shared";

interface UsuariosTableContentProps {
  usuarios: User[];
  onEditUsuario: (usuario: User) => void;
  onDeleteUsuario: (usuario: User) => void;
}

const UsuariosTableContent: React.FC<UsuariosTableContentProps> = ({
  usuarios,
  onEditUsuario,
  onDeleteUsuario,
}) => {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Nombre</TableCell>
          <TableCell>Email</TableCell>
          <TableCell>Rol</TableCell>
          <TableCell>Estado</TableCell>
          <TableCell>Fecha de Creación</TableCell>
          <TableCell align="right">Acciones</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {usuarios.map((usuario) => (
          <TableRow key={usuario._id}>
            <TableCell>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <PersonIcon fontSize="small" />
                {usuario.nombre || "Sin nombre"}
              </Box>
            </TableCell>
            <TableCell>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <EmailIcon fontSize="small" />
                {usuario.email}
              </Box>
            </TableCell>
            <TableCell>
              <Chip
                label={usuario.rol}
                color={usuario.rol === "admin" ? "primary" : "default"}
                size="small"
              />
            </TableCell>
            <TableCell>
              <Chip
                label={usuario.estado}
                color={usuario.estado === "activo" ? "success" : "warning"}
                size="small"
              />
            </TableCell>
            <TableCell>
              {new Date(usuario.createdAt).toLocaleDateString()}
            </TableCell>
            <TableCell align="right">
              <IconButton onClick={() => onEditUsuario(usuario)} size="small">
                <EditIcon />
              </IconButton>
              <IconButton
                onClick={() => onDeleteUsuario(usuario)}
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

export default UsuariosTableContent;
