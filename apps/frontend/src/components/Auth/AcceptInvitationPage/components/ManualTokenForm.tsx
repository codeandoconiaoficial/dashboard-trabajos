import React from "react";

import { Box, Typography, Button, TextField } from "@mui/material";

interface ManualTokenFormProps {
  manualToken: string;
  setManualToken: (token: string) => void;
  onAccept: () => void;
  isLoading: boolean;
}

const ManualTokenForm: React.FC<ManualTokenFormProps> = ({
  manualToken,
  setManualToken,
  onAccept,
  isLoading,
}) => {
  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Si tienes un token de invitación, ingrésalo aquí:
      </Typography>
      <TextField
        fullWidth
        label="Token de invitación"
        value={manualToken}
        onChange={(e) => setManualToken(e.target.value)}
        sx={{ mb: 3 }}
      />
      <Button
        variant="contained"
        size="large"
        onClick={onAccept}
        disabled={!manualToken.trim() || isLoading}
        fullWidth
      >
        Aceptar Invitación
      </Button>
    </Box>
  );
};

export default ManualTokenForm;
