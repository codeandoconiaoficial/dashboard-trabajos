import React from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";
import { Trabajo } from "@pwa-dashboard/shared";

interface DeleteTrabajoDialogProps {
  open: boolean;
  trabajo: Trabajo | null;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteTrabajoDialog: React.FC<DeleteTrabajoDialogProps> = ({
  open,
  trabajo,
  onClose,
  onConfirm,
}) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Confirmar Eliminación</DialogTitle>
      <DialogContent>
        <Typography>
          ¿Estás seguro de que quieres eliminar el trabajo de &quot;
          {trabajo?.cliente?.nombre}&quot;?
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

export default DeleteTrabajoDialog;
