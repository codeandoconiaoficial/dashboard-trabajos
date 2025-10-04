import React from "react";

import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
} from "@mui/material";

interface EstadoSelectProps {
  value: string;
  onChange: (e: SelectChangeEvent<string>) => void;
  disabled: boolean;
}

const EstadoSelect: React.FC<EstadoSelectProps> = ({
  value,
  onChange,
  disabled,
}) => (
  <FormControl fullWidth>
    <InputLabel>Estado</InputLabel>
    <Select
      value={value || "sin iniciar"}
      onChange={onChange}
      label="Estado"
      disabled={disabled}
    >
      <MenuItem value="sin iniciar">Sin Iniciar</MenuItem>
      <MenuItem value="en progreso">En Progreso</MenuItem>
      <MenuItem value="completado">Completado</MenuItem>
      <MenuItem value="cancelado">Cancelado</MenuItem>
    </Select>
  </FormControl>
);

export default EstadoSelect;
