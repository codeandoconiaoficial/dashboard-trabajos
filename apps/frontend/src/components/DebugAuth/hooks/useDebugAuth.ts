import { useState, useEffect } from "react";

import { AxiosError, InternalAxiosRequestConfig } from "axios";

// Extender el tipo de configuración de Axios para incluir propiedades personalizadas
interface ExtendedAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

import { useAuth } from "@/hooks/useAuth";
import { apiService } from "@/services/api";

export const useDebugAuth = () => {
  const [authStatus, setAuthStatus] = useState<Record<string, unknown> | null>(null);
  const [statsData, setStatsData] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const auth = useAuth();

  const checkAuthStatus = async () => {
    try {
      const response = await apiService.get("/auth/status");
      setAuthStatus(response.data as Record<string, unknown>);
      setError(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    }
  };

  const testStats = async () => {
    try {
      const [clientesStats, trabajosStats] = await Promise.all([
        apiService.get("/clientes/stats"),
        apiService.get("/trabajos/stats"),
      ]);

      setStatsData({
        clientes: clientesStats.data,
        trabajos: trabajosStats.data,
      });
      setError(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    }
  };

  const testLogin = async () => {
    try {
      const response = await apiService.post("/auth/login-test", {
        email: "admin@test.com",
      });

      if (response.success) {
        // Recargar la página para que se establezcan las cookies
        window.location.reload();
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    }
  };

  const testAuthMe = async () => {
    try {
      const response = await apiService.get("/auth/me");
      alert(`Auth Me exitoso: ${JSON.stringify(response.data, null, 2)}`);
    } catch (err: unknown) {
      const axiosError = err as AxiosError;
      alert(`Error en Auth Me: ${(axiosError.response?.data as { error?: string })?.error || axiosError.message}
Status: ${axiosError.response?.status}
Config retry: ${(axiosError.config as ExtendedAxiosRequestConfig)?._retry}`);
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  return {
    authStatus,
    statsData,
    error,
    auth,
    checkAuthStatus,
    testStats,
    testLogin,
    testAuthMe,
  };
};
