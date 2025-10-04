import React from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, Paper } from "@mui/material";

const TrabajoDetailPageSimple: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <Box p={3}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Trabajo Detail Page Simple
        </Typography>
        <Typography variant="h6">
          ID del trabajo: {id}
        </Typography>
        <Typography variant="body1" sx={{ mt: 2 }}>
          Si puedes ver esta página, significa que la ruta está funcionando correctamente.
        </Typography>
      </Paper>
    </Box>
  );
};

export default TrabajoDetailPageSimple;

