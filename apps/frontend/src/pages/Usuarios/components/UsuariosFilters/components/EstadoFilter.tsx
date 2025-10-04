import React from "react";

import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
} from "@mui/material";

interface EstadoFilterProps {
  estadoFilter: string;
  onChange: (event: SelectChangeEvent<string>) => void;
}

const EstadoFilter: React.FC<EstadoFilterProps> = ({
  estadoFilter,
  onChange,
}) => {
  return (
    <FormControl size="small" sx={{ minWidth: 120 }}>
      <InputLabel>Estado</InputLabel>
      <Select value={estadoFilter} onChange={onChange} label="Estado">
        <MenuItem value="">Todos</MenuItem>
        <MenuItem value="activo">Activo</MenuItem>
        <MenuItem value="invitado">Invitado</MenuItem>
      </Select>
    </FormControl>
  );
};

export default EstadoFilter;
