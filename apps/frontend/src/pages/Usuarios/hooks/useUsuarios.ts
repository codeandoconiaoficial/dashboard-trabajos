import { 
  User, 
  InviteUserRequest, 
  UpdateUserRequest,
  UserStats,
  UsersResponse,
  ApiResponse 
} from "@pwa-dashboard/shared";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";

import { apiService } from "@/services/api";
import { useUIStore } from "@/store/uiStore";
import { useQueryWithAuth } from "@/hooks/useQueryWithAuth";

export const useUsuarios = (page = 1, limit = 10) => {
  const { addNotification } = useUIStore();
  const queryClient = useQueryClient();

  // Obtener lista de usuarios (con manejo automático de errores 401)
  const {
    data: usuariosData,
    isLoading,
    error,
    refetch,
  } = useQueryWithAuth<ApiResponse<UsersResponse>>({
    queryKey: ["usuarios", page, limit],
    queryFn: async () => {
      return await apiService.getUsers({ page, limit });
    },
    retry: 2,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });

  // Invitar usuario
  const inviteUserMutation = useMutation<ApiResponse<User>, AxiosError, InviteUserRequest>({
    mutationFn: (data: InviteUserRequest) =>
      apiService.inviteUser(data),
    onSuccess: (_response) => {
      addNotification("Invitación enviada exitosamente", "success");
      queryClient.invalidateQueries({ queryKey: ["usuarios"] });
      queryClient.invalidateQueries({ queryKey: ["userStats"] });
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al enviar invitación",
        "error",
      );
    },
  });

  // Actualizar usuario
  const updateUserMutation = useMutation<ApiResponse<User>, AxiosError, { id: string; data: UpdateUserRequest }>({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserRequest }) =>
      apiService.updateUser(id, data),
    onSuccess: (_response) => {
      addNotification("Usuario actualizado exitosamente", "success");
      queryClient.invalidateQueries({ queryKey: ["usuarios"] });
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al actualizar usuario",
        "error",
      );
    },
  });

  // Reenviar invitación
  const resendInvitationMutation = useMutation<ApiResponse<void>, AxiosError, string>({
    mutationFn: (id: string) =>
      apiService.resendInvitation(id),
    onSuccess: (_response) => {
      addNotification("Invitación reenviada exitosamente", "success");
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al reenviar invitación",
        "error",
      );
    },
  });

  return {
    usuarios: usuariosData?.data?.users || [],
    total: usuariosData?.data?.pagination?.total || 0,
    page: usuariosData?.data?.pagination?.page || 1,
    totalPages: usuariosData?.data?.pagination?.totalPages || 0,
    isLoading,
    error,
    refetch,
    inviteUser: inviteUserMutation.mutate,
    updateUser: updateUserMutation.mutate,
    resendInvitation: resendInvitationMutation.mutate,
    isInviting: inviteUserMutation.isPending,
    isUpdating: updateUserMutation.isPending,
    isResending: resendInvitationMutation.isPending,
  };
};

export const useUsuarioById = (id: string) => {
  return useQuery<ApiResponse<User>>({
    queryKey: ["usuario", id],
    queryFn: async () => {
      return await apiService.getUserById(id);
    },
    enabled: !!id,
    retry: 2,
  });
};

export const useUserStats = () => {
  return useQueryWithAuth<ApiResponse<UserStats>>({
    queryKey: ["userStats"],
    queryFn: async () => {
      return await apiService.getUserStats();
    },
    retry: 2,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};
