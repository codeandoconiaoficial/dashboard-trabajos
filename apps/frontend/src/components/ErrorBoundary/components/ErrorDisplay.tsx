import React from "react";

import { Error as ErrorIcon } from "@mui/icons-material";
import { Box, Typography, Button, Paper } from "@mui/material";

interface ErrorDisplayProps {
  error?: Error;
  errorInfo?: React.ErrorInfo;
  onReload: () => void;
  onGoToDashboard: () => void;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
  error,
  errorInfo,
  onReload,
  onGoToDashboard,
}) => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
        backgroundColor: "#f5f5f5",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          maxWidth: 600,
          textAlign: "center",
          borderRadius: 2,
        }}
      >
        <ErrorIcon sx={{ fontSize: 64, color: "error.main", mb: 2 }} />

        <Typography variant="h4" gutterBottom color="error">
          ¡Oops! Algo salió mal
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Ha ocurrido un error inesperado en la aplicación.
        </Typography>

        {process.env.NODE_ENV === "development" && error && (
          <Box sx={{ mb: 3, textAlign: "left" }}>
            <Typography variant="h6" gutterBottom>
              Detalles del error:
            </Typography>
            <Paper
              sx={{
                p: 2,
                backgroundColor: "#f5f5f5",
                overflow: "auto",
                maxHeight: 200,
              }}
            >
              <Typography
                variant="body2"
                component="pre"
                sx={{ fontSize: "0.8rem" }}
              >
                {error.toString()}
              </Typography>
              {errorInfo && (
                <Typography
                  variant="body2"
                  component="pre"
                  sx={{ fontSize: "0.8rem", mt: 1 }}
                >
                  {errorInfo.componentStack}
                </Typography>
              )}
            </Paper>
          </Box>
        )}

        <Button variant="contained" onClick={onReload} sx={{ mr: 2 }}>
          Recargar Página
        </Button>

        <Button variant="outlined" onClick={onGoToDashboard}>
          Ir al Dashboard
        </Button>
      </Paper>
    </Box>
  );
};

export default ErrorDisplay;
