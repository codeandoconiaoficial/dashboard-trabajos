import React from "react";

import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { Dayjs } from "dayjs";

interface DateFiltersProps {
  fechaDesde: Dayjs | null;
  fechaHasta: Dayjs | null;
  onFechaDesdeChange: (value: Dayjs | null) => void;
  onFechaHastaChange: (value: Dayjs | null) => void;
  fullWidth?: boolean;
}

const DateFilters: React.FC<DateFiltersProps> = ({
  fechaDesde,
  fechaHasta,
  onFechaDesdeChange,
  onFechaHastaChange,
  fullWidth = false,
}) => (
  <LocalizationProvider dateAdapter={AdapterDayjs}>
    <DatePicker
      label={fullWidth ? "Fecha desde" : "Desde"}
      value={fechaDesde}
      onChange={onFechaDesdeChange}
      slotProps={{
        textField: {
          size: "small",
          ...(fullWidth ? { fullWidth: true } : { sx: { minWidth: 140 } }),
        },
      }}
    />
    <DatePicker
      label={fullWidth ? "Fecha hasta" : "Hasta"}
      value={fechaHasta}
      onChange={onFechaHastaChange}
      slotProps={{
        textField: {
          size: "small",
          ...(fullWidth ? { fullWidth: true } : { sx: { minWidth: 140 } }),
        },
      }}
    />
  </LocalizationProvider>
);

export default DateFilters;
