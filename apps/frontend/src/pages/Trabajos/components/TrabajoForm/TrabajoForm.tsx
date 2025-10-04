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
  Trabajo,
  CreateTrabajoRequest,
  UpdateTrabajoRequest,
  Cliente,
} from "@pwa-dashboard/shared";

import TrabajoFormFields from "./TrabajoFormFields";
import { useTrabajoForm } from "../../hooks/useTrabajoForm";
import "./TrabajoForm.css";

interface TrabajoFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateTrabajoRequest | UpdateTrabajoRequest) => void;
  trabajo?: Trabajo | null;
  clientes: Cliente[];
  isLoading?: boolean;
  onQuickCreateCliente?: () => void;
}

const TrabajoForm: React.FC<TrabajoFormProps> = ({
  open,
  onClose,
  onSubmit,
  trabajo,
  clientes,
  isLoading = false,
  onQuickCreateCliente,
}) => {
  const {
    formData,
    errors,
    handleChange,
    handleSelectChange,
    handleDateChange,
    handleSubmit,
  } = useTrabajoForm(trabajo, onSubmit, open);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{trabajo ? "Editar Trabajo" : "Nuevo Trabajo"}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <TrabajoFormFields
            formData={formData}
            errors={errors}
            clientes={clientes}
            isLoading={isLoading}
            handleChange={handleChange}
            handleSelectChange={handleSelectChange}
            handleDateChange={handleDateChange}
            onQuickCreateCliente={onQuickCreateCliente}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} color="secondary" disabled={isLoading}>
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isLoading}
          >
            {isLoading ? (
              <CircularProgress size={24} />
            ) : trabajo ? (
              "Guardar Cambios"
            ) : (
              "Crear"
            )}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default TrabajoForm;
