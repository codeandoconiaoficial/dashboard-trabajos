import React from "react";

import {
  Clear as ClearIcon,
  FilterList as FilterIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from "@mui/icons-material";
import { Box, Button, Collapse, Stack } from "@mui/material";
import { Dayjs } from "dayjs";

import DateFilters from "./DateFilters";
import SearchField from "./SearchField";

interface MobileFiltersProps {
  searchTerm: string;
  fechaDesde: Dayjs | null;
  fechaHasta: Dayjs | null;
  hasFilters: boolean;
  filtersExpanded: boolean;
  onSearchChange: (value: string) => void;
  onFechaDesdeChange: (value: Dayjs | null) => void;
  onFechaHastaChange: (value: Dayjs | null) => void;
  onClearFilters: () => void;
  onToggleFilters: () => void;
}

const MobileFilters: React.FC<MobileFiltersProps> = ({
  searchTerm,
  fechaDesde,
  fechaHasta,
  hasFilters,
  filtersExpanded,
  onSearchChange,
  onFechaDesdeChange,
  onFechaHastaChange,
  onClearFilters,
  onToggleFilters,
}) => (
  <Box sx={{ width: "100%" }}>
    <Box sx={{ display: "flex", gap: 1, alignItems: "center", mb: 1 }}>
      <SearchField
        value={searchTerm}
        onChange={onSearchChange}
        label="Buscar trabajos"
        fullWidth
      />
      <Button
        variant={hasFilters ? "contained" : "outlined"}
        startIcon={<FilterIcon />}
        onClick={onToggleFilters}
        size="small"
        sx={{ minWidth: "auto", px: 1 }}
      >
        {filtersExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      </Button>
    </Box>
    <Collapse in={filtersExpanded}>
      <Box
        sx={{
          p: 2,
          bgcolor: "grey.50",
          borderRadius: 1,
          border: 1,
          borderColor: "grey.200",
        }}
      >
        <Stack spacing={2}>
          <DateFilters
            fechaDesde={fechaDesde}
            fechaHasta={fechaHasta}
            onFechaDesdeChange={onFechaDesdeChange}
            onFechaHastaChange={onFechaHastaChange}
            fullWidth
          />
          {hasFilters && (
            <Button
              variant="outlined"
              startIcon={<ClearIcon />}
              onClick={onClearFilters}
              size="small"
              fullWidth
            >
              Limpiar Filtros
            </Button>
          )}
        </Stack>
      </Box>
    </Collapse>
  </Box>
);

export default MobileFilters;
