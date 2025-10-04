import React from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
} from "@mui/material";
import {
  Cliente,
  CreateClienteRequest,
  UpdateClienteRequest,
} from "@pwa-dashboard/shared";

import FormFields from "./FormFields";
import { useClienteForm } from "./useClienteForm";
import "./ClienteForm.css";

interface ClienteFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateClienteRequest | UpdateClienteRequest) => void;
  cliente?: Cliente | null;
  isLoading?: boolean;
}

const ClienteForm: React.FC<ClienteFormProps> = ({
  open,
  onClose,
  onSubmit,
  cliente,
  isLoading = false,
}) => {
  const { formData, errors, validateForm, handleChange } = useClienteForm(
    open,
    cliente,
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{cliente ? "Editar Cliente" : "Nuevo Cliente"}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <FormFields
            formData={formData}
            errors={errors}
            handleChange={handleChange}
            isLoading={isLoading}
          />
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
            {cliente ? "Actualizar" : "Crear"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default ClienteForm;
