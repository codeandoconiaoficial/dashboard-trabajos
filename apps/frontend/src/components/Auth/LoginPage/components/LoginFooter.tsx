import React from "react";

import { Typography } from "@mui/material";

const LoginFooter: React.FC = () => {
  return (
    <Typography
      variant="body2"
      color="text.secondary"
      sx={{
        mt: 4,
        opacity: 0.8,
        fontSize: "0.9rem",
      }}
    >
      Al iniciar sesión, aceptas nuestros términos de servicio y política de
      privacidad.
    </Typography>
  );
};

export default LoginFooter;
