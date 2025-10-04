import React from "react";

import { CheckCircle } from "@mui/icons-material";
import { Box, Paper, Typography, Button, Container } from "@mui/material";

const SuccessState: React.FC = () => {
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
          <CheckCircle sx={{ fontSize: 64, color: "success.main", mb: 2 }} />
          <Typography variant="h5" component="h1" gutterBottom>
            ¡Invitación Aceptada!
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Tu cuenta ha sido activada exitosamente. Ahora puedes iniciar sesión
            con tu cuenta de Google.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => (window.location.href = "/login")}
            fullWidth
          >
            Ir al Login
          </Button>
        </Paper>
      </Box>
    </Container>
  );
};

export default SuccessState;
