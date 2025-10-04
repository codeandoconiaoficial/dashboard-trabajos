import {
  CreateTrabajoRequest,
  UpdateTrabajoRequest,
  TrabajoStats,
  TrabajosResponse,
  Trabajo,
  Cliente,
  ApiResponse,
} from "@pwa-dashboard/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";

import { apiService } from "@/services/api";
import { useUIStore } from "@/store/uiStore";
import { useQueryWithAuth } from "@/hooks/useQueryWithAuth";

export const useTrabajos = (
  page = 1,
  limit = 10,
  searchTerm?: string,
  fechaDesde?: string,
  fechaHasta?: string,
) => {
  const { addNotification } = useUIStore();
  const queryClient = useQueryClient();

  // Construir query params
  const queryParams = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  if (searchTerm && searchTerm.length >= 3)
    queryParams.append("search", searchTerm);
  if (fechaDesde) queryParams.append("fechaDesde", fechaDesde);
  if (fechaHasta) queryParams.append("fechaHasta", fechaHasta);

  // Obtener lista de trabajos (con manejo automático de errores 401)
  const {
    data: trabajosData,
    isLoading,
    error,
    refetch,
  } = useQueryWithAuth<ApiResponse<TrabajosResponse>>({
    queryKey: ["trabajos", page, limit, searchTerm, fechaDesde, fechaHasta],
    queryFn: async () => {
      const params: Record<string, unknown> = { page, limit };
      if (searchTerm && searchTerm.length >= 3) params.search = searchTerm;
      if (fechaDesde) params.fechaDesde = fechaDesde;
      if (fechaHasta) params.fechaHasta = fechaHasta;
      
      return await apiService.getTrabajos(params);
    },
    retry: 2,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });

  // Crear trabajo
  const createTrabajoMutation = useMutation<ApiResponse<Trabajo>, AxiosError, CreateTrabajoRequest>({
    mutationFn: (data: CreateTrabajoRequest) =>
      apiService.createTrabajo(data),
    onSuccess: () => {
      addNotification("Trabajo creado exitosamente", "success");
      refetch();
      queryClient.invalidateQueries({ queryKey: ["trabajos"] });
      queryClient.invalidateQueries({ queryKey: ["trabajoStats"] });
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al crear trabajo",
        "error",
      );
    },
  });

  // Actualizar trabajo
  const updateTrabajoMutation = useMutation<ApiResponse<Trabajo>, AxiosError, { id: string; data: UpdateTrabajoRequest }>({
    mutationFn: ({ id, data }: { id: string; data: UpdateTrabajoRequest }) =>
      apiService.updateTrabajo(id, data),
    onSuccess: () => {
      addNotification("Trabajo actualizado exitosamente", "success");
      queryClient.invalidateQueries({ queryKey: ["trabajos"] });
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al actualizar trabajo",
        "error",
      );
    },
  });

  // Eliminar trabajo
  const deleteTrabajoMutation = useMutation<ApiResponse<void>, AxiosError, string>({
    mutationFn: (id: string) => apiService.deleteTrabajo(id),
    onSuccess: () => {
      addNotification("Trabajo eliminado exitosamente", "success");
      queryClient.invalidateQueries({ queryKey: ["trabajos"] });
      queryClient.invalidateQueries({ queryKey: ["trabajoStats"] });
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al eliminar trabajo",
        "error",
      );
    },
  });

  return {
    trabajos: trabajosData?.data?.trabajos || [],
    total: trabajosData?.data?.pagination?.total || 0,
    page: trabajosData?.data?.pagination?.page || 1,
    totalPages: trabajosData?.data?.pagination?.totalPages || 0,
    isLoading,
    error,
    refetch,
    createTrabajo: createTrabajoMutation.mutate,
    updateTrabajo: updateTrabajoMutation.mutate,
    deleteTrabajo: deleteTrabajoMutation.mutate,
    isCreating: createTrabajoMutation.isPending,
    isUpdating: updateTrabajoMutation.isPending,
    isDeleting: deleteTrabajoMutation.isPending,
  };
};

export const useTrabajoById = (id: string) => {
  return useQueryWithAuth<ApiResponse<Trabajo>>({
    queryKey: ["trabajo", id],
    queryFn: async () => {
      return await apiService.getTrabajoById(id);
    },
    enabled: !!id,
    retry: 2,
  });
};

export const useClientes = () => {
  return useQueryWithAuth<Cliente[]>({
    queryKey: ["clientes", "all"], // Usar una query key que se invalide con los clientes
    queryFn: async () => {
      const response = await apiService.getClientes({ limit: 1000 }); // Obtener todos los clientes
      return response.data?.clientes || [];
    },
    retry: 2,
    staleTime: 10 * 60 * 1000, // 10 minutos
  });
};

export const useTrabajoStats = () => {
  return useQueryWithAuth<ApiResponse<TrabajoStats>>({
    queryKey: ["trabajoStats"],
    queryFn: async () => {
      return await apiService.getTrabajoStats();
    },
    retry: 2,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};
