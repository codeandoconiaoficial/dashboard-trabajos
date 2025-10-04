import {
  CreateTrabajoRequest,
  UpdateTrabajoRequest,
  ApiResponse,
} from "@pwa-dashboard/shared";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";

import { apiService } from "../services/api";
import { useUIStore } from "../store/uiStore";

export const useTrabajos = (params?: Record<string, unknown>) => {
  return useQuery({
    queryKey: ["trabajos", params],
    queryFn: () => apiService.getTrabajos(params),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

export const useTrabajo = (id: string) => {
  return useQuery({
    queryKey: ["trabajo", id],
    queryFn: () => apiService.getTrabajoById(id),
    enabled: !!id,
  });
};

export const useCreateTrabajo = () => {
  const { addNotification } = useUIStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTrabajoRequest) => apiService.createTrabajo(data as any),
    onSuccess: (data: ApiResponse) => {
      if (data.success) {
        addNotification("Trabajo creado exitosamente", "success");
        queryClient.invalidateQueries({ queryKey: ["trabajos"] });
        queryClient.invalidateQueries({ queryKey: ["trabajoStats"] });
      } else {
        addNotification(data.error || "Error al crear el trabajo", "error");
      }
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al crear el trabajo",
        "error",
      );
    },
  });
};

export const useUpdateTrabajo = () => {
  const { addNotification } = useUIStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTrabajoRequest }) =>
      apiService.updateTrabajo(id, data as any),
    onSuccess: (data: ApiResponse, variables) => {
      if (data.success) {
        addNotification("Trabajo actualizado exitosamente", "success");
        queryClient.invalidateQueries({ queryKey: ["trabajos"] });
        queryClient.invalidateQueries({ queryKey: ["trabajo", variables.id] });
      } else {
        addNotification(
          data.error || "Error al actualizar el trabajo",
          "error",
        );
      }
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al actualizar el trabajo",
        "error",
      );
    },
  });
};

export const useDeleteTrabajo = () => {
  const { addNotification } = useUIStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => apiService.deleteTrabajo(id),
    onSuccess: (data: ApiResponse) => {
      if (data.success) {
        addNotification("Trabajo eliminado exitosamente", "success");
        queryClient.invalidateQueries({ queryKey: ["trabajos"] });
        queryClient.invalidateQueries({ queryKey: ["trabajoStats"] });
      } else {
        addNotification(data.error || "Error al eliminar el trabajo", "error");
      }
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al eliminar el trabajo",
        "error",
      );
    },
  });
};

export const useUploadPhotos = () => {
  const { addNotification } = useUIStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      trabajoId,
      files,
      onProgress,
    }: {
      trabajoId: string;
      files: File[];
      onProgress?: (progress: number) => void;
    }) => apiService.uploadPhotos(trabajoId, files, onProgress),
    onSuccess: (data: ApiResponse, variables) => {
      if (data.success) {
        addNotification(
          `${(data.data as unknown[])?.length || 0} foto(s) subida(s) exitosamente`,
          "success",
        );
        queryClient.invalidateQueries({
          queryKey: ["trabajo", variables.trabajoId],
        });
        queryClient.invalidateQueries({ queryKey: ["trabajos"] });
      } else {
        addNotification(data.error || "Error al subir las fotos", "error");
      }
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al subir las fotos",
        "error",
      );
    },
  });
};

export const usePhotos = (trabajoId: string) => {
  return useQuery({
    queryKey: ["photos", trabajoId],
    queryFn: () => apiService.getPhotos(trabajoId),
    enabled: !!trabajoId,
  });
};

export const useDeletePhoto = () => {
  const { addNotification } = useUIStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      trabajoId,
      photoId,
    }: {
      trabajoId: string;
      photoId: string;
    }) => apiService.deletePhoto(trabajoId, photoId),
    onSuccess: (data: ApiResponse, variables) => {
      if (data.success) {
        addNotification("Foto eliminada exitosamente", "success");
        queryClient.invalidateQueries({
          queryKey: ["photos", variables.trabajoId],
        });
        queryClient.invalidateQueries({
          queryKey: ["trabajo", variables.trabajoId],
        });
      } else {
        addNotification(data.error || "Error al eliminar la foto", "error");
      }
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al eliminar la foto",
        "error",
      );
    },
  });
};

export const useTrabajoStats = () => {
  return useQuery({
    queryKey: ["trabajoStats"],
    queryFn: () => apiService.getTrabajoStats(),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};
