import React from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
} from "@mui/material";
import { InviteUserRequest } from "@pwa-dashboard/shared";

import InviteRoleSelect from "./InviteRoleSelect";
import { useInviteUserForm } from "./useInviteUserForm";
import "./InviteUserForm.css";

interface InviteUserFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: InviteUserRequest) => void;
  isLoading?: boolean;
}

const InviteUserForm: React.FC<InviteUserFormProps> = ({
  open,
  onClose,
  onSubmit,
  isLoading = false,
}) => {
  const { formData, errors, validateForm, handleChange, handleSelectChange } =
    useInviteUserForm(open);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Invitar Nuevo Usuario</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Box className="invite-user-form__content">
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
              placeholder="usuario@ejemplo.com"
            />
            <InviteRoleSelect
              value={formData.rol}
              error={errors.rol}
              onChange={handleSelectChange("rol")}
              disabled={isLoading}
            />
            <Alert severity="info" className="invite-user-form__info">
              Se enviará un email de invitación al usuario. Deberá aceptar la
              invitación y hacer login con Google para activar su cuenta.
            </Alert>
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
            Enviar Invitación
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default InviteUserForm;
