import React from "react";

import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  CalendarToday as CalendarIcon,
} from "@mui/icons-material";
import {
  Card,
  CardContent,
  Typography,
  Stack,
  Box,
  IconButton,
  Chip,
} from "@mui/material";
import { Trabajo } from "@pwa-dashboard/shared";
import dayjs from "dayjs";

interface TrabajosTableMobileProps {
  trabajos: Trabajo[];
  onEditTrabajo: (trabajo: Trabajo) => void;
  onDeleteTrabajo: (trabajo: Trabajo) => void;
}

const TrabajosTableMobile: React.FC<TrabajosTableMobileProps> = ({
  trabajos,
  onEditTrabajo,
  onDeleteTrabajo,
}) => {
  return (
    <Stack spacing={2}>
      {trabajos.map((trabajo) => (
        <Card key={trabajo._id} variant="outlined">
          <CardContent sx={{ p: 2 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                mb: 1,
              }}
            >
              <Typography
                variant="h6"
                component="div"
                sx={{ fontSize: "1rem", fontWeight: 600 }}
              >
                {typeof trabajo.clienteId === "object" &&
                trabajo.clienteId !== null &&
                "nombre" in trabajo.clienteId
                  ? (trabajo.clienteId as { nombre: string }).nombre
                  : "N/A"}
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                <Chip
                  label={`P${trabajo.prioridad || 5}`}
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
              </Box>
            </Box>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              📍 {trabajo.direccion}
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <CalendarIcon fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {dayjs(trabajo.fechaTrabajo).format("DD/MM/YYYY")}
              </Typography>
            </Box>

            {trabajo.indicacionesPreliminares && (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                💬 {trabajo.indicacionesPreliminares}
              </Typography>
            )}

            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
              <IconButton
                onClick={() => onEditTrabajo(trabajo)}
                size="small"
                color="primary"
              >
                <EditIcon />
              </IconButton>
              <IconButton
                onClick={() => onDeleteTrabajo(trabajo)}
                size="small"
                color="error"
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
};

export default TrabajosTableMobile;
