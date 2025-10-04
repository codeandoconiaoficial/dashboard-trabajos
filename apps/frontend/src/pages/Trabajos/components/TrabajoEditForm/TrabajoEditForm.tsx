import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  FormHelperText,
} from "@mui/material";
import { SelectChangeEvent } from "@mui/material/Select";
import { Trabajo, UpdateTrabajoRequest } from "@pwa-dashboard/shared";

interface TrabajoEditFormProps {
  trabajo: Trabajo;
  onSave: (data: UpdateTrabajoRequest) => void;
  onCancel: () => void;
  isLoading: boolean;
}

const TrabajoEditForm: React.FC<TrabajoEditFormProps> = ({
  trabajo,
  onSave,
  onCancel,
  isLoading,
}) => {
  const [formData, setFormData] = useState({
    direccion: trabajo.direccion,
    indicacionesPreliminares: trabajo.indicacionesPreliminares || "",
    estado: trabajo.estado,
    prioridad: trabajo.prioridad,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: string) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSelectChange = (field: string) => (
    event: SelectChangeEvent<string | number>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
    // Limpiar error cuando el usuario cambie la selección
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.direccion.trim()) {
      newErrors.direccion = "La dirección es requerida";
    }

    if (formData.direccion.length > 200) {
      newErrors.direccion = "La dirección es muy larga (máximo 200 caracteres)";
    }

    if (formData.indicacionesPreliminares && formData.indicacionesPreliminares.length > 500) {
      newErrors.indicacionesPreliminares = "Las indicaciones son muy largas (máximo 500 caracteres)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    
    if (validateForm()) {
      onSave(formData);
    }
  };

  const getPrioridadLabel = (p: number) => {
    if (p >= 8) return `${p} (Crítica)`;
    if (p >= 6) return `${p} (Alta)`;
    if (p >= 4) return `${p} (Media)`;
    return `${p} (Baja)`;
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Dirección"
            value={formData.direccion}
            onChange={handleInputChange("direccion")}
            error={!!errors.direccion}
            helperText={errors.direccion}
            disabled={isLoading}
            required
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Indicaciones Preliminares"
            value={formData.indicacionesPreliminares}
            onChange={handleInputChange("indicacionesPreliminares")}
            error={!!errors.indicacionesPreliminares}
            helperText={errors.indicacionesPreliminares}
            disabled={isLoading}
            multiline
            rows={3}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth error={!!errors.estado} disabled={isLoading}>
            <InputLabel id="estado-label">Estado</InputLabel>
            <Select
              labelId="estado-label"
              id="estado"
              value={formData.estado}
              label="Estado"
              onChange={handleSelectChange("estado")}
            >
              <MenuItem value="sin iniciar">Sin Iniciar</MenuItem>
              <MenuItem value="en progreso">En Progreso</MenuItem>
              <MenuItem value="completado">Completado</MenuItem>
              <MenuItem value="cancelado">Cancelado</MenuItem>
            </Select>
            {errors.estado && <FormHelperText>{errors.estado}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth error={!!errors.prioridad} disabled={isLoading}>
            <InputLabel id="prioridad-label">Prioridad</InputLabel>
            <Select
              labelId="prioridad-label"
              id="prioridad"
              value={formData.prioridad}
              label="Prioridad"
              onChange={handleSelectChange("prioridad")}
            >
              {Array.from({ length: 10 }, (_, i) => 10 - i).map((p) => (
                <MenuItem key={p} value={p}>
                  {getPrioridadLabel(p)}
                </MenuItem>
              ))}
            </Select>
            {errors.prioridad && <FormHelperText>{errors.prioridad}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end", mt: 2 }}>
            <Button
              variant="outlined"
              onClick={onCancel}
              disabled={isLoading}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={isLoading}
            >
              {isLoading ? "Guardando..." : "Guardar Cambios"}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TrabajoEditForm;
