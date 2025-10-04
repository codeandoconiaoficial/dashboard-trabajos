import { useSearchParams } from "react-router-dom";

import { apiService } from "@/services/api";

export const useLoginPage = () => {
  const [searchParams] = useSearchParams();
  const error = searchParams.get("error");

  const handleGoogleLogin = () => {
    // Redirigir al endpoint de Google OAuth del backend
    window.location.href = `${import.meta.env.VITE_API_BASE_URL}/auth/google`;
  };

  const handleTestLogin = async () => {
    try {
      const response = await apiService.post("/auth/login-test", {
        email: "admin@test.com",
      });

      if (response.success) {
        // Recargar la página para que el hook useAuth detecte el cambio
        window.location.reload();
      }
    } catch (error) {
      console.error("Error en login de prueba:", error);
    }
  };

  return {
    error,
    handleGoogleLogin,
    handleTestLogin,
  };
};
