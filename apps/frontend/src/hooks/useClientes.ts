import {
  CreateClienteRequest,
  UpdateClienteRequest,
  ApiResponse,
} from "@pwa-dashboard/shared";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";

import { apiService } from "../services/api";
import { useUIStore } from "../store/uiStore";

export const useClientes = (params?: Record<string, unknown>) => {
  return useQuery({
    queryKey: ["clientes", params],
    queryFn: () => apiService.get("/clientes", { params }),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

export const useCliente = (id: string) => {
  return useQuery({
    queryKey: ["cliente", id],
    queryFn: () => apiService.getClienteById(id),
    enabled: !!id,
  });
};

export const useCreateCliente = () => {
  const { addNotification } = useUIStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateClienteRequest) => apiService.createCliente(data as any),
    onSuccess: (data: ApiResponse) => {
      if (data.success) {
        addNotification("Cliente creado exitosamente", "success");
        queryClient.invalidateQueries({ queryKey: ["clientes"] });
        queryClient.invalidateQueries({ queryKey: ["clienteStats"] });
      } else {
        addNotification(data.error || "Error al crear el cliente", "error");
      }
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al crear el cliente",
        "error",
      );
    },
  });
};

export const useUpdateCliente = () => {
  const { addNotification } = useUIStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateClienteRequest }) =>
      apiService.updateCliente(id, data as any),
    onSuccess: (data: ApiResponse, variables) => {
      if (data.success) {
        addNotification("Cliente actualizado exitosamente", "success");
        queryClient.invalidateQueries({ queryKey: ["clientes"] });
        queryClient.invalidateQueries({ queryKey: ["cliente", variables.id] });
      } else {
        addNotification(
          data.error || "Error al actualizar el cliente",
          "error",
        );
      }
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al actualizar el cliente",
        "error",
      );
    },
  });
};

export const useDeleteCliente = () => {
  const { addNotification } = useUIStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => apiService.deleteCliente(id),
    onSuccess: (data: ApiResponse) => {
      if (data.success) {
        addNotification("Cliente eliminado exitosamente", "success");
        queryClient.invalidateQueries({ queryKey: ["clientes"] });
        queryClient.invalidateQueries({ queryKey: ["clienteStats"] });
      } else {
        addNotification(data.error || "Error al eliminar el cliente", "error");
      }
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al eliminar el cliente",
        "error",
      );
    },
  });
};

export const useClienteStats = () => {
  return useQuery({
    queryKey: ["clienteStats"],
    queryFn: () => apiService.getClienteStats(),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};
