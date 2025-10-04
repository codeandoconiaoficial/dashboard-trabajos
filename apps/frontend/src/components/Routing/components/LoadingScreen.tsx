import React from "react";

import { Box } from "@mui/material";

const LoadingScreen: React.FC = () => {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
    >
      <div>Cargando...</div>
    </Box>
  );
};

export default LoadingScreen;
