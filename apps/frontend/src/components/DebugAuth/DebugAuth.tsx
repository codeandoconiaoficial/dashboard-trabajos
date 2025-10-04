import React from "react";

import { Box, Typography, Alert } from "@mui/material";

// Components
import DebugButtons from "./components/DebugButtons";
import DebugDataDisplay from "./components/DebugDataDisplay";
import { useDebugAuth } from "./hooks/useDebugAuth";

const DebugAuth: React.FC = () => {
  const {
    authStatus,
    statsData,
    error,
    auth,
    checkAuthStatus,
    testStats,
    testLogin,
    testAuthMe,
  } = useDebugAuth();

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        🔍 Debug de Autenticación
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Error: {error}
        </Alert>
      )}

      <DebugButtons
        onCheckAuthStatus={checkAuthStatus}
        onTestStats={testStats}
        onTestLogin={testLogin}
        onTestAuthMe={testAuthMe}
      />

      <DebugDataDisplay
        title="Estado del Hook useAuth"
        data={{
          user: auth.user,
          isAuthenticated: auth.isAuthenticated,
          isLoading: auth.isLoading,
          error: auth.error?.message,
          debug: auth.debug,
        }}
      />

      {authStatus && (
        <DebugDataDisplay
          title="Estado de Autenticación (Backend)"
          data={authStatus}
        />
      )}

      {statsData && (
        <DebugDataDisplay title="Datos de Stats" data={statsData} />
      )}
    </Box>
  );
};

export default DebugAuth;
