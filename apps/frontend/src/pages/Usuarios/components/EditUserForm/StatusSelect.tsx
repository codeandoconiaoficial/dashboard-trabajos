import React from "react";

import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  SelectChangeEvent,
} from "@mui/material";
import { UserStatus } from "@pwa-dashboard/shared";

interface StatusSelectProps {
  value: UserStatus;
  onChange: (e: SelectChangeEvent<UserStatus>) => void;
  disabled: boolean;
}

const StatusSelect: React.FC<StatusSelectProps> = ({
  value,
  onChange,
  disabled,
}) => (
  <FormControl fullWidth>
    <InputLabel>Estado</InputLabel>
    <Select
      value={value}
      onChange={onChange}
      label="Estado"
      disabled={disabled}
    >
      <MenuItem value="invitado">
        <Box>
          <Box sx={{ fontWeight: "medium" }}>Invitado</Box>
          <Box sx={{ fontSize: "0.875rem", color: "text.secondary" }}>
            Usuario invitado pero no activo
          </Box>
        </Box>
      </MenuItem>
      <MenuItem value="activo">
        <Box>
          <Box sx={{ fontWeight: "medium" }}>Activo</Box>
          <Box sx={{ fontSize: "0.875rem", color: "text.secondary" }}>
            Usuario activo y puede usar el sistema
          </Box>
        </Box>
      </MenuItem>
    </Select>
  </FormControl>
);

export default StatusSelect;
