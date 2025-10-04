import React from "react";

import { Add as AddIcon } from "@mui/icons-material";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Button,
  Alert,
  SelectChangeEvent,
} from "@mui/material";
import { Cliente } from "@pwa-dashboard/shared";

interface ClienteSelectProps {
  value: string;
  error?: string;
  clientes: Cliente[];
  onChange: (e: SelectChangeEvent<string>) => void;
  onQuickCreate?: () => void;
  disabled: boolean;
}

const ClienteSelect: React.FC<ClienteSelectProps> = ({
  value,
  error,
  clientes,
  onChange,
  onQuickCreate,
  disabled,
}) => (
  <FormControl fullWidth error={!!error} required>
    <InputLabel>Cliente</InputLabel>
    <Select
      value={value}
      onChange={onChange}
      label="Cliente"
      disabled={disabled}
    >
      {clientes.map((cliente) => (
        <MenuItem key={cliente._id} value={cliente._id}>
          {cliente.nombre} - {cliente.email}
        </MenuItem>
      ))}
    </Select>
    {error && (
      <Alert severity="error" sx={{ mt: 1 }}>
        {error}
      </Alert>
    )}
    {onQuickCreate && (
      <Box sx={{ mt: 1, display: "flex", justifyContent: "center" }}>
        <Button
          variant="outlined"
          size="small"
          onClick={onQuickCreate}
          disabled={disabled}
          startIcon={<AddIcon />}
          className="trabajo-form__quick-create-btn"
        >
          Crear Nuevo Cliente
        </Button>
      </Box>
    )}
  </FormControl>
);

export default ClienteSelect;
