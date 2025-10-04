import { InviteUserRequest, User, ApiResponse } from "@pwa-dashboard/shared";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";

import { apiService } from "../services/api";
import { useUIStore } from "../store/uiStore";

export const useUsers = (params?: Record<string, unknown>) => {
  return useQuery({
    queryKey: ["users", params],
    queryFn: () => apiService.getUsers(params),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

export const useUser = (id: string) => {
  return useQuery({
    queryKey: ["user", id],
    queryFn: () => apiService.getUserById(id),
    enabled: !!id,
  });
};

export const useUpdateUser = () => {
  const { addNotification } = useUIStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<User> }) =>
      apiService.updateUser(id, data),
    onSuccess: (data: ApiResponse, variables) => {
      if (data.success) {
        addNotification("Usuario actualizado exitosamente", "success");
        queryClient.invalidateQueries({ queryKey: ["users"] });
        queryClient.invalidateQueries({ queryKey: ["user", variables.id] });
        queryClient.invalidateQueries({ queryKey: ["userStats"] });
      } else {
        addNotification(
          data.error || "Error al actualizar el usuario",
          "error",
        );
      }
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al actualizar el usuario",
        "error",
      );
    },
  });
};

export const useInviteUser = () => {
  const { addNotification } = useUIStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InviteUserRequest) => apiService.inviteUser(data as any),
    onSuccess: (data: ApiResponse) => {
      if (data.success) {
        addNotification("Invitación enviada exitosamente", "success");
        queryClient.invalidateQueries({ queryKey: ["users"] });
        queryClient.invalidateQueries({ queryKey: ["userStats"] });
      } else {
        addNotification(data.error || "Error al enviar la invitación", "error");
      }
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al enviar la invitación",
        "error",
      );
    },
  });
};

export const useResendInvitation = () => {
  const { addNotification } = useUIStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => apiService.resendInvitation(id),
    onSuccess: (data: ApiResponse) => {
      if (data.success) {
        addNotification("Invitación reenviada exitosamente", "success");
        queryClient.invalidateQueries({ queryKey: ["users"] });
      } else {
        addNotification(
          data.error || "Error al reenviar la invitación",
          "error",
        );
      }
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al reenviar la invitación",
        "error",
      );
    },
  });
};

export const useUserStats = () => {
  return useQuery({
    queryKey: ["userStats"],
    queryFn: () => apiService.getUserStats(),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};
