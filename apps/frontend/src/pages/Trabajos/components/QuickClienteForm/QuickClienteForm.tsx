import React from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
} from "@mui/material";
import { CreateClienteRequest } from "@pwa-dashboard/shared";

import FormFields from "./FormFields";
import { useQuickClienteForm } from "./useQuickClienteForm";
import "./QuickClienteForm.css";

interface QuickClienteFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateClienteRequest) => void;
  isLoading?: boolean;
}

const QuickClienteForm: React.FC<QuickClienteFormProps> = ({
  open,
  onClose,
  onSubmit,
  isLoading = false,
}) => {
  const { formData, errors, validateForm, handleChange, resetForm } =
    useQuickClienteForm();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      resetForm();
    }
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Crear Cliente Rápido</DialogTitle>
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
          <Button onClick={handleClose} disabled={isLoading}>
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isLoading}
            startIcon={isLoading ? <CircularProgress size={20} /> : null}
          >
            Crear Cliente
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default QuickClienteForm;
