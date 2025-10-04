import React from "react";

import { Box, TextField } from "@mui/material";
import { CreateClienteRequest } from "@pwa-dashboard/shared";

interface FormFieldsProps {
  formData: CreateClienteRequest;
  errors: Record<string, string | undefined>;
  handleChange: (
    field: keyof CreateClienteRequest,
  ) => (e: React.ChangeEvent<HTMLInputElement>) => void;
  isLoading: boolean;
}

const FormFields: React.FC<FormFieldsProps> = ({
  formData,
  errors,
  handleChange,
  isLoading,
}) => (
  <Box className="cliente-form__content">
    <TextField
      label="Nombre"
      value={formData.nombre}
      onChange={handleChange("nombre")}
      error={!!errors.nombre}
      helperText={errors.nombre}
      fullWidth
      required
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
      multiline
      rows={2}
      disabled={isLoading}
    />
    <TextField
      label="DNI"
      value={formData.dni}
      onChange={handleChange("dni")}
      error={!!errors.dni}
      helperText={errors.dni}
      fullWidth
      required
      disabled={isLoading}
    />
    <TextField
      label="Email"
      type="email"
      value={formData.email}
      onChange={handleChange("email")}
      error={!!errors.email}
      helperText={errors.email}
      fullWidth
      required
      disabled={isLoading}
    />
  </Box>
);

export default FormFields;
