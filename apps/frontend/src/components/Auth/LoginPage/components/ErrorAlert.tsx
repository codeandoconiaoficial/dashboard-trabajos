import React from "react";

import { Alert } from "@mui/material";

interface ErrorAlertProps {
  error: string | null;
}

const ErrorAlert: React.FC<ErrorAlertProps> = ({ error }) => {
  if (!error) return null;

  const getErrorMessage = (errorType: string) => {
    switch (errorType) {
      case "auth_failed":
        return "Error en la autenticación con Google";
      case "server_error":
        return "Error del servidor. Intenta de nuevo.";
      case "access_denied":
        return "Acceso denegado";
      default:
        return "Error desconocido";
    }
  };

  return (
    <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
      {getErrorMessage(error)}
    </Alert>
  );
};

export default ErrorAlert;
