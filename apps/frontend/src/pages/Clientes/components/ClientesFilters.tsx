import React from "react";

import { Search as SearchIcon, Clear as ClearIcon } from "@mui/icons-material";
import { TextField, InputAdornment, IconButton } from "@mui/material";

interface ClientesFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

const ClientesFilters: React.FC<ClientesFiltersProps> = ({
  searchTerm,
  onSearchChange,
}) => {
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  return (
    <TextField
      label="Buscar cliente"
      variant="outlined"
      size="small"
      value={searchTerm}
      onChange={handleSearchChange}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
        endAdornment: searchTerm && (
          <InputAdornment position="end">
            <IconButton onClick={() => onSearchChange("")} edge="end">
              <ClearIcon />
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );
};

export default ClientesFilters;
