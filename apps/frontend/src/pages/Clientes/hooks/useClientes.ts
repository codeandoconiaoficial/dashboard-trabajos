import {
  CreateClienteRequest,
  UpdateClienteRequest,
  ClienteStats,
  ClientesResponse,
  Cliente,
  ApiResponse,
} from "@pwa-dashboard/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";

import { apiService } from "@/services/api";
import { useUIStore } from "@/store/uiStore";
import { useQueryWithAuth } from "@/hooks/useQueryWithAuth";
import { useMutationWithAuth } from "@/hooks/useMutationWithAuth";

export const useClientes = (page = 1, limit = 10) => {
  const { addNotification } = useUIStore();
  const queryClient = useQueryClient();

  // Obtener lista de clientes (con manejo automático de errores 401)
  const {
    data: clientesData,
    isLoading,
    error,
    refetch,
  } = useQueryWithAuth<ApiResponse<ClientesResponse>>({
    queryKey: ["clientes", page, limit],
    queryFn: async () => {
      return await apiService.getClientes({ page, limit });
    },
    retry: 2,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });

  // Crear cliente (con manejo automático de errores 401)
  const createClienteMutation = useMutationWithAuth<ApiResponse<Cliente>, AxiosError, CreateClienteRequest>({
    mutationFn: (data: CreateClienteRequest) =>
      apiService.createCliente(data),
    onSuccess: (_response) => {
      addNotification("Cliente creado exitosamente", "success");
      // Refetch inmediato para actualizar la lista
      refetch();
      queryClient.invalidateQueries({ queryKey: ["clientes"] });
      queryClient.invalidateQueries({ queryKey: ["clientes", "all"] }); // Invalida también la query de trabajos
      queryClient.invalidateQueries({ queryKey: ["clienteStats"] });
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al crear cliente",
        "error",
      );
    },
  });

  // Actualizar cliente
  const updateClienteMutation = useMutation<ApiResponse<Cliente>, AxiosError, { id: string; data: UpdateClienteRequest }>({
    mutationFn: ({ id, data }: { id: string; data: UpdateClienteRequest }) =>
      apiService.updateCliente(id, data),
    onSuccess: (_response) => {
      addNotification("Cliente actualizado exitosamente", "success");
      refetch();
      queryClient.invalidateQueries({ queryKey: ["clientes"] });
      queryClient.invalidateQueries({ queryKey: ["clientes", "all"] }); // Invalida también la query de trabajos
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al actualizar cliente",
        "error",
      );
    },
  });

  // Eliminar cliente
  const deleteClienteMutation = useMutation<ApiResponse<void>, AxiosError, string>({
    mutationFn: (id: string) => apiService.deleteCliente(id),
    onSuccess: (_response) => {
      addNotification("Cliente eliminado exitosamente", "success");
      refetch();
      queryClient.invalidateQueries({ queryKey: ["clientes"] });
      queryClient.invalidateQueries({ queryKey: ["clientes", "all"] }); // Invalida también la query de trabajos
      queryClient.invalidateQueries({ queryKey: ["clienteStats"] });
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al eliminar cliente",
        "error",
      );
    },
  });

  return {
    clientes: clientesData?.data?.clientes || [],
    total: clientesData?.data?.pagination?.total || 0,
    page: clientesData?.data?.pagination?.page || 1,
    totalPages: clientesData?.data?.pagination?.totalPages || 0,
    isLoading,
    error,
    refetch,
    createCliente: createClienteMutation.mutate,
    updateCliente: updateClienteMutation.mutate,
    deleteCliente: deleteClienteMutation.mutate,
    isCreating: createClienteMutation.isPending,
    isUpdating: updateClienteMutation.isPending,
    isDeleting: deleteClienteMutation.isPending,
  };
};

export const useClienteById = (id: string) => {
  return useQueryWithAuth<ApiResponse<Cliente>>({
    queryKey: ["cliente", id],
    queryFn: async () => {
      return await apiService.getClienteById(id);
    },
    enabled: !!id,
    retry: 2,
  });
};

export const useClienteStats = () => {
  return useQueryWithAuth<ApiResponse<ClienteStats>>({
    queryKey: ["clienteStats"],
    queryFn: async () => {
      return await apiService.getClienteStats();
    },
    retry: 2,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};
