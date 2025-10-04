import React from "react";

import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
} from "@mui/material";

interface RolFilterProps {
  rolFilter: string;
  onChange: (event: SelectChangeEvent<string>) => void;
}

const RolFilter: React.FC<RolFilterProps> = ({ rolFilter, onChange }) => {
  return (
    <FormControl size="small" sx={{ minWidth: 120 }}>
      <InputLabel>Rol</InputLabel>
      <Select value={rolFilter} onChange={onChange} label="Rol">
        <MenuItem value="">Todos</MenuItem>
        <MenuItem value="admin">Admin</MenuItem>
        <MenuItem value="empleado">Empleado</MenuItem>
      </Select>
    </FormControl>
  );
};

export default RolFilter;
