import React from "react";

import { Box, Paper, Typography, Alert, Container } from "@mui/material";

// Components
import ManualTokenForm from "./ManualTokenForm";

interface InvitationFormProps {
  email: string | null;
  error: Error | null;
  manualToken: string;
  setManualToken: (token: string) => void;
  onManualAccept: () => void;
  isLoading: boolean;
}

const InvitationForm: React.FC<InvitationFormProps> = ({
  email,
  error,
  manualToken,
  setManualToken,
  onManualAccept,
  isLoading,
}) => {
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            width: "100%",
            textAlign: "center",
          }}
        >
          <Typography variant="h4" component="h1" gutterBottom>
            Aceptar Invitación
          </Typography>

          {email && (
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Has sido invitado con el email: <strong>{email}</strong>
            </Typography>
          )}

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error.message || "Error al aceptar la invitación"}
            </Alert>
          )}

          <ManualTokenForm
            manualToken={manualToken}
            setManualToken={setManualToken}
            onAccept={onManualAccept}
            isLoading={isLoading}
          />

          <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
            Si tienes problemas, contacta al administrador del sistema.
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
};

export default InvitationForm;
