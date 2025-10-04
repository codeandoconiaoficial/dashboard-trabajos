import React from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  CircularProgress,
} from "@mui/material";
import { User, UpdateUserRequest } from "@pwa-dashboard/shared";

import RoleSelect from "./RoleSelect";
import StatusSelect from "./StatusSelect";
import { useEditUserForm } from "./useEditUserForm";
import "./EditUserForm.css";

interface EditUserFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: UpdateUserRequest) => void;
  usuario: User | null;
  isLoading?: boolean;
}

const EditUserForm: React.FC<EditUserFormProps> = ({
  open,
  onClose,
  onSubmit,
  usuario,
  isLoading = false,
}) => {
  const { formData, errors, validateForm, handleChange, handleSelectChange } =
    useEditUserForm(open, usuario);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Editar Usuario</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Box className="edit-user-form__content">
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
            <RoleSelect
              value={formData.rol || "empleado"}
              onChange={handleSelectChange("rol")}
              disabled={isLoading}
            />
            <StatusSelect
              value={formData.estado || "activo"}
              onChange={handleSelectChange("estado")}
              disabled={isLoading}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={isLoading}>
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isLoading}
            startIcon={isLoading ? <CircularProgress size={20} /> : null}
          >
            Actualizar
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default EditUserForm;
