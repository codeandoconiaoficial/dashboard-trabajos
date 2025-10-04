import React from "react";

import { Work, Today } from "@mui/icons-material";
import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Button,
  Chip,
  Box,
} from "@mui/material";
import { Trabajo } from "@pwa-dashboard/shared";
import { useNavigate } from "react-router-dom";
import { getClienteNombre } from "@/utils/trabajoUtils";

interface TrabajosHoyListProps {
  trabajos: Trabajo[];
  isLoading: boolean;
}

const TrabajosHoyList: React.FC<TrabajosHoyListProps> = ({
  trabajos,
  isLoading,
}) => {
  const navigate = useNavigate();

  const handleVerTodos = () => {
    navigate("/trabajos");
  };

  const handleTrabajoClick = (trabajoId: string) => {
    console.log("Click en trabajo con ID:", trabajoId);
    console.log("Navegando a:", `/trabajos/${trabajoId}`);
    navigate(`/trabajos/${trabajoId}`);
  };

  if (isLoading) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Trabajos de Hoy
        </Typography>
        <Typography>Cargando...</Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h6">Trabajos de Hoy</Typography>
        <Button variant="outlined" size="small" onClick={handleVerTodos}>
          Ver Todos
        </Button>
      </Box>

      {trabajos.length === 0 ? (
        <Typography color="textSecondary">
          No hay trabajos programados para hoy.
        </Typography>
      ) : (
        <List>
          {trabajos.map((trabajo) => (
            <ListItem 
              key={trabajo._id} 
              divider
              button
              onClick={() => handleTrabajoClick(trabajo._id)}
              sx={{
                cursor: "pointer",
                "&:hover": {
                  backgroundColor: "action.hover",
                },
              }}
            >
              <ListItemIcon>
                <Work color="primary" />
              </ListItemIcon>
              <ListItemText
                primary={trabajo.direccion}
                secondary={
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      mt: 0.5,
                    }}
                  >
                    <Today fontSize="small" />
                    <Typography variant="body2">
                      {getClienteNombre(trabajo)}
                    </Typography>
                    <Chip
                      label={trabajo.estado}
                      size="small"
                      color={
                        trabajo.estado === "completado" ? "success" : "default"
                      }
                    />
                    <Chip
                      label={`P${trabajo.prioridad || 5}`}
                      size="small"
                      color={
                        (trabajo.prioridad || 5) >= 8
                          ? "error"
                          : (trabajo.prioridad || 5) >= 6
                            ? "warning"
                            : (trabajo.prioridad || 5) >= 4
                              ? "info"
                              : "default"
                      }
                    />
                  </Box>
                }
              />
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  );
};

export default TrabajosHoyList;
