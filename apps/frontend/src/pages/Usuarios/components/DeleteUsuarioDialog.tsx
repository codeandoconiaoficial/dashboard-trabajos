import React from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";
import { User } from "@pwa-dashboard/shared";

interface DeleteUsuarioDialogProps {
  open: boolean;
  usuario: User | null;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteUsuarioDialog: React.FC<DeleteUsuarioDialogProps> = ({
  open,
  usuario,
  onClose,
  onConfirm,
}) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Confirmar Eliminación</DialogTitle>
      <DialogContent>
        <Typography>
          ¿Estás seguro de que quieres eliminar el usuario &quot;
          {usuario?.email}&quot;?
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

export default DeleteUsuarioDialog;
