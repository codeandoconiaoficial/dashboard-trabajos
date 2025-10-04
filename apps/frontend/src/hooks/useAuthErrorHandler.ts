import { AxiosError } from "axios";
import { useAuthStore } from "../store/authStore";

/**
 * Hook para manejar errores de autenticación de forma centralizada
 */
export const useAuthErrorHandler = () => {
  const { logout } = useAuthStore();

  const handleAuthError = (error: AxiosError) => {
    const status = error.response?.status;
    
    if (status === 401) {
      console.warn("Error 401 detectado, limpiando sesión");
      logout();
      
      // Solo redirigir si no estamos ya en login
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
  };

  return { handleAuthError };
};

