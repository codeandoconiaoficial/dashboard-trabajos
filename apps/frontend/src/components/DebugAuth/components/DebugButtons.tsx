import React from "react";

import { Box, Button } from "@mui/material";
import { clearServiceWorker } from "@/utils/clearServiceWorker";

interface DebugButtonsProps {
  onCheckAuthStatus: () => void;
  onTestStats: () => void;
  onTestLogin: () => void;
  onTestAuthMe: () => void;
}

const DebugButtons: React.FC<DebugButtonsProps> = ({
  onCheckAuthStatus,
  onTestStats,
  onTestLogin,
  onTestAuthMe,
}) => {
  const handleClearServiceWorker = async () => {
    await clearServiceWorker();
    alert("Service Worker limpiado. Recarga la página para aplicar los cambios.");
  };

  return (
    <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
      <Button variant="contained" onClick={onCheckAuthStatus}>
        Verificar Estado Auth
      </Button>
      <Button variant="outlined" onClick={onTestStats}>
        Probar Stats
      </Button>
      <Button variant="outlined" onClick={onTestLogin}>
        Login de Prueba
      </Button>
      <Button variant="outlined" onClick={onTestAuthMe} color="secondary">
        Probar /auth/me
      </Button>
      <Button variant="outlined" onClick={handleClearServiceWorker} color="warning">
        Limpiar Service Worker
      </Button>
    </Box>
  );
};

export default DebugButtons;
