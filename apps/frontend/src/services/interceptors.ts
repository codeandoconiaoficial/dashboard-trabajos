import { AxiosInstance, AxiosResponse, AxiosError } from "axios";
import { useAuthStore } from "../store/authStore";

// Función centralizada para manejar redirección a login
const handleUnauthorizedRedirect = () => {
  const { logout } = useAuthStore.getState();
  
  // Limpiar estado de autenticación
  logout();
  
  // Solo redirigir si no estamos ya en login y no estamos en una página de auth
  const currentPath = window.location.pathname;
  const isAuthPage = currentPath === "/login" || currentPath === "/aceptar-invitacion";
  
  if (!isAuthPage) {
    console.warn("Error 401: Token inválido o expirado, redirigiendo al login");
    window.location.href = "/login";
  }
};

export const setupRequestInterceptor = (api: AxiosInstance) => {
  api.interceptors.request.use(
    (config) => {
      // Aquí puedes agregar tokens de autenticación si usas Bearer tokens
      // const token = localStorage.getItem('accessToken');
      // if (token) {
      //   config.headers.Authorization = `Bearer ${token}`;
      // }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    },
  );
};

export const setupResponseInterceptor = (api: AxiosInstance) => {
  api.interceptors.response.use(
    (response: AxiosResponse) => {
      return response;
    },
    async (error: AxiosError) => {
      const status = error.response?.status;
      const url = error.config?.url;
      const isRefreshEndpoint = url?.includes("/auth/refresh-token");

      // Manejar errores 401 (No autorizado)
      if (status === 401) {
        // Si es el endpoint de refresh-token, significa que el refresh también falló
        if (isRefreshEndpoint) {
          console.warn("Refresh token inválido, redirigiendo al login");
          handleUnauthorizedRedirect();
          return Promise.reject(error);
        }

        // Para otros endpoints 401, simplemente redirigir
        // No intentar refresh automático para evitar bucles
        console.warn("Error 401 en:", url, "- Redirigiendo al login");
        handleUnauthorizedRedirect();
        return Promise.reject(error);
      }

      // Si el error es 403 (permisos insuficientes), mostrar mensaje
      if (status === 403) {
        console.warn("Permisos insuficientes para acceder a:", url);
        // No redirigir automáticamente, dejar que el componente maneje el error
      }

      // Evitar saturar si hay rate limiting en auth
      if (status === 429 && isRefreshEndpoint) {
        console.warn("Rate limited on refresh-token, redirecting to login");
        handleUnauthorizedRedirect();
      }

      return Promise.reject(error);
    },
  );
};
