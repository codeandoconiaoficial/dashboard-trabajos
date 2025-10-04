import { useEffect } from "react";

import { User } from "@pwa-dashboard/shared";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";


import { apiService } from "../services/api";
import { useAuthStore } from "../store/authStore";
import { useUIStore } from "../store/uiStore";

export const useAuth = () => {
  const { user, isAuthenticated, setUser, logout } = useAuthStore();
  const { addNotification: _addNotification } = useUIStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Verificar autenticación con el backend
  const {
    data: currentUser,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["currentUser"],
    queryFn: async (): Promise<User> => {
      const response = await apiService.get<User>("/auth/me");
      return response.data!;
    },
    retry: false,
    refetchOnWindowFocus: false,
    enabled: true, // Siempre verificar
    onError: (error: AxiosError) => {
      // El interceptor ya maneja los errores 401 automáticamente
      // Solo loguear para debug si es necesario
      if (error.response?.status === 401) {
        console.warn("Error 401 en verificación de usuario:", error.message);
        // Limpiar el estado local si hay error 401
        logout();
      }
    },
  });

  // Actualizar el store cuando recibimos datos del usuario
  useEffect(() => {
    if (currentUser && !isLoading) {
      setUser(currentUser);
    }
  }, [currentUser, isLoading, setUser]);

  const handleLogout = async () => {
    try {
      await apiService.post("/auth/logout");
    } catch (error) {
      console.error("Error al hacer logout:", error);
    } finally {
      logout();
      queryClient.clear();
      navigate("/login");
    }
  };

  return {
    user: currentUser || user,
    isAuthenticated: !!currentUser || isAuthenticated,
    isLoading,
    error,
    logout: handleLogout,
    isAdmin: (currentUser || user)?.rol === "admin",
    isEmpleado: (currentUser || user)?.rol === "empleado",
    isActive: (currentUser || user)?.estado === "activo",
    // Debug info
    debug: {
      hasCurrentUser: !!currentUser,
      hasStoreUser: !!user,
      isLoading,
      error: error?.message,
    },
  };
};

export const useAcceptInvitation = () => {
  const { addNotification } = useUIStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (token: string) => apiService.acceptInvitation(token),
    onSuccess: (data) => {
      if (data.success) {
        addNotification("Invitación aceptada exitosamente", "success");
        navigate("/login");
      } else {
        addNotification(
          data.error || "Error al aceptar la invitación",
          "error",
        );
      }
    },
    onError: (error: AxiosError) => {
      addNotification(
        (error.response?.data as { error?: string })?.error || "Error al aceptar la invitación",
        "error",
      );
    },
  });
};
