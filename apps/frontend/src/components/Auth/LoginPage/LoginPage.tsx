import React from "react";

import { Box, Paper, Container } from "@mui/material";

// Components
import ErrorAlert from "./components/ErrorAlert";
import GoogleLoginButton from "./components/GoogleLoginButton";
import LoginFooter from "./components/LoginFooter";
import LoginHeader from "./components/LoginHeader";
import TestLoginButton from "./components/TestLoginButton";
import { useLoginPage } from "./hooks/useLoginPage";

const LoginPage: React.FC = () => {
  const { error, handleGoogleLogin, handleTestLogin } = useLoginPage();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={10}
          sx={{
            p: 6,
            borderRadius: 3,
            textAlign: "center",
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(10px)",
          }}
        >
          <LoginHeader />

          <ErrorAlert error={error} />

          <GoogleLoginButton onClick={handleGoogleLogin} />

          {/* Botón temporal para pruebas - Solo en desarrollo */}
          {process.env.NODE_ENV === "development" && (
            <TestLoginButton onClick={handleTestLogin} />
          )}

          <LoginFooter />
        </Paper>
      </Container>
    </Box>
  );
};

export default LoginPage;
