import React from "react";

import { Box, Typography } from "@mui/material";

const LoginHeader: React.FC = () => {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography
        variant="h3"
        component="h1"
        gutterBottom
        sx={{
          fontWeight: "bold",
          background: "linear-gradient(45deg, #1976d2, #42a5f5)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        PWA Dashboard
      </Typography>
      <Typography
        variant="h6"
        color="text.secondary"
        sx={{ mb: 4, fontWeight: 300 }}
      >
        Inicia sesión para acceder al dashboard
      </Typography>
    </Box>
  );
};

export default LoginHeader;
