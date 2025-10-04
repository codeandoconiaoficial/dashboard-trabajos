import React from "react";

import { SelectChangeEvent } from "@mui/material";

interface UseUsuariosFiltersProps {
  searchTerm: string;
  rolFilter: string;
  estadoFilter: string;
  onSearchChange: (value: string) => void;
  onRolChange: (value: string) => void;
  onEstadoChange: (value: string) => void;
  onClearFilters: () => void;
}

export const useUsuariosFilters = ({
  searchTerm,
  rolFilter,
  estadoFilter,
  onSearchChange,
  onRolChange,
  onEstadoChange,
  onClearFilters: _onClearFilters,
}: UseUsuariosFiltersProps) => {
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  const handleRolChange = (event: SelectChangeEvent<string>) => {
    onRolChange(event.target.value);
  };

  const handleEstadoChange = (event: SelectChangeEvent<string>) => {
    onEstadoChange(event.target.value);
  };

  const hasFilters = !!(searchTerm || rolFilter || estadoFilter);

  return {
    handleSearchChange,
    handleRolChange,
    handleEstadoChange,
    hasFilters,
  };
};
