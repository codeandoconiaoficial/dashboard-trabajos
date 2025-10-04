import React from "react";

import { Box, Typography, Button, Paper } from "@mui/material";

const TestComponent: React.FC = () => {
  return (
    <Box sx={{ p: 4 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h4" component="h1" gutterBottom color="primary">
          🎉 ¡PWA Dashboard Funcionando!
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          La aplicación está funcionando correctamente en el puerto 3000
        </Typography>
        <Button variant="contained" color="primary" size="large">
          Botón de Prueba
        </Button>
      </Paper>
    </Box>
  );
};

export default TestComponent;
