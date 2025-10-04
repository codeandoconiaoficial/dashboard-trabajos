import React from "react";

import { Login as LoginIcon } from "@mui/icons-material";
import { Button } from "@mui/material";

interface TestLoginButtonProps {
  onClick: () => void;
}

const TestLoginButton: React.FC<TestLoginButtonProps> = ({ onClick }) => {
  return (
    <Button
      variant="outlined"
      size="large"
      startIcon={<LoginIcon />}
      onClick={onClick}
      fullWidth
      sx={{
        py: 2,
        px: 4,
        fontSize: "1rem",
        fontWeight: "bold",
        mt: 2,
        borderRadius: 2,
        textTransform: "none",
        borderColor: "#1976d2",
        color: "#1976d2",
        "&:hover": {
          backgroundColor: "#1976d2",
          color: "white",
          transform: "translateY(-1px)",
        },
        transition: "all 0.3s ease",
      }}
    >
      Login de Prueba (Admin) - Solo Desarrollo
    </Button>
  );
};

export default TestLoginButton;
