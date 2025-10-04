import React from "react";

import { Box, TextField, SelectChangeEvent } from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { Cliente } from "@pwa-dashboard/shared";
import { Dayjs } from "dayjs";

import ClienteSelect from "./ClienteSelect";
import EstadoSelect from "./EstadoSelect";
import PrioridadSelect from "./PrioridadSelect";

interface TrabajoFormFieldsProps {
  formData: {
    clienteId: string;
    direccion: string;
    indicacionesPreliminares: string;
    fechaTrabajo: Dayjs | null;
    estado: string;
    prioridad: number;
  };
  errors: Record<string, string | undefined>;
  clientes: Cliente[];
  isLoading: boolean;
  handleChange: (
    field: string,
  ) => (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSelectChange: (field: string) => (e: SelectChangeEvent<string>) => void;
  handleDateChange: (value: Dayjs | null) => void;
  onQuickCreateCliente?: () => void;
}

const TrabajoFormFields: React.FC<TrabajoFormFieldsProps> = ({
  formData,
  errors,
  clientes,
  isLoading,
  handleChange,
  handleSelectChange,
  handleDateChange,
  onQuickCreateCliente,
}) => (
  <Box className="trabajo-form__content">
    <ClienteSelect
      value={formData.clienteId}
      error={errors.clienteId}
      clientes={clientes}
      onChange={handleSelectChange("clienteId")}
      onQuickCreate={onQuickCreateCliente}
      disabled={isLoading}
    />
    <TextField
      label="Dirección"
      value={formData.direccion}
      onChange={handleChange("direccion")}
      error={!!errors.direccion}
      helperText={errors.direccion}
      fullWidth
      required
      disabled={isLoading}
    />
    <TextField
      label="Indicaciones Preliminares"
      value={formData.indicacionesPreliminares}
      onChange={handleChange("indicacionesPreliminares")}
      fullWidth
      multiline
      rows={3}
      disabled={isLoading}
    />
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label="Fecha del Trabajo"
        value={formData.fechaTrabajo}
        onChange={handleDateChange}
        slotProps={{
          textField: {
            fullWidth: true,
            error: !!errors.fechaTrabajo,
            helperText: errors.fechaTrabajo,
            required: true,
            disabled: isLoading,
          },
        }}
      />
    </LocalizationProvider>
    <EstadoSelect
      value={formData.estado}
      onChange={handleSelectChange("estado")}
      disabled={isLoading}
    />
    <PrioridadSelect
      value={formData.prioridad}
      onChange={handleSelectChange("prioridad")}
      error={errors.prioridad}
      disabled={isLoading}
    />
  </Box>
);

export default TrabajoFormFields;
