import { useState } from "react";

import { useTheme, useMediaQuery } from "@mui/material";

export const useTrabajosFilters = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [filtersExpanded, setFiltersExpanded] = useState(false);

  const toggleFilters = () => {
    setFiltersExpanded(!filtersExpanded);
  };

  return {
    isMobile,
    filtersExpanded,
    toggleFilters,
  };
};
