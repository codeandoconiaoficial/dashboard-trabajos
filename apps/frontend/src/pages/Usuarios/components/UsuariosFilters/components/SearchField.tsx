import React from "react";

import { Search as SearchIcon, Clear as ClearIcon } from "@mui/icons-material";
import { TextField, InputAdornment, IconButton } from "@mui/material";

interface SearchFieldProps {
  searchTerm: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClear: () => void;
}

const SearchField: React.FC<SearchFieldProps> = ({
  searchTerm,
  onChange,
  onClear,
}) => {
  return (
    <TextField
      label="Buscar usuario"
      variant="outlined"
      size="small"
      value={searchTerm}
      onChange={onChange}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
        endAdornment: searchTerm && (
          <InputAdornment position="end">
            <IconButton onClick={onClear} edge="end">
              <ClearIcon />
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );
};

export default SearchField;
