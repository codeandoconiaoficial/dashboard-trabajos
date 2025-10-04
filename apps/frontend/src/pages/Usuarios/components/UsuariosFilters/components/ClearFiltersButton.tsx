import React from "react";

import { Clear as ClearIcon } from "@mui/icons-material";
import { Button } from "@mui/material";

interface ClearFiltersButtonProps {
  hasFilters: boolean;
  onClearFilters: () => void;
}

const ClearFiltersButton: React.FC<ClearFiltersButtonProps> = ({
  hasFilters,
  onClearFilters,
}) => {
  if (!hasFilters) return null;

  return (
    <Button
      variant="outlined"
      startIcon={<ClearIcon />}
      onClick={onClearFilters}
      size="small"
    >
      Limpiar Filtros
    </Button>
  );
};

export default ClearFiltersButton;
