import React from "react";

import { Google as GoogleIcon } from "@mui/icons-material";
import { Button } from "@mui/material";

interface GoogleLoginButtonProps {
  onClick: () => void;
}

const GoogleLoginButton: React.FC<GoogleLoginButtonProps> = ({ onClick }) => {
  return (
    <Button
      variant="contained"
      size="large"
      startIcon={<GoogleIcon />}
      onClick={onClick}
      fullWidth
      sx={{
        py: 2,
        px: 4,
        fontSize: "1.1rem",
        fontWeight: "bold",
        backgroundColor: "#4285f4",
        borderRadius: 2,
        textTransform: "none",
        boxShadow: "0 4px 14px 0 rgba(66, 133, 244, 0.3)",
        "&:hover": {
          backgroundColor: "#3367d6",
          boxShadow: "0 6px 20px 0 rgba(66, 133, 244, 0.4)",
          transform: "translateY(-2px)",
        },
        transition: "all 0.3s ease",
      }}
    >
      Continuar con Google
    </Button>
  );
};

export default GoogleLoginButton;
