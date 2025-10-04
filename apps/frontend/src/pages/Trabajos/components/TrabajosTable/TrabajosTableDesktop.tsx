import React from "react";

import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  CalendarToday as CalendarIcon,
} from "@mui/icons-material";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Box,
} from "@mui/material";
import { Trabajo } from "@pwa-dashboard/shared";
import dayjs from "dayjs";

interface TrabajosTableDesktopProps {
  trabajos: Trabajo[];
  onEditTrabajo: (trabajo: Trabajo) => void;
  onDeleteTrabajo: (trabajo: Trabajo) => void;
}

const TrabajosTableDesktop: React.FC<TrabajosTableDesktopProps> = ({
  trabajos,
  onEditTrabajo,
  onDeleteTrabajo,
}) => {
  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Prioridad</TableCell>
            <TableCell>Cliente</TableCell>
            <TableCell>Dirección</TableCell>
            <TableCell>Fecha</TableCell>
            <TableCell>Estado</TableCell>
            <TableCell>Indicaciones</TableCell>
            <TableCell align="right">Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {trabajos.map((trabajo) => (
            <TableRow key={trabajo._id}>
              <TableCell>
                <Chip
                  label={trabajo.prioridad || 5}
                  color={
                    (trabajo.prioridad || 5) >= 8
                      ? "error"
                      : (trabajo.prioridad || 5) >= 6
                        ? "warning"
                        : (trabajo.prioridad || 5) >= 4
                          ? "info"
                          : "default"
                  }
                  size="small"
                  variant="outlined"
                />
              </TableCell>
              <TableCell>
                {typeof trabajo.clienteId === "object" &&
                trabajo.clienteId !== null &&
                "nombre" in trabajo.clienteId
                  ? (trabajo.clienteId as { nombre: string }).nombre
                  : "N/A"}
              </TableCell>
              <TableCell>{trabajo.direccion}</TableCell>
              <TableCell>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <CalendarIcon fontSize="small" />
                  {dayjs(trabajo.fechaTrabajo).format("DD/MM/YYYY")}
                </Box>
              </TableCell>
              <TableCell>
                <Chip
                  label={trabajo.estado || "sin iniciar"}
                  color={
                    trabajo.estado === "completado"
                      ? "success"
                      : trabajo.estado === "en progreso"
                        ? "warning"
                        : trabajo.estado === "cancelado"
                          ? "error"
                          : "default"
                  }
                  size="small"
                  variant="outlined"
                />
              </TableCell>
              <TableCell>{trabajo.indicacionesPreliminares || "-"}</TableCell>
              <TableCell align="right">
                <IconButton onClick={() => onEditTrabajo(trabajo)} size="small">
                  <EditIcon />
                </IconButton>
                <IconButton
                  onClick={() => onDeleteTrabajo(trabajo)}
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
    </TableContainer>
  );
};

export default TrabajosTableDesktop;
