import React from "react";

import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  SelectChangeEvent,
} from "@mui/material";
import { UserRole } from "@pwa-dashboard/shared";

interface RoleSelectProps {
  value: UserRole;
  onChange: (e: SelectChangeEvent<UserRole>) => void;
  disabled: boolean;
}

const RoleSelect: React.FC<RoleSelectProps> = ({
  value,
  onChange,
  disabled,
}) => (
  <FormControl fullWidth>
    <InputLabel>Rol</InputLabel>
    <Select value={value} onChange={onChange} label="Rol" disabled={disabled}>
      <MenuItem value="empleado">
        <Box>
          <Box sx={{ fontWeight: "medium" }}>Empleado</Box>
          <Box sx={{ fontSize: "0.875rem", color: "text.secondary" }}>
            Puede ver y gestionar trabajos y clientes
          </Box>
        </Box>
      </MenuItem>
      <MenuItem value="admin">
        <Box>
          <Box sx={{ fontWeight: "medium" }}>Administrador</Box>
          <Box sx={{ fontSize: "0.875rem", color: "text.secondary" }}>
            Acceso completo al sistema
          </Box>
        </Box>
      </MenuItem>
    </Select>
  </FormControl>
);

export default RoleSelect;
