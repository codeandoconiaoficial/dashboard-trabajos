import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutationWithAuth } from "@/hooks/useMutationWithAuth";
import { Trabajo, UpdateTrabajoRequest } from "@pwa-dashboard/shared";
import { apiService } from "@/services/api";

export const useTrabajoDetailActions = (trabajo: Trabajo | null) => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  // Mutación para actualizar trabajo
  const updateTrabajoMutation = useMutationWithAuth({
    mutationFn: async (data: UpdateTrabajoRequest) => {
      const response = await apiService.patch<{ success: boolean; data: Trabajo }>(
        `/trabajos/${trabajo?._id}`,
        data
      );
      return response.data!;
    },
    onSuccess: () => {
      setIsEditing(false);
      // Opcional: mostrar mensaje de éxito
      console.log("Trabajo actualizado exitosamente");
    },
    onError: (error) => {
      console.error("Error al actualizar trabajo:", error);
    },
  });

  // Mutación para eliminar trabajo
  const deleteTrabajoMutation = useMutationWithAuth({
    mutationFn: async () => {
      const response = await apiService.delete<{ success: boolean }>(
        `/trabajos/${trabajo?._id}`
      );
      return response.data!;
    },
    onSuccess: () => {
      // Cerrar el diálogo y redirigir a la lista de trabajos después de eliminar
      setShowDeleteDialog(false);
      navigate("/trabajos");
    },
    onError: (error) => {
      console.error("Error al eliminar trabajo:", error);
    },
  });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = (data: UpdateTrabajoRequest) => {
    updateTrabajoMutation.mutate(data);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleDelete = () => {
    setShowDeleteDialog(true);
  };

  const handleConfirmDelete = () => {
    deleteTrabajoMutation.mutate();
  };

  const handleCancelDelete = () => {
    setShowDeleteDialog(false);
  };

  return {
    isEditing,
    handleEdit,
    handleSave,
    handleCancel,
    handleDelete,
    handleConfirmDelete,
    handleCancelDelete,
    showDeleteDialog,
    isUpdating: updateTrabajoMutation.isPending,
    isDeleting: deleteTrabajoMutation.isPending,
  };
};
