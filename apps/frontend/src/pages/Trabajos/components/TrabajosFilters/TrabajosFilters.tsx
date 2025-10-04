import React from "react";

import { Dayjs } from "dayjs";

import DesktopFilters from "./DesktopFilters";
import MobileFilters from "./MobileFilters";
import { useTrabajosFilters } from "./useTrabajosFilters";

interface TrabajosFiltersProps {
  searchTerm: string;
  fechaDesde: Dayjs | null;
  fechaHasta: Dayjs | null;
  onSearchChange: (value: string) => void;
  onFechaDesdeChange: (value: Dayjs | null) => void;
  onFechaHastaChange: (value: Dayjs | null) => void;
  onClearFilters: () => void;
}

const TrabajosFilters: React.FC<TrabajosFiltersProps> = ({
  searchTerm,
  fechaDesde,
  fechaHasta,
  onSearchChange,
  onFechaDesdeChange,
  onFechaHastaChange,
  onClearFilters,
}) => {
  const { isMobile, filtersExpanded, toggleFilters } = useTrabajosFilters();
  const hasFilters = Boolean(searchTerm || fechaDesde || fechaHasta);

  if (!isMobile) {
    return (
      <DesktopFilters
        searchTerm={searchTerm}
        fechaDesde={fechaDesde}
        fechaHasta={fechaHasta}
        hasFilters={hasFilters}
        onSearchChange={onSearchChange}
        onFechaDesdeChange={onFechaDesdeChange}
        onFechaHastaChange={onFechaHastaChange}
        onClearFilters={onClearFilters}
      />
    );
  }

  return (
    <MobileFilters
      searchTerm={searchTerm}
      fechaDesde={fechaDesde}
      fechaHasta={fechaHasta}
      hasFilters={hasFilters}
      filtersExpanded={filtersExpanded}
      onSearchChange={onSearchChange}
      onFechaDesdeChange={onFechaDesdeChange}
      onFechaHastaChange={onFechaHastaChange}
      onClearFilters={onClearFilters}
      onToggleFilters={toggleFilters}
    />
  );
};

export default TrabajosFilters;
