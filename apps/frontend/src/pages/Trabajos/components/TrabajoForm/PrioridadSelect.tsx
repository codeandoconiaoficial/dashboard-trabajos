import React from "react";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";

interface PrioridadSelectProps {
  value: number;
  onChange: (event: any) => void;
  error?: string;
  disabled?: boolean;
}

const PrioridadSelect: React.FC<PrioridadSelectProps> = ({
  value,
  onChange,
  error,
  disabled = false,
}) => {
  const prioridades = [
    { value: 1, label: "1 - Muy Baja" },
    { value: 2, label: "2 - Baja" },
    { value: 3, label: "3 - Baja-Media" },
    { value: 4, label: "4 - Media-Baja" },
    { value: 5, label: "5 - Media" },
    { value: 6, label: "6 - Media-Alta" },
    { value: 7, label: "7 - Alta-Media" },
    { value: 8, label: "8 - Alta" },
    { value: 9, label: "9 - Muy Alta" },
    { value: 10, label: "10 - Crítica" },
  ];

  return (
    <FormControl fullWidth error={!!error} disabled={disabled}>
      <InputLabel id="prioridad-label">Prioridad</InputLabel>
      <Select
        labelId="prioridad-label"
        value={value}
        label="Prioridad"
        onChange={onChange}
      >
        {prioridades.map((prioridad) => (
          <MenuItem key={prioridad.value} value={prioridad.value}>
            {prioridad.label}
          </MenuItem>
        ))}
      </Select>
      {error && <FormHelperText>{error}</FormHelperText>}
    </FormControl>
  );
};

export default PrioridadSelect;

