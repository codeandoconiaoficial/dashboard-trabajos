import React from "react";

import { Clear as ClearIcon } from "@mui/icons-material";
import { Box, Button } from "@mui/material";
import { Dayjs } from "dayjs";

import DateFilters from "./DateFilters";
import SearchField from "./SearchField";

interface DesktopFiltersProps {
  searchTerm: string;
  fechaDesde: Dayjs | null;
  fechaHasta: Dayjs | null;
  hasFilters: boolean;
  onSearchChange: (value: string) => void;
  onFechaDesdeChange: (value: Dayjs | null) => void;
  onFechaHastaChange: (value: Dayjs | null) => void;
  onClearFilters: () => void;
}

const DesktopFilters: React.FC<DesktopFiltersProps> = ({
  searchTerm,
  fechaDesde,
  fechaHasta,
  hasFilters,
  onSearchChange,
  onFechaDesdeChange,
  onFechaHastaChange,
  onClearFilters,
}) => (
  <Box sx={{ display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap" }}>
    <SearchField value={searchTerm} onChange={onSearchChange} minWidth={200} />
    <DateFilters
      fechaDesde={fechaDesde}
      fechaHasta={fechaHasta}
      onFechaDesdeChange={onFechaDesdeChange}
      onFechaHastaChange={onFechaHastaChange}
    />
    {hasFilters && (
      <Button
        variant="outlined"
        startIcon={<ClearIcon />}
        onClick={onClearFilters}
        size="small"
      >
        Limpiar
      </Button>
    )}
  </Box>
);

export default DesktopFilters;
