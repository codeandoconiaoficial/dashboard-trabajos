import React from "react";

import { Box } from "@mui/material";

import ClearFiltersButton from "./components/ClearFiltersButton";
import EstadoFilter from "./components/EstadoFilter";
import RolFilter from "./components/RolFilter";
import SearchField from "./components/SearchField";
import { useUsuariosFilters } from "./hooks/useUsuariosFilters";

// Components

interface UsuariosFiltersProps {
  searchTerm: string;
  rolFilter: string;
  estadoFilter: string;
  onSearchChange: (value: string) => void;
  onRolChange: (value: string) => void;
  onEstadoChange: (value: string) => void;
  onClearFilters: () => void;
}

const UsuariosFilters: React.FC<UsuariosFiltersProps> = ({
  searchTerm,
  rolFilter,
  estadoFilter,
  onSearchChange,
  onRolChange,
  onEstadoChange,
  onClearFilters,
}) => {
  const {
    handleSearchChange,
    handleRolChange,
    handleEstadoChange,
    hasFilters,
  } = useUsuariosFilters({
    searchTerm,
    rolFilter,
    estadoFilter,
    onSearchChange,
    onRolChange,
    onEstadoChange,
    onClearFilters,
  });

  return (
    <Box
      sx={{ display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap" }}
    >
      <SearchField
        searchTerm={searchTerm}
        onChange={handleSearchChange}
        onClear={() => onSearchChange("")}
      />

      <RolFilter rolFilter={rolFilter} onChange={handleRolChange} />

      <EstadoFilter estadoFilter={estadoFilter} onChange={handleEstadoChange} />

      <ClearFiltersButton
        hasFilters={hasFilters}
        onClearFilters={onClearFilters}
      />
    </Box>
  );
};

export default UsuariosFilters;
