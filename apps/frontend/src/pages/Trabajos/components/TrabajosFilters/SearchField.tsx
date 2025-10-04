import React from "react";

import { Search as SearchIcon, Clear as ClearIcon } from "@mui/icons-material";
import { TextField, InputAdornment, IconButton } from "@mui/material";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  fullWidth?: boolean;
  minWidth?: number;
}

const SearchField: React.FC<SearchFieldProps> = ({
  value,
  onChange,
  label = "Buscar",
  fullWidth = false,
  minWidth,
}) => (
  <TextField
    label={label}
    variant="outlined"
    size="small"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    sx={{ minWidth, ...(fullWidth && { flex: 1 }) }}
    InputProps={{
      startAdornment: (
        <InputAdornment position="start">
          <SearchIcon />
        </InputAdornment>
      ),
      endAdornment: value && (
        <InputAdornment position="end">
          <IconButton onClick={() => onChange("")} edge="end" size="small">
            <ClearIcon />
          </IconButton>
        </InputAdornment>
      ),
    }}
  />
);

export default SearchField;
