import React from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";
import { Cliente } from "@pwa-dashboard/shared";

interface DeleteClienteDialogProps {
  open: boolean;
  cliente: Cliente | null;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteClienteDialog: React.FC<DeleteClienteDialogProps> = ({
  open,
  cliente,
  onClose,
  onConfirm,
}) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Confirmar Eliminación</DialogTitle>
      <DialogContent>
        <Typography>
          ¿Estás seguro de que quieres eliminar el cliente &quot;
          {cliente?.nombre}&quot;?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="secondary">
          Cancelar
        </Button>
        <Button onClick={onConfirm} color="error" variant="contained">
          Eliminar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteClienteDialog;
